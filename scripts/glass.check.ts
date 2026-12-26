// Glassmorphism: every catalogue variant has a branch in exactly one part file, and the material keeps its
// fallbacks (no backdrop-filter, Reduce transparency, Increase contrast). Run: node scripts/glass.check.ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { catalog } from "../src/lib/sections.ts";

const read = (f: string) =>
  readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8");
const section = read("glass-section.tscl");
const parts = {
  a: read("glass-a.tscl"),
  b: read("glass-b.tscl"),
  c: read("glass-c.tscl"),
};
const list = (name: string) =>
  [
    ...section
      .match(new RegExp(`const ${name} = \\[([^\\]]*)\\]`))![1]
      .matchAll(/"([\w-]+)"/g),
  ].map((m) => m[1]);
const routed = { b: list("b"), c: list("c") };

const ids = catalog.glass.variants.map((v) => v.id);
assert.equal(ids.length, 20, "20 variants");
assert.equal(new Set(ids).size, 20, "unique ids");
for (const id of ids) {
  const part = routed.b.includes(id) ? "b" : routed.c.includes(id) ? "c" : "a";
  // each part's last variant is its @else branch
  const last = { a: "player", b: "media", c: "depth" }[part];
  const hit = parts[part].includes(`variant === "${id}"`) || id === last;
  assert.ok(hit, `${id} has no branch in glass-${part}.tscl`);
}
for (const id of [...routed.b, ...routed.c])
  assert.ok(ids.includes(id), `${id} routed but not catalogued`);
assert.ok(section.includes("@supports not"), "no-backdrop-filter fallback");
assert.ok(
  section.includes("prefers-reduced-transparency: reduce"),
  "reduced transparency",
);
assert.ok(section.includes("prefers-contrast: more"), "increased contrast");
console.log("glass ok");
