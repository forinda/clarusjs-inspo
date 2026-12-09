// App-wide design state. Any island reads or writes it with shared(); seeded from the URL hash
// (a shared composer link) before islands attach.
import { state } from "clarusjs/runtime";
import { defaultTheme, type Theme } from "~/lib/theme.ts";
import { fromPreset, type Section } from "~/lib/sections.ts";
import { decodeState } from "~/lib/share.ts";

export const fromLink =
  typeof window !== "undefined" ? decodeState(location.hash) : null;

export const theme = state<Theme>(fromLink?.theme ?? { ...defaultTheme });
export const sections = state<Section[]>(
  fromLink?.sections ?? fromPreset("saas"),
);
