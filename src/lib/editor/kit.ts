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
import { setBlockType } from "prosemirror-commands";
import { DOMSerializer } from "prosemirror-model";
import { liftListItem, splitListItem } from "prosemirror-schema-list";
import {
  NodeSelection,
  PluginKey,
  TextSelection,
  type EditorState,
} from "prosemirror-state";
import { Decoration, DecorationSet, type EditorView } from "prosemirror-view";
import {
  MARK,
  blockOf,
  el,
  heading,
  hr,
  image,
  linkAt,
  lists,
  notion,
  quote,
  strike,
  tag,
  unwrap,
  variable,
  type BlockTag,
  type MarkTag,
} from "./schema.ts";
export * from "./schema.ts";
import { wordDiff, type DiffPart } from "./diff.ts";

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
      ? [
          base,
          ...marks,
          heading,
          lists,
          quote,
          codeBlock,
          image,
          hr,
          unwrap,
          markdownShortcuts,
          history,
          ...ph,
        ]
      : name === "agentic"
        ? [
            base,
            bold,
            italic,
            code,
            link,
            heading,
            lists,
            quote,
            mention,
            unwrap,
            history,
            ...ph,
          ]
        : name === "blocks"
          ? [
              base,
              ...marks,
              heading,
              lists,
              quote,
              codeBlock,
              hr,
              image,
              notion,
              unwrap,
              markdownShortcuts,
              history,
              ...ph,
            ]
          : name === "slack" || name === "message"
            ? [
                base,
                ...marks,
                lists,
                quote,
                codeBlock,
                mention,
                tag,
                unwrap,
                markdownShortcuts,
                history,
                ...ph,
              ]
            : [base, variable, history, ...ph];
  kits.set(key, list);
  return list;
}

/** What a toolbar shows: marks, block, link, history. */
export function stateOf(ed: Editor) {
  const s = ed.view.state; // not ed.state: plugin views run before that signal updates
  const has = (m: string) => {
    const t = s.schema.marks[m];
    if (!t) return false;
    const { from, to, empty, $from } = s.selection;
    return empty
      ? !!t.isInSet(s.storedMarks ?? $from.marks())
      : s.doc.rangeHasMark(from, to, t);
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
    if (tag === "UL" || tag === "OL")
      return ed.run(tag === "UL" ? "bulletList" : "orderedList");
    if (tag === "BLOCKQUOTE" || tag === "TOGGLE") return ed.run("lift");
    return ed.run(tag === "PRE" ? "codeBlock" : "setParagraph");
  }
  if (tag === "P") return plain();
  const textblock: Partial<Record<BlockTag, [string, ...unknown[]]>> = {
    H1: ["heading", 1],
    H2: ["heading", 2],
    H3: ["heading", 3],
    TODO: ["todo"],
    CALLOUT: ["callout"],
    PRE: ["codeBlock"],
  };
  const t = textblock[tag];
  if (t) return ed.run(...t) || (plain(), ed.run(...t));
  const wrap: Partial<Record<BlockTag, string>> = {
    UL: "bulletList",
    OL: "orderedList",
    BLOCKQUOTE: "quote",
    TOGGLE: "toggle",
  };
  const w = wrap[tag]!;
  return ed.run(w) || (cur !== "P" && (plain(), ed.run(w)));
}

