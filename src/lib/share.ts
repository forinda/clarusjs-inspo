// Composer state <-> URL hash, so a page can be reloaded or shared as a link.
// The hash is untrusted input: decode keeps only known kinds, variants and theme fields.
import {
  catalog,
  makeSection,
  type Section,
  type SectionKind,
} from "./sections.ts";
import { defaultTheme, type Theme } from "./theme.ts";
import { harmonies, type Harmony } from "./color.ts";
import { pairings, scales } from "./type.ts";

type Shared = { t: Theme; s: [string, string][] };

export function encodeState(theme: Theme, sections: Section[]): string {
  const data: Shared = {
    t: theme,
    s: sections.map((x) => [x.kind, x.variant]),
  };
  return btoa(JSON.stringify(data))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function decodeState(
  hash: string,
): { theme: Theme; sections: Section[] } | null {
  let data: Partial<Shared>;
  try {
    data = JSON.parse(
      atob(hash.replace(/^#/, "").replace(/-/g, "+").replace(/_/g, "/")),
    );
  } catch {
    return null;
  }
  if (!data || !Array.isArray(data.s)) return null;

  const sections = data.s
    .filter(
      (x): x is [SectionKind, string] =>
        Array.isArray(x) &&
        Object.hasOwn(catalog, x[0]) &&
        catalog[x[0] as SectionKind].variants.some((v) => v.id === x[1]),
    )
    .map(([k, v]) => makeSection(k, v));

  const t = (data.t ?? {}) as Record<string, unknown>;
  const theme: Theme = { ...defaultTheme };
  for (const key of [
    "hue",
    "chroma",
    "tint",
    "contrast",
    "radius",
    "density",
    "base",
    "weight",
    "section",
  ] as const) {
    if (typeof t[key] === "string" && Number.isFinite(Number(t[key])))
      theme[key] = t[key] as string;
  }
  if (typeof t.dark === "boolean") theme.dark = t.dark;
  if (typeof t.harmony === "string" && Object.hasOwn(harmonies, t.harmony))
    theme.harmony = t.harmony as Harmony;
  if (typeof t.font === "string" && Object.hasOwn(pairings, t.font))
    theme.font = t.font;
  if (typeof t.scale === "string" && Object.hasOwn(scales, t.scale))
    theme.scale = t.scale;

  return { theme, sections };
}
