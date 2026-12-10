// Unlock! — see README "Adding a game" for the format.

const OGA = "https://opengameart.org/content/";

export default {
  id: "unlock",
  name: "Unlock!",
  tagline: "Escape room in a box of cards",
  emoji: "🔓",
  color: "#e0a100",
  players: "1–6",
  playtime: "60 min",
  trademark: "Unlock! is a trademark of Space Cowboys.",

  sections: [
    {
      title: "Cards",
      sounds: [
        { id: "reveal", label: "Reveal Card", icon: "🃏", key: "1", files: ["reveal-1.mp3", "reveal-2.mp3", "reveal-3.mp3"] },
        { id: "search", label: "Search", icon: "🔍", key: "2", files: ["search-1.mp3", "search-2.mp3", "search-3.mp3"] },
        { id: "combine", label: "Combine", icon: "🔗", key: "3", files: ["combine-1.mp3", "combine-2.mp3"] },
      ],
    },
    {
      title: "Codes & Machines",
      sounds: [
        { id: "correct-code", label: "Correct Code", icon: "✅", key: "q", files: ["correct-code.mp3"] },
        { id: "wrong-code", label: "Wrong Code", icon: "❌", key: "w", files: ["wrong-code.mp3"] },
        { id: "penalty", label: "Penalty", icon: "⏬", key: "e", files: ["penalty-1.mp3", "penalty-2.mp3"] },
        { id: "hint", label: "Hint", icon: "💡", key: "r", files: ["hint.mp3"] },
        { id: "machine", label: "Machine", icon: "⚙️", key: "t", files: ["machine.mp3"] },
      ],
    },
    {
      title: "Doors",
      sounds: [
        { id: "locked", label: "Locked", icon: "🔒", key: "a", files: ["locked.mp3"] },
        { id: "door-open", label: "Door Opens", icon: "🚪", key: "s", files: ["door-open.mp3"] },
      ],
    },
    {
      title: "Time",
      sounds: [
        { id: "ten-minutes", label: "10 Minutes Left", icon: "⏳", key: "f", files: ["ten-minutes.mp3"] },
        { id: "times-up", label: "Time's Up", icon: "⏰", key: "g", files: ["times-up.mp3"] },
        { id: "escaped", label: "Escaped!", icon: "🎉", key: "h", files: ["escaped.mp3"] },
      ],
    },
    {
      title: "Ambient",
      loop: true,
      sounds: [
        { id: "ticking-clock", label: "Ticking Clock", icon: "⏱️", key: "z", files: ["ticking-clock.wav"] },
        { id: "heartbeat", label: "Heartbeat", icon: "💓", key: "x", files: ["heartbeat.wav"] },
        { id: "investigation", label: "Investigation", icon: "🕵️", key: "c", files: ["investigation.mp3"] },
        { id: "mystery", label: "Mystery", icon: "🌀", key: "v", files: ["mystery.mp3"] },
      ],
    },
  ],

  credits: [
    { sounds: ["reveal"], title: "Casino Audio (54 casino sound effects)", url: `${OGA}54-casino-sound-effects-cards-dice-chips`, author: "Kenney", license: "CC0" },
    { sounds: ["search", "combine"], title: "50 RPG sound effects", url: `${OGA}50-rpg-sound-effects`, author: "Kenney", license: "CC0" },
    { sounds: ["penalty", "hint"], title: "63 Digital sound effects", url: `${OGA}63-digital-sound-effects-lasers-phasers-space-etc`, author: "Kenney", license: "CC0" },
    { sounds: ["correct-code", "locked", "door-open"], title: "Door Lock Sounds", url: `${OGA}door-lock-sounds`, author: "Cough-E", license: "CC0" },
    { sounds: ["wrong-code"], title: "Error", url: `${OGA}error`, author: "EZduzziteh", license: "CC0" },
    { sounds: ["machine"], title: "Lockpicking Sound", url: `${OGA}lockpicking-sound`, author: "Tegurd", license: "CC0" },
    { sounds: ["ten-minutes"], title: "Short alarm", url: `${OGA}short-alarm`, author: "yd", license: "CC0" },
    { sounds: ["times-up"], title: "Time runs out", url: `${OGA}time-runs-out`, author: "Alip", license: "CC0" },
    { sounds: ["escaped"], title: "Achievement", url: `${OGA}achievement`, author: "mdkieran", license: "CC0" },
    { sounds: ["ticking-clock"], title: "Ticking clock", url: `${OGA}ticking-clock`, author: "bart", license: "CC0" },
    { sounds: ["heartbeat"], title: "Heartbeat sounds", url: `${OGA}heartbeat-sounds`, author: "bart", license: "CC0" },
    { sounds: ["investigation"], title: "Investigation", url: `${OGA}investigation`, author: "wipics", license: "CC0" },
    { sounds: ["mystery"], title: "Investigation", url: `${OGA}investigation-0`, author: "Umplix", license: "CC0" },
  ],
};
