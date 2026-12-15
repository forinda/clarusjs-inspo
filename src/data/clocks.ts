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
