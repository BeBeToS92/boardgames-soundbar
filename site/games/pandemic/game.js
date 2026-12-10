// Pandemic — see README "Adding a game" for the format.

const OGA = "https://opengameart.org/content/";

export default {
  id: "pandemic",
  name: "Pandemic",
  tagline: "Cooperate to cure four diseases",
  emoji: "🦠",
  color: "#2a9d8f",
  players: "2–4",
  playtime: "45 min",
  trademark: "Pandemic is a trademark of Z-Man Games.",

  sections: [
    {
      title: "Actions",
      sounds: [
        { id: "drive", label: "Drive / Ferry", icon: "🚗", key: "1", files: ["drive.mp3"] },
        { id: "flight", label: "Flight", icon: "✈️", key: "2", files: ["flight.mp3"] },
        { id: "station", label: "Research Station", icon: "🏗️", key: "3", files: ["station-1.mp3", "station-2.mp3", "station-3.mp3"] },
        { id: "treat", label: "Treat Disease", icon: "💉", key: "4", files: ["treat.mp3"] },
        { id: "share", label: "Share Knowledge", icon: "🤝", key: "5", files: ["share-1.mp3", "share-2.mp3"] },
        { id: "cure", label: "Discover Cure", icon: "🧪", key: "6", files: ["cure-1.mp3", "cure-2.mp3", "cure-3.mp3"] },
      ],
    },
    {
      title: "Infection",
      sounds: [
        { id: "infect", label: "Infect City", icon: "🤒", key: "q", files: ["infect-1.mp3", "infect-2.mp3"] },
        { id: "epidemic", label: "Epidemic", icon: "☣️", key: "w", files: ["epidemic.mp3"] },
        { id: "outbreak", label: "Outbreak", icon: "💥", key: "e", files: ["outbreak.mp3"] },
        { id: "eradicated", label: "Eradicated", icon: "🌍", key: "r", files: ["eradicated.mp3"] },
      ],
    },
    {
      title: "Endgame",
      sounds: [
        { id: "victory", label: "Humanity Saved", icon: "🏆", key: "a", files: ["victory.mp3"] },
        { id: "defeat", label: "Defeat", icon: "💀", key: "s", files: ["defeat.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "heartbeat", label: "Heartbeat", icon: "💓", key: "z", files: ["heartbeat.wav"] },
        { id: "lab", label: "Lab", icon: "🧬", key: "x", files: ["lab.wav"] },
        { id: "sirens", label: "Sirens", icon: "🚨", key: "c", files: ["sirens.mp3"] },
        { id: "command-center", label: "Command Center", icon: "📡", key: "v", files: ["command-center.mp3"] },
        { id: "crisis", label: "Crisis Music", icon: "🎻", key: "b", files: ["crisis.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["drive", "lab"], title: "100 CC0 SFX #2", url: `${OGA}100-cc0-sfx-2`, author: "rubberduck", license: "CC0" },
    { sounds: ["flight"], title: "Air whoosh", url: `${OGA}air-whoosh`, author: "pyranostudios", license: "CC0" },
    { sounds: ["station"], title: "100 CC0 metal and wood SFX", url: `${OGA}100-cc0-metal-and-wood-sfx`, author: "rubberduck", license: "CC0" },
    { sounds: ["treat"], title: "Magic Words + Healing Sound Effect", url: `${OGA}magic-words-healing-sound-effect`, author: "Spring Spring", license: "CC0" },
    { sounds: ["share"], title: "Casino Audio (54 casino sound effects)", url: `${OGA}54-casino-sound-effects-cards-dice-chips`, author: "Kenney", license: "CC0" },
    { sounds: ["cure"], title: "Cure Magic", url: `${OGA}cure-magic`, author: "Someoneman", license: "CC0" },
    { sounds: ["infect"], title: "Old Man Cough", url: `${OGA}old-man-cough`, author: "AntumDeluge", license: "CC0" },
    { sounds: ["infect"], title: "Sick Noises", url: `${OGA}sick-noises`, author: "frosty ham", license: "CC0" },
    { sounds: ["epidemic", "sirens"], title: "Sirens and Alarm Noise", url: `${OGA}sirens-and-alarm-noise`, author: "aquinn", license: "CC0" },
    { sounds: ["outbreak"], title: "Bad thing happen.", url: `${OGA}bad-thing-happen`, author: "gonzalfj", license: "CC0" },
    { sounds: ["eradicated", "command-center"], title: "Dark Sci-Fi Audio Pack", url: `${OGA}dark-sci-fi-audio-pack`, author: "SRG774", license: "CC0" },
    { sounds: ["victory"], title: "Level Complete!", url: `${OGA}level-complete`, author: "Umplix", license: "CC0" },
    { sounds: ["defeat"], title: "Game Over Theme II", url: `${OGA}game-over-theme-ii`, author: "CleytonKauffman", license: "CC0" },
    { sounds: ["heartbeat"], title: "Heartbeat sounds", url: `${OGA}heartbeat-sounds`, author: "bart", license: "CC0" },
    { sounds: ["crisis"], title: "DRAMA DRAMA DRAMA", url: `${OGA}drama-drama-drama`, author: "Spring Spring", license: "CC0" },
  ],
};
