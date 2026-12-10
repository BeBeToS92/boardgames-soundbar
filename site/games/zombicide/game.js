// Zombicide: Black Plague — see README "Adding a game" for the format.

export default {
  id: "zombicide",
  name: "Zombicide: Black Plague",
  tagline: "Medieval zombie survival",
  emoji: "🧟",
  color: "#c0392b",
  players: "1–6",
  playtime: "60–180 min",
  trademark: "Zombicide is a trademark of CMON.",

  sections: [
    {
      title: "Zombies",
      sounds: [
        { id: "walker", label: "Walker", icon: "🧟", key: "1", files: ["walker-1.mp3", "walker-2.mp3", "walker-3.mp3", "walker-4.mp3", "walker-5.mp3", "walker-6.mp3"] },
        { id: "runner", label: "Runner", icon: "🏃", key: "2", files: ["runner-1.mp3", "runner-2.mp3", "runner-3.mp3"] },
        { id: "fatty", label: "Fatty", icon: "🐗", key: "3", files: ["fatty-1.mp3", "fatty-2.mp3", "fatty-3.mp3", "fatty-4.mp3"] },
        { id: "abomination", label: "Abomination", icon: "👹", key: "4", files: ["abomination-1.mp3", "abomination-2.mp3", "abomination-3.mp3"] },
        { id: "necromancer", label: "Necromancer", icon: "💀", key: "5", files: ["necromancer.mp3"] },
      ],
    },
    {
      title: "Combat",
      sounds: [
        { id: "sword", label: "Sword", icon: "🗡️", key: "q", files: ["sword-1.mp3", "sword-2.mp3", "sword-3.mp3"] },
        { id: "axe", label: "Axe", icon: "🪓", key: "w", files: ["axe-1.mp3", "axe-2.mp3"] },
        { id: "bow", label: "Bow", icon: "🏹", key: "e", files: ["bow-1.mp3", "bow-2.mp3"] },
        { id: "crossbow", label: "Crossbow", icon: "🎯", key: "r", files: ["crossbow-1.mp3", "crossbow-2.mp3"] },
        { id: "spell", label: "Spell", icon: "✨", key: "t", files: ["spell-1.mp3", "spell-2.mp3"] },
        { id: "fire", label: "Dragon Fire", icon: "🔥", key: "y", files: ["fire-1.mp3", "fire-2.mp3", "fire-3.mp3"] },
        { id: "miss", label: "Miss", icon: "💨", key: "u", files: ["miss-1.mp3", "miss-2.mp3"] },
      ],
    },
    {
      title: "Game Events",
      sounds: [
        { id: "door", label: "Open Door", icon: "🚪", key: "a", files: ["door-1.mp3", "door-2.mp3"] },
        { id: "spawn", label: "Spawn", icon: "⚠️", key: "s", files: ["spawn.mp3"] },
        { id: "noise", label: "Noise", icon: "📢", key: "d", files: ["noise.mp3"] },
        { id: "objective", label: "Objective", icon: "⭐", key: "f", files: ["objective.mp3"] },
        { id: "levelup", label: "Level Up", icon: "⬆️", key: "g", files: ["levelup.mp3"] },
        { id: "wound", label: "Wounded", icon: "🩸", key: "h", files: ["wound-1.mp3", "wound-2.mp3", "wound-3.mp3"] },
        { id: "death", label: "Survivor Dies", icon: "⚰️", key: "j", files: ["death.mp3"] },
        { id: "victory", label: "Victory", icon: "🏆", key: "k", files: ["victory.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "music", label: "Music", icon: "🎵", key: "z", files: ["music.mp3"] },
        { id: "battle", label: "Battle", icon: "⚔️", key: "b", files: ["battle.mp3"] },
        { id: "rain", label: "Rain", icon: "🌧️", key: "x", files: ["rain.mp3"] },
        { id: "crypt", label: "Crypt", icon: "🕯️", key: "c", files: ["crypt.mp3"] },
        { id: "village", label: "Village", icon: "🏚️", key: "v", files: ["village.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["walker", "runner", "spawn"], title: "Zombies Sound Pack", url: "https://opengameart.org/content/zombies-sound-pack", author: "artisticdude", license: "CC0" },
    { sounds: ["walker"], title: "Zomby SFX pack", url: "https://opengameart.org/content/zomby-sfx-pack", author: "saturn91", license: "CC0" },
    { sounds: ["runner", "fatty", "abomination", "wound", "death", "spawn"], title: "80 CC0 creature SFX", url: "https://opengameart.org/content/80-cc0-creature-sfx", author: "rubberduck", license: "CC0" },
    { sounds: ["abomination", "sword", "spell", "fire", "wound", "death"], title: "80 CC0 RPG SFX", url: "https://opengameart.org/content/80-cc0-rpg-sfx", author: "rubberduck", license: "CC0" },
    { sounds: ["necromancer"], title: "Evil Laugh", url: "https://opengameart.org/content/evil-laugh", author: "AntumDeluge", license: "CC0" },
    { sounds: ["sword", "axe", "bow", "crossbow", "miss"], title: "Swish - bamboo stick weapon swhoshes", url: "https://opengameart.org/content/swish-bamboo-stick-weapon-swhoshes", author: "qubodup", license: "CC0" },
    { sounds: ["sword", "axe", "crossbow", "door"], title: "RPG Audio", url: "https://kenney.nl/assets/rpg-audio", author: "Kenney", license: "CC0" },
    { sounds: ["axe", "noise"], title: "Impact Sounds", url: "https://kenney.nl/assets/impact-sounds", author: "Kenney", license: "CC0" },
    { sounds: ["objective", "levelup"], title: "Music Jingles", url: "https://kenney.nl/assets/music-jingles", author: "Kenney", license: "CC0" },
    { sounds: ["victory"], title: "Medieval: Victory Theme", url: "https://opengameart.org/content/medieval-victory-theme", author: "RandomMind", license: "CC0" },
    { sounds: ["battle"], title: "Medieval: Battle", url: "https://opengameart.org/content/medieval-battle", author: "RandomMind", license: "CC0" },
    { sounds: ["music"], title: "Dark Shrine Loop", url: "https://opengameart.org/content/dark-shrine-loop", author: "qubodup, yd", license: "CC0" },
    { sounds: ["rain"], title: "Rain (loopable)", url: "https://opengameart.org/content/rain-loopable", author: "Ylmir", license: "CC0" },
    { sounds: ["crypt"], title: "Loopable Dungeon Ambience", url: "https://opengameart.org/content/loopable-dungeon-ambience", author: "JaggedStone", license: "CC0" },
    { sounds: ["village"], title: "Village Ruins", url: "https://opengameart.org/content/village-ruins", author: "isaiah658", license: "CC0" },
  ],
};
