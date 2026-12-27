// Demo data for the neumorphism gallery section (src/components/neu-*.tscl): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";

export type NeuIcon =
  | "lightbulb"
  | "fan"
  | "lock"
  | "speaker"
  | "coffee"
  | "blinds"
  | "sun"
  | "moon"
  | "film"
  | "house"
  | "wifi"
  | "bluetooth"
  | "bell"
  | "eye"
  | "shield"
  | "globe"
  | "battery"
  | "footprints"
  | "flame"
  | "route";

export const neuCaution =
  "When not to use it: dense apps, data entry and anything people scan quickly. Shadow-only edges vanish on poor screens, in sunlight and for low vision, so every control here also carries an icon, a colour or a word for its state.";

// 1. smart home
export interface Device {
  id: string;
  name: string;
  room: string;
  icon: NeuIcon;
  on: string;
  off: string;
}
export const devices: Device[] = [
  {
    id: "light",
    name: "Ceiling light",
    room: "Living room",
    icon: "lightbulb",
    on: "80% warm",
    off: "Off",
  },
  {
    id: "purifier",
    name: "Air purifier",
    room: "Bedroom",
    icon: "fan",
    on: "Auto, AQI 18",
    off: "Off",
  },
  {
    id: "lock",
    name: "Front door",
    room: "Hallway",
    icon: "lock",
    on: "Locked",
    off: "Unlocked",
  },
  {
    id: "speaker",
    name: "Speaker",
    room: "Kitchen",
    icon: "speaker",
    on: "Playing",
    off: "Idle",
  },
  {
    id: "kettle",
    name: "Kettle",
    room: "Kitchen",
    icon: "coffee",
    on: "Heating to 85°",
    off: "Off",
  },
  {
    id: "blinds",
    name: "Blinds",
    room: "Living room",
    icon: "blinds",
    on: "Open",
    off: "Closed",
  },
];
export const homeStart = ["light", "lock"];
export const scenes: {
  id: string;
  label: string;
  icon: NeuIcon;
  on: string[];
}[] = [
  {
    id: "morning",
    label: "Morning",
    icon: "sun",
    on: ["light", "kettle", "blinds", "speaker"],
  },
  // Each scene needs its own device set: the panel presses the scene that matches what is on.
  { id: "away", label: "Away", icon: "house", on: ["lock"] },
  { id: "movie", label: "Movie", icon: "film", on: ["speaker", "lock"] },
  { id: "night", label: "Night", icon: "moon", on: ["lock", "purifier"] },
];

// 2. thermostat
export const thermo = {
  min: 10,
  max: 30,
  step: 0.5,
  start: 21,
  inside: 19.5,
  humidity: 46,
};
export const thermoModes = [
  { id: "heat", label: "Heat" },
  { id: "cool", label: "Cool" },
  { id: "eco", label: "Eco" },
];

// 3. music player
export interface Track {
  id: number;
  title: string;
  artist: string;
  secs: number;
}
const trackTitles = [
  "Paper Lanterns",
  "Slow Tide Static",
  "Copper Hours",
  "Low Orbit Lullaby",
  "Glasshouse Weather",
];
export const tracks: Track[] = fakeList(4101, 5, (f, i) => ({
  id: i + 1,
  title: trackTitles[i],
  artist: f.person.fullName(),
  secs: f.number.int({ min: 150, max: 290 }),
}));

// 4. calculator: rows of keys; "op" keys get the accent when pending
export const calcKeys: {
  k: string;
  label: string;
  kind: "fn" | "op" | "num";
  wide?: boolean;
}[] = [
  { k: "AC", label: "AC", kind: "fn" },
  { k: "±", label: "±", kind: "fn" },
  { k: "%", label: "%", kind: "fn" },
  { k: "÷", label: "÷", kind: "op" },
  { k: "7", label: "7", kind: "num" },
  { k: "8", label: "8", kind: "num" },
  { k: "9", label: "9", kind: "num" },
  { k: "×", label: "×", kind: "op" },
  { k: "4", label: "4", kind: "num" },
  { k: "5", label: "5", kind: "num" },
  { k: "6", label: "6", kind: "num" },
  { k: "−", label: "−", kind: "op" },
  { k: "1", label: "1", kind: "num" },
  { k: "2", label: "2", kind: "num" },
  { k: "3", label: "3", kind: "num" },
  { k: "+", label: "+", kind: "op" },
  { k: "0", label: "0", kind: "num", wide: true },
  { k: ".", label: ".", kind: "num" },
  { k: "=", label: "=", kind: "op" },
];
// physical keyboard -> calculator key
export const calcKeyMap: Record<string, string> = {
  "+": "+",
  "-": "−",
  "*": "×",
  x: "×",
  "/": "÷",
  Enter: "=",
  "=": "=",
  Escape: "AC",
  Delete: "AC",
  "%": "%",
  ".": ".",
  ",": ".",
};

