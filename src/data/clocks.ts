// Demo data for the clocks gallery section (src/components): the copy, lists and numbers its variants show.

export const H = 3600000;

export const presets = [
  {
    id: "launch",
    label: "Product launch",
    icon: "rocket",
    after: 3 * 24 * H + 4.2 * H,
    span: 7 * 24 * H,
  },
  {
    id: "sale",
    label: "Flash sale ends",
    icon: "tag",
    after: 2.24 * H,
    span: 6 * H,
  },
  {
    id: "year",
    label: "New Year",
    icon: "party",
    after: -1,
    span: 365 * 24 * H,
  },
  {
    id: "ten",
    label: "Ten seconds",
    icon: "timer",
    after: 10000,
    span: 10000,
  },
];

// seven segments a–g per digit
export const SEG = [
  "abcdef",
  "bc",
  "abdeg",
  "abcdg",
  "bcfg",
  "acdfg",
  "acdefg",
  "abc",
  "abcdefg",
  "abcdfg",
];

export const segs = [
  { k: "a", x: 4, y: 0, w: 22, h: 4 },
  { k: "b", x: 26, y: 4, w: 4, h: 22 },
  { k: "c", x: 26, y: 30, w: 4, h: 22 },
  { k: "d", x: 4, y: 52, w: 22, h: 4 },
  { k: "e", x: 0, y: 30, w: 4, h: 22 },
  { k: "f", x: 0, y: 4, w: 4, h: 22 },
  { k: "g", x: 4, y: 26, w: 22, h: 4 },
];

// word clock, to the nearest five minutes
export const W = [
  "twelve",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
];

// BCD: each of 6 digits as 4 bits (8,4,2,1); first digits never need all four
export const bits = [8, 4, 2, 1];

export const maxBits = [2, 4, 3, 4, 3, 4];

export const arabic = [
  "12",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
];

export const roman = [
  "XII",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
];

export const C = 2 * Math.PI * 88;

export const looks: {
  id: "station" | "numerals" | "roman" | "minimal" | "dots";
  label: string;
  note: string;
}[] = [
  {
    id: "station",
    label: "Station",
    note: "Bars, no numerals, a red disc on the seconds: readable across a platform.",
  },
  {
    id: "numerals",
    label: "Numerals",
    note: "Every hour written out: easiest for anyone still learning to read a dial.",
  },
  {
    id: "roman",
    label: "Roman",
    note: "Classic and formal; IV is written IV here, many dials use IIII.",
  },
  {
    id: "minimal",
    label: "Minimal",
    note: "Longer marks at 12, 3, 6 and 9 carry the reading; the rest is quiet.",
  },
  {
    id: "dots",
    label: "Dots",
    note: "Soft, friendly; works small, as a widget or a watch face.",
  },
];

// ── variants added for the 20-variant pass ─────────────────────────────────────────────────────────────

export const days = ["S", "M", "T", "W", "T", "F", "S"];
export const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** alarm: the fixed "now" the list counts from (Thursday 22:48), minutes since Sunday 00:00. */
export const alarmNow = 4 * 1440 + 22 * 60 + 48;
export const alarms = [
  { id: 1, h: 6, m: 30, label: "Gym", days: [1, 3, 5], on: true },
  { id: 2, h: 7, m: 15, label: "Work", days: [1, 2, 3, 4, 5], on: true },
  { id: 3, h: 9, m: 0, label: "Weekend", days: [0, 6], on: false },
  { id: 4, h: 14, m: 0, label: "Pick up Mira", days: [3], on: true },
];

/** sleep: bedtime and wake as minutes after midnight; the goal in minutes. */
export const sleepStart = { bed: 23 * 60 + 30, wake: 7 * 60, goal: 8 * 60 };

export const chessControls = [
  { id: "1+0", label: "Bullet", base: 60, inc: 0 },
  { id: "3+2", label: "Blitz", base: 180, inc: 2 },
  { id: "10+5", label: "Rapid", base: 600, inc: 5 },
];

export const intervalStart = { work: 40, rest: 20, rounds: 8, warm: 60 };

