import { findGame, soundUrl } from "./games.js";
import { CACHE, el, registerServiceWorker } from "./common.js";

const game = findGame(new URLSearchParams(location.search).get("id"));
const board = document.getElementById("board");
const status = document.getElementById("status");
const masterVolume = document.getElementById("master-volume");
const stopAllButton = document.getElementById("stop-all");

// Web Audio gives near-instant playback, which matters on phones.
const ctx = new AudioContext();
const master = ctx.createGain();
master.gain.value = masterVolume.value;
master.connect(ctx.destination);

// file -> Promise<AudioBuffer | null>
const buffers = new Map();
// One-shot sounds currently playing, so "Stop all" can silence them.
const playing = new Set();
// sound id -> { button, gain, source } for looping ambient sounds.
const loops = new Map();
// keyboard key -> button
const shortcuts = new Map();

let cachePromise;
function openCache() {
  cachePromise ??= ("caches" in window ? caches.open(CACHE) : Promise.reject()).catch(() => null);
  return cachePromise;
}

// Returns the raw bytes of a sound, from the offline cache when possible.
// The page stores sounds in the cache itself, so a game works offline
// after one visit even before the service worker takes control.
// Retries a dropped download (flaky Wi-Fi at the table), but not a 404.
async function fetchSound(file, attempts = 3) {
  const url = soundUrl(game, file);
  const cache = await openCache();
  const cached = cache && await cache.match(url);
  if (cached) return cached.arrayBuffer();

  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    try {
      const data = await response.arrayBuffer();
      // Cache only a complete download.
      if (cache) await cache.put(url, new Response(data.slice(0), { headers: response.headers })).catch(() => {});
      return data;
    } catch (error) {
      if (attempt >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }
}

// Runs async tasks with a concurrency limit, so a phone isn't asked to
// download dozens of files at once.
async function runLimited(tasks, limit, worker) {
  const queue = [...tasks];
  const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) await worker(queue.shift());
  });
  await Promise.all(runners);
}

function decode(file) {
  if (!buffers.has(file)) {
    buffers.set(file, fetchSound(file)
      .then((data) => ctx.decodeAudioData(data))
      .catch(() => {
        buffers.delete(file); // retry on the next tap, e.g. after a network hiccup
        return null;
      }));
  }
  return buffers.get(file);
}

// Downloads a file into the cache without decoding it (long ambient tracks
// are only decoded when first played, to save memory).
function download(file) {
  return fetchSound(file).then(() => true, () => false);
}

function pick(files) {
  return files[Math.floor(Math.random() * files.length)];
}

function flash(button) {
  button.classList.remove("flash");
  void button.offsetWidth; // restart the animation
  button.classList.add("flash");
}

async function playOnce(sound, button) {
  ctx.resume();
  flash(button);
  const buffer = await decode(pick(sound.files));
  if (!buffer) return;
  button.classList.remove("missing");
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(master);
  source.onended = () => playing.delete(source);
  playing.add(source);
  source.start();
}

async function toggleLoop(sound) {
  ctx.resume();
  const entry = loops.get(sound.id);
  if (entry.source || entry.button.classList.contains("loading")) {
    stopLoop(entry);
    return;
  }
  entry.button.classList.add("active", "loading");
  const buffer = await decode(pick(sound.files));
  entry.button.classList.remove("loading");
  // Bail out if it failed to load or was switched off while loading.
  if (!buffer || !entry.button.classList.contains("active")) {
    entry.button.classList.remove("active");
    return;
  }
  entry.button.classList.remove("missing");
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(entry.gain);
  source.start();
  entry.source = source;
}

function stopLoop(entry) {
  if (entry.source) entry.source.stop();
  entry.source = null;
  entry.button.classList.remove("active", "loading");
}

function stopAll() {
  for (const source of playing) source.stop();
  playing.clear();
  for (const entry of loops.values()) stopLoop(entry);
}

