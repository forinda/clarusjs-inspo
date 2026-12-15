// Demo data for the CSS filters gallery section (src/components/filters-*.tscl): the copy, lists and fixed
// numbers its variants show. Filter maths for the playground lives in ~/lib/filters.ts.
import { fake, fakeList } from "~/lib/fake.ts";

// reveal: spoilers and sensitive media behind a blur
export const revealPosts = [
  {
    who: "Rin Takeda",
    text: "Finally finished the season. That last episode though:",
    spoiler: "the lighthouse keeper was the narrator all along.",
    photo: "",
  },
  {
    who: "Dami Ade",
    text: "Field notes from today's dissection lab.",
    spoiler: "",
    photo: "filters-lab",
  },
  {
    who: "Noor Haddad",
    text: "Ending of chapter 12, for the book club:",
    spoiler: "they never leave the island.",
    photo: "",
  },
];

// display: whole-screen filters an OS or extension applies
export const displayModes = [
  { id: "normal", label: "Normal", css: "none", note: "As designed." },
  {
    id: "invert",
    label: "Smart invert",
    css: "invert(1) hue-rotate(180deg)",
    note: "Inverts lightness but turns hues back round, so blue stays blue; photos are inverted again to look right.",
  },
  {
    id: "night",
    label: "Night shift",
    css: "sepia(0.35) saturate(1.3) hue-rotate(-12deg) brightness(0.95)",
    note: "Warmer, less blue light in the evening.",
  },
  {
    id: "gray",
    label: "Grayscale",
    css: "grayscale(1)",
    note: "Colour drains out, so the screen is less of a pull.",
  },
  {
    id: "dim",
    label: "Dim",
    css: "brightness(0.7) contrast(1.1)",
    note: "Below the backlight's minimum, contrast nudged back up.",
  },
];
export const displayInbox = [
  { from: "Lena Ortiz", subject: "Q3 board deck, final", time: "09:12" },
  { from: "Harbor Supply", subject: "Your order has shipped", time: "08:47" },
  { from: "Theo Lind", subject: "Lunch on Thursday?", time: "Yesterday" },
];

// colorblind: colour-vision simulation matrices (Machado et al. 2009, severity 1) for feColorMatrix
export const visionModes = [
  { id: "none", label: "Typical", matrix: "" },
  {
    id: "protan",
    label: "Protanopia",
    matrix:
      "0.152 1.053 -0.205 0 0  0.115 0.786 0.099 0 0  -0.004 -0.048 1.052 0 0  0 0 0 1 0",
  },
  {
    id: "deutan",
    label: "Deuteranopia",
    matrix:
      "0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0",
  },
  {
    id: "tritan",
    label: "Tritanopia",
    matrix:
      "1.256 -0.077 -0.179 0 0  -0.078 0.931 0.148 0 0  0.005 0.691 0.304 0 0  0 0 0 1 0",
  },
  {
    id: "achroma",
    label: "Achromatopsia",
    matrix:
      "0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0",
  },
];
export const uptimeDays = 14;
export const uptimeRows = [
  { name: "API", bad: [3, 9] },
  { name: "Dashboard", bad: [11] },
  { name: "Webhooks", bad: [1, 2, 7] },
];

// focus: paragraphs of a draft, one in focus at a time
export const draft = [
  "The ferry leaves at six, which means the harbour is still dark when you buy the ticket.",
  "Nobody talks on the first crossing. Coffee steams, gulls follow the wake, and the island slowly takes shape.",
  "By the second week you know the deckhands by name and where the wind comes from on the stern.",
  "It is the smallest commute in the world, and the only one I have ever missed.",
];

// ambient: tracks whose cover tints the glow behind the player
export const tracks = [
  { title: "Low Tide", artist: "Marlow Fields", seed: "filters-tide" },
  { title: "Paper Suns", artist: "The Ostrander", seed: "filters-sun" },
  { title: "Night Garden", artist: "Iva Kemp", seed: "filters-garden" },
];

