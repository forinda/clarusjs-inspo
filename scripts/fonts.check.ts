// Every face a pairing names is self-hosted (src/fonts.css) under the name the pairing uses, and is in the
// Google Fonts URL that exported pages link (fontsHref). The site itself makes no Google Fonts request.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fontsHref, pairings } from "../src/lib/type.ts";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const fonts = read("../src/fonts.css");
const layout = read("../src/pages/+layout.tscl");
assert.ok(
  !layout.includes("fonts.googleapis.com"),
  "+layout.tscl still links Google Fonts",
);
const slug = (n: string) => n.toLowerCase().replace(/ /g, "-");
for (const p of Object.values(pairings))
  for (const stack of [p.heading, p.body, p.mono ?? ""]) {
    const face = stack.match(/^"([^"]+)"/)?.[1];
    if (!face) continue;
    assert.ok(
      fontsHref.includes(`family=${face.replace(/ /g, "+")}`),
      `not in fontsHref: ${face}`,
    );
    const variable = stack.includes(`"${face} Variable"`);
    const pkg = variable
      ? `@fontsource-variable/${slug(face)}/`
      : `@fontsource/${slug(face)}/`;
    assert.ok(
      fonts.includes(`url(${pkg}files/`),
      `not self-hosted: ${face} (${pkg})`,
    );
  }
console.log("fonts ok");