function createButton(sound) {
  const button = el("button", { type: "button", className: "sound" },
    el("span", { className: "icon", "aria-hidden": "true" }, sound.icon),
    el("span", { className: "label" }, sound.label),
    sound.key && el("kbd", { className: "desktop-only" }, sound.key.toUpperCase()),
  );
  if (sound.key) shortcuts.set(sound.key.toLowerCase(), button);
  return button;
}

function createLoopCell(sound, button) {
  const gain = ctx.createGain();
  gain.gain.value = 0.6;
  gain.connect(master);

  const slider = el("input", {
    type: "range", min: 0, max: 1, step: 0.05, value: gain.gain.value,
    "aria-label": `${sound.label} volume`,
  });
  slider.addEventListener("input", () => { gain.gain.value = slider.value; });

  loops.set(sound.id, { button, gain, source: null });
  button.addEventListener("click", () => toggleLoop(sound));
  return el("div", { className: "loop-cell" }, button, slider);
}

// Fetches every file of the game (one-shots are also decoded, for instant
// playback), marks buttons with missing files and reports offline readiness.
async function prepare(tasks) {
  let done = 0;
  let failed = 0;
  const total = tasks.length;
  const update = () => {
    status.textContent = done < total
      ? `Downloading sounds… ${done}/${total}`
      : failed
        ? `${failed} sound file(s) missing`
        : "✓ Ready to play offline";
    status.classList.toggle("warn", done === total && failed > 0);
  };
  update();

  // One-shots first (small, and needed right away), then the long ambient tracks.
  const ordered = [...tasks].sort((a, b) => a.loop - b.loop);
  await runLimited(ordered, 4, async ({ file, button, loop }) => {
    const ok = loop ? await download(file) : Boolean(await decode(file));
    if (!ok) {
      failed++;
      button.classList.add("missing");
      const missing = (button.dataset.missing ? button.dataset.missing + ", " : "") + file;
      button.dataset.missing = missing;
      button.title = `Missing file(s) in games/${game.id}/sounds/: ${missing}`;
    }
    done++;
    update();
  });
}

function render() {
  document.title = `${game.name} · Boardgames Soundbar`;
  document.getElementById("title").textContent = `${game.emoji} ${game.name}`;
  document.documentElement.style.setProperty("--accent", game.color);
  document.querySelector('meta[name="theme-color"]').content = game.color;
  document.getElementById("credits-link").href = `credits.html#${encodeURIComponent(game.id)}`;

  const tasks = [];
  for (const section of game.sections) {
    const grid = el("div", { className: "grid" });
    for (const sound of section.sounds) {
      const button = createButton(sound);
      if (section.loop) {
        grid.append(createLoopCell(sound, button));
      } else {
        button.addEventListener("click", () => playOnce(sound, button));
        grid.append(button);
      }
      for (const file of sound.files) tasks.push({ file, button, loop: Boolean(section.loop) });
    }
    board.append(el("section", { className: "section" + (section.loop ? " ambient" : "") },
      el("h2", {}, section.title),
      grid,
    ));
  }
  prepare(tasks);
}

function renderNotFound() {
  document.title = "Game not found · Boardgames Soundbar";
  document.getElementById("title").textContent = "Game not found";
  document.querySelector(".controls").hidden = true;
  status.hidden = true;
  board.append(el("p", { className: "empty" },
    "There's no game with this link. ",
    el("a", { href: "./" }, "See all games"),
    ".",
  ));
}

masterVolume.addEventListener("input", () => {
  master.gain.value = masterVolume.value;
});

stopAllButton.addEventListener("click", stopAll);

document.addEventListener("keydown", (event) => {
  if (!game) return;
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.tagName === "INPUT") return;
  if (event.key === "Escape" || event.key === " ") {
    event.preventDefault();
    stopAll();
    return;
  }
  const button = shortcuts.get(event.key.toLowerCase());
  if (button) {
    event.preventDefault();
    button.click();
  }
});

if (game) render();
else renderNotFound();

registerServiceWorker();
