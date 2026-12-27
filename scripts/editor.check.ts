// Run: node scripts/editor.check.ts  (the Node-safe parts of src/lib/editor; the editors are checked in the browser)
import assert from "node:assert/strict";
import { wordDiff } from "../src/lib/editor/diff.ts";
import {
  mockContinuation,
  mockProvider,
  mockTransform,
} from "../src/lib/editor/provider.ts";
import { composerExtensions } from "@clarusjs/editor/extensions";
import { renderHTML, validate } from "@clarusjs/editor/server";
import { Node } from "@clarusjs/editor/pm";
import { EditorState, TextSelection } from "@clarusjs/editor/pm";
import {
  blockOf,
  heading,
  hr,
  image,
  linkAt,
  lists,
  notion,
  quote,
  strike,
  tag,
  toMarkdown,
  unwrap,
  variable,
} from "../src/lib/editor/schema.ts";
// ponytail: buildSchema by path; the package's main entry doesn't load in Node (https://github.com/forinda/clarusjs/issues/1163)
const { buildSchema } = await import(
  new URL(
    "../node_modules/@clarusjs/editor/dist/core/schema.js",
    import.meta.url,
  ).href
);

const d = wordDiff("the quick fox", "the fast fox");
assert.deepEqual(d.map((p) => p.op).join(""), "=-+=");
assert.equal(
  d
    .filter((p) => p.op !== "+")
    .map((p) => p.text)
    .join(""),
  "the quick fox",
);
assert.equal(
  d
    .filter((p) => p.op !== "-")
    .map((p) => p.text)
    .join(""),
  "the fast fox",
);

assert.equal(
  mockTransform("i dont think teh plan works", "grammar"),
  "I don't think the plan works.",
);
assert.ok(
  mockTransform(
    "We really just need a very quick fix, honestly, today.",
    "shorten",
  ).length < 40,
);
assert.equal(
  mockContinuation("Our plan is"),
  mockContinuation("Our plan is"),
  "suggestions are deterministic",
);
let out = "";
for await (const w of mockProvider({ delay: 1 }).transform(
  "help the team",
  "rewrite",
))
  out += w;
assert.equal(out, "Support the group");
console.log("provider ok");

const { fitCount } = await import("../src/lib/editor/overflow.ts");
assert.equal(fitCount([30, 30, 30], 100, 30), 3, "all fit: no More button");
assert.equal(fitCount([30, 30, 30], 80, 30), 1, "More reserves its width");
assert.equal(fitCount([30, 30, 30], 10, 30), 0);
// Shrink-to-fit bar (bubble): content exactly as wide as the items must keep all of them.
assert.equal(fitCount([30, 30, 11], 71, 36), 3);
console.log("overflow ok");

// The site's schema on the package: parse rules (to-do/callout win over p/blockquote), server render, Markdown.
const exts = [
  ...composerExtensions({ codeBlocks: true, mentions: true }),
  strike,
  heading,
  lists,
  quote,
  hr,
  image,
  notion,
  tag,
  variable,
  unwrap,
];
const schema = buildSchema(exts);
const html =
  `<h2>Plan</h2><p data-todo="true">Ship <s>it</s></p><aside data-callout="📌">Note</aside>` +
  `<div data-toggle="closed"><p>More</p><p>Hidden</p></div><ul><li><p>a</p></li><li><p>b</p></li></ul>` +
  `<blockquote><p>q</p></blockquote><hr><p>Hi <span data-mention="ana">@Ana</span> <span data-tag="launch">#launch</span> <span data-var="name">name</span> <a href="https://x.dev">x</a></p>`;
const v = validate(html, exts, { format: "html" });
assert.ok(v.ok, "validates");
const doc = Node.fromJSON(schema, (v as { doc: object }).doc);
assert.deepEqual(
  doc.content.content.map((n) => n.type.name),
  [
    "heading",
    "todo",
    "callout",
    "toggle",
    "bullet_list",
    "blockquote",
    "horizontal_rule",
    "paragraph",
  ],
);
assert.equal(
  renderHTML(html, exts, { format: "html" }).includes('<p data-todo="true">'),
  true,
  "server renders a to-do",
);
assert.equal(
  renderHTML(`<figure><img src="javascript:alert(1)"></figure>`, exts, {
    format: "html",
  }).includes("javascript"),
  false,
  "image src checked",
);
assert.equal(
  toMarkdown(doc),
  [
    "## Plan",
    "- [x] Ship ~~it~~",
    "> 📌 Note",
    "<details><summary>More</summary>\n\nHidden\n\n</details>",
    "- a\n- b",
    "> q",
    "---",
    "Hi @Ana #launch {{name}} [x](https://x.dev)",
  ].join("\n\n"),
);
const at = (text: string) => {
  let pos = -1;
  doc.descendants((n, p) => {
    if (pos < 0 && n.isText && n.text!.includes(text))
      pos = p + n.text!.indexOf(text);
  });
  return EditorState.create({ doc, selection: TextSelection.create(doc, pos) });
};
assert.equal(blockOf(at("Plan")), "H2");
assert.equal(blockOf(at("b")), "UL");
assert.equal(blockOf(at("q")), "BLOCKQUOTE");
assert.equal(blockOf(at("Hidden")), "TOGGLE");
assert.equal(blockOf(at("Note")), "CALLOUT");
assert.deepEqual(linkAt(at("x")), {
  href: "https://x.dev",
  from: linkAt(at("x"))!.from,
  to: linkAt(at("x"))!.from + 1,
});
assert.equal(linkAt(at("Hi")), null);
console.log("schema ok");
