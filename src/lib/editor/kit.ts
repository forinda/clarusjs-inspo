// The site's layer over @clarusjs/editor: the block nodes, chips and plugins the demos need that 0.1.8 doesn't ship.
// Everything goes through the package's own extension points (defineExtension, Extension.plugins, addPlugin,
// suggestion); each piece that only exists because of a package gap names its issue, to delete when it lands.
//
// ponytail: remove the pinned prosemirror-* dependencies (package.json) when https://github.com/forinda/clarusjs/issues/1139 lands
import {
  base,
  bold,
  code,
  codeBlock,
  defineExtension,
  history,
  italic,
  link,
  markdownShortcuts,
  mention,
  placeholder,
  suggestion,
  type Editor,
  type Extension,
} from "@clarusjs/editor";
import { lift, setBlockType, toggleMark, wrapIn } from "prosemirror-commands";
import {
  InputRule,
  textblockTypeInputRule,
  wrappingInputRule,
} from "prosemirror-inputrules";
import type { MarkType, Node as PMNode, NodeType } from "prosemirror-model";
import {
  liftListItem,
  sinkListItem,
  splitListItem,
  wrapInList,
} from "prosemirror-schema-list";
import {
  NodeSelection,
  Plugin,
  PluginKey,
  TextSelection,
  type Command,
  type EditorState,
} from "prosemirror-state";
import {
  Decoration,
  DecorationSet,
  type EditorView,
  type NodeView,
} from "prosemirror-view";
import type { DiffPart } from "./diff.ts";

// ── extensions ──────────────────────────────────────────────────────────────
// ponytail: remove the block extensions below when https://github.com/forinda/clarusjs/issues/1143 lands

/** The text between two delimiters becomes `type` (as the package's markdownShortcuts does for its marks). */
const markRule = (re: RegExp, type: MarkType) =>
  new InputRule(re, (state, m, start, end) => {
    const from = start + m[0].indexOf(m[1]!);
    const to = from + m[1]!.length;
    return state.tr
      .delete(to, end)
      .addMark(from, to, type.create())
      .delete(start, from)
      .removeStoredMark(type);
  });

export const strike = defineExtension({
  name: "strike",
  marks: {
    strike: {
      parseDOM: [
        { tag: "s" },
        { tag: "del" },
        { tag: "strike" },
        { style: "text-decoration=line-through" },
      ],
      render: () => ["s", 0],
    },
  },
  commands: (s) => ({ strike: () => toggleMark(s.marks.strike!) }),
  keys: (s) => ({ "Mod-Shift-x": toggleMark(s.marks.strike!) }),
  inputRules: (s) => [
    markRule(/~~([^~\s](?:[^~]*[^~\s])?)~~$/, s.marks.strike!),
  ],
});

export const heading = defineExtension({
  name: "heading",
  requires: ["base"],
  nodes: {
    heading: {
      attrs: { level: { default: 1 } },
      content: "inline*",
      group: "block",
      defining: true,
      parseDOM: [1, 2, 3].map((level) => ({ tag: `h${level}`, attrs: { level } })),
      render: (n) => [`h${n.attrs.level}`, 0],
    },
  },
  commands: (s) => ({
    heading: (level: number) => setBlockType(s.nodes.heading!, { level }),
  }),
  inputRules: (s) => [
    textblockTypeInputRule(/^(#{1,3})\s$/, s.nodes.heading!, (m) => ({
      level: m[1]!.length,
    })),
  ],
});

export const quote = defineExtension({
  name: "quote",
  requires: ["base"],
  nodes: {
    blockquote: {
      content: "block+",
      group: "block",
      defining: true,
      parseDOM: [{ tag: "blockquote" }],
      render: () => ["blockquote", 0],
    },
  },
  commands: (s) => ({
    quote: (): Command => (state, dispatch) =>
      ancestor(state, "blockquote") >= 0
        ? lift(state, dispatch)
        : wrapIn(s.nodes.blockquote!)(state, dispatch),
  }),
  inputRules: (s) => [wrappingInputRule(/^\s*>\s$/, s.nodes.blockquote!)],
});

const toggleList =
  (type: NodeType, item: NodeType): Command =>
  (state, dispatch) => {
    const d = listDepth(state);
    if (d < 0) return wrapInList(type)(state, dispatch);
    const { $from } = state.selection;
    if ($from.node(d).type === type) return liftListItem(item)(state, dispatch);
    dispatch?.(state.tr.setNodeMarkup($from.before(d), type));
    return true;
  };
const listDepth = (state: EditorState) => {
  const { $from } = state.selection;
  for (let d = $from.depth; d > 0; d--)
    if (/_list$/.test($from.node(d).type.name)) return d;
  return -1;
};

