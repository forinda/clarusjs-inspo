// The site's schema pieces for @clarusjs/editor: block nodes, node views, chips, reading the block at the selection,
// and Markdown out. No runtime import from the package (only its types), so scripts/editor.check.ts runs it in Node.
// ponytail: defineExtension is the identity; import it from the package when its main entry loads in Node (https://github.com/forinda/clarusjs/issues/1163)
import type { Extension } from "@clarusjs/editor";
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
  Plugin,
  TextSelection,
  type Command,
  type EditorState,
} from "prosemirror-state";
import type { EditorView, NodeView } from "prosemirror-view";

const defineExtension = (e: Extension) => e;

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
      parseDOM: [1, 2, 3].map((level) => ({
        tag: `h${level}`,
        attrs: { level },
      })),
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
export const listDepth = (state: EditorState) => {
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
    // Enter splits the item (an empty one leaves the list), before the editor's own Enter (send, or a plain split)
    Enter: (state, dispatch) =>
      splitListItem(s.nodes.list_item!)(state, dispatch) ||
      liftListItem(s.nodes.list_item!)(state, dispatch),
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
  if (
    $from.depth === 1 &&
    $from.parent.type.name === "paragraph" &&
    !$from.parent.content.size
  ) {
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
      const { tr, at } = insertBlockAfter(
        state,
        s.nodes.horizontal_rule!.create(),
      );
      // the caret goes to the block after the rule (a new paragraph when there's none)
      const next = at + 1;
      if (!tr.doc.nodeAt(next)?.isTextblock)
        tr.insert(next, s.nodes.paragraph!.create());
      dispatch?.(
        tr
          .setSelection(TextSelection.create(tr.doc, next + 1))
          .scrollIntoView(),
      );
      return true;
    },
  }),
  inputRules: (s) => [
    new InputRule(/^---$/, (state, _m, start) => {
      const $s = state.doc.resolve(start);
      if ($s.parent.content.size !== 2) return null; // text after the caret: the dash types normally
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
              ? {
                  src: img.getAttribute("src"),
                  alt: img.getAttribute("alt") ?? "",
                }
              : false;
          },
        },
      ],
      // src goes through the package's attribute check (safeSpec), as link's href does
      render: (n) => [
        "figure",
        ["img", { src: n.attrs.src, alt: n.attrs.alt }],
      ],
    },
  },
  commands: (s) => ({
    image:
      (src: string, alt = ""): Command =>
      (state, dispatch) => {
        dispatch?.(
          insertBlockAfter(state, s.nodes.image!.create({ src, alt })).tr,
        );
        return true;
      },
  }),
});

const CALLOUTS = ["💡", "📌", "⚠️", "✅", "🔥"];

// ponytail: node views ride on a plugin (Extension has no nodeViews); simplify when https://github.com/forinda/clarusjs/issues/1157 lands
const views = (
  nodeViews: Record<
    string,
    (n: PMNode, v: EditorView, pos: () => number | undefined) => NodeView
  >,
) => new Plugin({ props: { nodeViews } });
export const el = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string> = {},
) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};
const setAttrs = (
  v: EditorView,
  pos: number | undefined,
  attrs: Record<string, unknown>,
) => {
  if (pos === undefined) return;
  const node = v.state.doc.nodeAt(pos);
  if (node)
    v.dispatch(
      v.state.tr.setNodeMarkup(pos, null, { ...node.attrs, ...attrs }),
    );
};

/** Notion's blocks: a to-do (checkbox), a toggle (a summary line, the rest folds) and a callout (emoji + text). */
export const notion = defineExtension({
  name: "notion",
  requires: ["base"],
  // Enter in a to-do starts the next to-do; in an empty one it turns back into a paragraph
  keys: (s) => ({
    Enter: (state, dispatch) => {
      const { $from, $to } = state.selection;
      // a selection across blocks takes the editor's own Enter
      if ($from.parent.type !== s.nodes.todo || !$from.sameParent($to))
        return false;
      if (!$from.parent.content.size)
        return setBlockType(s.nodes.paragraph!)(state, dispatch);
      if (dispatch) {
        const tr = state.tr.deleteSelection();
        dispatch(
          tr
            .split(tr.selection.from, 1, [
              { type: s.nodes.todo!, attrs: { checked: false } },
            ])
            .scrollIntoView(),
        );
      }
      return true;
    },
  }),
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
          getAttrs: (d) => ({
            checked: (d as HTMLElement).dataset.todo === "true",
          }),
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
          getAttrs: (d) => ({
            open: (d as HTMLElement).dataset.toggle !== "closed",
          }),
        },
      ],
      render: (n) => [
        "div",
        { "data-toggle": n.attrs.open ? "open" : "closed" },
        0,
      ],
    },
    callout: {
      attrs: { emoji: { default: "💡" } },
      content: "inline*",
      group: "block",
      defining: true,
      parseDOM: [
        {
          tag: "aside[data-callout]",
          getAttrs: (d) => ({
            emoji: (d as HTMLElement).dataset.callout || "💡",
          }),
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
        const box = el("input", {
          type: "checkbox",
          "aria-label": "Done",
          contenteditable: "false",
        });
        box.checked = node.attrs.checked;
        box.addEventListener("change", () =>
          setAttrs(view, pos(), { checked: box.checked }),
        );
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
        const dom = el("div", {
          "data-toggle": node.attrs.open ? "open" : "closed",
        });
        const btn = el("button", {
          type: "button",
          contenteditable: "false",
          "data-toggle-btn": "",
          "aria-label": "Toggle",
        });
        btn.setAttribute("aria-expanded", String(node.attrs.open));
        btn.addEventListener("mousedown", (e) => e.preventDefault());
        btn.addEventListener("click", () =>
          setAttrs(view, pos(), {
            open: btn.getAttribute("aria-expanded") !== "true",
          }),
        );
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
        const btn = el("button", {
          type: "button",
          contenteditable: "false",
          "data-callout-btn": "",
          "aria-label": "Change icon",
        });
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
        (
          attrs: { id: string; label: string },
          range?: { from: number; to: number },
        ): Command =>
        (state, dispatch) => {
          const { from, to } = range ?? state.selection;
          dispatch?.(
            state.tr
              .replaceWith(from, to, [
                s.nodes[name]!.create(attrs),
                s.text(" "),
              ])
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
        {
          tag: "span[data-var]",
          getAttrs: (d) => ({ name: (d as HTMLElement).dataset.var }),
        },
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
        dispatch?.(
          state.tr
            .replaceWith(from, to, s.nodes.variable!.create({ name }))
            .scrollIntoView(),
        );
        return true;
      },
  }),
  inputRules: (s) => [
    new InputRule(
      /\{\{\s*([A-Za-z_]\w{0,30})\s*\}\}$/,
      (state, m, start, end) =>
        state.tr.replaceWith(
          start,
          end,
          s.nodes.variable!.create({ name: m[1] }),
        ),
    ),
  ],
});