/** Sets or removes the link on a saved selection (the link field took focus). Empty href removes it. */
export function setLink(
  ed: Editor,
  href: string,
  sel: { from: number; to: number } | null,
) {
  const v = ed.view;
  if (sel) {
    const max = v.state.doc.content.size;
    v.dispatch(
      v.state.tr.setSelection(
        TextSelection.create(
          v.state.doc,
          Math.min(sel.from, max),
          Math.min(sel.to, max),
        ),
      ),
    );
  }
  const at = linkAt(v.state);
  // the caret's own link: a collapsed unlink would also take an adjacent link with another href
  // ponytail: remove the unlink half when the package's collapsed unlink stops at the href (upstream candidate)
  if (v.state.selection.empty && at)
    v.dispatch(
      v.state.tr.setSelection(
        TextSelection.create(v.state.doc, at.from, at.to),
      ),
    );
  if (!href) return ed.run("unlink");
  const ok = ed.run(
    "link",
    /^[a-z][\w+.-]*:|^[/#]/i.test(href) ? href : "https://" + href,
  );
  ed.focus();
  return ok;
}

// ── geometry ────────────────────────────────────────────────────────────────

/** The selection's box in the viewport (for a bubble). */
export function selectionRect(view: EditorView) {
  const { from, to } = view.state.selection;
  const a = view.coordsAtPos(from);
  const b = view.coordsAtPos(to);
  return {
    left: Math.min(a.left, b.left),
    right: Math.max(a.right, b.right),
    top: Math.min(a.top, b.top),
    bottom: Math.max(a.bottom, b.bottom),
  };
}
/** The text of the caret's block before it (leaves as U+FFFC). */
export const textBefore = (state: EditorState) => {
  const { $from } = state.selection;
  return $from.parent.textBetween(0, $from.parentOffset, undefined, "￼");
};
export const textAfter = (state: EditorState) => {
  const { $to } = state.selection;
  return $to.parent.textBetween(
    $to.parentOffset,
    $to.parent.content.size,
    undefined,
    "￼",
  );
};

/** Calls `changed` after every document change and `moved` after a selection-only (or stored-marks-only) one. */
export function watch(
  ed: Editor,
  changed: () => void,
  moved: () => void = changed,
) {
  return ed.addPlugin({
    view: () => ({
      update: (v, prev) =>
        v.state.doc.eq(prev.doc)
          ? v.state.selection.eq(prev.selection) &&
            v.state.storedMarks === prev.storedMarks
            ? undefined
            : moved()
          : changed(),
    }),
  });
}

// ── behaviour the package doesn't have yet ──────────────────────────────────

/**
 * The doc as HTML, the way the package serializes its value. Read it in `watch` callbacks: they run inside the view
 * update, before the package publishes `ed.value`.
 */
// ponytail: remove when the package publishes value before plugin views update (upstream candidate)
export function htmlOf(ed: Editor) {
  const div = document.createElement("div");
  div.append(
    DOMSerializer.fromSchema(ed.schema).serializeFragment(
      ed.view.state.doc.content,
    ),
  );
  return div.innerHTML;
}

/** Turns editing off until the returned function is called. */
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1141 lands (a plugin's editable: false wins over the view's)
export const readOnly = (ed: Editor) =>
  ed.addPlugin({ props: { editable: () => false } });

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
        if (e.key !== "Enter" || e.shiftKey || e.metaKey || e.ctrlKey)
          return false;
        if (e.isComposing || e.keyCode === 229 || view.composing) return false; // the package's IME guard, copied
        const { $from } = view.state.selection;
        const li = s.nodes.list_item;
        if (li && $from.depth > 1 && $from.node(-1).type === li)
          return (
            splitListItem(li)(view.state, view.dispatch) ||
            liftListItem(li)(view.state, view.dispatch)
          );
        if (s.nodes.todo && $from.parent.type === s.nodes.todo) {
          // a selection across blocks takes the editor's own Enter
          if (!$from.sameParent(view.state.selection.$to)) return false;
          if (!$from.parent.content.size)
            return setBlockType(s.nodes.paragraph!)(view.state, view.dispatch);
          const tr = view.state.tr.deleteSelection();
          view.dispatch(
            tr
              .split(tr.selection.from, 1, [
                { type: s.nodes.todo, attrs: { checked: false } },
              ])
              .scrollIntoView(),
          );
          return true;
        }
        return false;
      },
    },
  });
}

/**
 * Enter (or ⌘Enter) in a blank doc calls `send` when `hasFiles()`: the package's send() refuses a blank doc, so a message
 * of only attachments could go by button but not by key. `send` should do nothing while files upload (as the button).
 */
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1231 lands.
export function filesEnter(
  ed: Editor,
  hasFiles: () => boolean,
  send: () => unknown,
) {
  return ed.addPlugin({
    props: {
      handleKeyDown(view, e) {
        if (e.key !== "Enter" || e.shiftKey) return false;
        if (e.isComposing || e.keyCode === 229 || view.composing) return false; // the package's IME guard, copied
        const { doc } = view.state;
        // the package's own blank test (core/editor.js isBlank)
        const blank = !doc
          .textBetween(
            0,
            doc.content.size,
            "\n",
            (n) => n.type.spec.leafText?.(n) ?? "",
          )
          .trim();
        if (!blank || !hasFiles()) return false;
        send();
        return true;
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
          return typed &&
            g.text.startsWith(typed) &&
            tr.selection.head === to &&
            typed.length < g.text.length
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
        return DecorationSet.create(state.doc, [
          Decoration.widget(g.pos, w, { side: 1, key: "g" + g.text }),
        ]);
      },
      handleKeyDown(view, e) {
        const g = ghostKey.getState(view.state);
        if (!g) return false;
        if (e.key === "Tab" && !e.shiftKey) {
          view.dispatch(
            view.state.tr
              .insertText(g.text, g.pos)
              .setMeta(ghostKey, null)
              .scrollIntoView(),
          );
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
      v.dispatch(
        v.state.tr.setMeta(
          ghostKey,
          text ? { text, pos: v.state.selection.head } : null,
        ),
      ),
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
          decos.push(
            Decoration.inline(pos, pos + p.text.length, {
              nodeName: "del",
              "data-diff": "del",
            }),
          );
          return void (pos += p.text.length);
        }
        const at = pos;
        decos.push(
          Decoration.widget(
            at,
            () => {
              const ins = el("ins", { "data-diff": "ins" });
              ins.textContent = p.text;
              return ins;
            },
            { side: -1, key: `i${i}${p.text}` },
          ),
        );
      });
      v.dispatch(
        v.state.tr.setMeta(diffKey, DecorationSet.create(v.state.doc, decos)),
      );
    },
    // applies the diff step by step, so what it leaves unchanged (a mention chip, marks) stays as it is
    accept(text: string) {
      done();
      const tr = v.state.tr;
      let pos = from;
      for (const p of wordDiff(orig, text)) {
        const m = (n: number) => tr.mapping.map(n);
        if (p.op === "+") tr.insertText(p.text.replaceAll("￼", ""), m(pos));
        else if (p.op === "-") tr.delete(m(pos), m(pos + p.text.length));
        if (p.op !== "+") pos += p.text.length;
      }
      v.dispatch(tr.scrollIntoView());
    },
    reject() {
      done();
      v.dispatch(
        v.state.tr.setSelection(TextSelection.create(v.state.doc, from, to)),
      );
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
      if (li.getAttribute("aria-selected") === "true")
        li.scrollIntoView({ block: "nearest" });
    }
  });
  mo.observe(list, { childList: true });
  return () => (mo.disconnect(), stop());
}

