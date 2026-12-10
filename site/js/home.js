import { GAMES, allSounds } from "./games.js";
import { el, registerServiceWorker } from "./common.js";

const list = document.getElementById("games");

for (const game of GAMES) {
  const count = allSounds(game).length;
  const meta = [
    game.players && `👥 ${game.players}`,
    game.playtime && `⏱️ ${game.playtime}`,
    `🔊 ${count} sounds`,
  ].filter(Boolean).map((item) => el("span", {}, item));

  list.append(el("li", {},
    el("a", { className: "card", href: `game.html?id=${encodeURIComponent(game.id)}`, style: { "--game-color": game.color } },
      el("span", { className: "card-emoji", "aria-hidden": "true" }, game.emoji),
      el("span", { className: "card-body" },
        el("span", { className: "card-title" }, game.name),
        game.tagline && el("span", { className: "card-tagline" }, game.tagline),
        el("span", { className: "card-meta" }, ...meta),
      ),
      el("span", { className: "card-go", "aria-hidden": "true" }, "▶"),
    ),
  ));
}

registerServiceWorker();
