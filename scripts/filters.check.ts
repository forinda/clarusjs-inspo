// Checks the filter CSS builder: defaults dropped, canonical order, units.
import assert from "node:assert/strict";
import { filterCss, filterDefs, presets } from "../src/lib/filters.ts";

assert.equal(filterCss({}), "none");
assert.equal(filterCss({ brightness: 100, blur: 0 }), "none");
assert.equal(filterCss({ sepia: 40, blur: 2 }), "blur(2px) sepia(40%)");
assert.equal(filterCss({ "hue-rotate": -30 }), "hue-rotate(-30deg)");
for (const p of presets)
  for (const [k, val] of Object.entries(p.v)) {
    const d = filterDefs.find((x) => x.id === k);
    assert.ok(d && val >= d.min && val <= d.max, p.name + " " + k);
  }
console.log("filters ok");
