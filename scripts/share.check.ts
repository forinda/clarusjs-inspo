// Run: node scripts/share.check.ts
import assert from "node:assert/strict";
import { decodeState, encodeState } from "../src/lib/share.ts";
import { fromPreset } from "../src/lib/sections.ts";
import { defaultTheme } from "../src/lib/theme.ts";

const theme = { ...defaultTheme, hue: "30", dark: true, harmony: "triadic" as const };
const sections = fromPreset("campaign");
const back = decodeState("#" + encodeState(theme, sections))!;
assert.deepEqual(back.theme, theme);
assert.deepEqual(back.sections.map((s) => [s.kind, s.variant]), sections.map((s) => [s.kind, s.variant]));

// Untrusted input: junk hashes, unknown kinds/variants and bad theme values are dropped.
assert.equal(decodeState("#not-base64!!"), null);
assert.equal(decodeState(""), null);
const evil = btoa(JSON.stringify({ t: { hue: "<script>", radius: 4, harmony: "nope", dark: "yes" }, s: [["hero", "split"], ["x", "y"], ["hero", "zzz"]] }));
const cleaned = decodeState(evil)!;
assert.deepEqual(cleaned.theme, defaultTheme);
assert.deepEqual(cleaned.sections.map((s) => [s.kind, s.variant]), [["hero", "split"]]);
// Prototype keys must not pass the allowlists (would throw on catalog.toString.variants).
const proto = decodeState(btoa(JSON.stringify({ t: { harmony: "toString", font: "constructor", scale: "__proto__" }, s: [["toString", "x"], ["hero", "split"]] })))!;
assert.deepEqual(proto.theme, defaultTheme);
assert.deepEqual(proto.sections.map((s) => [s.kind, s.variant]), [["hero", "split"]]);
console.log("share ok");
