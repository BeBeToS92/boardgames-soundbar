// The list of games. To add a game, create games/<id>/game.js and import it here.
// Order doesn't matter: every page sorts games alphabetically by name.

import heat from "../games/heat/game.js";
import ticketToRide from "../games/ticket-to-ride/game.js";
import zombicide from "../games/zombicide/game.js";

export const GAMES = [heat, ticketToRide, zombicide]
  .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

export function findGame(id) {
  return GAMES.find((game) => game.id === id) ?? null;
}

export function soundUrl(game, file) {
  return `games/${game.id}/sounds/${file}`;
}

export function allSounds(game) {
  return game.sections.flatMap((section) => section.sounds);
}
