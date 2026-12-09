// Run: node scripts/agent-brief.check.ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { designBrief, kitCss, kindDoc, llmsTxt, primBrief, sectionBrief } from "../src/lib/agent-brief.ts";
import { catalog, fromPreset, kinds } from "../src/lib/sections.ts";
import { decodeState } from "../src/lib/share.ts";
import { defaultTheme, themeTokens } from "../src/lib/theme.ts";
import { prims } from "../src/lib/prims/index.ts";

const theme = { ...defaultTheme, hue: "30", font: "editorial" };
const sections = fromPreset("saas");
const brief = designBrief(theme, sections, { origin: "https://x.test", kit: ".btn {}" });

// Exact token values and the font link.
for (const [k, v] of Object.entries(themeTokens(theme))) assert.ok(brief.includes(`${k}: ${v};`), `missing token ${k}`);
assert.ok(brief.includes("Spacing scale (density 1): --space-1 4px · --space-2 8px") && brief.includes("--space-9 64px"), "spacing scale line");
assert.ok(brief.includes("family=Fraunces:wght@400..800") && brief.includes("family=Inter:wght@400..800"), "font link");
// Every section id with its catalogue note, in order.
let at = 0;
for (const s of sections) {
  const i = brief.indexOf(`\`${s.kind}/${s.variant}\``, at);
  assert.ok(i > at, `section ${s.kind}/${s.variant} missing or out of order`);
  assert.ok(brief.includes(catalog[s.kind].variants.find((v) => v.id === s.variant)!.note), `note for ${s.kind}`);
  at = i;
}
// The links in the brief round-trip through the share encoding.
const code = brief.match(/\/composer#([\w-]+)/)![1];
assert.equal(brief.match(/\/spec\.md\?d=([\w-]+)/)![1], code);
const back = decodeState(code)!;
assert.deepEqual(back.theme, theme);
assert.deepEqual(back.sections.map((s) => [s.kind, s.variant]), sections.map((s) => [s.kind, s.variant]));
assert.equal(designBrief(theme, sections, { origin: "https://x.test", kit: ".btn {}" }), brief, "deterministic");

// Single items, and the index lists every live kind and prim.
assert.ok(sectionBrief("hero", "split", theme).includes("`hero/split`"));
assert.ok(primBrief(prims[0]).includes(prims[0].summary));
const llms = llmsTxt();
for (const k of kinds) assert.ok(llms.includes(`/gallery/${k}.md`) && kindDoc(k).includes(`\`${k}/`), `kind ${k}`);
for (const p of prims) assert.ok(llms.includes(`/components/${p.id}.md`), `prim ${p.id}`);
// The kit is cut from src/style.css between two comment markers: fail loudly if they move.
const kit = kitCss(readFileSync(new URL("../src/style.css", import.meta.url), "utf8"));
for (const cls of [".theme {", ".wrap", ".btn-primary", ".card", "--color-accent"]) assert.ok(kit.includes(cls), `kit css lost ${cls}`);
console.log("agent-brief ok");
