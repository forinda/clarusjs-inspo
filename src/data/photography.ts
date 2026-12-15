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
