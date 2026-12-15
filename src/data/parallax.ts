// Demo data for the parallax gallery section (src/components): the copy, lists and numbers its variants show.
import { pic } from "~/lib/img.ts";

export const cards = [
  {
    icon: "zap",
    t: "Instant previews",
    d: "Every change renders as you type.",
  },
  {
    icon: "palette",
    t: "Themes that travel",
    d: "One token set, every section.",
  },
  {
    icon: "layers",
    t: "Sections, not pages",
    d: "Compose, reorder, compare.",
  },
  {
    icon: "download",
    t: "Clean export",
    d: "Static HTML with the CSS it needs.",
  },
  {
    icon: "users",
    t: "Shareable links",
    d: "The whole page lives in the URL.",
  },
  {
    icon: "gauge",
    t: "Fast by default",
    d: "No runtime for static sections.",
  },
];

export const chapters = [
  {
    k: "01",
    t: "Morning on the ridge",
    d: "We left before light. The first hour is all breath and boots on gravel, the valley still blue below.",
  },
  {
    k: "02",
    t: "The long traverse",
    d: "Six kilometres along the spine with nothing taller than us. Wind decides the pace.",
  },
  {
    k: "03",
    t: "Down to the lake",
    d: "The trail drops through pine into still water. Someone always jumps in; it is always colder than they hoped.",
  },
];

export const slides = [0, 1, 2, 3, 4, 5].map((i) => ({
  img: pic(`px-h-${i}`, 640, 800),
  t: ["Harbour", "Old town", "Market", "Ridge", "Lighthouse", "Night ferry"][i],
}));

// fixedbg: content strips between fixed-background bands
export const bands = [
  {
    img: pic("px-band-a", 1800, 1100),
    k: "Winter 26",
    t: "The quiet season",
    d: "Fewer boats, longer light, the harbour to yourself.",
  },
  {
    img: pic("px-band-b", 1800, 1100),
    k: "Stays",
    t: "Eleven rooms above the water",
    d: "Wood stoves, no televisions, breakfast until noon.",
  },
];

// words: copy that lights up word by word
export const readCopy =
  "Halden keeps your notes, files and plans in one calm place. It syncs while you sleep, works offline on the train, and never asks you to sort anything first. Write it down; find it later. That is the whole idea.";

// tint: chapters that each recolour the whole band (tone picks the token pair in the component)
export const tintChapters = [
  {
    k: "Write",
    icon: "pen-line",
    t: "Plain pages, no setup",
    d: "Open Halden and start typing. Headings, lists and links come from the keys you already use.",
  },
  {
    k: "Link",
    icon: "link",
    t: "Notes that find each other",
    d: "Mention a note and it links back. Related pages gather at the foot of each one, quietly.",
  },
  {
    k: "Focus",
    icon: "moon",
    t: "Night mode for deep work",
    d: "Hide the sidebar, dim the rest and keep one page in front of you until it's done.",
  },
  {
    k: "Share",
    icon: "globe",
    t: "Publish with one switch",
    d: "Turn a note into a public page. Edits arrive live and the history stays with it.",
  },
];

// marquee: two rows of big type
export const marqueeRows = [
  "Design · Build · Ship · Repeat ·",
  "Strategy · Brand · Product · Motion ·",
];

// columns: photos in three columns that move at different speeds
export const columnPics = [0, 1, 2].map((c) =>
  [0, 1, 2].map((r) => pic(`px-col-${c}-${r}`, 480, 600)),
);

// count: numbers that count in as they arrive
export const counts = [
  { to: 4800, suffix: "+", label: "teams on Halden" },
  { to: 135, suffix: "", label: "countries" },
  { to: 99, suffix: "%", label: "sync success, last 90 days" },
  { to: 12, suffix: "ms", label: "median search time" },
];

// route: waypoints along a drawn path
export const waypoints = [
  { km: "0", t: "Saltvik harbour", d: "Coffee, then the ferry at 07:10." },
  {
    km: "14",
    t: "Krona pass",
    d: "The only real climb; 420 m in four switchbacks.",
  },
  { km: "31", t: "Lake Ever", d: "Lunch at the boathouse. Swim if you dare." },
  {
    km: "52",
    t: "Northpoint light",
    d: "Sunset from the lamp room, bunks below.",
  },
];

// curtain: the pinned panel and the one that covers it
export const curtain = {
  under: {
    img: pic("px-curtain", 1800, 1100),
    k: "Chapter one",
    t: "A house built into the hill",
  },
  over: {
    k: "Chapter two",
    t: "Inside, everything faces the light",
    d: "Every room opens south. The stair is a library, the kitchen is the hallway, and the roof is a garden you can walk onto from the bedroom.",
  },
};

// story: a sticky chart that changes with each step of the text
export const storySteps = [
  {
    t: "2019: a steady start",
    d: "Riders were split evenly between bus, tram and bike.",
    bars: [34, 33, 33],
  },
  {
    t: "2021: the bike lanes open",
    d: "Twelve kilometres of protected lanes, and bikes take the lead.",
    bars: [26, 28, 46],
  },
  {
    t: "2023: the tram extension",
    d: "The new east line pulls riders off the slowest buses.",
    bars: [18, 41, 41],
  },
  {
    t: "2025: where it settled",
    d: "Buses now serve the edges; trams and bikes carry the centre.",
    bars: [15, 38, 47],
  },
];
export const storyModes = ["Bus", "Tram", "Bike"];

// posters: a focusable grid with tvOS-style depth
export const posters = [
  "Northern Line",
  "Salt & Static",
  "The Long Field",
  "Glasshouse",
  "Low Tide",
  "Paper Moons",
].map((t, i) => ({ t, img: pic(`px-poster-${i}`, 400, 600) }));

// explode: device layers, top to bottom
export const deviceLayers = [
  { t: "Glass", d: "Ceramic front, 2× drop rating" },
  { t: "Display", d: "6.1″ OLED, 1–120 Hz" },
  { t: "Board", d: "Stacked logic, 30% smaller" },
  { t: "Battery", d: "4,700 mAh, two-day use" },
  { t: "Back", d: "Recycled aluminium frame" },
];

// snap: full-height pages, each with a photo that drifts inside it
export const snapPages = [
  {
    t: "Vela R",
    d: "Range for the long way round.",
    img: pic("px-snap-0", 1400, 1000),
  },
  {
    t: "Vela Touring",
    d: "Room for five and the dog.",
    img: pic("px-snap-1", 1400, 1000),
  },
  {
    t: "Home charger",
    d: "Full overnight, from a normal wall.",
    img: pic("px-snap-2", 1400, 1000),
  },
  {
    t: "Solar roof",
    d: "Tiles that pay for the drive.",
    img: pic("px-snap-3", 1400, 1000),
  },
];

// ambient: a hero whose layers drift on their own
export const ambient = {
  k: "Breathe",
  t: "Ten quiet minutes a day",
  d: "Guided sessions for sleep, focus and the commute.",
};

// masktext: photo inside the type
export const maskWord = { word: "Wander", img: pic("px-mask", 1600, 1200) };