// 5. toggles and switches
export const switchRows: {
  id: string;
  label: string;
  hint: string;
  icon: NeuIcon;
  on: boolean;
}[] = [
  { id: "wifi", label: "Wi-Fi", hint: "Hearth-5G", icon: "wifi", on: true },
  {
    id: "bt",
    label: "Bluetooth",
    hint: "2 devices",
    icon: "bluetooth",
    on: false,
  },
  {
    id: "dnd",
    label: "Do not disturb",
    hint: "Until 07:00",
    icon: "moon",
    on: false,
  },
];
export const notifyChannels = ["Email", "Push", "SMS"];
export const qualities = ["Data saver", "Standard", "High"];

// 6. segmented control
export const periods = [
  {
    id: "day",
    label: "Day",
    steps: 8432,
    km: 6.1,
    kcal: 412,
    bars: [2, 5, 3, 8, 6, 4, 7],
  },
  {
    id: "week",
    label: "Week",
    steps: 61208,
    km: 44.7,
    kcal: 2980,
    bars: [6, 7, 5, 9, 8, 3, 6],
  },
  {
    id: "month",
    label: "Month",
    steps: 248110,
    km: 181.2,
    kcal: 12044,
    bars: [7, 6, 8, 9],
  },
  {
    id: "year",
    label: "Year",
    steps: 2904388,
    km: 2120,
    kcal: 141200,
    bars: [5, 6, 7, 6, 8, 9, 7, 6, 8, 7, 9, 8],
  },
];

// 7. knob and sliders
export const eqBands = [
  { id: "bass", label: "Bass", v: 3 },
  { id: "mid", label: "Mid", v: 0 },
  { id: "treble", label: "Treble", v: -2 },
];

// 9. activity rings
export const rings = [
  {
    id: "move",
    label: "Move",
    unit: "kcal",
    goal: 600,
    v: 420,
    step: 60,
    tone: "var(--danger)",
  },
  {
    id: "exercise",
    label: "Exercise",
    unit: "min",
    goal: 30,
    v: 18,
    step: 5,
    tone: "var(--success)",
  },
  {
    id: "stand",
    label: "Stand",
    unit: "hr",
    goal: 12,
    v: 7,
    step: 1,
    tone: "var(--accent)",
  },
];

// 10. banking
export const bank = fake(4110, (f) => ({
  holder: f.person.fullName(),
  last4: f.finance.creditCardNumber("####"),
  expiry: "08/29",
  balance: 12480.55,
  spent: 1832.4,
  limit: 3000,
}));
export const bankTx = fakeList(4111, 5, (f, i) => ({
  id: i,
  who: f.company.name(),
  when: ["Today", "Today", "Yesterday", "Mon", "Sun"][i],
  amt:
    i === 2 ? 2400 : -f.number.float({ min: 4, max: 180, fractionDigits: 2 }),
}));
export const bankActions = [
  { id: "send", label: "Send" },
  { id: "request", label: "Request" },
  { id: "top", label: "Top up" },
  { id: "freeze", label: "Freeze" },
];

// 11. media remote
export const channels = [
  "News 24",
  "Nature One",
  "Cinema Plus",
  "Kids Hub",
  "Sport Live",
  "Docs",
];

// 12. calendar day picker: December 2026 starts on a Tuesday
export const calMonth = {
  label: "December 2026",
  days: 31,
  firstDow: 1,
  today: 26,
};
export const calWeekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
export const calBusy = [3, 8, 11, 15, 17, 22, 29];
export const calSlots = ["09:00", "10:30", "13:00", "15:30", "17:00"];

