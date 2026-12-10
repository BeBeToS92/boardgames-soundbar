// Validates every game config before publishing. Run with: npm run check
// Exits with code 1 if anything is wrong, so CI blocks a broken deploy.

import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const { GAMES } = await import(pathToFileURL(join(root, "js", "games.js")).href);

const AUDIO = /\.(mp3|ogg|wav|m4a)$/i;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const RESERVED_KEYS = new Set([" ", "escape"]);

const errors = [];
const warnings = [];

function checkGame(game) {
  const where = `games/${game.id}`;
  const error = (msg) => errors.push(`${where}: ${msg}`);

  if (!ID.test(game.id ?? "")) error(`id "${game.id}" must be lowercase letters, digits and dashes`);
  for (const field of ["name", "emoji", "color"]) {
    if (!game[field]) error(`missing "${field}"`);
  }
  if (game.color && !/^#[0-9a-f]{6}$/i.test(game.color)) error(`color "${game.color}" must look like #1f6fb2`);

  const gameDir = join(root, "games", game.id);
  if (!existsSync(join(gameDir, "game.js"))) error(`the folder must be named after the id (expected ${where}/game.js)`);

  const soundDir = join(gameDir, "sounds");
  const onDisk = new Set(existsSync(soundDir) ? readdirSync(soundDir).filter((f) => AUDIO.test(f)) : []);
  const used = new Set();
  const soundIds = new Set();
  const keys = new Map();

  if (!game.sections?.length) error("needs at least one section");
  for (const section of game.sections ?? []) {
    if (!section.title) error("a section is missing its title");
    if (!section.sounds?.length) error(`section "${section.title}" has no sounds`);
    for (const sound of section.sounds ?? []) {
      const label = `sound "${sound.id}"`;
      if (!ID.test(sound.id ?? "")) error(`${label}: id must be lowercase letters, digits and dashes`);
      if (soundIds.has(sound.id)) error(`${label}: duplicate id`);
      soundIds.add(sound.id);
      if (!sound.label) error(`${label}: missing label`);
      if (!sound.icon) error(`${label}: missing icon`);
      if (sound.key != null) {
        const key = String(sound.key).toLowerCase();
        if (key.length !== 1 || RESERVED_KEYS.has(key)) error(`${label}: key must be a single character other than Space`);
        else if (keys.has(key)) error(`${label}: key "${key}" is already used by "${keys.get(key)}"`);
        else keys.set(key, sound.id);
      }
      if (!sound.files?.length) error(`${label}: no files`);
      for (const file of sound.files ?? []) {
        used.add(file);
        if (!AUDIO.test(file)) error(`${label}: "${file}" is not .mp3, .ogg, .wav or .m4a`);
        if (!onDisk.has(file)) error(`${label}: file not found: ${where}/sounds/${file}`);
      }
    }
  }

  for (const file of onDisk) {
    if (!used.has(file)) warnings.push(`${where}: sounds/${file} is not used by any button`);
  }

  // Every button must be credited, and every credit must point at real buttons.
  const credited = new Set();
  if (!game.credits?.length) error("missing credits");
  for (const credit of game.credits ?? []) {
    const label = `credit "${credit.title ?? "?"}"`;
    for (const field of ["title", "url", "author", "license"]) {
      if (!credit[field]) error(`${label}: missing "${field}"`);
    }
    if (credit.url && !/^https:\/\//.test(credit.url)) error(`${label}: url must start with https://`);
    if (!credit.sounds?.length) error(`${label}: lists no sounds`);
    for (const id of credit.sounds ?? []) {
      if (!soundIds.has(id)) error(`${label}: unknown sound id "${id}"`);
      credited.add(id);
    }
  }
  for (const id of soundIds) {
    if (!credited.has(id)) error(`sound "${id}" is not credited`);
  }

  return soundIds.size;
}

const seen = new Set();
for (const game of GAMES) {
  if (seen.has(game.id)) errors.push(`duplicate game id "${game.id}"`);
  seen.add(game.id);
  const count = checkGame(game);
  console.log(`  ${game.emoji}  ${game.name} — ${count} sounds`);
}

// Catch a game folder that was created but never added to js/games.js.
for (const dir of readdirSync(join(root, "games"), { withFileTypes: true })) {
  if (dir.isDirectory() && !seen.has(dir.name)) {
    errors.push(`games/${dir.name} exists but is not imported in site/js/games.js`);
  }
}

for (const warning of warnings) console.warn(`⚠️  ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`❌ ${error}`);
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log(`\n✅ ${GAMES.length} games OK`);
