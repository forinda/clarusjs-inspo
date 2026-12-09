import type { Lint } from "./sections.ts";
// Theme engine: a handful of inputs -> every colour token, in OKLCH.
// Method from research/reports/UI UX product design foundations.md (colour section):
// one accent on tinted neutrals, fixed lightness targets per role, dark mode = lighter
// surfaces for elevation and a lighter, less saturated accent.

import { harmonyAccents, type Harmony } from "./color.ts";
import {
  lineHeight,
  pairings,
  sizes,
  stepNames,
  tracking,
  typeTokens,
  type PairingKey,
} from "./type.ts";

export interface Theme {
  hue: string;
  chroma: string;
  tint: string;
  contrast: string;
  radius: string;
  density: string;
  dark: boolean;
  harmony: Harmony;
  /** Typography: pairing key, scale ratio, base px, heading weight. */
  font: string;
  scale: string;
  base: string;
  weight: string;
  /** Vertical padding of marketing sections in px (halved on narrow containers). */
  section: string;
}

export const defaultTheme: Theme = {
  hue: "264",
  chroma: "0.16",
  tint: "0.012",
  contrast: "1",
  radius: "12",
  density: "1",
  dark: false,
  harmony: "complementary",
  font: "inter",
  scale: "tuned",
  base: "16",
  weight: "700",
  section: "96",
};

const r = (n: number) => Number(n.toFixed(3));
type Lch = [number, number, number];

/** Colour roles as raw OKLCH triples: the single source for CSS and token exports. */
export function themeColors(
  t: Theme,
  hue = Number(t.hue),
): Record<string, Lch> {
  const c = Number(t.chroma);
  const n = Number(t.tint);
  const k = Number(t.contrast);
  const h = hue % 360;
  const lch = (l: number, ch: number, hh = h): Lch => [r(l), r(ch), r(hh)];

  const base: Record<string, Lch> = t.dark
    ? {
        bg: lch(0.16, n),
        surface: lch(0.21, n),
        "surface-2": lch(0.25, n),
        border: lch(0.22 + 0.08 * k, n),
        fg: lch(Math.min(0.84 + 0.1 * k, 0.99), n),
        muted: lch(0.56 + 0.1 * k, n),
        accent: lch(0.72, c * 0.8),
        "accent-soft": lch(0.32, c / 2.2),
        "on-accent": lch(0.15, 0, 0),
      }
    : {
        bg: lch(0.985, n),
        surface: lch(1, n / 2),
        "surface-2": lch(0.965, n),
        border: lch(1 - 0.09 * k, n),
        fg: lch(0.3 - 0.12 * k, n),
        muted: lch(0.62 - 0.12 * k, n),
        accent: lch(0.6, c),
        "accent-soft": lch(0.93, c / 2.5),
        "on-accent": lch(0.99, 0, 0),
      };

  // Supporting accents from the harmony scheme; in dark mode lighter and less saturated, like the main accent.
  // Status colours: fixed hues (green/amber/red) so meaning survives any accent, lightness matched to the mode.
  // Chroma is capped so they sit beside the theme rather than shout over it.
  const status: [string, number][] = [
    ["success", 150],
    ["warning", 75],
    ["danger", 27],
  ];
  for (const [name, hh] of status) {
    const sc = name === "warning" ? 0.15 : 0.17;
    base[name] = t.dark
      ? lch(name === "warning" ? 0.8 : 0.72, sc * 0.85, hh)
      : lch(name === "warning" ? 0.66 : 0.56, sc, hh);
    base[`${name}-soft`] = t.dark
      ? lch(0.3, sc / 2.6, hh)
      : lch(0.95, sc / 4, hh);
  }

  harmonyAccents(h, t.harmony ?? "complementary").forEach(([hh, l, f], i) => {
    base[`accent-${i + 2}`] = t.dark
      ? lch(Math.min(l + 0.12, 0.9), c * f * 0.8, hh)
      : lch(l, c * f, hh);
  });
  return base;
}

/** Spacing scale at density 1: the 4/8 core from src/pages/learn/spacing.md. Step 4 is the 16px base (--space). */
export const spaceSteps = [4, 8, 12, 16, 24, 32, 40, 48, 64];
export const spaceScale = (density: number) =>
  spaceSteps.map((px) => r(px * density));

