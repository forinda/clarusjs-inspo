// Colour maths: sRGB -> OKLCH, harmony schemes, and theme extraction from image pixels.

export type Lch = [number, number, number];

const lin = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

/** sRGB (0–255) to OKLCH (Björn Ottosson's OKLab matrices). */
export function rgbToOklch(r: number, g: number, b: number): Lch {
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(a, bb);
  const H = (Math.atan2(bb, a) * 180) / Math.PI;
  return [L, C, (H + 360) % 360];
}

export const harmonies = {
  mono: {
    label: "Monochromatic",
    note: "One hue in several lightness steps. Calmest; hierarchy comes from lightness alone.",
  },
  analogous: {
    label: "Analogous",
    note: "Neighbours ±30°. Harmonious and low-risk; weak contrast between accents.",
  },
  complementary: {
    label: "Complementary",
    note: "Opposite hue (180°). Strongest contrast: keep the complement to the 10%.",
  },
  split: {
    label: "Split-complementary",
    note: "150° and 210°. Complement's contrast with less tension.",
  },
  triadic: {
    label: "Triadic",
    note: "120° apart. Vivid and playful; let one hue dominate.",
  },
  square: {
    label: "Square (tetradic)",
    note: "90° apart. Richest palette; best for data-viz categories, risky as UI chrome.",
  },
} as const;

export type Harmony = keyof typeof harmonies;

/** Three supporting accents for a base hue: [hue, lightness, chroma factor]. */
export function harmonyAccents(
  h: number,
  harmony: Harmony,
): [number, number, number][] {
  const at = (deg: number, l = 0.62, k = 1): [number, number, number] => [
    (h + deg + 360) % 360,
    l,
    k,
  ];
  switch (harmony) {
    case "mono":
      return [at(0, 0.42), at(0, 0.7, 0.8), at(0, 0.55, 0.45)]; // dark, light, muted: all usable as icon/text colour
    case "analogous":
      return [at(30), at(-30), at(60, 0.68, 0.9)];
    case "complementary":
      return [at(180), at(180, 0.72, 0.85), at(0, 0.45)];
    case "split":
      return [at(150), at(210), at(180, 0.72, 0.8)];
    case "triadic":
      return [at(120), at(240), at(120, 0.72, 0.85)];
    case "square":
      return [at(90), at(180), at(270)];
  }
}

export interface Extracted {
  hue: number;
  chroma: number;
  tint: number;
  dark: boolean;
  palette: Lch[];
}

/** Dominant accent from RGBA pixels: chroma-weighted hue histogram, 24 bins of 15°. */
export function extractTheme(data: ArrayLike<number>): Extracted {
  const bins = Array.from({ length: 24 }, () => ({
    w: 0,
    x: 0,
    y: 0,
    chromas: [] as number[],
    l: 0,
  }));
  let lightSum = 0;
  let chromaSum = 0;
  let count = 0;

  for (let i = 0; i + 3 < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const [L, C, H] = rgbToOklch(data[i], data[i + 1], data[i + 2]);
    lightSum += L;
    chromaSum += C;
    count++;
    if (C < 0.04 || L < 0.15 || L > 0.97) continue; // greys, near-black, near-white carry no hue
    const b = bins[Math.floor(H / 15) % 24];
    const rad = (H * Math.PI) / 180;
    b.w += C;
    b.x += Math.cos(rad) * C;
    b.y += Math.sin(rad) * C;
    b.l += L * C;
    b.chromas.push(C);
  }

  const ranked = bins.filter((b) => b.w > 0).sort((a, b) => b.w - a.w);
  const hueOf = (b: (typeof bins)[number]) =>
    ((Math.atan2(b.y, b.x) * 180) / Math.PI + 360) % 360;
  const p75 = (xs: number[]) =>
    [...xs].sort((a, b) => a - b)[Math.floor(xs.length * 0.75)] ?? 0;
  const round = (n: number, step: number) => Math.round(n / step) * step;
  const avgL = count ? lightSum / count : 0.9;

  if (!ranked.length) {
    return {
      hue: 264,
      chroma: 0,
      tint: 0,
      dark: avgL < 0.45,
      palette: [[avgL, 0, 0]],
    };
  }

  const top = ranked[0];
  return {
    hue: Math.round(hueOf(top)),
    chroma: round(Math.min(Math.max(p75(top.chromas), 0.06), 0.25), 0.01),
    tint: round(Math.min((chromaSum / count) * 0.25, 0.03), 0.002),
    dark: avgL < 0.45,
    palette: ranked
      .slice(0, 5)
      .map((b) => [b.l / b.w, p75(b.chromas), hueOf(b)] as Lch),
  };
}

export const oklch = ([l, c, h]: Lch) =>
  `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