// 13. search
export const searchTags = ["Vegan", "Quick", "Baking", "Spicy"];
export const recipes = [
  {
    id: 1,
    name: "Charred corn tacos",
    tags: ["Vegan", "Spicy", "Quick"],
    mins: 20,
  },
  { id: 2, name: "Brown butter banana bread", tags: ["Baking"], mins: 65 },
  { id: 3, name: "Sesame noodle bowl", tags: ["Vegan", "Quick"], mins: 15 },
  { id: 4, name: "Harissa roast squash", tags: ["Vegan", "Spicy"], mins: 45 },
  {
    id: 5,
    name: "Olive oil cardamom cake",
    tags: ["Baking", "Vegan"],
    mins: 55,
  },
  { id: 6, name: "Chilli garlic prawns", tags: ["Spicy", "Quick"], mins: 12 },
  { id: 7, name: "Rye sourdough loaf", tags: ["Baking"], mins: 240 },
];

// 14. toolbar
export const toolbarText =
  "Soft UI reads best in small doses: a single control panel, a widget or a hero, never a whole form-heavy app.";

// 15. stepper
export const cartLines = [
  {
    id: "beans",
    name: "Ridgeback espresso beans, 500 g",
    price: 16.5,
    qty: 1,
    max: 6,
  },
  {
    id: "filter",
    name: "Paper filters, 100 pack",
    price: 4.25,
    qty: 2,
    max: 10,
  },
  { id: "mug", name: "Stoneware mug", price: 12, qty: 0, max: 4 },
];
export const freeShipFrom = 40;

// 16. timer
export const timerPresets = [1, 5, 15, 25];
// ponytail: the analog face shows a fixed "now" (10:08:30) so server and browser renders match
export const clockNow = { h: 10, m: 8, s: 30 };

// 17. settings list
export const settingGroups: {
  title: string;
  rows: {
    id: string;
    label: string;
    icon: NeuIcon;
    kind: "switch" | "link";
    value?: string;
    on?: boolean;
  }[];
}[] = [
  {
    title: "Privacy",
    rows: [
      {
        id: "lockscreen",
        label: "Hide previews on lock screen",
        icon: "eye",
        kind: "switch",
        on: true,
      },
      {
        id: "2fa",
        label: "Two-step sign in",
        icon: "shield",
        kind: "link",
        value: "Authenticator",
      },
    ],
  },
  {
    title: "General",
    rows: [
      {
        id: "lang",
        label: "Language",
        icon: "globe",
        kind: "link",
        value: "English (UK)",
      },
      {
        id: "saver",
        label: "Battery saver",
        icon: "battery",
        kind: "switch",
        on: false,
      },
      { id: "alerts", label: "Alerts", icon: "bell", kind: "switch", on: true },
    ],
  },
];

// 18. chart tile
export const chartRanges = [
  {
    id: "7d",
    label: "7 days",
    labels: ["M", "T", "W", "T", "F", "S", "S"],
    v: [42, 55, 38, 71, 64, 30, 48],
  },
  {
    id: "4w",
    label: "4 weeks",
    labels: ["W1", "W2", "W3", "W4"],
    v: [310, 284, 352, 398],
  },
  {
    id: "6m",
    label: "6 months",
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    v: [1180, 1320, 1240, 1510, 1490, 1660],
  },
];

// 19. chat input
export const chatPeer = fake(4119, (f) => f.person.firstName());
export const chatSeed = [
  { id: 1, mine: false, text: "Did the soft UI mockups land?" },
  { id: 2, mine: true, text: "Yes, the thermostat one looks great." },
  { id: 3, mine: false, text: "Can we check contrast before the review?" },
];
export const chatReplies = [
  "On it, adding borders for high contrast.",
  "Nice. Ship it Friday?",
  "Sounds good.",
];

// 20. night console
export const seatLevels = ["Off", "Low", "Medium", "High"];
export const climateToggles = [
  { id: "ac", label: "A/C", on: true },
  { id: "recirc", label: "Recirculate", on: false },
  { id: "front", label: "Front defrost", on: false },
  { id: "rear", label: "Rear defrost", on: true },
];
