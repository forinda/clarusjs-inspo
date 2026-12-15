// Demo data for the shop gallery section (src/components): the copy, lists and numbers its variants show.
import { pic } from "~/lib/img.ts";
import { fakeList } from "~/lib/fake.ts";

// Catalogue: seeded Faker adjectives + hand-picked nouns per category, so names read like real products.
export const nouns: Record<string, string[]> = {
  Bags: ["Tote", "Backpack", "Crossbody", "Duffel"],
  Home: ["Mug set", "Throw", "Vase", "Table lamp"],
  Apparel: ["Overshirt", "Crewneck", "Field jacket", "Tee"],
  Accessories: ["Cap", "Scarf", "Wallet", "Belt"],
};

// product
export const swatches = [
  { name: "Clay", hex: "#b4664a" },
  { name: "Moss", hex: "#5f6b48" },
  { name: "Ink", hex: "#26303f" },
];

export const sizes = [
  { s: "XS", out: false },
  { s: "S", out: false },
  { s: "M", out: false },
  { s: "L", out: true },
  { s: "XL", out: false },
];

export const reviewBars = [
  { s: 5, n: 312 },
  { s: 4, n: 96 },
  { s: 3, n: 21 },
  { s: 2, n: 6 },
  { s: 1, n: 4 },
];

export const freeAt = 150;

// checkout
// ponytail: fields are prefilled and unvalidated; Continue just advances the step.
export const steps = ["Bag", "Details", "Shipping", "Payment"];

export const ship = [
  { id: "std", name: "Standard", when: "Dec 16 – Dec 18", cost: 0 },
  { id: "exp", name: "Express", when: "Dec 12 – Dec 13", cost: 12 },
  { id: "next", name: "Next day", when: "Tomorrow, Dec 10", cost: 24 },
];

// order tracking
export const track = [
  { t: "Order placed", d: "Dec 7, 10:14", icon: "placed" },
  { t: "Packed", d: "Dec 8, 08:02", icon: "packed" },
  { t: "Shipped", d: "Dec 8, 17:45 · Portland hub", icon: "shipped" },
  { t: "Out for delivery", d: "Expected Dec 10", icon: "out" },
  { t: "Delivered", d: "", icon: "done" },
];

export const trackAt = 2;

// Colour-true variant picker: the product is drawn, so picking a colour recolours every view of it (hovering a
// swatch previews it). Stock is per colour × size: a size sold out in a colour is struck through, a colour whose
// chosen size is sold out gets a slash, and the button turns into "Notify me" instead of failing at checkout.
export const colours = [
  { id: "chalk", name: "Chalk", hex: "#ece8df" },
  { id: "oat", name: "Oat", hex: "#d6c4a2" },
  { id: "sage", name: "Sage", hex: "#9aab8c" },
  { id: "moss", name: "Moss", hex: "#5f6b48" },
  { id: "rust", name: "Rust", hex: "#b4573a" },
  { id: "navy", name: "Navy", hex: "#26324a" },
  { id: "charcoal", name: "Charcoal", hex: "#3b3d40" },
  { id: "black", name: "Black", hex: "#1d1d1f" },
];

export const views = ["Front", "Back", "Collar"];

export const body =
  "M140 40 Q200 96 260 40 L330 62 L392 128 L350 170 L318 144 L318 410 Q200 422 82 410 L82 144 L50 170 L8 128 L70 62 Z";

export const backBody =
  "M140 40 Q200 58 260 40 L330 62 L392 128 L350 170 L318 144 L318 410 Q200 422 82 410 L82 144 L50 170 L8 128 L70 62 Z";

export const photos = [0, 1, 2, 3].map((i) => ({
  small: pic("shop-zoom-" + i, 160, 200),
  view: pic("shop-zoom-" + i, 800, 1000),
  big: pic("shop-zoom-" + i, 1600, 2000),
}));

export const modes = [
  { id: "pane", label: "Side pane" },
  { id: "lens", label: "Loupe" },
  { id: "inline", label: "In place" },
] as const;

export const LOUPE = 180;

// ---------- shop-more.tscl ----------

export type Item = {
  id: number;
  name: string;
  cat: string;
  price: number;
  img: string;
  rating: number;
  reviews: number;
};
const flat = Object.entries(nouns).flatMap(([cat, list]) =>
  list.map((n) => ({ cat, n })),
);
export const items: Item[] = fakeList(4201, 12, (f, i) => {
  const { cat, n } = flat[(i * 5) % flat.length];
  const adj = f.commerce.productAdjective();
  return {
    id: i,
    name: adj + " " + n.toLowerCase(),
    cat,
    price: f.number.int({ min: 18, max: 180 }),
    img: pic("shop-more-" + i, 480, 600),
    rating: f.number.float({ min: 3.8, max: 5, fractionDigits: 1 }),
    reviews: f.number.int({ min: 12, max: 880 }),
  };
});

// bundle: frequently bought together
export const bundleIds = [0, 4, 7];
export const bundleOff = 0.1;

