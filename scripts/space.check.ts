// Run: node scripts/space.check.ts
import assert from "node:assert/strict";
import { defaultTheme, spaceScale, spaceSteps, themeDtcg, themeTokens } from "../src/lib/theme.ts";

// The scale is the spacing guide's 4/8 core (src/pages/learn/spacing.md), base 16 is a step.
assert.deepEqual(spaceSteps, [4, 8, 12, 16, 24, 32, 40, 48, 64]);
for (const d of [0.5, 0.75, 1, 1.25, 1.5]) {
  const s = spaceScale(d);
  s.forEach((v, i) => i && assert.ok(v > s[i - 1], `monotonic at ${d}`));
  s.forEach((v, i) => assert.equal(v, Number((spaceSteps[i] * d).toFixed(3)), `step ${i + 1} × ${d}`));
  const tok = themeTokens({ ...defaultTheme, density: String(d) });
  assert.equal(tok["--space-4"], tok["--space"], "--space is step 4");
  s.forEach((v, i) => assert.equal(tok[`--space-${i + 1}`], `${v}px`));
  const dt = JSON.parse(themeDtcg({ ...defaultTheme, density: String(d), section: "128" })).space;
  assert.deepEqual(dt.base, { $type: "dimension", $value: { value: 16 * d, unit: "px" } });
  assert.equal(dt.section.$value.value, 128);
  s.forEach((v, i) => assert.deepEqual(dt[i + 1], { $type: "dimension", $value: { value: v, unit: "px" } }));
}
console.log("space checks passed");
