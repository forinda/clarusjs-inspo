// Demo data for the music gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

export const tracks = [
  {
    title: "Salt Lines",
    artist: "Halcyon Drift",
    dur: 214,
    plays: "4,102,388",
  },
  {
    title: "Paper Lanterns",
    artist: "Halcyon Drift",
    dur: 187,
    plays: "2,870,112",
  },
  {
    title: "Northbound",
    artist: "Halcyon Drift ft. Ines Morrow",
    dur: 241,
    plays: "1,935,604",
  },
  {
    title: "Glass Harbour",
    artist: "Halcyon Drift",
    dur: 198,
    plays: "1,402,977",
  },
  {
    title: "Low Tide Radio",
    artist: "Halcyon Drift",
    dur: 226,
    plays: "988,451",
  },
  {
    title: "Weathervane",
    artist: "Halcyon Drift",
    dur: 173,
    plays: "760,230",
  },
  {
    title: "Slow Signal",
    artist: "Halcyon Drift",
    dur: 259,
    plays: "644,019",
  },
  {
    title: "Every Lighthouse",
    artist: "Halcyon Drift",
    dur: 305,
    plays: "512,876",
  },
];

export const album = {
  title: "Low Tide Radio",
  artist: "Halcyon Drift",
  year: 2026,
  label: "Fieldnote Records",
};

// lyrics: one song, timed lines
export const lyrics = [
  { t: 0, line: "(instrumental)" },
  { t: 4, line: "Count the boats back into harbour" },
  { t: 8, line: "One by one, the lights go low" },
  { t: 12, line: "Every rope I ever tied here" },
  { t: 16, line: "Knew the knot before I'd know" },
  { t: 21, line: "And the radio keeps talking" },
  { t: 25, line: "To a kitchen full of sea" },
  { t: 29, line: "Low tide, low tide" },
  { t: 33, line: "Carry it back to me" },
  { t: 38, line: "Salt on the windows, salt on the stairs" },
  { t: 42, line: "Someone's still singing, nobody cares" },
  { t: 46, line: "Low tide, low tide" },
  { t: 50, line: "Carry it back to me" },
  { t: 55, line: "(instrumental)" },
];

export const lyricDur = 64; // ponytail: a 64 s excerpt so the sync is visible quickly; real songs read LRC timings

// podcast: per-episode resume position (seconds), played flags, speed
export const eps = [
  {
    title: "The sound of an empty room",
    date: "Dec 4",
    dur: 2840,
    blurb:
      "Why studios chase silence, and the engineer who records it on purpose.",
  },
  {
    title: "Tape is not dead (yet)",
    date: "Nov 27",
    dur: 3125,
    blurb: "A visit to the last cassette duplication plant on the coast.",
  },
  {
    title: "Writing for a choir of strangers",
    date: "Nov 20",
    dur: 2410,
    blurb: "Composer Odile Varga on open-call choirs and 300 untrained voices.",
  },
  {
    title: "What a mixing desk remembers",
    date: "Nov 13",
    dur: 2975,
    blurb: "Restoring a 1974 console, one channel strip at a time.",
  },
  {
    title: "Field recordings at 4 a.m.",
    date: "Nov 6",
    dur: 2220,
    blurb: "Dawn chorus, microphones in hedges, and patience.",
  },
];

export const speeds = [1, 1.25, 1.5, 2];

export const moods = ["All", "Focus", "Workout", "Chill", "Party", "Sleep"];

export const lists = [
  { name: "Deep Focus Hours", mood: "Focus", n: 84, by: "Curated" },
  { name: "Concrete & Coffee", mood: "Focus", n: 52, by: "Odile V." },
  { name: "Hill Sprints", mood: "Workout", n: 40, by: "Curated" },
  { name: "Heavy Bag", mood: "Workout", n: 33, by: "Rafe K." },
  { name: "Sunday Porch", mood: "Chill", n: 61, by: "Curated" },
  { name: "Coastal Static", mood: "Chill", n: 47, by: "Halcyon Drift" },
  { name: "Kitchen Disco", mood: "Party", n: 75, by: "Curated" },
  { name: "Last Train Home", mood: "Party", n: 58, by: "Mira S." },
  { name: "Rain on Tin", mood: "Sleep", n: 22, by: "Curated" },
  { name: "Night Ferry", mood: "Sleep", n: 29, by: "Curated" },
];

export const gigDates = [
  {
    id: "d1",
    day: "Fri",
    date: "Feb 13",
    city: "Harbor City",
    venue: "The Gasworks",
    left: "Few left",
  },
  {
    id: "d2",
    day: "Sat",
    date: "Feb 14",
    city: "Harbor City",
    venue: "The Gasworks",
    left: "Sold out",
  },
  {
    id: "d3",
    day: "Thu",
    date: "Feb 19",
    city: "Millbrook",
    venue: "Corn Exchange",
    left: "",
  },
  {
    id: "d4",
    day: "Sat",
    date: "Feb 21",
    city: "Westbridge",
    venue: "Riverside Hall",
    left: "",
  },
  {
    id: "d5",
    day: "Tue",
    date: "Feb 24",
    city: "Northfield",
    venue: "Arc Ballroom",
    left: "Few left",
  },
];

export const tiers = [
  { id: "ga", name: "General admission", note: "Standing, floor", price: 38 },
  {
    id: "bal",
    name: "Balcony seated",
    note: "Allocated seat, rows A–F",
    price: 54,
  },
  {
    id: "vip",
    name: "Early entry + poster",
    note: "Doors 45 min early, signed print",
    price: 89,
  },
];

export const MAXQ = 8;

export const rooms = [
  "All rooms",
  "Room 1 · Shorelines",
  "Room 2 · Interiors",
  "Room 3 · Late work",
];

export const artist = "Agnes Kiel";

export const works = fakeList(7731, 9, (f, i) => ({
  title: [
    "Low water, morning",
    "Net shed",
    "Gull study",
    "Kitchen at noon",
    "Blue chair",
    "Window, north light",
    "Last harbour",
    "Untitled (grey)",
    "Tidewrack",
  ][i],
  year: 1968 + i * 5,
  medium: f.helpers.arrayElement([
    "Oil on linen",
    "Gouache on paper",
    "Oil on board",
    "Charcoal",
  ]),
  room: rooms[1 + Math.floor(i / 3)],
  seed: `ex-${i}`,
  tall: i % 3 === 1,
}));

// shared host line under the podcast
export const hosts = fakeList(
  7702,
  2,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