// compare
export const compareCols = [
  { name: "Daypack 18", price: 89 },
  { name: "Commuter 24", price: 129 },
  { name: "Trail 30", price: 169 },
];
export const compareRows: { label: string; v: string[] }[] = [
  { label: "Volume", v: ["18 L", "24 L", "30 L"] },
  { label: "Weight", v: ["0.6 kg", "0.9 kg", "1.2 kg"] },
  { label: "Laptop sleeve", v: ["14 in", "16 in", "16 in"] },
  { label: "Waterproof", v: ["Yes", "Yes", "Yes"] },
  { label: "Hip belt", v: ["No", "No", "Yes"] },
  { label: "Warranty", v: ["Lifetime", "Lifetime", "Lifetime"] },
  { label: "Recycled fabric", v: ["100%", "100%", "80%"] },
];

// quick view
export const qvSizes = ["S", "M", "L", "XL"];

// reviews
export const reviews = fakeList(4301, 8, (f, i) => ({
  id: i,
  name: f.person.firstName() + " " + f.person.lastName()[0] + ".",
  stars: [5, 4, 5, 3, 5, 2, 4, 1][i],
  title: [
    "Wore it every day for a month",
    "Runs a little small",
    "Exactly like the photos",
    "Nice, but the zip feels cheap",
    "Third one I've bought",
    "Colour faded after two washes",
    "Great value",
    "Arrived damaged",
  ][i],
  body: f.lorem.sentence({ min: 10, max: 18 }),
  date: [
    "Dec 2",
    "Nov 28",
    "Nov 20",
    "Nov 11",
    "Oct 30",
    "Oct 22",
    "Oct 9",
    "Sep 30",
  ][i],
  helpful: f.number.int({ min: 0, max: 64 }),
  photo: i % 3 === 0,
  verified: i !== 6,
}));

// size guide: chest (cm) upper bounds per size, plus the height each size is cut for
export const sizeChart = [
  { s: "XS", chest: 88, waist: 74, height: 165 },
  { s: "S", chest: 94, waist: 80, height: 172 },
  { s: "M", chest: 100, waist: 86, height: 178 },
  { s: "L", chest: 106, waist: 92, height: 184 },
  { s: "XL", chest: 112, waist: 98, height: 190 },
];
export const fits = [
  { id: "slim", label: "Snug", shift: -1 },
  { id: "regular", label: "Regular", shift: 0 },
  { id: "relaxed", label: "Roomy", shift: 1 },
];

// subscribe & save. ponytail: fixed "now" so server and browser render the same dates.
export const NOW = new Date("2026-12-15T10:00:00Z");
export const subOff = 0.15;
export const subPrice = 32;
export const everyWeeks = [2, 4, 6, 8];

// predictive search
export const recentSearches = ["linen throw", "tote", "gift for dad"];
export const trendingSearches = [
  "field jacket",
  "mug set",
  "wool scarf",
  "duffel",
];

// returns: an order with return reasons and two refund routes
export const returnReasons = [
  "Too small",
  "Too big",
  "Not as described",
  "Arrived damaged",
  "Changed my mind",
];
export const creditBonus = 0.1;

// pickup: stock per store for the chosen product
export const stores = [
  {
    id: "pearl",
    name: "Pearl District",
    miles: 1.2,
    stock: 8,
    hours: "Open until 9pm",
  },
  {
    id: "hawthorne",
    name: "Hawthorne",
    miles: 3.4,
    stock: 2,
    hours: "Open until 8pm",
  },
  {
    id: "lloyd",
    name: "Lloyd Center",
    miles: 4.1,
    stock: 0,
    hours: "Open until 9pm",
  },
  {
    id: "beaverton",
    name: "Beaverton",
    miles: 8.7,
    stock: 14,
    hours: "Open until 10pm",
  },
];

// gift card
export const giftAmounts = [25, 50, 100, 200];
export const giftMin = 10;
export const giftMax = 500;
export const giftDesigns = [
  { id: "accent", label: "Classic", cls: "bg-accent text-on-accent" },
  { id: "a2", label: "Dusk", cls: "bg-accent-2 text-on-accent" },
  { id: "a3", label: "Fern", cls: "bg-accent-3 text-on-accent" },
  { id: "fg", label: "Ink", cls: "bg-fg text-bg" },
];

// build your box
export const boxSize = 6;
export const boxPrice = 48;
export const boxItems = (
  [
    { id: "matcha", name: "Matcha bar" },
    { id: "cocoa", name: "Sea-salt cocoa" },
    { id: "chai", name: "Chai blend" },
    { id: "honey", name: "Raw honey" },
    { id: "granola", name: "Maple granola" },
    { id: "jam", name: "Fig jam" },
    { id: "nuts", name: "Smoked almonds" },
    { id: "tea", name: "Mint tea" },
  ] as const
).map((b) => ({ ...b, img: pic("shop-box-" + b.id, 200, 200) }));
