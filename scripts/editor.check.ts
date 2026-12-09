// Run: node scripts/editor.check.ts  (pure parts of src/lib/editor; DOM parts are checked in the browser)
import assert from "node:assert/strict";
import { matchBlock, matchInline, matchTrigger } from "../src/lib/editor/rules.ts";
import { wordDiff } from "../src/lib/editor/diff.ts";
import { mockContinuation, mockProvider, mockTransform } from "../src/lib/editor/provider.ts";

assert.equal(matchBlock("# "), "H1");
assert.equal(matchBlock("## "), "H2");
assert.equal(matchBlock("- "), "UL");
assert.equal(matchBlock("1. "), "OL");
assert.equal(matchBlock("> "), "BLOCKQUOTE");
assert.equal(matchBlock("```"), "PRE");
assert.equal(matchBlock("#x "), null);
assert.deepEqual(matchInline("say **bold**"), { from: 4, inner: "bold", tag: "STRONG" });
assert.deepEqual(matchInline("an _it_"), { from: 3, inner: "it", tag: "EM" });
assert.equal(matchInline("snake_case_"), null);
assert.deepEqual(matchInline("run `npm i`"), { from: 4, inner: "npm i", tag: "CODE" });
assert.equal(matchInline("``"), null);
assert.equal(matchTrigger("hi /he", "/"), "he");
assert.equal(matchTrigger("a@b", "@"), null);
assert.equal(matchTrigger("@an", "@"), "an");

const d = wordDiff("the quick fox", "the fast fox");
assert.deepEqual(d.map((p) => p.op).join(""), "=-+=");
assert.equal(d.filter((p) => p.op !== "+").map((p) => p.text).join(""), "the quick fox");
assert.equal(d.filter((p) => p.op !== "-").map((p) => p.text).join(""), "the fast fox");

assert.equal(mockTransform("i dont think teh plan works", "grammar"), "I don't think the plan works.");
assert.ok(mockTransform("We really just need a very quick fix, honestly, today.", "shorten").length < 40);
assert.equal(mockContinuation("Our plan is"), mockContinuation("Our plan is"), "suggestions are deterministic");
let out = "";
for await (const w of mockProvider({ delay: 1 }).transform("help the team", "rewrite")) out += w;
assert.equal(out, "Support the group");
console.log("editor ok");

const { fitCount } = await import("../src/lib/editor/overflow.ts");
assert.equal(fitCount([30, 30, 30], 100, 30), 3, "all fit: no More button");
assert.equal(fitCount([30, 30, 30], 80, 30), 1, "More reserves its width");
assert.equal(fitCount([30, 30, 30], 10, 30), 0);
console.log("overflow ok");
// Shrink-to-fit bar (bubble): content exactly as wide as the items must keep all of them.
assert.equal(fitCount([30, 30, 11], 71, 36), 3);
console.log("bubble fit ok");
