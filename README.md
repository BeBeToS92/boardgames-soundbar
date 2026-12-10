# Boardgames Soundbar

Sound effects boards for board game nights. The home page lists the games as cards, sorted A→Z. Tap a card to open that game's sound board.

Live site: https://bebetos92.github.io/boardgames-soundbar/

It's plain HTML/CSS/JS with no build step and no dependencies, published on GitHub Pages by a GitHub Actions workflow.

- Tap a button to play a sound effect. The same sound can overlap with itself, and buttons with several files play a random variation each time.
- Ambient sounds loop until you tap them again, and each has its own volume slider.
- There's a master volume control and a **Stop all** button (on desktop, **Esc** or **Space** also stops everything).
- On desktop, each button has a keyboard shortcut, shown in its corner.
- Once a game has been opened while online, it works offline, and you can add the site to your phone's home screen.

## Games

| Game | Sounds |
|---|---|
| 🕵️ Cluedo | 16 |
| 🚀 Galaxy Trucker | 19 |
| 🏎️ Heat: Pedal to the Metal | 20 |
| 🦠 Pandemic | 17 |
| 🚂 Ticket to Ride | 18 |
| 🔓 Unlock! | 17 |
| 🧟 Zombicide: Black Plague | 25 (ported from [zombicide-soundbar](https://github.com/BeBeToS92/zombicide-soundbar)) |

## Project layout

```
site/                       ← everything that gets published
  index.html                home page: the game cards
  game.html                 sound board for one game (game.html?id=<game-id>)
  credits.html              sound credits, generated from each game's config
  sw.js                     service worker (offline support)
  css/style.css
  js/
    games.js                the list of games ← import new games here
    home.js, player.js, credits.js, common.js
  games/
    <game-id>/
      game.js               the game's config: card, buttons, credits
      sounds/               its audio files
scripts/check.mjs           validates every game config (run in CI before deploying)
.github/workflows/deploy.yml
```

## Running locally

Opening `site/index.html` directly from disk won't work, because browsers block ES modules and sound files loaded that way. Start a local web server instead:

```sh
npm start
```

Then open http://localhost:8000. `npm start` runs `http-server` through `npx`, so the first run downloads it. Any static server pointed at `site/` works too, except Python's `python -m http.server`, which sometimes drops large files when many load at once.

## Adding a game

1. Create `site/games/<game-id>/`. The id must be lowercase letters, digits and dashes, e.g. `terraforming-mars`.
2. Put the audio files (`.mp3`, `.ogg`, `.wav` or `.m4a`) in `site/games/<game-id>/sounds/`.
3. Create `site/games/<game-id>/game.js`. Copy an existing one and edit it:

   ```js
   export default {
     id: "terraforming-mars",          // same as the folder name
     name: "Terraforming Mars",        // card title; cards are sorted by this
     tagline: "Make Mars habitable",   // optional, shown on the card
     emoji: "🪐",                       // card and page icon
     color: "#c1440e",                 // card and page accent color
     players: "1–5",                   // optional, shown on the card
     playtime: "120 min",              // optional, shown on the card
     trademark: "Terraforming Mars is a trademark of FryxGames.", // optional, shown on the credits page

     sections: [
       {
         title: "Actions",
         sounds: [
           // id: unique within the game · key: optional desktop shortcut (single character)
           // files: one or more files in sounds/; with several, one is picked at random
           { id: "greenery", label: "Greenery", icon: "🌳", key: "1", files: ["greenery-1.mp3", "greenery-2.mp3"] },
         ],
       },
       {
         title: "Ambient",
         loop: true,                     // buttons in this section loop until tapped again
         sounds: [
           { id: "wind", label: "Martian Wind", icon: "🌬️", key: "z", files: ["wind.wav"] },
         ],
       },
     ],

     // Every button must be credited. `sounds` lists button ids.
     credits: [
       { sounds: ["greenery"], title: "Pack name", url: "https://…", author: "Author", license: "CC0" },
       { sounds: ["wind"], title: "Wind loop", url: "https://…", author: "Author", license: "CC0" },
     ],
   };
   ```

4. Import it in `site/js/games.js` and add it to the `GAMES` array.
5. Run `npm run check`. It reports missing files, duplicate ids or shortcut keys, uncredited buttons, unused files, and game folders that aren't imported.

A button is faded out when one of its files is missing. Hover over it to see which file it expects.

### Sound tips

- Only use sounds whose license allows it. CC0 is the simplest. Free sources include [opengameart.org](https://opengameart.org) (filter by CC0), [kenney.nl](https://kenney.nl/assets) and [freesound.org](https://freesound.org).
- Peak-normalize everything to around −1 dB so buttons play at similar volumes.
- One-shots and long music tracks: MP3 at 128 kbps is plenty.
- **Short ambient loops** (a few seconds, like an engine idle): use **WAV**. MP3 adds a few milliseconds of silence at each end, which you hear as a click every time a short loop repeats.
- **Replacing a sound:** sounds are cached on players' devices for offline use, so give the new file a **new name** (e.g. `horn-2.mp3`). A file with the same name isn't downloaded again.

## Publishing on GitHub Pages

The workflow in `.github/workflows/deploy.yml` runs `npm run check` on every push and pull request. On pushes to `master` (or when started manually from the Actions tab), it then publishes the `site/` folder to GitHub Pages.

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Notes

- **iPhone/iPad:** if the ring/silent switch is set to silent, you won't hear any sound.
- **Offline use:** each game downloads all of its sounds the first time it's opened. The status line under the top bar shows "✓ Ready to play offline" when it's done.
- **File sizes:** GitHub Pages allows up to 1 GB per site.

## License

The code is under the [MIT License](LICENSE). The audio files keep their own licenses (all CC0 today), listed on the credits page and in each game's `game.js`.

This is an unofficial, fan-made tool, not affiliated with or endorsed by any of the publishers. Game names are trademarks of their respective owners.
