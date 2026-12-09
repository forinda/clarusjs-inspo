import { display } from "./display.ts";
import { editors } from "./editors.ts";
import { forms } from "./forms.ts";
import { overlays } from "./overlays.ts";
import { pickers } from "./pickers.ts";
export type { Prim, PrimGroup } from "./types.ts";

export const prims = [
  ...forms,
  ...pickers,
  ...overlays,
  ...display,
  ...editors,
].sort((a, b) => a.name.localeCompare(b.name));
export const primGroups = [
  { id: "forms", label: "Forms" },
  { id: "pickers", label: "Pickers" },
  { id: "overlays", label: "Overlays" },
  { id: "display", label: "Navigation & display" },
  { id: "editors", label: "Editors & composers" },
] as const;
