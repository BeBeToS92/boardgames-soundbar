// Service worker: makes the site work offline (e.g. no signal at the game table).
//
// - Pages, scripts and styles: network-first, so updates show up right away,
//   with the cached copy as a fallback when offline.
// - Sounds: cache-first. The game page stores its own sounds in the cache
//   (see fetchSound in js/player.js). To replace a sound, give the new file a new name.

const CACHE = "boardgames-soundbar"; // must match CACHE in js/common.js

const APP_SHELL = [
  "./",
  "index.html",
  "game.html",
  "credits.html",
  "css/style.css",
  "js/common.js",
  "js/games.js",
  "js/home.js",
  "js/player.js",
  "js/credits.js",
  "manifest.webmanifest",
  "icon.svg",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  // allSettled: one failed file must not break the install.
  event.waitUntil(caches.open(CACHE).then((cache) =>
    Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))));
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

function isSound(url) {
  return /\/games\/[^/]+\/sounds\//.test(url.pathname);
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
    }
    return response;
  } catch (error) {
    // game.html?id=heat falls back to the cached game.html: the id is read by the script.
    const cached = await caches.match(request, { ignoreSearch: request.mode === "navigate" });
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(isSound(url) ? cacheFirst(request) : networkFirst(request));
});
