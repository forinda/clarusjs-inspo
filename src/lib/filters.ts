// CSS filter functions for the filters showcase: their ranges and defaults, presets, and the shortest `filter`
// value for a set of settings (functions still at their default are left out).

export type FilterId =
  | "blur"
  | "brightness"
  | "contrast"
  | "grayscale"
  | "hue-rotate"
  | "invert"
  | "opacity"
  | "saturate"
  | "sepia";

export const filterDefs: {
  id: FilterId;
  min: number;
  max: number;
  step: number;
  def: number;
  unit: "px" | "%" | "deg";
  note: string;
}[] = [
  {
    id: "blur",
    min: 0,
    max: 12,
    step: 0.5,
    def: 0,
    unit: "px",
    note: "Gaussian blur; costs more the larger it is",
  },
  {
    id: "brightness",
    min: 0,
    max: 200,
    step: 1,
    def: 100,
    unit: "%",
    note: "Multiplies every channel",
  },
  {
    id: "contrast",
    min: 0,
    max: 200,
    step: 1,
    def: 100,
    unit: "%",
    note: "Pushes values from mid-grey",
  },
  {
    id: "grayscale",
    min: 0,
    max: 100,
    step: 1,
    def: 0,
    unit: "%",
    note: "Removes colour by luminance",
  },
  {
    id: "hue-rotate",
    min: -180,
    max: 180,
    step: 1,
    def: 0,
    unit: "deg",
    note: "Turns every hue round the wheel",
  },
  {
    id: "invert",
    min: 0,
    max: 100,
    step: 1,
    def: 0,
    unit: "%",
    note: "Flips each channel",
  },
  {
    id: "opacity",
    min: 0,
    max: 100,
    step: 1,
    def: 100,
    unit: "%",
    note: "Like the opacity property, but GPU-friendly in a chain",
  },
  {
    id: "saturate",
    min: 0,
    max: 300,
    step: 1,
    def: 100,
    unit: "%",
    note: "Colour intensity",
  },
  {
    id: "sepia",
    min: 0,
    max: 100,
    step: 1,
    def: 0,
    unit: "%",
    note: "Warm brown tone",
  },
];

export type FilterValues = Partial<Record<FilterId, number>>;

/** The `filter` value for these settings, in the canonical order; "none" when everything is at its default. */
export const filterCss = (v: FilterValues) => {
  const parts = filterDefs
    .filter((d) => v[d.id] !== undefined && v[d.id] !== d.def)
    .map((d) => d.id + "(" + v[d.id] + d.unit + ")");
  return parts.length ? parts.join(" ") : "none";
};

export const presets: { name: string; v: FilterValues }[] = [
  { name: "Original", v: {} },
  {
    name: "Vintage",
    v: { sepia: 45, contrast: 110, brightness: 105, saturate: 80 },
  },
  { name: "Noir", v: { grayscale: 100, contrast: 135, brightness: 90 } },
  { name: "Warm", v: { sepia: 20, saturate: 125, "hue-rotate": -10 } },
  { name: "Cool", v: { saturate: 90, "hue-rotate": 15, brightness: 105 } },
  { name: "Faded", v: { contrast: 80, brightness: 115, saturate: 70 } },
  { name: "Vivid", v: { saturate: 170, contrast: 115 } },
  { name: "Dreamy", v: { blur: 1, brightness: 110, saturate: 130 } },
];