export const lists = defineExtension({
  name: "lists",
  requires: ["base"],
  nodes: {
    bullet_list: {
      content: "list_item+",
      group: "block",
      parseDOM: [{ tag: "ul" }],
      render: () => ["ul", 0],
    },
    ordered_list: {
      content: "list_item+",
      group: "block",
      parseDOM: [{ tag: "ol" }],
      render: () => ["ol", 0],
    },
    list_item: {
      content: "paragraph block*",
      defining: true,
      parseDOM: [{ tag: "li" }],
      render: () => ["li", 0],
    },
  },
  commands: (s) => ({
    bulletList: () => toggleList(s.nodes.bullet_list!, s.nodes.list_item!),
    orderedList: () => toggleList(s.nodes.ordered_list!, s.nodes.list_item!),
    liftListItem: () => liftListItem(s.nodes.list_item!),
  }),
  keys: (s) => ({
    Tab: sinkListItem(s.nodes.list_item!),
    "Shift-Tab": liftListItem(s.nodes.list_item!),
  }),
  inputRules: (s) => [
    wrappingInputRule(/^\s*[-*]\s$/, s.nodes.bullet_list!),
    wrappingInputRule(/^1\.\s$/, s.nodes.ordered_list!),
  ],
});

/** A block after the top-level one the selection is in (in place of it, when that's an empty paragraph). */
const insertBlockAfter = (state: EditorState, node: PMNode) => {
  const { $from } = state.selection;
  if ($from.depth === 1 && $from.parent.type.name === "paragraph" && !$from.parent.content.size) {
    const at = $from.before(1);
    return { tr: state.tr.replaceWith(at, $from.after(1), node), at };
  }
  const at = $from.depth ? $from.after(1) : state.doc.content.size;
  return { tr: state.tr.insert(at, node), at };
};

export const hr = defineExtension({
  name: "hr",
  requires: ["base"],
  nodes: {
    horizontal_rule: {
      group: "block",
      parseDOM: [{ tag: "hr" }],
      render: () => ["hr"],
    },
  },
  commands: (s) => ({
    hr: (): Command => (state, dispatch) => {
      const { tr, at } = insertBlockAfter(state, s.nodes.horizontal_rule!.create());
      // the caret goes to the block after the rule (a new paragraph when there's none)
      const next = at + 1;
      if (!tr.doc.nodeAt(next)?.isTextblock) tr.insert(next, s.nodes.paragraph!.create());
      dispatch?.(tr.setSelection(TextSelection.create(tr.doc, next + 1)).scrollIntoView());
      return true;
    },
  }),
  inputRules: (s) => [
    new InputRule(/^---$/, (state, _m, start) => {
      const $s = state.doc.resolve(start);
      const from = $s.before();
      const tr = state.tr.replaceWith(from, $s.after(), [
        s.nodes.horizontal_rule!.create(),
        s.nodes.paragraph!.create(),
      ]);
      return tr.setSelection(TextSelection.create(tr.doc, from + 2));
    }),
  ],
});

export const image = defineExtension({
  name: "image",
  requires: ["base"],
  nodes: {
    image: {
      attrs: { src: {}, alt: { default: "" } },
      group: "block",
      atom: true,
      draggable: true,
      parseDOM: [
        {
          tag: "figure",
          getAttrs: (d) => {
            const img = (d as HTMLElement).querySelector("img");
            return img
              ? { src: img.getAttribute("src"), alt: img.getAttribute("alt") ?? "" }
              : false;
          },
        },
      ],
      // src goes through the package's attribute check (safeSpec), as link's href does
      render: (n) => ["figure", ["img", { src: n.attrs.src, alt: n.attrs.alt }]],
    },
  },
  commands: (s) => ({
    image: (src: string, alt = ""): Command => (state, dispatch) => {
      dispatch?.(insertBlockAfter(state, s.nodes.image!.create({ src, alt })).tr);
      return true;
    },
  }),
});

const CALLOUTS = ["💡", "📌", "⚠️", "✅", "🔥"];

// ponytail: node views ride on a plugin (Extension has no nodeViews); simplify when https://github.com/forinda/clarusjs/issues/1157 lands
const views = (nodeViews: Record<string, (n: PMNode, v: EditorView, pos: () => number | undefined) => NodeView>) =>
  new Plugin({ props: { nodeViews } });
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};
const setAttrs = (v: EditorView, pos: number | undefined, attrs: Record<string, unknown>) => {
  if (pos === undefined) return;
  const node = v.state.doc.nodeAt(pos);
  if (node) v.dispatch(v.state.tr.setNodeMarkup(pos, null, { ...node.attrs, ...attrs }));
};

