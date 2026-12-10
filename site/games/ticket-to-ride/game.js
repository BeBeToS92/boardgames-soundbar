// Ticket to Ride — see README "Adding a game" for the format.

export default {
  id: "ticket-to-ride",
  name: "Ticket to Ride",
  tagline: "Cross-country train adventure",
  emoji: "🚂",
  color: "#1f6fb2",
  players: "2–5",
  playtime: "30–60 min",
  trademark: "Ticket to Ride is a trademark of Days of Wonder.",

  sections: [
    {
      title: "Train Cards",
      sounds: [
        { id: "draw", label: "Draw Card", icon: "🃏", key: "1", files: ["draw-1.mp3", "draw-2.mp3", "draw-3.mp3", "draw-4.mp3"] },
        { id: "locomotive", label: "Locomotive", icon: "🌈", key: "2", files: ["locomotive-1.mp3", "locomotive-2.mp3"] },
        { id: "shuffle", label: "Shuffle", icon: "🔀", key: "3", files: ["shuffle-1.mp3", "shuffle-2.mp3"] },
      ],
    },
    {
      title: "Routes",
      sounds: [
        { id: "claim", label: "Claim Route", icon: "🛤️", key: "q", files: ["claim-1.mp3", "claim-2.mp3"] },
        { id: "long-route", label: "Long Route", icon: "🚂", key: "w", files: ["long-route-1.mp3", "long-route-2.mp3"] },
        { id: "tunnel", label: "Tunnel", icon: "🕳️", key: "e", files: ["tunnel-1.mp3", "tunnel-2.mp3", "tunnel-3.mp3"] },
        { id: "station", label: "Station", icon: "🏠", key: "r", files: ["station.mp3"] },
      ],
    },
    {
      title: "Destination Tickets",
      sounds: [
        { id: "tickets", label: "Draw Tickets", icon: "🎫", key: "a", files: ["tickets-1.mp3", "tickets-2.mp3", "tickets-3.mp3"] },
        { id: "ticket-done", label: "Ticket Done", icon: "✅", key: "s", files: ["ticket-done.mp3"] },
        { id: "ticket-failed", label: "Ticket Failed", icon: "❌", key: "d", files: ["ticket-failed.mp3"] },
      ],
    },
    {
      title: "Endgame",
      sounds: [
        { id: "last-round", label: "Last Round", icon: "⏰", key: "f", files: ["last-round.mp3"] },
        { id: "longest-route", label: "Longest Route", icon: "🏅", key: "g", files: ["longest-route.mp3"] },
        { id: "victory", label: "Victory", icon: "🏆", key: "h", files: ["victory.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "saloon", label: "Saloon", icon: "🤠", key: "z", files: ["saloon.mp3"] },
        { id: "old-west", label: "Old West", icon: "🌵", key: "x", files: ["old-west.mp3"] },
        { id: "prairie", label: "Prairie", icon: "🐎", key: "c", files: ["prairie.mp3"] },
        { id: "steam-engine", label: "Steam Engine", icon: "♨️", key: "v", files: ["steam-engine.wav"] },
        { id: "station-crowd", label: "Station Crowd", icon: "👥", key: "b", files: ["station-crowd.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["draw", "locomotive", "shuffle"], title: "Casino Audio (54 casino sound effects)", url: "https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips", author: "Kenney", license: "CC0" },
    { sounds: ["shuffle"], title: "Playing Card Sounds", url: "https://opengameart.org/content/playing-card-sounds", author: "BMacZero", license: "CC0" },
    { sounds: ["claim", "steam-engine"], title: "Steamboat Engine Sound", url: "https://opengameart.org/content/steamboat-engine-sound", author: "Spring Spring", license: "CC0" },
    { sounds: ["long-route"], title: "Steam whistle", url: "https://opengameart.org/content/steam-whistle", author: "bart", license: "CC0" },
    { sounds: ["tunnel"], title: "Steam release sounds", url: "https://opengameart.org/content/steam-release-sounds", author: "bart", license: "CC0" },
    { sounds: ["station", "last-round"], title: "100 CC0 SFX", url: "https://opengameart.org/content/100-cc0-sfx", author: "rubberduck", license: "CC0" },
    { sounds: ["tickets"], title: "Opening and Closing a Map Sounds", url: "https://opengameart.org/content/opening-and-closing-a-map-sounds", author: "Spring Spring", license: "CC0" },
    { sounds: ["tickets"], title: "10 Book Page Flips", url: "https://opengameart.org/content/10-book-page-flips", author: "StarNinjas", license: "CC0" },
    { sounds: ["ticket-done"], title: "Correct Bell", url: "https://opengameart.org/content/correct-bell", author: "Fupi", license: "CC0" },
    { sounds: ["ticket-failed"], title: "Game Over Sad Short Music Clips", url: "https://opengameart.org/content/game-over-sad-short-music-clips", author: "Robin Lamb", license: "CC0" },
    { sounds: ["longest-route"], title: "Classic fanfare lick", url: "https://opengameart.org/content/classic-fanfare-lick", author: "fvcalderan", license: "CC0" },
    { sounds: ["victory"], title: "Just a random fanfare", url: "https://opengameart.org/content/just-a-random-fanfare", author: "Spring Spring", license: "CC0" },
    { sounds: ["saloon"], title: "Miniature Saloon", url: "https://opengameart.org/content/miniature-saloon", author: "Zane Little Music", license: "CC0" },
    { sounds: ["old-west"], title: "Old West Style", url: "https://opengameart.org/content/old-west-style", author: "Tozan", license: "CC0" },
    { sounds: ["prairie"], title: "Lasso Lady (seamless loop)", url: "https://opengameart.org/content/lasso-lady-seamless-loop", author: "congusbongus", license: "CC0" },
    { sounds: ["station-crowd"], title: "Crowd Shouting/Speaking Ambience", url: "https://opengameart.org/content/crowd-shoutingspeaking-ambience", author: "StarNinjas", license: "CC0" },
  ],
};
