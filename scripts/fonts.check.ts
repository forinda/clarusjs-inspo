// The root layout must link the same Google Fonts URL that src/lib/type.ts builds (static href required there).
import { readFileSync } from "node:fs";
import { fontsHref, pairings } from "../src/lib/type.ts";

const layout = readFileSync(new URL("../src/pages/+layout.tscl", import.meta.url), "utf8");
console.assert(layout.includes(fontsHref.replace(/&/g, "&amp;")), "+layout.tscl font link is out of date");
for (const p of Object.values(pairings))
  for (const face of [p.heading, p.body, p.mono ?? ""].map((f) => f.match(/^"([^"]+)"/)?.[1]).filter(Boolean))
    console.assert(fontsHref.includes(`family=${face!.replace(/ /g, "+")}`), `font not loaded: ${face}`);
console.log("fonts ok");
