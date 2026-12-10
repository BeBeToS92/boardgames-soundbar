// The list of games. To add a game, create games/<id>/game.js and import it here.
// Order doesn't matter: every page sorts games alphabetically by name.

import cluedo from "../games/cluedo/game.js";
import galaxyTrucker from "../games/galaxy-trucker/game.js";
import heat from "../games/heat/game.js";
import pandemic from "../games/pandemic/game.js";
import ticketToRide from "../games/ticket-to-ride/game.js";
import unlock from "../games/unlock/game.js";
import zombicide from "../games/zombicide/game.js";

export const GAMES = [cluedo, galaxyTrucker, heat, pandemic, ticketToRide, unlock, zombicide]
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