export function themeTokens(
  t: Theme,
  hue = Number(t.hue),
): Record<string, string> {
  const d = Number(t.density);
  const colors = Object.fromEntries(
    Object.entries(themeColors(t, hue)).map(([name, [l, c, h]]) => [
      `--${name}`,
      `oklch(${l} ${c} ${h})`,
    ]),
  );
  return {
    ...colors,
    "--radius": `${t.radius}px`,
    "--space": `${r(16 * d)}px`,
    ...Object.fromEntries(
      spaceScale(d).map((px, i) => [`--space-${i + 1}`, `${px}px`]),
    ),
    "--density": String(d),
    "--section": `${t.section}px`,
    ...typeTokens(t),
  };
}

/** W3C Design Tokens Community Group format (spec 2025.10). */
export function themeDtcg(t: Theme): string {
  const color = Object.fromEntries(
    Object.entries(themeColors(t)).map(([name, components]) => [
      name,
      { $type: "color", $value: { colorSpace: "oklch", components } },
    ]),
  );
  const dimension = (value: number) => ({
    $type: "dimension",
    $value: { value, unit: "px" },
  });
  const px = sizes(Number(t.base), t.scale);
  const roles: [string, (typeof stepNames)[number], boolean][] = [
    ["display", "6", true],
    ["h1", "5", true],
    ["h2", "4", true],
    ["h3", "2", true],
    ["body", "0", false],
    ["small", "s", false],
  ];
  return JSON.stringify(
    {
      color,
      radius: { base: dimension(Number(t.radius)) },
      "font-size": Object.fromEntries(
        stepNames.map((n, i) => [`step-${n}`, dimension(px[i])]),
      ),
      // DTCG 2025.10 composite typography tokens, one per role.
      typography: Object.fromEntries(
        roles.map(([role, step, heading]) => {
          const size = px[stepNames.indexOf(step)];
          const p = pairings[t.font as PairingKey] ?? pairings.inter;
          return [
            role,
            {
              $type: "typography",
              $value: {
                fontFamily: heading ? p.heading : p.body,
                fontSize: dimension(size),
                fontWeight: heading ? (p.single ? 400 : Number(t.weight)) : 400,
                letterSpacing: { value: tracking(size, p.track), unit: "em" },
                lineHeight: lineHeight(size),
              },
            },
          ];
        }),
      ),
      space: {
        base: dimension(r(16 * Number(t.density))),
        section: dimension(Number(t.section)),
        ...Object.fromEntries(
          spaceScale(Number(t.density)).map((px, i) => [i + 1, dimension(px)]),
        ),
      },
    },
    null,
    2,
  );
}

// color-scheme makes native controls (checkbox, radio, select, scrollbars, date inputs) match the theme.
export const themeStyle = (t: Theme, hue?: number) =>
  Object.entries(themeTokens(t, hue))
    .map(([k, v]) => `${k}:${v}`)
    .concat(`color-scheme:${t.dark ? "dark" : "light"}`)
    .join(";");

export const themeCss = (t: Theme) =>
  `:root {\n${Object.entries(themeTokens(t))
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n")}\n}`;

export function themeWarnings(t: Theme): Lint[] {
  const w: Lint[] = [];
  const warn = (text: string, why: string) =>
    w.push({ level: "warn", text, why });
  if (Number(t.chroma) > 0.25)
    warn(
      "Accent is very saturated. Top-scoring products spend saturated colour once per view.",
      "/learn/color#spend-color-once",
    );
  if (Number(t.tint) > 0.03)
    warn(
      "Neutrals are heavily tinted. Keep neutral chroma between 0 and 0.03.",
      "/learn/color#tinted-neutrals",
    );
  if (
    (t.harmony === "triadic" || t.harmony === "square") &&
    Number(t.chroma) > 0.18
  )
    warn(
      "Triadic/square at high chroma clash. Keep extra hues to the 10% (charts, tags), not chrome.",
      "/learn/color#harmony-schemes",
    );
  if (Number(t.contrast) < 0.7)
    warn(
      "Low contrast spread: text levels stop reading as a hierarchy.",
      "/learn/ui-principles#contrast-and-emphasis",
    );
  if (Number(t.scale) > 1.333)
    warn(
      "Ratio above 1.333: an expressive, marketing scale. App screens read better at 1.125–1.25 or the hand-tuned scale.",
      "/learn/typography#type-scales",
    );
  if (Number(t.base) < 16 && Number(t.section) >= 96)
    warn(
      "14px body is the dense-app size; marketing pages use 16px body.",
      "/learn/typography#type-scales",
    );
  if (Number(t.weight) < 500 && !pairings[t.font as PairingKey]?.single)
    warn(
      "Headings at regular weight need size or a serif voice to lead; check the hierarchy still reads.",
      "/learn/typography#weights-and-numerals",
    );
  return w;
}
