// Run: node scripts/color.check.ts
import assert from "node:assert/strict";
import { extractTheme, harmonyAccents, rgbToOklch } from "../src/lib/color.ts";

const near = (a: number, b: number, eps: number) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

// Reference values (oklch.com): white, pure red, pure blue.
near(rgbToOklch(255, 255, 255)[0], 1, 0.001);
const red = rgbToOklch(255, 0, 0);
near(red[0], 0.628, 0.002); near(red[1], 0.258, 0.002); near(red[2], 29.2, 0.3);
const blue = rgbToOklch(0, 0, 255);
near(blue[0], 0.452, 0.002); near(blue[2], 264.1, 0.3);

// Harmony offsets.
assert.deepEqual(harmonyAccents(200, "triadic").slice(0, 2).map((a) => a[0]), [320, 80]);
assert.equal(harmonyAccents(10, "analogous")[1][0], 340);

// Extraction: mostly white image with an orange subject picks orange, stays light.
const px: number[] = [];
for (let i = 0; i < 100; i++) px.push(...(i < 30 ? [240, 120, 30, 255] : [250, 250, 250, 255]));
const t = extractTheme(px);
assert.ok(t.hue > 40 && t.hue < 70, `hue ${t.hue}`);
assert.equal(t.dark, false);
assert.ok(t.chroma >= 0.06 && t.chroma <= 0.25);

// Greyscale image: no accent.
assert.equal(extractTheme([20, 20, 20, 255, 30, 30, 30, 255]).chroma, 0);

console.log("color checks passed");