/** Lifts out of lists, quotes and toggles. */
export const unwrap = defineExtension({
  name: "unwrap",
  commands: (s) => ({
    lift: () => lift,
    setParagraph: () => setBlockType(s.nodes.paragraph!),
  }),
});

// ── reading the state (for toolbars) ────────────────────────────────────────
// ponytail: blockOf/marksOf stand in for active(); remove when https://github.com/forinda/clarusjs/issues/1140 lands

export type BlockTag =
  | "P"
  | "H1"
  | "H2"
  | "H3"
  | "BLOCKQUOTE"
  | "PRE"
  | "UL"
  | "OL"
  | "TODO"
  | "TOGGLE"
  | "CALLOUT"
  | "HR";
export type MarkTag = "STRONG" | "EM" | "S" | "CODE";
export const MARK: Record<MarkTag, [command: string, mark: string]> = {
  STRONG: ["bold", "strong"],
  EM: ["italic", "em"],
  S: ["strike", "strike"],
  CODE: ["code", "code"],
};
export const isMark = (id: string): id is MarkTag => id in MARK;

export const ancestor = (state: EditorState, name: string) => {
  const { $from } = state.selection;
  for (let d = $from.depth; d > 0; d--)
    if ($from.node(d).type.name === name) return d;
  return -1;
};

/** The block kind at the selection, innermost text block first, then the list, quote or toggle around it. */
export function blockOf(state: EditorState): BlockTag {
  const p = state.selection.$from.parent;
  if (p.type.name === "heading") return `H${p.attrs.level}` as BlockTag;
  const own: Record<string, BlockTag> = {
    code_block: "PRE",
    todo: "TODO",
    callout: "CALLOUT",
  };
  if (own[p.type.name]) return own[p.type.name]!;
  const d = listDepth(state);
  if (d >= 0)
    return state.selection.$from.node(d).type.name === "ordered_list"
      ? "OL"
      : "UL";
  if (ancestor(state, "blockquote") >= 0) return "BLOCKQUOTE";
  if (ancestor(state, "toggle") >= 0) return "TOGGLE";
  return "P";
}

/** The link at the selection: its href and range, or null. */
export function linkAt(
  state: EditorState,
): { href: string; from: number; to: number } | null {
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
      if (found && found.to === pos && found.href === m.attrs.href)
        found.to = end;
      // a run ending where a nonempty selection starts is the link before it, not the selected one
      else if (!found || found.to < from || (found.to === from && from < to))
        found = { href: m.attrs.href, from: pos, to: end };
    }
    pos = end;
  });
  const f = found as { href: string; from: number; to: number } | null;
  return f && f.from <= from && to <= f.to && (from < f.to || from === to)
    ? f
    : null;
}

// ── Markdown out ────────────────────────────────────────────────────────────
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1153 lands; no escaping of literal markdown characters

function inline(n: PMNode): string {
  let out = "";
  n.forEach((c) => {
    if (!c.isText)
      return void (out +=
        c.type.name === "hard_break"
          ? "\n"
          : (c.type.spec.leafText?.(c) ?? ""));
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
  const kids = () => {
    const out: string[] = [];
    n.forEach((c) => void out.push(block(c)));
    return out;
  };
  switch (n.type.name) {
    case "heading":
      return "#".repeat(n.attrs.level) + " " + inline(n);
    case "blockquote":
      return kids()
        .join("\n\n")
        .split("\n")
        .map((l) => "> " + l)
        .join("\n");
    case "code_block":
      return "```\n" + n.textContent + "\n```";
    case "bullet_list":
      return kids()
        .map((k) => "- " + indent(k, "  "))
        .join("\n");
    case "ordered_list":
      return kids()
        .map((k, i) => `${i + 1}. ` + indent(k, "   "))
        .join("\n");
    case "list_item":
      return kids().join("\n");
    case "todo":
      return `- [${n.attrs.checked ? "x" : " "}] ${inline(n)}`;
    case "toggle": {
      const [head = "", ...rest] = kids();
      return `<details><summary>${head}</summary>\n\n${rest.join("\n\n")}\n\n</details>`;
    }
    case "callout":
      return `> ${n.attrs.emoji} ${inline(n)}`;
    case "horizontal_rule":
      return "---";
    case "image":
      return `![${n.attrs.alt}](${n.attrs.src})`;
    default:
      return inline(n);
  }
}
export const toMarkdown = (doc: PMNode) => {
  const out: string[] = [];
  doc.forEach((c) => {
    const b = block(c);
    if (b.trim()) out.push(b);
  });
  return out.join("\n\n");
};
