import { GAMES, allSounds } from "./games.js";
import { el, registerServiceWorker } from "./common.js";

const container = document.getElementById("credits");
const toc = document.getElementById("toc");

for (const game of GAMES) {
  const labels = new Map(allSounds(game).map((sound) => [sound.id, sound.label]));

  toc.append(el("li", {}, el("a", { href: `#${game.id}` }, `${game.emoji} ${game.name}`)));

  const rows = game.credits.map((credit) => el("tr", {},
    el("td", {}, credit.sounds.map((id) => labels.get(id) ?? id).join(", ")),
    el("td", {}, el("a", { href: credit.url, rel: "noopener" }, credit.title)),
    el("td", {}, credit.author),
    el("td", {}, credit.license),
  ));

  container.append(el("section", { id: game.id, className: "credits-game", style: { "--game-color": game.color } },
    el("h2", {},
      el("a", { href: `game.html?id=${encodeURIComponent(game.id)}` }, `${game.emoji} ${game.name}`),
    ),
    el("div", { className: "table-wrap" },
      el("table", {},
        el("thead", {}, el("tr", {},
          el("th", {}, "Buttons"), el("th", {}, "Source"), el("th", {}, "Author"), el("th", {}, "License"),
        )),
        el("tbody", {}, ...rows),
      ),
    ),
    game.trademark && el("p", { className: "note" },
      `${game.trademark} This project is not affiliated with or endorsed by the publisher.`),
  ));
}

// Jump to the requested game once the sections exist (e.g. credits.html#heat).
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();

registerServiceWorker();