/** Notion's blocks: a to-do (checkbox), a toggle (a summary line, the rest folds) and a callout (emoji + text). */
export const notion = defineExtension({
  name: "notion",
  requires: ["base"],
  nodes: {
    todo: {
      attrs: { checked: { default: false } },
      content: "inline*",
      group: "block",
      defining: true,
      parseDOM: [
        {
          tag: "p[data-todo]",
          priority: 60,
          getAttrs: (d) => ({ checked: (d as HTMLElement).dataset.todo === "true" }),
        },
      ],
      render: (n) => ["p", { "data-todo": String(n.attrs.checked) }, 0],
    },
    toggle: {
      attrs: { open: { default: true } },
      content: "paragraph block*",
      group: "block",
      defining: true,
      parseDOM: [
        {
          tag: "div[data-toggle]",
          getAttrs: (d) => ({ open: (d as HTMLElement).dataset.toggle !== "closed" }),
        },
      ],
      render: (n) => ["div", { "data-toggle": n.attrs.open ? "open" : "closed" }, 0],
    },
    callout: {
      attrs: { emoji: { default: "💡" } },
      content: "inline*",
      group: "block",
      defining: true,
      parseDOM: [
        {
          tag: "aside[data-callout]",
          getAttrs: (d) => ({ emoji: (d as HTMLElement).dataset.callout || "💡" }),
        },
      ],
      render: (n) => ["aside", { "data-callout": n.attrs.emoji }, 0],
    },
  },
  commands: (s) => ({
    todo: () => setBlockType(s.nodes.todo!),
    callout: () => setBlockType(s.nodes.callout!),
    toggle: () => wrapIn(s.nodes.toggle!),
  }),
  inputRules: (s) => [
    textblockTypeInputRule(/^\[\]\s$/, s.nodes.todo!),
    textblockTypeInputRule(/^!\s$/, s.nodes.callout!),
  ],
  plugins: () => [
    views({
      todo(node, view, pos) {
        const dom = el("p", { "data-todo": String(node.attrs.checked) });
        const box = el("input", { type: "checkbox", "aria-label": "Done", contenteditable: "false" });
        box.checked = node.attrs.checked;
        box.addEventListener("change", () => setAttrs(view, pos(), { checked: box.checked }));
        const contentDOM = el("span");
        dom.append(box, contentDOM);
        return {
          dom,
          contentDOM,
          stopEvent: (e) => e.target === box,
          ignoreMutation: (m) => m.target === box || m.target === dom,
          update(n) {
            if (n.type !== node.type) return false;
            dom.dataset.todo = String(n.attrs.checked);
            box.checked = n.attrs.checked;
            return true;
          },
        };
      },
      toggle(node, view, pos) {
        const dom = el("div", { "data-toggle": node.attrs.open ? "open" : "closed" });
        const btn = el("button", { type: "button", contenteditable: "false", "data-toggle-btn": "", "aria-label": "Toggle" });
        btn.setAttribute("aria-expanded", String(node.attrs.open));
        btn.addEventListener("mousedown", (e) => e.preventDefault());
        btn.addEventListener("click", () => setAttrs(view, pos(), { open: btn.getAttribute("aria-expanded") !== "true" }));
        const contentDOM = el("div", { "data-toggle-body": "" });
        dom.append(btn, contentDOM);
        return {
          dom,
          contentDOM,
          stopEvent: (e) => btn.contains(e.target as Node),
          ignoreMutation: (m) => btn.contains(m.target) || m.target === dom,
          update(n) {
            if (n.type !== node.type) return false;
            dom.dataset.toggle = n.attrs.open ? "open" : "closed";
            btn.setAttribute("aria-expanded", String(n.attrs.open));
            return true;
          },
        };
      },
      callout(node, view, pos) {
        const dom = el("aside", { "data-callout": node.attrs.emoji });
        const btn = el("button", { type: "button", contenteditable: "false", "data-callout-btn": "", "aria-label": "Change icon" });
        btn.textContent = node.attrs.emoji;
        btn.addEventListener("mousedown", (e) => e.preventDefault());
        btn.addEventListener("click", () => {
          const i = CALLOUTS.indexOf(btn.textContent ?? "");
          setAttrs(view, pos(), { emoji: CALLOUTS[(i + 1) % CALLOUTS.length] });
        });
        const contentDOM = el("div");
        dom.append(btn, contentDOM);
        return {
          dom,
          contentDOM,
          stopEvent: (e) => btn.contains(e.target as Node),
          ignoreMutation: (m) => btn.contains(m.target) || m.target === dom,
          update(n) {
            if (n.type !== node.type) return false;
            dom.dataset.callout = n.attrs.emoji;
            btn.textContent = n.attrs.emoji;
            return true;
          },
        };
      },
    }),
  ],
});

