// Cluedo — see README "Adding a game" for the format.

const OGA = "https://opengameart.org/content/";

export default {
  id: "cluedo",
  name: "Cluedo",
  tagline: "Murder mystery in the mansion",
  emoji: "🕵️",
  color: "#9b2335",
  players: "2–6",
  playtime: "45 min",
  trademark: "Cluedo is a trademark of Hasbro.",

  sections: [
    {
      title: "Moving",
      sounds: [
        { id: "dice", label: "Roll Dice", icon: "🎲", key: "1", files: ["dice-1.mp3", "dice-2.mp3", "dice-3.mp3"] },
        { id: "enter-room", label: "Enter Room", icon: "🚪", key: "2", files: ["enter-room-1.mp3", "enter-room-2.mp3"] },
        { id: "secret-passage", label: "Secret Passage", icon: "🕳️", key: "3", files: ["secret-passage-1.mp3", "secret-passage-2.mp3", "secret-passage-3.mp3"] },
      ],
    },
    {
      title: "Deduction",
      sounds: [
        { id: "suggestion", label: "Suggestion", icon: "🤔", key: "q", files: ["suggestion.mp3"] },
        { id: "show-card", label: "Show Card", icon: "🃏", key: "w", files: ["show-card-1.mp3", "show-card-2.mp3"] },
        { id: "accusation", label: "Accusation", icon: "☝️", key: "e", files: ["accusation.mp3"] },
        { id: "solved", label: "Case Solved", icon: "🎉", key: "r", files: ["solved.mp3"] },
        { id: "wrong-accusation", label: "Wrong Accusation", icon: "❌", key: "t", files: ["wrong-accusation.mp3"] },
      ],
    },
    {
      title: "Murder Mystery",
      sounds: [
        { id: "scream", label: "Scream", icon: "😱", key: "a", files: ["scream-1.mp3", "scream-2.mp3"] },
        { id: "thunder", label: "Thunder", icon: "⚡", key: "s", files: ["thunder.mp3"] },
        { id: "weapon", label: "Weapon", icon: "🔪", key: "d", files: ["weapon-1.mp3", "weapon-2.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "storm", label: "Stormy Night", icon: "⛈️", key: "z", files: ["storm.mp3"] },
        { id: "fireplace", label: "Fireplace", icon: "🔥", key: "x", files: ["fireplace.mp3"] },
        { id: "clock", label: "Grandfather Clock", icon: "🕰️", key: "c", files: ["clock.wav"] },
        { id: "jazz", label: "Jazz", icon: "🎷", key: "v", files: ["jazz.mp3"] },
        { id: "detective", label: "Detective", icon: "🕵️", key: "b", files: ["detective.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["dice"], title: "Wooden dice on wooden table roll", url: `${OGA}wooden-dice-on-wodden-table-roll`, author: "Wuzzy", license: "CC0" },
    { sounds: ["enter-room", "secret-passage", "weapon"], title: "50 RPG sound effects", url: `${OGA}50-rpg-sound-effects`, author: "Kenney", license: "CC0" },
    { sounds: ["suggestion", "solved"], title: "85 Short music jingles", url: `${OGA}85-short-music-jingles`, author: "Kenney", license: "CC0" },
    { sounds: ["show-card"], title: "Casino Audio (54 casino sound effects)", url: `${OGA}54-casino-sound-effects-cards-dice-chips`, author: "Kenney", license: "CC0" },
    { sounds: ["accusation"], title: "DRAMA DRAMA DRAMA", url: `${OGA}drama-drama-drama`, author: "Spring Spring", license: "CC0" },
    { sounds: ["wrong-accusation"], title: "Game Over Sad Short Music Clips", url: `${OGA}game-over-sad-short-music-clips`, author: "Robin Lamb", license: "CC0" },
    { sounds: ["scream"], title: "Female Scream 1", url: `${OGA}female-scream-1`, author: "Nocturnal_Vanguard", license: "CC0" },
    { sounds: ["scream"], title: "Horror scream1", url: `${OGA}horror-scream1`, author: "Vinrax", license: "CC0" },
    { sounds: ["thunder"], title: "100 CC0 SFX #2", url: `${OGA}100-cc0-sfx-2`, author: "rubberduck", license: "CC0" },
    { sounds: ["storm"], title: "Rain + Long Thunder", url: `${OGA}rain-long-thunder`, author: "WuxiaScrub", license: "CC0" },
    { sounds: ["fireplace"], title: "Fireplace Sound loop", url: `${OGA}fireplace-sound-loop`, author: "PagDev", license: "CC0" },
    { sounds: ["clock"], title: "Ticking clock", url: `${OGA}ticking-clock`, author: "bart", license: "CC0" },
    { sounds: ["jazz"], title: "jazz (saxaphone)", url: `${OGA}jazz-saxaphone`, author: "Pro Sensory", license: "CC0" },
    { sounds: ["detective"], title: "Acid Detective", url: `${OGA}acid-detective`, author: "obscure music", license: "CC0" },
  ],
};
