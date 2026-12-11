// Typography engine: a font pairing, a modular scale (base × ratio^step) and a heading weight
// become CSS tokens. The site self-hosts the fonts (src/fonts.css); exported pages link Google Fonts (fontsHref).

export interface Pairing {
  label: string;
  heading: string;
  body: string;
  /** Default heading weight and tracking that suit the heading face. */
  weight: number;
  /** Multiplier on the size-based tracking curve: 1 for tight grotesks, lower for serifs and rounded faces. */
  track: number;
  /** Code and tabular data face; defaults to the system monospace stack. */
  mono?: string;
  /** Only one weight exists: headings stay at 400. */
  single?: boolean;
  note: string;
}

const sans = "ui-sans-serif, system-ui, sans-serif";
const serif = "ui-serif, Georgia, serif";
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const pairingList = {
  inter: {
    label: "Inter",
    heading: `"Inter", "Inter Variable", ${sans}`,
    body: `"Inter", "Inter Variable", ${sans}`,
    weight: 700,
    track: 1,
    note: "Neutral workhorse for product UI; one family for everything.",
  },
  geist: {
    label: "Geist",
    heading: `"Geist", "Geist Variable", ${sans}`,
    body: `"Geist", "Geist Variable", ${sans}`,
    weight: 650,
    track: 1.2,
    mono: `"Geist Mono", "Geist Mono Variable", ${mono}`,
    note: "Tight, technical sans for developer tools; Geist Mono for code and figures.",
  },
  grotesk: {
    label: "Space Grotesk + Inter",
    heading: `"Space Grotesk", "Space Grotesk Variable", ${sans}`,
    body: `"Inter", "Inter Variable", ${sans}`,
    weight: 650,
    track: 1,
    note: "Quirky grotesk headings over a calm body face.",
  },
  manrope: {
    label: "Manrope",
    heading: `"Manrope", "Manrope Variable", ${sans}`,
    body: `"Manrope", "Manrope Variable", ${sans}`,
    weight: 800,
    track: 0.9,
    note: "Geometric-modern; friendly fintech feel.",
  },
  outfit: {
    label: "Outfit",
    heading: `"Outfit", "Outfit Variable", ${sans}`,
    body: `"Outfit", "Outfit Variable", ${sans}`,
    weight: 650,
    track: 0.8,
    note: "Round geometric sans for consumer brands.",
  },
  humanist: {
    label: "DM Sans",
    heading: `"DM Sans", "DM Sans Variable", ${sans}`,
    body: `"DM Sans", "DM Sans Variable", ${sans}`,
    weight: 700,
    track: 0.9,
    note: "Soft, low-contrast sans; reads warm at small sizes.",
  },
  friendly: {
    label: "Nunito",
    heading: `"Nunito", "Nunito Variable", ${sans}`,
    body: `"Nunito", "Nunito Variable", ${sans}`,
    weight: 800,
    track: 0.5,
    note: "Rounded terminals: playful, consumer, education.",
  },
  plex: {
    label: "IBM Plex Sans",
    heading: `"IBM Plex Sans", "IBM Plex Sans Variable", ${sans}`,
    body: `"IBM Plex Sans", "IBM Plex Sans Variable", ${sans}`,
    weight: 600,
    track: 0.6,
    mono: `"IBM Plex Mono", ${mono}`,
    note: "Engineered, corporate-technical; good for data-heavy UI. Plex Mono for figures.",
  },
  editorial: {
    label: "Fraunces + Inter",
    heading: `"Fraunces", "Fraunces Variable", ${serif}`,
    body: `"Inter", "Inter Variable", ${sans}`,
    weight: 600,
    track: 0.5,
    note: "Soft display serif headings with a sans body: editorial warmth.",
  },
  classic: {
    label: "Playfair + Source Sans",
    heading: `"Playfair Display", "Playfair Display Variable", ${serif}`,
    body: `"Source Sans 3", "Source Sans 3 Variable", ${sans}`,
    weight: 700,
    track: 0.5,
    note: "High-contrast serif: luxury, fashion, hospitality.",
  },
  display: {
    label: "Instrument Serif + Inter",
    heading: `"Instrument Serif", ${serif}`,
    body: `"Inter", "Inter Variable", ${sans}`,
    weight: 400,
    track: 0.4,
    single: true,
    note: "Condensed elegant serif at regular weight; needs large sizes.",
  },
  bookish: {
    label: "Lora",
    heading: `"Lora", "Lora Variable", ${serif}`,
    body: `"Lora", "Lora Variable", ${serif}`,
    weight: 600,
    track: 0.2,
    note: "Serif throughout: long-form reading, blogs, clinics.",
  },
  system: {
    label: "System UI",
    heading: sans,
    body: sans,
    weight: 700,
    track: 0.9,
    note: "No web font: the OS face. Fastest, least distinctive.",
  },
} satisfies Record<string, Pairing>;