/** An inline chip node with an id and a label, inserted in place of a suggestion's trigger and query. */
const chip = (name: string, attr: string, prefix: string) =>
  defineExtension({
    name,
    requires: ["base"],
    nodes: {
      [name]: {
        attrs: { id: {}, label: {} },
        inline: true,
        group: "inline",
        atom: true,
        selectable: false,
        parseDOM: [
          {
            tag: `span[${attr}]`,
            getAttrs: (d) => ({
              id: (d as HTMLElement).getAttribute(attr),
              label: ((d as HTMLElement).textContent ?? "").replace(prefix, ""),
            }),
          },
        ],
        leafText: (n) => prefix + n.attrs.label,
        render: (n) => ["span", { [attr]: n.attrs.id }, prefix + n.attrs.label],
      },
    },
    commands: (s) => ({
      [name]:
        (attrs: { id: string; label: string }, range?: { from: number; to: number }): Command =>
        (state, dispatch) => {
          const { from, to } = range ?? state.selection;
          dispatch?.(
            state.tr
              .replaceWith(from, to, [s.nodes[name]!.create(attrs), s.text(" ")])
              .scrollIntoView(),
          );
          return true;
        },
    }),
  });

/** #channel chips (Slack). */
export const tag = chip("tag", "data-tag", "#");

/** {{variable}} chips (prompt templates): typed in full, or picked from the {{ list. */
export const variable = defineExtension({
  name: "variable",
  requires: ["base"],
  nodes: {
    variable: {
      attrs: { name: {} },
      inline: true,
      group: "inline",
      atom: true,
      selectable: false,
      parseDOM: [
        { tag: "span[data-var]", getAttrs: (d) => ({ name: (d as HTMLElement).dataset.var }) },
      ],
      leafText: (n) => `{{${n.attrs.name}}}`,
      render: (n) => ["span", { "data-var": n.attrs.name }, n.attrs.name],
    },
  },
  commands: (s) => ({
    variable:
      (name: string, range?: { from: number; to: number }): Command =>
      (state, dispatch) => {
        const { from, to } = range ?? state.selection;
        dispatch?.(state.tr.replaceWith(from, to, s.nodes.variable!.create({ name })).scrollIntoView());
        return true;
      },
  }),
  inputRules: (s) => [
    new InputRule(/\{\{\s*([A-Za-z_]\w{0,30})\s*\}\}$/, (state, m, start, end) =>
      state.tr.replaceWith(start, end, s.nodes.variable!.create({ name: m[1] })),
    ),
  ],
});

/** Lifts out of lists, quotes and toggles. */
const unwrap = defineExtension({
  name: "unwrap",
  commands: (s) => ({
    lift: () => lift,
    setParagraph: () => setBlockType(s.nodes.paragraph!),
  }),
});

/** The extension lists the demos run. Same options, same list (the package's content() caches by identity). */
const kits = new Map<string, Extension[]>();
export function kit(
  name: "rich" | "agentic" | "blocks" | "slack" | "template" | "message",
  text = "",
): Extension[] {
  const key = name + text;
  let list = kits.get(key);
  if (list) return list;
  const marks = [bold, italic, code, link, strike];
  const ph = text ? [placeholder(text)] : [];
  list =
    name === "rich"
      ? [base, ...marks, heading, lists, quote, codeBlock, image, hr, unwrap, markdownShortcuts, history, ...ph]
      : name === "agentic"
        ? [base, bold, italic, code, link, heading, lists, quote, mention, unwrap, history, ...ph]
        : name === "blocks"
          ? [base, ...marks, heading, lists, quote, codeBlock, hr, image, notion, unwrap, markdownShortcuts, history, ...ph]
          : name === "slack" || name === "message"
            ? [base, ...marks, lists, quote, codeBlock, mention, tag, unwrap, markdownShortcuts, history, ...ph]
            : [base, variable, history, ...ph];
  kits.set(key, list);
  return list;
}

// ── reading the state (for toolbars) ────────────────────────────────────────
// ponytail: blockOf/marksOf stand in for active(); remove when https://github.com/forinda/clarusjs/issues/1140 lands

export type BlockTag =
  | "P" | "H1" | "H2" | "H3" | "BLOCKQUOTE" | "PRE" | "UL" | "OL" | "TODO" | "TOGGLE" | "CALLOUT" | "HR";
export type MarkTag = "STRONG" | "EM" | "S" | "CODE";
const MARK: Record<MarkTag, [command: string, mark: string]> = {
  STRONG: ["bold", "strong"],
  EM: ["italic", "em"],
  S: ["strike", "strike"],
  CODE: ["code", "code"],
};
export const isMark = (id: string): id is MarkTag => id in MARK;

const ancestor = (state: EditorState, name: string) => {
  const { $from } = state.selection;
  for (let d = $from.depth; d > 0; d--) if ($from.node(d).type.name === name) return d;
  return -1;
};

/** The block kind at the selection, innermost text block first, then the list, quote or toggle around it. */
export function blockOf(state: EditorState): BlockTag {
  const p = state.selection.$from.parent;
  if (p.type.name === "heading") return `H${p.attrs.level}` as BlockTag;
  const own: Record<string, BlockTag> = { code_block: "PRE", todo: "TODO", callout: "CALLOUT" };
  if (own[p.type.name]) return own[p.type.name]!;
  const d = listDepth(state);
  if (d >= 0) return state.selection.$from.node(d).type.name === "ordered_list" ? "OL" : "UL";
  if (ancestor(state, "blockquote") >= 0) return "BLOCKQUOTE";
  if (ancestor(state, "toggle") >= 0) return "TOGGLE";
  return "P";
}

