// The design-kit CSS for briefs, cut from the app stylesheet at build time (Vite ?raw).
import style from "../style.css?raw";
import { kitCss } from "./agent-brief.ts";

export const kit = kitCss(style);
