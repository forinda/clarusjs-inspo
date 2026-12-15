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

// ---------- music-more.tscl ----------

// artist: a profile with popular tracks and a discography
export const artistPage = {
  name: "Halcyon Drift",
  listeners: 2_418_330,
  followers: 386_120,
  bio: "Three friends from a fishing town making slow, bright songs about weather and leaving.",
};
export const discog = {
  Albums: [
    { t: "Low Tide Radio", y: 2026 },
    { t: "Coastal Static", y: 2023 },
    { t: "Harbour Lights", y: 2020 },
  ],
  Singles: [
    { t: "Northbound", y: 2026 },
    { t: "Paper Lanterns (live)", y: 2025 },
    { t: "Glass Harbour", y: 2024 },
    { t: "Winter Ferry", y: 2022 },
  ],
};

// waveform: bar heights (0–1) and timed listener comments
export const waveDur = 214;
export const wave = Array.from({ length: 96 }, (_, i) =>
  Number(
    (0.25 + 0.7 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11))).toFixed(2),
  ),
);
export const listeners = fakeList(
  7741,
  5,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
export const timedComments = [
  { at: 22, by: 0, text: "That bass entrance" },
  { at: 71, by: 1, text: "chills every time" },
  { at: 128, by: 2, text: "the drop at 2:08" },
  { at: 176, by: 3, text: "saw this live in Millbrook" },
];

// queue: up next
export const upNext = [
  { id: "q1", t: "Paper Lanterns", a: "Halcyon Drift", dur: 187 },
  { id: "q2", t: "Saltwater Hymn", a: "Ines Morrow", dur: 231 },
  { id: "q3", t: "Weathervane", a: "Halcyon Drift", dur: 173 },
  { id: "q4", t: "Concrete Bloom", a: "Rafe Kalder", dur: 204 },
  { id: "q5", t: "Lantern Bay", a: "The Quiet Fleet", dur: 262 },
];
export const autoplayNext = ["Tin Roof Rain", "Shore Leave", "North Pier"];

// eq: bands and presets (dB)
export const bands = ["60", "150", "400", "1k", "2.4k", "15k"];
export const eqPresets: Record<string, number[]> = {
  Flat: [0, 0, 0, 0, 0, 0],
  "Bass boost": [6, 4, 1, 0, 0, 0],
  Vocal: [-2, -1, 2, 4, 3, 0],
  Acoustic: [3, 2, 0, 1, 2, 3],
  "Late night": [-3, -1, 0, 1, 0, -4],
};

// radio: live stations with what's on now
export const genres = ["All", "Jazz", "Talk", "Indie", "Classical"];
export const stations = [
  {
    id: "s1",
    name: "Harbour FM",
    g: "Indie",
    show: "The Morning Tide",
    host: "Mira Sol",
    listening: 1840,
    next: "Lunch Static · 12:00",
  },
  {
    id: "s2",
    name: "Blue Note Coast",
    g: "Jazz",
    show: "Late Brass",
    host: "Odile Varga",
    listening: 920,
    next: "Piano Hour · 11:00",
  },
  {
    id: "s3",
    name: "Gasworks Radio",
    g: "Talk",
    show: "City Desk",
    host: "Rafe Kalder",
    listening: 3110,
    next: "Phone-in · 11:30",
  },
  {
    id: "s4",
    name: "Fieldnote 24",
    g: "Indie",
    show: "New This Week",
    host: "Tomás Rey",
    listening: 640,
    next: "Session Tapes · 12:00",
  },
  {
    id: "s5",
    name: "Arc Classical",
    g: "Classical",
    show: "Morning Strings",
    host: "Agnes Kiel",
    listening: 1210,
    next: "Opera Matinee · 13:00",
  },
  {
    id: "s6",
    name: "Night Ferry Jazz",
    g: "Jazz",
    show: "Smoke & Keys",
    host: "Lou Brandt",
    listening: 470,
    next: "Quartet Live · 12:00",
  },
];
export const radioNow = "10:42"; // ponytail: fixed clock so server and browser renders match

// setlist: one tour, what was played at each show (song ids into setSongs)
export const setTour = { artist: "Halcyon Drift", name: "Low Tide Tour 2026" };
export const setSongs: Record<string, { t: string; cover?: string }> = {
  salt: { t: "Salt Lines" },
  radio: { t: "Low Tide Radio" },
  harbour: { t: "Harbour Lights" },
  boats: { t: "Paper Boats" },
  under: { t: "Undertow" },
  shore: { t: "Shore Leave" },
  glass: { t: "Glass Coast" },
  swell: { t: "Northern Swell" },
  drift: { t: "Driftwood" },
  vane: { t: "Weather Vane" },
  kites: { t: "Kites over Brine" },
  ferry: { t: "Slow Ferry" },
  lantern: { t: "Lanterns", cover: "Ines Morrow" },
  fleet: { t: "Quiet Water", cover: "The Quiet Fleet" },
};
const setVenues = [
  "The Lantern Hall",
  "Harbour Ballroom",
  "Old Mill Theatre",
  "Pier Pavilion",
];
const setDates = ["Nov 28", "Dec 1", "Dec 4", "Dec 6"];
const setMain = [
  [
    "radio",
    "harbour",
    "boats",
    "glass",
    "under",
    "drift",
    "swell",
    "vane",
    "shore",
  ],
  [
    "radio",
    "harbour",
    "glass",
    "boats",
    "kites",
    "under",
    "swell",
    "drift",
    "vane",
  ],
  [
    "radio",
    "glass",
    "harbour",
    "under",
    "boats",
    "drift",
    "lantern",
    "swell",
    "vane",
    "shore",
  ],
  [
    "harbour",
    "radio",
    "glass",
    "boats",
    "under",
    "ferry",
    "drift",
    "swell",
    "vane",
  ],
];
const setEncore = [
  ["fleet", "salt"],
  ["shore", "salt"],
  ["kites", "salt"],
  ["shore", "kites", "salt"],
];
export const setShows = fakeList(7761, 4, (f, i) => ({
  id: "s" + i,
  city: f.location.city(),
  venue: setVenues[i],
  date: setDates[i] + ", 2026",
  main: setMain[i],
  encore: setEncore[i],
}));

// releases: out now and upcoming
export const releases = [
  {
    id: "r1",
    t: "Low Tide Radio",
    a: "Halcyon Drift",
    kind: "Album",
    when: "Out now",
    days: 0,
  },
  {
    id: "r2",
    t: "Shore Leave",
    a: "Ines Morrow",
    kind: "Single",
    when: "Out now",
    days: 0,
  },
  {
    id: "r3",
    t: "Concrete Bloom",
    a: "Rafe Kalder",
    kind: "EP",
    when: "Out now",
    days: 0,
  },
  {
    id: "r4",
    t: "Lantern Bay",
    a: "The Quiet Fleet",
    kind: "Album",
    when: "Fri 18 Dec",
    days: 3,
  },
  {
    id: "r5",
    t: "Smoke & Keys",
    a: "Lou Brandt",
    kind: "Single",
    when: "Fri 8 Jan",
    days: 24,
  },
  {
    id: "r6",
    t: "Tin Roof Rain",
    a: "Mira Sol",
    kind: "Album",
    when: "Fri 22 Jan",
    days: 38,
  },
];

// charts: top 10 per region with last week's position (0 = new)
export const regions = ["Global", "Harbor City", "Northfield"];
const chartSongs = [
  ["Salt Lines", "Halcyon Drift"],
  ["Shore Leave", "Ines Morrow"],
  ["Concrete Bloom", "Rafe Kalder"],
  ["Lantern Bay", "The Quiet Fleet"],
  ["Smoke & Keys", "Lou Brandt"],
  ["Tin Roof Rain", "Mira Sol"],
  ["North Pier", "Tomás Rey"],
  ["Paper Lanterns", "Halcyon Drift"],
  ["Glasswing", "Odile Varga"],
  ["Heavy Bag", "Rafe Kalder"],
  ["Winter Ferry", "Halcyon Drift"],
  ["Gull Song", "Agnes Kiel"],
];
export const charts: Record<
  string,
  { t: string; a: string; last: number; weeks: number; peak: number }[]
> = Object.fromEntries(
  regions.map((r, ri) => [
    r,
    fakeList(7751 + ri, 10, (f, i) => {
      const [t, a] = chartSongs[(i * (ri + 1) + ri * 3) % chartSongs.length];
      const last = f.helpers.arrayElement([
        0,
        i + 1,
        i + 2,
        i,
        i + 4,
        Math.max(1, i - 2),
      ]);
      return {
        t,
        a,
        last,
        weeks: last ? f.number.int({ min: 2, max: 30 }) : 1,
        peak: Math.max(1, i + 1 - f.number.int({ min: 0, max: i })),
      };
    }),
  ]),
);

// metronome
export const meters = [
  { id: "2/4", beats: 2 },
  { id: "3/4", beats: 3 },
  { id: "4/4", beats: 4 },
  { id: "6/8", beats: 6 },
];
export const tempoNames = [
  { min: 0, name: "Largo" },
  { min: 66, name: "Adagio" },
  { min: 76, name: "Andante" },
  { min: 108, name: "Moderato" },
  { min: 120, name: "Allegro" },
  { min: 168, name: "Presto" },
];

// chords: a song sheet, chords in [brackets] before the syllable they land on
export const sheet = {
  title: "Low Tide Radio",
  artist: "Halcyon Drift",
  key: "G",
  lines: [
    "[G]Count the boats back [D]into harbour",
    "[Em]One by one, the [C]lights go low",
    "[G]Every rope I [D]ever tied here",
    "[Em]Knew the knot be[C]fore I'd [D]know",
    "",
    "[C]Low tide, [G]low tide",
    "[Em]Carry it [D]back to me",
  ],
};
export const NOTES = [
  "C",
  "C#",
  "D",
  "Eb",
  "E",
  "F",
  "F#",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

// devices: where to play
export const devices = [
  { id: "web", name: "This browser", kind: "laptop", vol: 70 },
  { id: "living", name: "Living room", kind: "speaker", vol: 45 },
  { id: "kitchen", name: "Kitchen", kind: "speaker", vol: 30 },
  { id: "tv", name: "Bedroom TV", kind: "tv", vol: 20 },
];

// pay: name your price
export const formats = [
  {
    id: "digital",
    label: "Digital album",
    note: "Lossless + MP3, streaming in the app",
    min: 7,
  },
  {
    id: "vinyl",
    label: "Vinyl LP",
    note: "180 g, gatefold, ships in March",
    min: 28,
  },
  { id: "cassette", label: "Cassette", note: "Clear shell, 200 made", min: 12 },
];
export const ARTIST_SHARE = 0.82;

// blend: two listeners, one shared playlist
export const blendPeople = ["You", "Jonas"];
export const blendMatch = 74;
export const blendTracks = [
  { t: "Salt Lines", a: "Halcyon Drift", who: "both" },
  { t: "Shore Leave", a: "Ines Morrow", who: "you" },
  { t: "Smoke & Keys", a: "Lou Brandt", who: "them" },
  { t: "Lantern Bay", a: "The Quiet Fleet", who: "both" },
  { t: "Concrete Bloom", a: "Rafe Kalder", who: "them" },
  { t: "North Pier", a: "Tomás Rey", who: "you" },
  { t: "Glasswing", a: "Odile Varga", who: "them" },
  { t: "Paper Lanterns", a: "Halcyon Drift", who: "both" },
];