/** The link at the selection: its href and range, or null. */
export function linkAt(state: EditorState): { href: string; from: number; to: number } | null {
  const type = state.schema.marks.link;
  if (!type) return null;
  const { $from, from, to } = state.selection;
  const start = $from.start();
  let found: { href: string; from: number; to: number } | null = null;
  let pos = start;
  $from.parent.forEach((child) => {
    const end = pos + child.nodeSize;
    const m = type.isInSet(child.marks);
    if (m) {
      if (found && found.to === pos && found.href === m.attrs.href) found.to = end;
      else if (!found || found.to < from) found = { href: m.attrs.href, from: pos, to: end };
    }
    pos = end;
  });
  const f = found as { href: string; from: number; to: number } | null;
  return f && f.from <= from && to <= f.to && (from < f.to || from === to) ? f : null;
}

/** What a toolbar shows: marks, block, link, history. */
export function stateOf(ed: Editor) {
  const s = ed.view.state; // not ed.state: plugin views run before that signal updates
  const has = (m: string) => {
    const t = s.schema.marks[m];
    if (!t) return false;
    const { from, to, empty, $from } = s.selection;
    return empty ? !!t.isInSet(s.storedMarks ?? $from.marks()) : s.doc.rangeHasMark(from, to, t);
  };
  return {
    strong: has("strong"),
    em: has("em"),
    s: has("strike"),
    code: has("code"),
    link: linkAt(s)?.href ?? null,
    block: blockOf(s),
    collapsed: s.selection.empty,
    undo: ed.can("undo"),
    redo: ed.can("redo"),
  };
}

// ── commands by toolbar id ──────────────────────────────────────────────────
// ponytail: the site maps ids to run(name, ...args) itself; remove when https://github.com/forinda/clarusjs/issues/1148 lands

export const toggleMarkTag = (ed: Editor, id: MarkTag) => ed.run(MARK[id][0]);

/** Turns the selected block into `tag` (or back into a paragraph if it already is one). */
export function setBlock(ed: Editor, tag: BlockTag | "IMAGE", src = "") {
  const cur = blockOf(ed.view.state);
  const plain = () => {
    for (let i = 0; i < 4 && (ed.run("liftListItem") || ed.run("lift")); i++);
    return ed.run("setParagraph");
  };
  if (tag === "IMAGE") return ed.run("image", src, "Placeholder image");
  if (tag === "HR") return ed.run("hr");
  if (tag === cur && tag !== "P") {
    if (tag === "UL" || tag === "OL") return ed.run(tag === "UL" ? "bulletList" : "orderedList");
    if (tag === "BLOCKQUOTE" || tag === "TOGGLE") return ed.run("lift");
    return ed.run(tag === "PRE" ? "codeBlock" : "setParagraph");
  }
  if (tag === "P") return plain();
  const textblock: Partial<Record<BlockTag, [string, ...unknown[]]>> = {
    H1: ["heading", 1], H2: ["heading", 2], H3: ["heading", 3],
    TODO: ["todo"], CALLOUT: ["callout"], PRE: ["codeBlock"],
  };
  const t = textblock[tag];
  if (t) return ed.run(...t) || (plain(), ed.run(...t));
  const wrap: Partial<Record<BlockTag, string>> = {
    UL: "bulletList", OL: "orderedList", BLOCKQUOTE: "quote", TOGGLE: "toggle",
  };
  const w = wrap[tag]!;
  return ed.run(w) || (cur !== "P" && (plain(), ed.run(w)));
}