// colorway: hue-rotate turns one product render into every colourway
export const colorways = [
  { name: "Ember", deg: 0 },
  { name: "Moss", deg: 95 },
  { name: "Lagoon", deg: 165 },
  { name: "Iris", deg: 235 },
  { name: "Orchid", deg: 290 },
];
// ponytail: the product art has one fixed base colour so each hue-rotate angle is a known colourway; a real
// shop shoots every colourway because hue-rotate also shifts the shadows and stitching.
export const productBase = "#d4552b";

// states: one rule darkens or lightens any colour for hover and press
export const stateButtons = [
  { label: "Save", cls: "bg-accent text-on-accent" },
  { label: "Approve", cls: "bg-success text-bg" },
  { label: "Delete", cls: "bg-danger text-bg" },
  { label: "Share", cls: "bg-accent-2 text-bg" },
];
export const stateCss = `.btn:hover  { filter: brightness(1.1); }
.btn:active { filter: brightness(0.9); }
.btn:disabled { filter: grayscale(1) opacity(0.5); }`;

// maptiles: one light raster style, restyled by filter
export const mapStyles = [
  { id: "light", label: "Light", css: "none" },
  {
    id: "dark",
    label: "Dark",
    css: "invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9)",
  },
  {
    id: "muted",
    label: "Muted",
    css: "grayscale(0.85) contrast(0.9) brightness(1.05)",
  },
  { id: "sepia", label: "Vintage", css: "sepia(0.6) contrast(0.95)" },
];
export const mapPins = [
  { name: "Harbour Café", x: 28, y: 38 },
  { name: "Elm Street Books", x: 62, y: 30 },
  { name: "Night Market", x: 48, y: 70 },
];

// sticker: emoji cut-outs with a white outline from stacked drop-shadows
export const stickerSet = ["🐙", "🌵", "🍉", "🚀", "🦊", "🍩", "🎧", "🌈"];

// unavailable: sold-out and out-of-range items stay visible but drained
export const products = fakeList(41, 6, (f, i) => ({
  name: f.commerce.productName(),
  price: f.commerce.price({ min: 18, max: 140, dec: 0 }),
  seed: "filters-prod-" + i,
  left: [3, 0, 12, 0, 1, 8][i],
}));

// blend: mix-blend-mode on a colour block over a photo
export const blendModes = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "color",
  "luminosity",
  "difference",
  "soft-light",
];

// legend: four series, focus one and drain the rest
export const series = fake(53, (f) =>
  ["Organic", "Paid", "Referral", "Email"].map((name) => ({
    name,
    points: Array.from({ length: 8 }, (_, i) =>
      f.number.int({ min: 10 + i * 3, max: 40 + i * 6 }),
    ),
  })),
);
export const seriesColors = [
  "var(--accent)",
  "var(--accent-2)",
  "var(--accent-3)",
  "var(--accent-4)",
];
export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

// svglab: SVG filter primitives, each a recipe
export const svgRecipes = [
  {
    id: "posterize",
    label: "Posterize",
    note: "feComponentTransfer, discrete: four levels a channel",
  },
  {
    id: "emboss",
    label: "Emboss",
    note: "feConvolveMatrix with an edge kernel",
  },
  {
    id: "wave",
    label: "Wave",
    note: "feTurbulence noise moves pixels via feDisplacementMap",
  },
  {
    id: "grain",
    label: "Film grain",
    note: "feTurbulence noise blended over the photo",
  },
  {
    id: "threshold",
    label: "Threshold",
    note: "feColorMatrix to grey, then a hard step",
  },
];

// stale: a refresh dims the old numbers instead of blanking them
export const kpiSets = [
  [
    { label: "Revenue", value: "$48.2k", delta: "+4.1%" },
    { label: "Orders", value: "1,284", delta: "+2.3%" },
    { label: "Refunds", value: "23", delta: "-0.8%" },
  ],
  [
    { label: "Revenue", value: "$48.9k", delta: "+5.6%" },
    { label: "Orders", value: "1,301", delta: "+3.6%" },
    { label: "Refunds", value: "22", delta: "-1.2%" },
  ],
];
// ponytail: fixed clock so the server and browser renders match; a real dashboard reads the fetch time
export const refreshedAt = ["10:42", "10:43"];