export type PairingKey = keyof typeof pairingList;
export const pairings: Record<PairingKey, Pairing> = pairingList;

/** Named modular scales (musical intervals, as on type-scale.com). */
export const scales = {
  tuned: "Hand-tuned 12–72 (default)",
  "1.125": "Major second · 1.125",
  "1.2": "Minor third · 1.2",
  "1.25": "Major third · 1.25",
  "1.333": "Perfect fourth · 1.333",
} as const;

/** One stylesheet for every pairing's families; unused faces are never downloaded. */
export const fontsHref =
  "https://fonts.googleapis.com/css2?" +
  [
    "Inter:wght@400..800",
    "Geist:wght@400..800",
    "Space+Grotesk:wght@400..700",
    "Manrope:wght@400..800",
    "Outfit:wght@400..800",
    "DM+Sans:wght@400..800",
    "Nunito:wght@400..900",
    "IBM+Plex+Sans:wght@400;500;600;700",
    "Fraunces:wght@400..800",
    "Playfair+Display:wght@400..800",
    "Source+Sans+3:wght@400..700",
    "Instrument+Serif",
    "Lora:wght@400..700",
    "Geist+Mono:wght@400..600",
    "IBM+Plex+Mono:wght@400;500;600",
  ]
    .map((f) => `family=${f}`)
    .join("&") +
  "&display=swap";

/** Named scale steps: xs, s, then 0 (body) … 8. Index offset: xs = -2, s = -1. */
export const stepNames = [
  "xs",
  "s",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
] as const;
export type Step = (typeof stepNames)[number];

/** Hand-tuned 4px-grid core shipped by Tailwind/Radix/Refactoring UI (research: typography report). */
const tuned = [12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72];
const snap = (px: number) => Math.max(10, Math.round(px / 2) * 2);

/** Exponents that reproduce the tuned core at ratio 1.2 (24/30/36/48/60/72), so every ratio keeps the same step roles. */
const exponents = [0, 0, 0, 0, 0, 2.2, 3.4, 4.4, 6, 7.2, 8.2];

/**
 * Font sizes in px for every step. "tuned" scales the hand-tuned core by base/16. A ratio only drives the heading
 * steps (3+): small text and body sizes stay on the tuned core, as in Utopia's model. Capped at 128px.
 */
export function sizes(base: number, scale: string): number[] {
  const core = tuned.map((px) => snap((px * base) / 16));
  const out =
    scale === "tuned"
      ? core
      : core.map((px, i) =>
          i < 5
            ? px
            : Math.min(128, snap(base * Number(scale) ** exponents[i])),
        );
  for (let i = 1; i < out.length; i++)
    if (out[i] <= out[i - 1]) out[i] = out[i - 1] + 2;
  return out;
}

/** Leading falls as size grows: 1.5 at body size to ~1.05 at 48px, 1.0 at display sizes. */
export const lineHeight = (px: number) =>
  Number(
    (px <= 16
      ? 1.5
      : px >= 48
        ? Math.max(1, 1.05 - (px - 48) * 0.002)
        : 1.5 - ((px - 16) * 0.45) / 32
    ).toFixed(2),
  );

/** Inter's dynamic-metrics tracking curve (em), scaled per face; serifs need less. */
export const tracking = (px: number, factor: number) =>
  Number((factor * (-0.0223 + 0.185 * Math.exp(-0.1745 * px))).toFixed(4));

export function typeTokens(t: {
  font: string;
  scale: string;
  base: string;
  weight: string;
}): Record<string, string> {
  const p: Pairing = pairings[t.font as PairingKey] ?? pairings.inter;
  const px = sizes(Number(t.base), t.scale);
  const tokens: Record<string, string> = {
    "--ff-heading": p.heading,
    "--ff-body": p.body,
    "--ff-mono": p.mono ?? mono,
    // Single-weight display faces: never ask for bold (the browser would fake it).
    "--heading-weight": p.single ? "400" : t.weight,
  };
  stepNames.forEach((name, i) => {
    tokens[`--fs-${name}`] = `${px[i]}px`;
    tokens[`--lh-${name}`] = String(lineHeight(px[i]));
    tokens[`--tr-${name}`] = `${tracking(px[i], p.track)}em`;
  });
  return tokens;
}
