// Heat: Pedal to the Metal — see README "Adding a game" for the format.

export default {
  id: "heat",
  name: "Heat: Pedal to the Metal",
  tagline: "1960s motorsport racing",
  emoji: "🏎️",
  color: "#e8590c",
  players: "1–6",
  playtime: "30–60 min",
  trademark: "Heat: Pedal to the Metal is a trademark of Days of Wonder.",

  sections: [
    {
      title: "Race Start",
      sounds: [
        { id: "engine-start", label: "Engine Start", icon: "🔑", key: "1", files: ["engine-start-1.mp3", "engine-start-2.mp3", "engine-start-3.mp3"] },
        { id: "lights-out", label: "Lights Out", icon: "🚦", key: "2", files: ["lights-out.mp3"] },
        { id: "race-start", label: "3, 2, 1, Go!", icon: "📣", key: "3", files: ["race-start.mp3"] },
      ],
    },
    {
      title: "On Track",
      sounds: [
        { id: "accelerate", label: "Accelerate", icon: "💨", key: "q", files: ["accelerate-1.mp3", "accelerate-2.mp3"] },
        { id: "boost", label: "Boost", icon: "🚀", key: "w", files: ["boost.mp3"] },
        { id: "slipstream", label: "Slipstream", icon: "🌬️", key: "e", files: ["slipstream.mp3"] },
        { id: "overtake", label: "Overtake", icon: "📯", key: "r", files: ["horn.mp3"] },
      ],
    },
    {
      title: "Trouble",
      sounds: [
        { id: "heat", label: "Heat", icon: "🔥", key: "a", files: ["heat-1.mp3", "heat-2.mp3", "heat-3.mp3"] },
        { id: "spin-out", label: "Spin Out", icon: "🌀", key: "s", files: ["spin-out.mp3"] },
        { id: "crash", label: "Crash", icon: "💥", key: "d", files: ["crash.mp3"] },
      ],
    },
    {
      title: "Finish",
      sounds: [
        { id: "final-lap", label: "Final Lap", icon: "🔔", key: "f", files: ["final-lap.mp3"] },
        { id: "finish", label: "Chequered Flag", icon: "🏁", key: "g", files: ["finish.mp3"] },
        { id: "podium", label: "Podium", icon: "🏆", key: "h", files: ["podium.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "engine-idle", label: "Engine Idle", icon: "🚗", key: "z", files: ["engine-idle.wav"] },
        { id: "race-engines", label: "Race Engines", icon: "🏎️", key: "x", files: ["race-engines.wav"] },
        { id: "crowd", label: "Crowd", icon: "👥", key: "c", files: ["crowd.mp3"] },
        { id: "applause", label: "Applause", icon: "👏", key: "v", files: ["applause.mp3"] },
        { id: "rain", label: "Rain", icon: "🌧️", key: "b", files: ["rain.mp3"] },
        { id: "music", label: "Race Music", icon: "🎵", key: "n", files: ["music.mp3"] },
        { id: "music-climax", label: "Final Laps Music", icon: "🎶", key: "m", files: ["music-climax.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["engine-start", "accelerate", "overtake", "engine-idle"], title: "Car Sound Effects Pack (Low Quality)", url: "https://opengameart.org/content/car-sound-effects-pack-low-quality", author: "GGBotNet", license: "CC0" },
    { sounds: ["engine-start"], title: "Car engine start 01", url: "https://opengameart.org/content/car-engine-start-01", author: "looneybits", license: "CC0" },
    { sounds: ["engine-start"], title: "Car engine Start Up 02", url: "https://opengameart.org/content/car-engine-start-up-02", author: "looneybits", license: "CC0" },
    { sounds: ["lights-out"], title: "Race Start Countdown", url: "https://opengameart.org/content/race-start-countdown", author: "kheetor", license: "CC0" },
    { sounds: ["race-start"], title: "game voice", url: "https://opengameart.org/content/game-voice", author: "Tim Rockk", license: "CC0" },
    { sounds: ["boost"], title: "Air whoosh", url: "https://opengameart.org/content/air-whoosh", author: "pyranostudios", license: "CC0" },
    { sounds: ["slipstream"], title: "wind whoosh loop", url: "https://opengameart.org/content/wind-whoosh-loop", author: "SketchMan3", license: "CC0" },
    { sounds: ["heat"], title: "Steam release sounds", url: "https://opengameart.org/content/steam-release-sounds", author: "bart", license: "CC0" },
    { sounds: ["spin-out"], title: "Spin", url: "https://opengameart.org/content/spin", author: "Rocha57", license: "CC0" },
    { sounds: ["crash"], title: "Crash Collision", url: "https://opengameart.org/content/crash-collision", author: "qubodup", license: "CC0" },
    { sounds: ["final-lap"], title: "100 CC0 SFX", url: "https://opengameart.org/content/100-cc0-sfx", author: "rubberduck", license: "CC0" },
    { sounds: ["finish", "applause"], title: "Applause in a large hall or church", url: "https://opengameart.org/content/applause-in-a-large-hall-or-church", author: "eXpl0it3r", license: "CC0" },
    { sounds: ["podium"], title: "And the winner is", url: "https://opengameart.org/content/and-the-winner-is", author: "congusbongus", license: "CC0" },
    { sounds: ["race-engines"], title: "racing car engine sound loops", url: "https://opengameart.org/content/racing-car-engine-sound-loops", author: "domasx2", license: "CC0" },
    { sounds: ["crowd"], title: "Crowd Shouting/Speaking Ambience", url: "https://opengameart.org/content/crowd-shoutingspeaking-ambience", author: "StarNinjas", license: "CC0" },
    { sounds: ["rain"], title: "Rain (loopable)", url: "https://opengameart.org/content/rain-loopable", author: "Ylmir", license: "CC0" },
    { sounds: ["music"], title: "Hot Roadway", url: "https://opengameart.org/content/hot-roadway", author: "MintoDog", license: "CC0" },
    { sounds: ["music-climax"], title: "Fever Stadium", url: "https://opengameart.org/content/fever-stadium", author: "MintoDog", license: "CC0" },
  ],
};