/** relative: a feed of events, minutes before the demo's fixed now. */
export const feed = [
  { who: "Lena Okafor", what: "merged #482 into main", ago: 0.4 },
  { who: "Tomás Rivera", what: "commented on Billing v2", ago: 7 },
  { who: "Priya Nair", what: "closed 3 issues", ago: 58 },
  { who: "Jonas Weber", what: "deployed to production", ago: 60 * 5 + 12 },
  { who: "Aisha Bello", what: "opened Dark mode tokens", ago: 60 * 26 },
  { who: "Kenji Mori", what: "created the Q3 roadmap", ago: 60 * 24 * 9 },
  { who: "Lena Okafor", what: "joined the workspace", ago: 60 * 24 * 410 },
];
export const timeFormats = [
  { id: "relative", label: "Relative" },
  { id: "smart", label: "Smart" },
  { id: "absolute", label: "Absolute" },
] as const;

/** daylight: sunrise, sunset, civil dawn/dusk in minutes after local midnight (mid-March). */
export const sunCities = [
  {
    id: "oslo",
    name: "Oslo",
    dawn: 5 * 60 + 58,
    rise: 6 * 60 + 41,
    set: 18 * 60 + 18,
    dusk: 19 * 60 + 1,
  },
  {
    id: "lagos",
    name: "Lagos",
    dawn: 6 * 60 + 33,
    rise: 6 * 60 + 55,
    set: 19 * 60 + 2,
    dusk: 19 * 60 + 24,
  },
  {
    id: "quito",
    name: "Quito",
    dawn: 5 * 60 + 52,
    rise: 6 * 60 + 13,
    set: 18 * 60 + 19,
    dusk: 18 * 60 + 40,
  },
  {
    id: "reykjavik",
    name: "Reykjavík",
    dawn: 7 * 60 + 2,
    rise: 7 * 60 + 52,
    set: 19 * 60 + 23,
    dusk: 20 * 60 + 13,
  },
];

export const kitchenPresets = [
  { label: "Eggs", min: 7 },
  { label: "Pasta", min: 9 },
  { label: "Rice", min: 18 },
  { label: "Tea", min: 4 },
  { label: "Roast", min: 55 },
];

/** business hours: open/close minutes per day, Sunday first; null = closed. */
export const shopHours: ([number, number] | null)[] = [
  null,
  [8 * 60, 18 * 60],
  [8 * 60, 18 * 60],
  [8 * 60, 18 * 60],
  [8 * 60, 20 * 60],
  [8 * 60, 20 * 60],
  [9 * 60, 15 * 60],
];
export const shop = {
  name: "Kettle & Crumb",
  note: "Kitchen closes 30 min before the doors.",
  holiday: "Fri 3 Apr (Good Friday): 10:00–14:00",
};

/** agenda: the day's events in minutes after midnight; the demo's now starts at 10:48. */
export const agendaNow = 10 * 60 + 48;
export const agenda = [
  {
    title: "Stand-up",
    start: 9 * 60 + 30,
    end: 9 * 60 + 45,
    where: "Room Fjord",
  },
  { title: "Design review", start: 11 * 60, end: 12 * 60, where: "Video call" },
  {
    title: "Lunch with Kenji",
    start: 12 * 60 + 30,
    end: 13 * 60 + 30,
    where: "Noodle bar",
  },
  {
    title: "Billing v2 sync",
    start: 14 * 60,
    end: 14 * 60 + 30,
    where: "Video call",
  },
  { title: "Focus block", start: 15 * 60, end: 17 * 60, where: "" },
];

export const session = { warnAt: 60, idleMin: 14 };

export const breaths = [
  {
    id: "box",
    label: "Box 4-4-4-4",
    steps: [
      ["In", 4],
      ["Hold", 4],
      ["Out", 4],
      ["Hold", 4],
    ],
  },
  {
    id: "478",
    label: "4-7-8",
    steps: [
      ["In", 4],
      ["Hold", 7],
      ["Out", 8],
    ],
  },
  {
    id: "coherent",
    label: "Coherent 5-5",
    steps: [
      ["In", 5],
      ["Out", 5],
    ],
  },
] as { id: string; label: string; steps: [string, number][] }[];
