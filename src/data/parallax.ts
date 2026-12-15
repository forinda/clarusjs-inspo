// Demo data for the parallax gallery section (src/components): the copy, lists and numbers its variants show.
import { pic } from "~/lib/img.ts";

export const cards = [
  {
    icon: "zap",
    t: "Instant previews",
    d: "Every change renders as you type.",
  },
  {
    icon: "palette",
    t: "Themes that travel",
    d: "One token set, every section.",
  },
  {
    icon: "layers",
    t: "Sections, not pages",
    d: "Compose, reorder, compare.",
  },
  {
    icon: "download",
    t: "Clean export",
    d: "Static HTML with the CSS it needs.",
  },
  {
    icon: "users",
    t: "Shareable links",
    d: "The whole page lives in the URL.",
  },
  {
    icon: "gauge",
    t: "Fast by default",
    d: "No runtime for static sections.",
  },
];

export const chapters = [
  {
    k: "01",
    t: "Morning on the ridge",
    d: "We left before light. The first hour is all breath and boots on gravel, the valley still blue below.",
  },
  {
    k: "02",
    t: "The long traverse",
    d: "Six kilometres along the spine with nothing taller than us. Wind decides the pace.",
  },
  {
    k: "03",
    t: "Down to the lake",
    d: "The trail drops through pine into still water. Someone always jumps in; it is always colder than they hoped.",
  },
];

export const slides = [0, 1, 2, 3, 4, 5].map((i) => ({
  img: pic(`px-h-${i}`, 640, 800),
  t: ["Harbour", "Old town", "Market", "Ridge", "Lighthouse", "Night ferry"][i],
}));
