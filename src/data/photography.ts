// Demo data for the photography gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

export const people = fakeList(
  7301,
  10,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const cats = ["All", "Street", "Landscape", "Portrait"];

export const shotsAll = [
  { w: 3, h: 2, c: "Street", t: "Tram stop, late" },
  { w: 2, h: 3, c: "Portrait", t: "Window light" },
  { w: 16, h: 9, c: "Landscape", t: "Fjord at dusk" },
  { w: 4, h: 5, c: "Portrait", t: "The baker" },
  { w: 3, h: 2, c: "Landscape", t: "Salt flats" },
  { w: 1, h: 1, c: "Street", t: "Crosswalk geometry" },
  { w: 3, h: 2, c: "Street", t: "Market umbrellas" },
  { w: 2, h: 3, c: "Landscape", t: "Pines in fog" },
  { w: 3, h: 2, c: "Portrait", t: "Two brothers" },
  { w: 16, h: 9, c: "Street", t: "Night ferry" },
  { w: 4, h: 5, c: "Landscape", t: "Dune ridge" },
].map((s, i) => ({
  ...s,
  i,
  by: people[i % people.length],
  src: pic(`ph-ex-${i}`, s.w * 160, s.h * 160),
  big: pic(`ph-ex-${i}`, s.w * 400, s.h * 400),
}));

export const packages = [
  {
    id: "mini",
    name: "Mini session",
    len: "45 min",
    photos: "15 edited photos",
    price: 180,
  },
  {
    id: "half",
    name: "Half day",
    len: "4 hours",
    photos: "60 edited photos",
    price: 520,
  },
  {
    id: "full",
    name: "Full day",
    len: "8 hours",
    photos: "150 edited photos + film roll",
    price: 940,
  },
];

export const dates = [
  { d: "Mon", n: 14, free: true },
  { d: "Tue", n: 15, free: false },
  { d: "Wed", n: 16, free: true },
  { d: "Thu", n: 17, free: true },
  { d: "Fri", n: 18, free: false },
  { d: "Sat", n: 19, free: true },
  { d: "Sun", n: 20, free: true },
];

export const frames = [
  {
    title: "Harbour, blue hour",
    cam: "Norrland FX-9",
    lens: "23 mm f/1.4",
    f: "f/2.8",
    s: "1/60 s",
    iso: "800",
    mm: "23 mm",
    loc: "Kestrel Bay",
    date: "3 Nov 2026",
    w: 3,
    h: 2,
    hist: [
      2, 4, 7, 12, 18, 22, 19, 15, 12, 10, 9, 8, 9, 11, 14, 12, 8, 5, 3, 2,
    ],
  },
  {
    title: "Rooftop gardener",
    cam: "Norrland FX-9",
    lens: "56 mm f/1.2",
    f: "f/1.8",
    s: "1/500 s",
    iso: "160",
    mm: "56 mm",
    loc: "Old Mill quarter",
    date: "28 Oct 2026",
    w: 4,
    h: 5,
    hist: [1, 2, 3, 5, 7, 9, 12, 15, 18, 20, 21, 19, 16, 13, 10, 8, 6, 4, 3, 2],
  },
  {
    title: "Quarry lake",
    cam: "Vesta M2",
    lens: "16–55 mm f/2.8",
    f: "f/8",
    s: "1/250 s",
    iso: "100",
    mm: "18 mm",
    loc: "Granite Hills",
    date: "12 Oct 2026",
    w: 16,
    h: 9,
    hist: [
      3, 5, 6, 6, 7, 8, 10, 13, 16, 18, 17, 15, 14, 15, 17, 19, 16, 11, 7, 4,
    ],
  },
];

export const LIMIT = 8;

export const uses = [
  {
    id: "print",
    label: "Fine art print",
    icon: "print",
    note: "Giclée on archival paper, signed on the back. Ships in 5 days.",
  },
  {
    id: "editorial",
    label: "Editorial licence",
    icon: "news",
    note: "News, blogs and books. Not for advertising. Credit required.",
  },
  {
    id: "commercial",
    label: "Commercial licence",
    icon: "brief",
    note: "Ads, packaging and products. 5 years, worldwide, 500k impressions.",
  },
];

export const sizes: Record<
  string,
  { id: string; label: string; price: number }[]
> = {
  print: [
    { id: "s", label: "20 × 30 cm", price: 45 },
    { id: "m", label: "40 × 60 cm", price: 95 },
    { id: "l", label: "60 × 90 cm", price: 160 },
  ],
  editorial: [
    { id: "s", label: "Web · 1600 px", price: 30 },
    { id: "m", label: "Print · 3000 px", price: 70 },
    { id: "l", label: "Full · 6000 px", price: 120 },
  ],
  commercial: [
    { id: "s", label: "Web · 1600 px", price: 150 },
    { id: "m", label: "Print · 3000 px", price: 290 },
    { id: "l", label: "Full · 6000 px", price: 480 },
  ],
};

export const sliders = [
  { id: "exp", label: "Exposure" },
  { id: "con", label: "Contrast" },
  { id: "sat", label: "Saturation" },
  { id: "warm", label: "Warmth" },
  { id: "vig", label: "Vignette" },
];

export const zero = { exp: 0, con: 0, sat: 0, warm: 0, vig: 0 };

export const sorts = ["Recent", "Most photos", "A–Z"];

// ---------- photography-more.tscl ----------

// upload: a queue of fresh uploads, each still needing a description
export const uploads = [
  { file: "DSC_0412.jpg", mb: 18.4, seed: "ph-up-0", title: "Ferry wake" },
  { file: "DSC_0419.jpg", mb: 21.1, seed: "ph-up-1", title: "" },
  { file: "DSC_0433.jpg", mb: 16.8, seed: "ph-up-2", title: "" },
].map((u) => ({ ...u, src: pic(u.seed, 360, 240) }));
export const ALT_MAX = 125;
export const audiences = ["Public", "Followers", "Only me"];
export const tagIdeas = [
  "harbour",
  "blue hour",
  "ferry",
  "35mm",
  "long exposure",
];

// focal: one wide photo, cropped three ways
export const focalPhoto = pic("ph-focal", 1200, 800);
export const crops = [
  { id: "sq", label: "Square · feed", ratio: "1/1" },
  { id: "tall", label: "4:5 · portrait post", ratio: "4/5" },
  { id: "wide", label: "16:9 · banner", ratio: "16/9" },
  { id: "story", label: "9:16 · story", ratio: "9/16" },
];

// crop: ratios with the output size each gives from a 6000 × 4000 original
export const ratios = [
  { id: "orig", label: "Original", r: 3 / 2, out: "6000 × 4000" },
  { id: "1:1", label: "1:1", r: 1, out: "4000 × 4000" },
  { id: "4:5", label: "4:5", r: 4 / 5, out: "3200 × 4000" },
  { id: "16:9", label: "16:9", r: 16 / 9, out: "6000 × 3375" },
];
export const cropPhoto = pic("ph-crop", 1200, 800);

// cull: a shoot to rate, flag and reject (Lightroom-style)
export const roll = Array.from({ length: 12 }, (_, i) => ({
  i,
  name: `KB_${String(1180 + i).padStart(4, "0")}`,
  src: pic(`ph-cull-${i}`, 300, 200),
  stars: [3, 0, 4, 2, 0, 5, 1, 0, 3, 4, 0, 2][i],
  flag: (
    [
      "",
      "",
      "pick",
      "",
      "reject",
      "pick",
      "",
      "",
      "",
      "",
      "reject",
      "",
    ] as const
  )[i],
}));

// map: places with photo counts, positioned on a 400 × 240 map
export const places = [
  { id: "kb", name: "Kestrel Bay", x: 92, y: 140, n: 4 },
  { id: "gh", name: "Granite Hills", x: 210, y: 62, n: 3 },
  { id: "om", name: "Old Mill quarter", x: 268, y: 150, n: 5 },
  { id: "sp", name: "Saltpan Point", x: 338, y: 196, n: 2 },
].map((p) => ({
  ...p,
  photos: Array.from({ length: p.n }, (_, k) =>
    pic(`ph-map-${p.id}-${k}`, 240, 180),
  ),
}));
// a made-up coastline and lake for the map backdrop
export const coast =
  "M0 170 C40 150 70 185 110 168 S170 120 200 140 S260 190 300 172 S360 210 400 190 L400 240 L0 240 Z";
export const lake =
  "M180 70 C190 40 240 38 250 62 S230 100 205 96 S175 88 180 70 Z";

// timeline: a library grouped by month (newest first)
export const months = [
  { id: "nov", label: "November 2026", short: "Nov", n: 7 },
  { id: "oct", label: "October 2026", short: "Oct", n: 5 },
  { id: "sep", label: "September 2026", short: "Sep", n: 8 },
  { id: "aug", label: "August 2026", short: "Aug", n: 6 },
  { id: "jul", label: "July 2026", short: "Jul", n: 4 },
].map((m) => ({
  ...m,
  photos: Array.from({ length: m.n }, (_, k) => ({
    key: `${m.id}-${k}`,
    src: pic(`ph-tl-${m.id}-${k}`, 200, 200),
  })),
}));

// challenge: a weekly theme with entries to vote on
export const challenge = {
  theme: "Reflections",
  brief: "Puddles, windows, still water. Anything that shows the scene twice.",
  left: "2 days 4 h left", // ponytail: fixed countdown so server and browser renders match
  prize: "Featured on the front page + a year of Pro",
  VOTES: 3,
};
export const entries = fakeList(7311, 8, (f, i) => ({
  i,
  by: f.person.firstName() + " " + f.person.lastName(),
  votes: f.number.int({ min: 12, max: 240 }),
  src: pic(`ph-ch-${i}`, 400, 300),
}));

// album: a shared album with contributors and a comment thread
export const albumInfo = { name: "Lake house, August", n: 86 };
export const members = fakeList(
  7321,
  4,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
export const albumPhotos = Array.from({ length: 6 }, (_, i) => ({
  i,
  src: pic(`ph-al-${i}`, 400, 400),
  by: i % 4,
  likes: [4, 1, 7, 0, 2, 5][i],
}));
export const albumComments = [
  { by: 1, at: "2 h", text: "The jetty one needs to be printed. Big." },
  { by: 2, at: "1 h", text: "Added the film scans from the second day." },
];

// stats: views and downloads over a range
export const ranges = [
  { id: 7, label: "7 days" },
  { id: 30, label: "30 days" },
  { id: 90, label: "90 days" },
];
export const daily = fakeList(7331, 90, (f, i) => ({
  views: f.number.int({ min: 800, max: 4200 }) + i * 12,
  dl: f.number.int({ min: 20, max: 180 }),
}));
export const topPhotos = fakeList(7332, 5, (f, i) => ({
  i,
  t: [
    "Fog over the weir",
    "Tram stop, late",
    "Salt flats",
    "The baker",
    "Night ferry",
  ][i],
  views: f.number.int({ min: 4000, max: 90000 }),
  dl: f.number.int({ min: 100, max: 3000 }),
  src: pic(`ph-st-${i}`, 120, 120),
}));

// delivery: a client gallery split into sets
export const sets = [
  { id: "cer", label: "Ceremony", n: 64 },
  { id: "rec", label: "Reception", n: 112 },
  { id: "por", label: "Portraits", n: 48 },
].map((s) => ({
  ...s,
  thumbs: Array.from({ length: 6 }, (_, k) =>
    pic(`ph-dl-${s.id}-${k}`, 240, 180),
  ),
}));
export const dlSizes = [
  { id: "web", label: "Web size", note: "2048 px, for sharing", mbEach: 0.9 },
  {
    id: "full",
    label: "Full resolution",
    note: "Original files, for printing",
    mbEach: 6.5,
  },
];

// duplicates: bursts of near-identical shots
export const dupGroups = [
  { id: "a", label: "Jetty, 6 Aug", n: 4, best: 2, mb: 22 },
  { id: "b", label: "Dinner table, 7 Aug", n: 3, best: 0, mb: 15 },
  { id: "c", label: "Diving board, 9 Aug", n: 4, best: 1, mb: 24 },
].map((g) => ({
  ...g,
  shots: Array.from({ length: g.n }, (_, k) =>
    pic(`ph-dup-${g.id}`, 240 + k, 240),
  ),
}));

// search: photos with detected subjects and places
export const library = [
  { t: ["dog", "beach", "Kestrel Bay"], y: 2026 },
  { t: ["sunset", "beach", "Saltpan Point"], y: 2026 },
  { t: ["dog", "snow", "Granite Hills"], y: 2025 },
  { t: ["food", "market", "Old Mill quarter"], y: 2026 },
  { t: ["bicycle", "street", "Old Mill quarter"], y: 2025 },
  { t: ["mountain", "snow", "Granite Hills"], y: 2025 },
  { t: ["dog", "park", "Old Mill quarter"], y: 2024 },
  { t: ["boat", "harbour", "Kestrel Bay"], y: 2026 },
  { t: ["food", "birthday", "Kestrel Bay"], y: 2024 },
].map((p, i) => ({ ...p, i, src: pic(`ph-se-${i}`, 260, 260) }));
export const searchChips = ["dog", "beach", "snow", "food", "Old Mill quarter"];

// memories: a short story of slides
export const memory = {
  title: "Summer on the coast",
  sub: "Aug 2025",
  slides: [
    "First swim of the year",
    "The long way round",
    "Lighthouse at 9 pm",
    "Market morning",
    "Last ferry home",
  ].map((cap, i) => ({ cap, src: pic(`ph-mem-${i}`, 540, 960) })),
};