/** Decorations for suggestion options: an icon cloned from a hidden sprite, the label, and a muted hint. */
export function option(
  li: HTMLElement,
  label: string,
  hint = "",
  lead?: Node | null,
) {
  const text = el("span", { class: "min-w-0 flex-1" });
  const l = el("span", { class: "block truncate" });
  l.textContent = label;
  text.append(l);
  if (hint) {
    const h = el("span", {
      class: "text-muted block truncate text-[11px]",
      "data-part": "suggestion-hint",
    });
    h.textContent = hint;
    text.append(h);
  }
  li.replaceChildren(...(lead ? [lead] : []), text);
}
export const avatar = (initials: string) => {
  const s = el("span", {
    class:
      "bg-accent-soft grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold",
    "aria-hidden": "true",
  });
  s.textContent = initials;
  return s;
};
export const iconFrom = (root: ParentNode | null, name: string) => {
  const svg = root?.querySelector(
    `[data-kit-icon="${name}"]`,
  )?.firstElementChild;
  const box = el("span", {
    class:
      "border-border bg-bg text-muted grid size-7 shrink-0 place-items-center rounded-md border",
    "aria-hidden": "true",
  });
  if (svg) box.append(svg.cloneNode(true));
  return box;
};

// ── blocks: move, select ────────────────────────────────────────────────────

/** The top-level block under a viewport y (the last one below it), as its position and DOM. */
export function blockAtY(
  view: EditorView,
  y: number,
): { pos: number; dom: HTMLElement } | null {
  let last: { pos: number; dom: HTMLElement } | null = null;
  for (
    let i = 0, pos = 0;
    i < view.state.doc.childCount;
    pos += view.state.doc.child(i++).nodeSize
  ) {
    const dom = view.nodeDOM(pos) as HTMLElement | null;
    if (!dom) continue;
    last = { pos, dom };
    if (dom.getBoundingClientRect().bottom >= y) return last;
  }
  return last;
}

/** The top-level block holding the selection. */
export function blockAtSelection(view: EditorView) {
  const sel = view.state.selection;
  const { $from } = sel;
  // a selected image or divider sits at depth 0: the block is the selected node itself
  if (!$from.depth && !(sel instanceof NodeSelection)) return null;
  const pos = $from.depth ? $from.before(1) : sel.from;
  return { pos, dom: view.nodeDOM(pos) as HTMLElement };
}

/** Moves the top-level block at `from` before or after the one at `target`, as one undo step. */
export function moveBlock(
  view: EditorView,
  from: number,
  target: number,
  after: boolean,
) {
  const { doc } = view.state;
  const node = doc.nodeAt(from);
  const t = doc.nodeAt(target);
  if (!node || !t || from === target) return;
  const to = after ? target + t.nodeSize : target;
  if (to === from || to === from + node.nodeSize) return;
  const tr = view.state.tr.delete(from, from + node.nodeSize);
  const at = tr.mapping.map(to);
  tr.insert(at, node);
  tr.setSelection(
    node.isAtom
      ? NodeSelection.create(tr.doc, at)
      : TextSelection.near(tr.doc.resolve(at + 1)),
  );
  view.dispatch(tr.scrollIntoView());
}

/** Puts the caret at the end (or start) of the top-level block at `pos`. */
export function caretIn(view: EditorView, pos: number, end = true) {
  const node = view.state.doc.nodeAt(pos);
  if (!node) return;
  const sel = node.isAtom
    ? NodeSelection.create(view.state.doc, pos)
    : TextSelection.near(
        view.state.doc.resolve(end ? pos + node.nodeSize - 1 : pos + 1),
        end ? -1 : 1,
      );
  view.dispatch(view.state.tr.setSelection(sel));
  view.focus();
}

/** Inserts an empty paragraph after the block at `pos` and types "/" in it (the block menu opens). */
export function insertSlashAfter(view: EditorView, pos: number) {
  const node = view.state.doc.nodeAt(pos);
  if (!node) return;
  const at = pos + node.nodeSize;
  const tr = view.state.tr.insert(
    at,
    view.state.schema.nodes.paragraph!.create(),
  );
  tr.setSelection(TextSelection.create(tr.doc, at + 1)).insertText("/");
  view.dispatch(tr.scrollIntoView());
  view.focus();
}
