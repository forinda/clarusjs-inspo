// The design-kit CSS for briefs, cut from the app stylesheet at build time (Vite ?raw), plus the materials that
// live in a section's own <style> (glass, neumorphism), so markup using their classes has its CSS.
import style from "../style.css?raw";
import glass from "../components/glass-section.tscl?raw";
import glassA from "../components/glass-a.tscl?raw";
import glassB from "../components/glass-b.tscl?raw";
import glassC from "../components/glass-c.tscl?raw";
import neumorphic from "../components/neumorphic-section.tscl?raw";
import { kitCss } from "./agent-brief.ts";

/** The body of a component file's <style> block. */
const styleBlock = (tscl: string) =>
  tscl.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1].trim() ?? "";

export const kit = [
  kitCss(style),
  `/* Glassmorphism material (.gl*), from glass-section.tscl */\n${styleBlock(glass)}`,
  `/* Glassmorphism variants' own rules, from glass-a/b/c.tscl */\n${[glassA, glassB, glassC].map(styleBlock).join("\n\n")}`,
  `/* Neumorphism kit (.neu*), from neumorphic-section.tscl */\n${styleBlock(neumorphic)}`,
].join("\n\n");
