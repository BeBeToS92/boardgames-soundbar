// Galaxy Trucker — see README "Adding a game" for the format.

const OGA = "https://opengameart.org/content/";

export default {
  id: "galaxy-trucker",
  name: "Galaxy Trucker",
  tagline: "Build a junk spaceship, then fly it",
  emoji: "🚀",
  color: "#1c9ad6",
  players: "2–4",
  playtime: "60 min",
  trademark: "Galaxy Trucker is a trademark of Czech Games Edition.",

  sections: [
    {
      title: "Building",
      sounds: [
        { id: "grab-tile", label: "Grab Tile", icon: "✋", key: "1", files: ["grab-tile-1.mp3", "grab-tile-2.mp3", "grab-tile-3.mp3"] },
        { id: "weld", label: "Weld Component", icon: "🔧", key: "2", files: ["weld-1.mp3", "weld-2.mp3", "weld-3.mp3"] },
        { id: "ship-done", label: "Ship Done!", icon: "🛎️", key: "3", files: ["ship-done.mp3"] },
      ],
    },
    {
      title: "Flight",
      sounds: [
        { id: "engines", label: "Engines", icon: "🔥", key: "q", files: ["engines-1.mp3", "engines-2.mp3"] },
        { id: "laser", label: "Cannons", icon: "🔫", key: "w", files: ["laser-1.mp3", "laser-2.mp3", "laser-3.mp3"] },
        { id: "shields", label: "Shields", icon: "🛡️", key: "e", files: ["shields-1.mp3", "shields-2.mp3", "shields-3.mp3"] },
        { id: "small-meteor", label: "Small Meteor", icon: "☄️", key: "r", files: ["small-meteor-1.mp3", "small-meteor-2.mp3", "small-meteor-3.mp3"] },
        { id: "big-meteor", label: "Big Meteor", icon: "🌑", key: "t", files: ["big-meteor.mp3"] },
        { id: "component-lost", label: "Component Lost", icon: "💥", key: "y", files: ["component-lost-1.mp3", "component-lost-2.mp3", "component-lost-3.mp3"] },
      ],
    },
    {
      title: "Encounters",
      sounds: [
        { id: "pirates", label: "Pirates!", icon: "🏴‍☠️", key: "a", files: ["pirates.mp3"] },
        { id: "combat", label: "Combat Zone", icon: "⚔️", key: "s", files: ["combat-1.mp3", "combat-2.mp3"] },
        { id: "cargo", label: "Load Cargo", icon: "📦", key: "d", files: ["cargo-1.mp3", "cargo-2.mp3"] },
        { id: "stardust", label: "Stardust", icon: "✨", key: "f", files: ["stardust.mp3"] },
        { id: "credits", label: "Cosmic Credits", icon: "💰", key: "g", files: ["credits-1.mp3", "credits-2.mp3", "credits-3.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "engine-hum", label: "Engine Hum", icon: "🛸", key: "z", files: ["engine-hum.wav"] },
        { id: "deep-space", label: "Deep Space", icon: "🌌", key: "x", files: ["deep-space.mp3"] },
        { id: "dead-ship", label: "Derelict Ship", icon: "🛰️", key: "c", files: ["dead-ship.mp3"] },
        { id: "observing-the-star", label: "Star Gazing", icon: "⭐", key: "v", files: ["observing-the-star.mp3"] },
        { id: "red-alert", label: "Red Alert", icon: "🚨", key: "b", files: ["red-alert.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["grab-tile", "weld", "cargo"], title: "100 CC0 metal and wood SFX", url: `${OGA}100-cc0-metal-and-wood-sfx`, author: "rubberduck", license: "CC0" },
    { sounds: ["ship-done"], title: "100 CC0 SFX", url: `${OGA}100-cc0-sfx`, author: "rubberduck", license: "CC0" },
    { sounds: ["engines"], title: "Boost or Launch or Thruster Sound Effect", url: `${OGA}boost-or-launch-or-thruster-sound-effect`, author: "EZduzziteh", license: "CC0" },
    { sounds: ["engines"], title: "Rocket Engine", url: `${OGA}rocket-engine`, author: "theMinesAreShakin", license: "CC0" },
    { sounds: ["laser", "small-meteor", "stardust"], title: "63 Digital sound effects", url: `${OGA}63-digital-sound-effects-lasers-phasers-space-etc`, author: "Kenney", license: "CC0" },
    { sounds: ["shields"], title: "Space Ship Shield Sounds", url: `${OGA}space-ship-shield-sounds`, author: "bart", license: "CC0" },
    { sounds: ["big-meteor"], title: "Chunky Explosion", url: `${OGA}chunky-explosion`, author: "Joth", license: "CC0" },
    { sounds: ["component-lost"], title: "Explosion", url: `${OGA}explosion-0`, author: "TinyWorlds", license: "CC0" },
    { sounds: ["component-lost", "combat"], title: "50 CC0 Sci-Fi SFX", url: `${OGA}50-cc0-sci-fi-sfx`, author: "rubberduck", license: "CC0" },
    { sounds: ["pirates"], title: "Alarm", url: `${OGA}alarm-2`, author: "Frenchyboy", license: "CC0" },
    { sounds: ["credits"], title: "12 Coin Sound Effects", url: `${OGA}12-coin-sound-effects`, author: "StarNinjas", license: "CC0" },
    { sounds: ["engine-hum"], title: "Thruster", url: `${OGA}thruster`, author: "EZduzziteh", license: "CC0" },
    { sounds: ["deep-space"], title: "Floating in Space", url: `${OGA}floating-in-space`, author: "Umplix", license: "CC0" },
    { sounds: ["dead-ship"], title: "Background space track", url: `${OGA}background-space-track`, author: "yd", license: "CC0" },
    { sounds: ["observing-the-star"], title: "Another space background track", url: `${OGA}another-space-background-track`, author: "yd", license: "CC0" },
    { sounds: ["red-alert"], title: "Dark Sci-Fi Audio Pack", url: `${OGA}dark-sci-fi-audio-pack`, author: "SRG774", license: "CC0" },
  ],
};
