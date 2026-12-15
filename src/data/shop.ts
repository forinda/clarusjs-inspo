// Demo data for the shop gallery section (src/components): the copy, lists and numbers its variants show.
import { pic } from "~/lib/img.ts";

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