/** Sets or removes the link on a saved selection (the link field took focus). Empty href removes it. */
export function setLink(ed: Editor, href: string, sel: { from: number; to: number } | null) {
  const v = ed.view;
  if (sel) {
    const max = v.state.doc.content.size;
    v.dispatch(v.state.tr.setSelection(TextSelection.create(v.state.doc, Math.min(sel.from, max), Math.min(sel.to, max))));
  }
  const at = linkAt(v.state);
  if (!href) return ed.run("unlink");
  if (v.state.selection.empty && at)
    v.dispatch(v.state.tr.setSelection(TextSelection.create(v.state.doc, at.from, at.to)));
  const ok = ed.run("link", /^[a-z][\w+.-]*:|^[/#]/i.test(href) ? href : "https://" + href);
  ed.focus();
  return ok;
}

// ── geometry ────────────────────────────────────────────────────────────────

/** The selection's box in the viewport (for a bubble). */
export function selectionRect(view: EditorView) {
  const { from, to } = view.state.selection;
  const a = view.coordsAtPos(from);
  const b = view.coordsAtPos(to);
  return { left: Math.min(a.left, b.left), right: Math.max(a.right, b.right), top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom) };
}
/** The text of the caret's block before it (leaves as U+FFFC). */
export const textBefore = (state: EditorState) => {
  const { $from } = state.selection;
  return $from.parent.textBetween(0, $from.parentOffset, undefined, "￼");
};
export const textAfter = (state: EditorState) => {
  const { $to } = state.selection;
  return $to.parent.textBetween($to.parentOffset, $to.parent.content.size, undefined, "￼");
};

/** Calls `changed` after every document change and `moved` after a selection-only one. */
export function watch(ed: Editor, changed: () => void, moved: () => void = changed) {
  return ed.addPlugin({
    view: () => ({
      update: (v, prev) => (v.state.doc.eq(prev.doc) ? (v.state.selection.eq(prev.selection) ? undefined : moved()) : changed()),
    }),
  });
}

// ── behaviour the package doesn't have yet ──────────────────────────────────

/** Turns editing off until the returned function is called. */
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1141 lands (a plugin's editable: false wins over the view's)
export const readOnly = (ed: Editor) => ed.addPlugin({ props: { editable: () => false } });

/**
 * Enter in a list item splits it (an empty one leaves the list); in a to-do it starts the next to-do. Added with
 * addPlugin so it runs before the editor's own Enter (send, or a plain split).
 */
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1142 lands (an extension's keys can't bind Enter)
export function blockEnter(ed: Editor) {
  const s = ed.schema;
  return ed.addPlugin({
    props: {
      handleKeyDown(view, e) {
        if (e.key !== "Enter" || e.shiftKey || e.metaKey || e.ctrlKey) return false;
        if (e.isComposing || e.keyCode === 229 || view.composing) return false; // the package's IME guard, copied
        const { $from } = view.state.selection;
        const li = s.nodes.list_item;
        if (li && $from.depth > 1 && $from.node(-1).type === li)
          return splitListItem(li)(view.state, view.dispatch) || liftListItem(li)(view.state, view.dispatch);
        if (s.nodes.todo && $from.parent.type === s.nodes.todo) {
          if (!$from.parent.content.size) return setBlockType(s.nodes.paragraph!)(view.state, view.dispatch);
          view.dispatch(view.state.tr.split($from.pos, 1, [{ type: s.nodes.todo, attrs: { checked: false } }]).scrollIntoView());
          return true;
        }
        return false;
      },
    },
  });
}

const ghostKey = new PluginKey<{ text: string; pos: number } | null>("ghost");
/**
 * Ghost text at the caret: show(text) offers it, Tab accepts, Esc dismisses, typing its next characters keeps the rest,
 * anything else clears it. A widget decoration: never in the value or the history.
 */
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1146 lands
export function ghost(ed: Editor) {
  const remove = ed.addPlugin({
    key: ghostKey,
    state: {
      init: () => null,
      apply(tr, g) {
        const meta = tr.getMeta(ghostKey);
        if (meta !== undefined) return meta;
        if (!g) return null;
        if (tr.docChanged) {
          const to = tr.mapping.map(g.pos);
          const typed = to > g.pos ? tr.doc.textBetween(g.pos, to) : "";
          return typed && g.text.startsWith(typed) && tr.selection.head === to && typed.length < g.text.length
            ? { text: g.text.slice(typed.length), pos: to }
            : null;
        }
        return tr.selectionSet ? null : g;
      },
    },
    props: {
      decorations(state) {
        const g = ghostKey.getState(state);
        if (!g) return null;
        const w = () => {
          const span = el("span", { "data-ghost": "", "aria-hidden": "true" });
          span.textContent = g.text;
          return span;
        };
        return DecorationSet.create(state.doc, [Decoration.widget(g.pos, w, { side: 1, key: "g" + g.text })]);
      },
      handleKeyDown(view, e) {
        const g = ghostKey.getState(view.state);
        if (!g) return false;
        if (e.key === "Tab" && !e.shiftKey) {
          view.dispatch(view.state.tr.insertText(g.text, g.pos).setMeta(ghostKey, null).scrollIntoView());
          return true;
        }
        if (e.key === "Escape") {
          view.dispatch(view.state.tr.setMeta(ghostKey, null));
          return true;
        }
        return false;
      },
    },
  });
  const v = ed.view;
  return {
    show: (text: string) =>
      v.dispatch(v.state.tr.setMeta(ghostKey, text ? { text, pos: v.state.selection.head } : null)),
    text: () => ghostKey.getState(v.state)?.text ?? "",
    remove,
  };
}

const diffKey = new PluginKey<DecorationSet>("diff");
/**
 * A pending change over [from, to] in one text block: render(parts) shows a word diff (deletions struck through,
 * insertions as widgets), accept(text) replaces the range in one step, reject() leaves it. Read-only meanwhile.
 */
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1147 lands
export function propose(ed: Editor, from: number, to: number) {
  const v = ed.view;
  const $from = v.state.doc.resolve(from);
  to = Math.min(to, $from.end()); // ponytail: one text block; a diff across blocks needs position mapping per block
  // a leaf (a mention) is one position: U+FFFC keeps text offsets equal to positions
  const orig = v.state.doc.textBetween(from, to, undefined, "￼");
  const unlock = readOnly(ed);
  const remove = ed.addPlugin({
    key: diffKey,
    state: {
      init: () => DecorationSet.empty,
      apply: (tr, set) => tr.getMeta(diffKey) ?? set.map(tr.mapping, tr.doc),
    },
    props: { decorations: (s) => diffKey.getState(s) },
  });
  const done = () => (remove(), unlock());
  return {
    orig,
    from,
    to,
    render(parts: DiffPart[]) {
      const decos: Decoration[] = [];
      let pos = from;
      parts.forEach((p, i) => {
        if (p.op === "=") return void (pos += p.text.length);
        if (p.op === "-") {
          decos.push(Decoration.inline(pos, pos + p.text.length, { nodeName: "del", "data-diff": "del" }));
          return void (pos += p.text.length);
        }
        const at = pos;
        decos.push(
          Decoration.widget(at, () => {
            const ins = el("ins", { "data-diff": "ins" });
            ins.textContent = p.text;
            return ins;
          }, { side: -1, key: `i${i}${p.text}` }),
        );
      });
      v.dispatch(v.state.tr.setMeta(diffKey, DecorationSet.create(v.state.doc, decos)));
    },
    accept(text: string) {
      done();
      v.dispatch(v.state.tr.insertText(text.replaceAll("￼", ""), from, to).scrollIntoView());
    },
    reject() {
      done();
      v.dispatch(v.state.tr.setSelection(TextSelection.create(v.state.doc, from, to)));
    },
  };
}

// ── suggestions with richer options ─────────────────────────────────────────

export type Option = { id: string; label: string; [k: string]: unknown };
/**
 * The package's suggestion() behaviour, with a trigger it doesn't type yet (#, {{) and options decorated after it
 * renders them as text (icons, avatars, hints). Also keeps the active option scrolled into view.
 */
// ponytail: remove the cast when https://github.com/forinda/clarusjs/issues/1144 lands, and the MutationObserver when https://github.com/forinda/clarusjs/issues/1145 lands
export function suggest<T extends Option>(
  list: HTMLElement,
  editorEl: Element,
  o: {
    char: string;
    search(q: string): T[] | Promise<T[]>;
    pick(item: T, range: { from: number; to: number }, ed: Editor): void;
    decorate?(li: HTMLElement, item: T): void;
    minLength?: number;
  },
) {
  const byLabel = new Map<string, T>();
  const stop = suggestion(list, {
    editor: editorEl,
    char: o.char as "@",
    minLength: o.minLength,
    search: async (q) => {
      const items = await o.search(q);
      for (const i of items) byLabel.set(i.label, i);
      return items;
    },
    pick: (item, range, ed) => o.pick(item as T, range, ed),
  });
  const mo = new MutationObserver(() => {
    for (const li of list.children as HTMLCollectionOf<HTMLElement>) {
      const item = byLabel.get(li.textContent ?? "");
      if (item && o.decorate && li.dataset.rich === undefined) {
        li.dataset.rich = "";
        o.decorate(li, item);
      }
      if (li.getAttribute("aria-selected") === "true") li.scrollIntoView({ block: "nearest" });
    }
  });
  mo.observe(list, { childList: true });
  return () => (mo.disconnect(), stop());
}

/** Decorations for suggestion options: an icon cloned from a hidden sprite, the label, and a muted hint. */
export function option(li: HTMLElement, label: string, hint = "", lead?: Node | null) {
  const text = el("span", { class: "min-w-0 flex-1" });
  const l = el("span", { class: "block truncate" });
  l.textContent = label;
  text.append(l);
  if (hint) {
    const h = el("span", { class: "text-muted block truncate text-[11px]", "data-part": "suggestion-hint" });
    h.textContent = hint;
    text.append(h);
  }
  li.replaceChildren(...(lead ? [lead] : []), text);
}
export const avatar = (initials: string) => {
  const s = el("span", { class: "bg-accent-soft grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold", "aria-hidden": "true" });
  s.textContent = initials;
  return s;
};
export const iconFrom = (root: ParentNode | null, name: string) => {
  const svg = root?.querySelector(`[data-kit-icon="${name}"]`)?.firstElementChild;
  const box = el("span", { class: "border-border bg-bg text-muted grid size-7 shrink-0 place-items-center rounded-md border", "aria-hidden": "true" });
  if (svg) box.append(svg.cloneNode(true));
  return box;
};

// ── blocks: move, select ────────────────────────────────────────────────────

/** The top-level block under a viewport y (the last one below it), as its position and DOM. */
export function blockAtY(view: EditorView, y: number): { pos: number; dom: HTMLElement } | null {
  let last: { pos: number; dom: HTMLElement } | null = null;
  for (let i = 0, pos = 0; i < view.state.doc.childCount; pos += view.state.doc.child(i++).nodeSize) {
    const dom = view.nodeDOM(pos) as HTMLElement | null;
    if (!dom) continue;
    last = { pos, dom };
    if (dom.getBoundingClientRect().bottom >= y) return last;
  }
  return last;
}

/** The top-level block holding the selection. */
export function blockAtSelection(view: EditorView) {
  const { $from } = view.state.selection;
  if (!$from.depth) return null;
  const pos = $from.before(1);
  return { pos, dom: view.nodeDOM(pos) as HTMLElement };
}

/** Moves the top-level block at `from` before or after the one at `target`, as one undo step. */
export function moveBlock(view: EditorView, from: number, target: number, after: boolean) {
  const { doc } = view.state;
  const node = doc.nodeAt(from);
  const t = doc.nodeAt(target);
  if (!node || !t || from === target) return;
  const to = after ? target + t.nodeSize : target;
  if (to === from || to === from + node.nodeSize) return;
  const tr = view.state.tr.delete(from, from + node.nodeSize);
  const at = tr.mapping.map(to);
  tr.insert(at, node);
  tr.setSelection(node.isAtom ? NodeSelection.create(tr.doc, at) : TextSelection.near(tr.doc.resolve(at + 1)));
  view.dispatch(tr.scrollIntoView());
}

/** Puts the caret at the end (or start) of the top-level block at `pos`. */
export function caretIn(view: EditorView, pos: number, end = true) {
  const node = view.state.doc.nodeAt(pos);
  if (!node) return;
  const sel = node.isAtom
    ? NodeSelection.create(view.state.doc, pos)
    : TextSelection.near(view.state.doc.resolve(end ? pos + node.nodeSize - 1 : pos + 1), end ? -1 : 1);
  view.dispatch(view.state.tr.setSelection(sel));
  view.focus();
}

/** Inserts an empty paragraph after the block at `pos` and types "/" in it (the block menu opens). */
export function insertSlashAfter(view: EditorView, pos: number) {
  const node = view.state.doc.nodeAt(pos);
  if (!node) return;
  const at = pos + node.nodeSize;
  const tr = view.state.tr.insert(at, view.state.schema.nodes.paragraph!.create());
  tr.setSelection(TextSelection.create(tr.doc, at + 1)).insertText("/");
  view.dispatch(tr.scrollIntoView());
  view.focus();
}

// ── Markdown out ────────────────────────────────────────────────────────────
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1153 lands; no escaping of literal markdown characters

function inline(n: PMNode): string {
  let out = "";
  n.forEach((c) => {
    if (!c.isText) return void (out += c.type.name === "hard_break" ? "\n" : (c.type.spec.leafText?.(c) ?? ""));
    let t = c.text!;
    for (const m of c.marks) {
      const name = m.type.name;
      if (name === "code") t = "`" + t + "`";
      else if (name === "strong") t = `**${t}**`;
      else if (name === "em") t = `_${t}_`;
      else if (name === "strike") t = `~~${t}~~`;
      else if (name === "link") t = `[${t}](${m.attrs.href})`;
    }
    out += t;
  });
  return out;
}
const indent = (s: string, by: string) => s.replace(/\n/g, "\n" + by);
function block(n: PMNode): string {
  const kids = () => { const out: string[] = []; n.forEach((c) => void out.push(block(c))); return out; };
  switch (n.type.name) {
    case "heading": return "#".repeat(n.attrs.level) + " " + inline(n);
    case "blockquote": return kids().join("\n\n").split("\n").map((l) => "> " + l).join("\n");
    case "code_block": return "```\n" + n.textContent + "\n```";
    case "bullet_list": return kids().map((k) => "- " + indent(k, "  ")).join("\n");
    case "ordered_list": return kids().map((k, i) => `${i + 1}. ` + indent(k, "   ")).join("\n");
    case "list_item": return kids().join("\n");
    case "todo": return `- [${n.attrs.checked ? "x" : " "}] ${inline(n)}`;
    case "toggle": { const [head = "", ...rest] = kids(); return `<details><summary>${head}</summary>\n\n${rest.join("\n\n")}\n\n</details>`; }
    case "callout": return `> ${n.attrs.emoji} ${inline(n)}`;
    case "horizontal_rule": return "---";
    case "image": return `![${n.attrs.alt}](${n.attrs.src})`;
    default: return inline(n);
  }
}
export const toMarkdown = (doc: PMNode) => {
  const out: string[] = [];
  doc.forEach((c) => { const b = block(c); if (b.trim()) out.push(b); });
  return out.join("\n\n");
};
