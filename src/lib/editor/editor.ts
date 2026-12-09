// Editing core on a plain contenteditable: beforeinput for input rules, Enter/Backspace and history;
// a small Range helper for marks and blocks. Flat block model: p, h1-h3, blockquote, pre, ul/ol > li.
// No framework and no site imports: components drive it through the returned API.
import {
  matchBlock,
  matchInline,
  type BlockTag,
  type MarkTag,
} from "./rules.ts";
import type { DiffPart } from "./diff.ts";

const LEAF = "p,h1,h2,h3,blockquote,pre,li";
const BLOCKS = new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "BLOCKQUOTE",
  "PRE",
  "UL",
  "OL",
  "HR",
  "FIGURE",
]);
/** Kinds stored as data-* on a base tag. */
const BASE: Partial<Record<BlockTag, string>> = {
  TODO: "P",
  TOGGLE: "P",
  CALLOUT: "BLOCKQUOTE",
};
const KIND_ATTRS = ["todo", "toggle", "tbody", "callout"];
const MARKS = "strong,em,code,s,a";
/** Zero-width space: keeps the caret outside a mark that an input rule just closed. Serialisers strip it. */
export const ZW = "​";

export interface EditorOptions {
  html?: string;
  /** Markdown-style input rules (# , - , **x** …). Default true. */
  rules?: boolean;
  /** First look at keydown (menus open over the editor); return true when handled. */
  onKey?: (e: KeyboardEvent) => boolean;
  /** After every content change. */
  onChange?: () => void;
  /** When the selection moves inside the editor. */
  onSelect?: () => void;
  /** Cmd/Ctrl+K. */
  onLink?: () => void;
  /** Typed-text hook for chips: given text before the caret plus the typed char, return a node to replace the last `len` chars. */
  atom?: (text: string) => { len: number; node: Node } | null;
  /** Files pasted into the editor (attachments); text paste is handled by the core. */
  onFiles?: (files: File[]) => void;
}

export type Editor = ReturnType<typeof createEditor>;
type Snap = { html: string; bm: [[number, number], [number, number]] };

export function createEditor(root: HTMLElement, o: EditorOptions = {}) {
  root.contentEditable = "true";
  root.setAttribute("role", "textbox");
  root.setAttribute("aria-multiline", "true");
  if (o.html !== undefined) root.innerHTML = o.html;

  // ── selection ─────────────────────────────────────────────────────────
  const range = () => {
    const s = getSelection();
    if (!s?.rangeCount) return null;
    const r = s.getRangeAt(0);
    return root.contains(r.commonAncestorContainer) ? r : null;
  };
  const select = (r: Range) => {
    const s = getSelection()!;
    s.removeAllRanges();
    s.addRange(r);
  };
  const caret = (node: Node, off: number) => {
    const r = document.createRange();
    r.setStart(node, off);
    select(r);
  };
  const leafOf = (n: Node | null | undefined): HTMLElement | null => {
    const e = n && (n.nodeType === 1 ? (n as Element) : n.parentElement);
    const b = e?.closest<HTMLElement>(LEAF);
    return b && b !== root && root.contains(b) ? b : null;
  };
  /** The root child holding a node (a list, a divider, a leaf). */
  const topOf = (n: Node | null | undefined): HTMLElement | null => {
    let e = n && (n.nodeType === 1 ? (n as HTMLElement) : n.parentElement);
    while (e && e.parentElement !== root) e = e.parentElement;
    return e && root.contains(e) ? e : null;
  };
  const kindOf = (b: HTMLElement): BlockTag =>
    (b.tagName === "LI"
      ? b.parentElement!.tagName
      : b.dataset.todo !== undefined
        ? "TODO"
        : b.dataset.toggle !== undefined
          ? "TOGGLE"
          : b.dataset.callout !== undefined
            ? "CALLOUT"
            : b.tagName) as BlockTag;
  const isEmpty = (b: HTMLElement) =>
    !b.textContent!.replaceAll(ZW, "").trim() &&
    !b.querySelector("[contenteditable=false]");
  const textBetween = (a: [Node, number], b: [Node, number]) => {
    const x = document.createRange();
    x.setStart(...a);
    x.setEnd(...b);
    return x.toString();
  };
  const before = (b: HTMLElement, r: Range) =>
    textBetween([b, 0], [r.startContainer, r.startOffset]).replaceAll(ZW, "");
  const after = (b: HTMLElement, r: Range) =>
    textBetween(
      [r.endContainer, r.endOffset],
      [b, b.childNodes.length],
    ).replaceAll(ZW, "");
  const textNodes = () => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const out: Text[] = [];
    while (w.nextNode()) out.push(w.currentNode as Text);
    return out;
  };
  // Positions as (leaf block index, character offset in it): survive DOM rebuilds (history, retagging).
  type Pos = [number, number];
  const leafList = () =>
    [...root.querySelectorAll<HTMLElement>(LEAF)].filter(
      (b) => !b.querySelector(LEAF),
    );
  const posOf = (n: Node, off: number): Pos => {
    const b = leafOf(n);
    return b
      ? [leafList().indexOf(b), textBetween([b, 0], [n, off]).length]
      : [-1, 0];
  };
  const pointAt = ([bi, k]: Pos): [Node, number] =>
    pointIn(leafList()[bi] ?? root.lastElementChild ?? root, k);
  const pointIn = (b: Element, k: number): [Node, number] => {
    const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const t = w.currentNode as Text;
      if (k <= t.length) return [t, k];
      k -= t.length;
    }
    return [b, b.childNodes.length - (b.lastChild?.nodeName === "BR" ? 1 : 0)];
  };
  const bookmark = (): [Pos, Pos] | null => {
    const r = range();
    return r
      ? [
          posOf(r.startContainer, r.startOffset),
          posOf(r.endContainer, r.endOffset),
        ]
      : null;
  };
  const restore = (bm: [Pos, Pos] | null) => {
    if (!bm) return;
    const r = document.createRange();
    r.setStart(...pointAt(bm[0]));
    r.setEnd(...pointAt(bm[1]));
    select(r);
  };

  // ── history: HTML snapshots, typing grouped into ~1 s runs ─────────────
  const undos: Snap[] = [];
  const redos: Snap[] = [];
  let lastKind = "";
  let lastAt = 0;
  const snap = (): Snap => {
    return {
      html: ghost
        ? root.innerHTML.replace(ghost.outerHTML, "")
        : root.innerHTML,
      bm: bookmark() ?? [
        [0, 0],
        [0, 0],
      ],
    };
  };
  const record = (kind = "op") => {
    const now = Date.now();
    if (kind !== "op" && kind === lastKind && now - lastAt < 1000)
      return void (lastAt = now);
    undos.push(snap());
    if (undos.length > 200) undos.shift();
    redos.length = 0;
    lastKind = kind;
    lastAt = now;
  };
  const apply = (s: Snap) => {
    ghost = null;
    root.innerHTML = s.html;
    root.focus();
    restore(s.bm);
    lastKind = "";
    changed();
  };
  const undo = () => {
    const s = undos.pop();
    if (s) (redos.push(snap()), apply(s));
  };
  const redo = () => {
    const s = redos.pop();
    if (s) (undos.push(snap()), apply(s));
  };

  // ── structure helpers ─────────────────────────────────────────────────
  const fill = (el: HTMLElement) => {
    if (
      !el.textContent!.replaceAll(ZW, "") &&
      !el.querySelector("br,[contenteditable=false]")
    )
      el.append(el.tagName === "PRE" ? "\n" : document.createElement("br"));
    return el;
  };
  const retag = (b: HTMLElement, tag: string) => {
    if (b.tagName === tag) return b;
    const n = document.createElement(tag);
    if (tag === "PRE" || b.tagName === "PRE")
      n.textContent = b.textContent!.replaceAll(ZW, "").replace(/\n+$/, "");
    else n.append(...b.childNodes);
    b.replaceWith(n);
    return fill(n);
  };
  /** li -> p after its list, splitting the list in two when needed. */
  const lift = (li: HTMLElement) => {
    const list = li.parentElement!;
    const rest: Element[] = [];
    for (let n = li.nextElementSibling; n; n = n.nextElementSibling)
      rest.push(n);
    const p = document.createElement("p");
    p.append(...li.childNodes);
    list.after(p);
    if (rest.length) {
      const l2 = document.createElement(list.tagName);
      l2.append(...rest);
      p.after(l2);
    }
    li.remove();
    if (!list.children.length) list.remove();
    return fill(p);
  };
  const leaves = (r: Range) =>
    [...root.querySelectorAll<HTMLElement>(LEAF)].filter(
      (b) => r.intersectsNode(b) && !b.querySelector(LEAF),
    );

  /** Returns the last new or kept list item (caret target for the `- ` rule). */
  function toggleList(
    bs: HTMLElement[],
    type: "UL" | "OL",
  ): HTMLElement | null {
    if (
      bs.every((b) => b.tagName === "LI" && b.parentElement!.tagName === type)
    )
      return bs.map(lift).at(-1) ?? null;
    let last: HTMLElement | null = null;
    for (const b of bs) {
      if (b.tagName === "LI") {
        if (b.parentElement!.tagName !== type) retag(b.parentElement!, type);
        last = b;
        continue;
      }
      const li = document.createElement("li");
      if (b.tagName === "PRE") li.textContent = b.textContent;
      else li.append(...b.childNodes);
      fill(li);
      const prev = b.previousElementSibling;
      if (prev?.tagName === type) prev.append(li);
      else {
        const l = document.createElement(type);
        l.append(li);
        b.before(l);
      }
      b.remove();
      const list = li.parentElement!;
      const next = list.nextElementSibling;
      if (next?.tagName === type)
        (list.append(...next.childNodes), next.remove());
      last = li;
    }
    return last;
  }

  /** Clean up what browsers leave behind: top-level text/div, style spans, b/i, empty marks, split marks. */
  function normalise() {
    const bm = bookmark();
    let dirty = false;
    let p: HTMLElement | null = null;
    for (const n of [...root.childNodes]) {
      const el = n.nodeType === 1 ? (n as HTMLElement) : null;
      if (el && BLOCKS.has(el.tagName)) {
        p = null;
        continue;
      }
      dirty = true;
      if (el?.tagName === "DIV") {
        retag(el, "P");
        p = null;
      } else if (!el && !n.textContent!.trim() && !p) n.remove();
      else {
        if (!p) n.before((p = document.createElement("p")));
        p.append(n);
      }
    }
    for (const el of root.querySelectorAll<HTMLElement>(
      "[style],span,font,b,i",
    )) {
      el.removeAttribute("style");
      if (
        Object.keys(el.dataset).length ||
        !/^(SPAN|FONT|B|I)$/.test(el.tagName)
      )
        continue; // our own atoms, or a block that only lost its style
      dirty = true;
      if (el.tagName === "B" || el.tagName === "I")
        retag(el, el.tagName === "B" ? "STRONG" : "EM");
      else el.replaceWith(...el.childNodes);
    }
    for (const el of root.querySelectorAll<HTMLElement>(MARKS)) {
      if (!el.textContent) {
        el.remove();
        dirty = true;
      } else if (
        el.previousSibling?.nodeName === el.nodeName &&
        (el.tagName !== "A" ||
          (el.previousSibling as Element).getAttribute("href") ===
            el.getAttribute("href"))
      ) {
        (el.previousSibling as Element).append(...el.childNodes);
        el.remove();
        dirty = true;
      }
    }
    for (const l of root.querySelectorAll("ul,ol"))
      for (const c of [...l.childNodes])
        if (c.nodeName !== "LI") ((dirty = true), c.remove());
    if (!root.firstElementChild) root.append(fill(document.createElement("p")));
    root.querySelectorAll<HTMLElement>(LEAF).forEach(fill);
    if (dirty && bm && document.activeElement === root) restore(bm);
  }

  const changed = () => {
    normalise();
    o.onChange?.();
  };

  // ── text insertion ────────────────────────────────────────────────────
  function insertText(s: string) {
    const r = range();
    if (!r) return;
    r.deleteContents();
    const sc = r.startContainer;
    const off = r.startOffset;
    if (sc.nodeType === 3) {
      (sc as Text).insertData(off, s);
      caret(sc, off + s.length);
    } else {
      const t = document.createTextNode(s);
      r.insertNode(t);
      caret(t, s.length);
    }
  }
  function insertNode(node: Node, trail = "") {
    const r = range();
    if (!r) return;
    r.deleteContents();
    r.insertNode(node);
    const t = document.createTextNode(trail || ZW);
    (node as ChildNode).after(t);
    caret(t, t.length);
  }
  /** Delete `n` characters before a collapsed caret (inside its text node; trigger text is typed in one run). */
  function deleteBefore(n: number) {
    const r = range();
    if (!r || r.startContainer.nodeType !== 3) return;
    const t = r.startContainer as Text;
    const off = r.startOffset;
    let i = off;
    while (n > 0 && i > 0) if (t.data[--i] !== ZW) n--;
    t.deleteData(i, off - i);
    caret(t, i);
  }

  function splitBlock() {
    const r = range();
    if (!r) return;
    if (!r.collapsed) r.deleteContents();
    const b = leafOf(r.startContainer);
    if (!b) return insertText("\n");
    const empty =
      !b.textContent!.replaceAll(ZW, "").trim() &&
      !b.querySelector("[contenteditable=false]");
    if (b.tagName === "PRE") {
      const tail = after(b, r);
      if ((tail === "" || tail === "\n") && before(b, r).endsWith("\n")) {
        b.textContent = b.textContent!.replace(/\n+$/, "");
        const p = fill(document.createElement("p"));
        b.after(p);
        return caret(p, 0);
      }
      insertText("\n");
      const now = range();
      if (now && !after(b, now)) b.append("\n"); // a trailing newline does not render: keep a sentinel one
      return;
    }
    if (empty && b.tagName === "LI") return caret(lift(b), 0);
    if (empty && (b.tagName !== "P" || kindOf(b) !== "P"))
      return caret(applyKind([b], kindOf(b))!, 0); // toggles the kind off
    const x = document.createRange();
    x.setStart(r.startContainer, r.startOffset);
    x.setEnd(b, b.childNodes.length);
    const frag = x.extractContents();
    const n = document.createElement(
      /^H/.test(b.tagName) && !frag.textContent ? "P" : b.tagName,
    );
    n.append(frag);
    for (const m of n.querySelectorAll(MARKS)) if (!m.textContent) m.remove();
    if (b.dataset.todo !== undefined) n.dataset.todo = "false";
    if (b.dataset.callout !== undefined) n.dataset.callout = b.dataset.callout;
    fill(b);
    b.after(fill(n));
    caret(n, 0);
  }

  // ── marks and blocks (public) ─────────────────────────────────────────
  function toggleMark(tag: MarkTag | "A", href?: string) {
    const r = range();
    if (!r || r.collapsed) return;
    record();
    const sel = tag.toLowerCase();
    const {
      startContainer: sc,
      startOffset: so,
      endContainer: ec,
      endOffset: eo,
    } = r;
    const nodes = textNodes().filter(
      (t) =>
        r.intersectsNode(t) &&
        t.data.replaceAll(ZW, "") &&
        !(t === ec && eo === 0) &&
        !(t === sc && so === t.length) &&
        !t.parentElement!.closest("pre,[contenteditable=false]"),
    );
    if (!nodes.length) return;
    const inMark = (t: Text) => t.parentElement!.closest(sel);
    if (tag === "A" ? !href : nodes.every(inMark)) {
      const bm = bookmark();
      for (const t of nodes) {
        const m = inMark(t);
        if (m && root.contains(m)) m.replaceWith(...m.childNodes); // ponytail: unwraps the whole mark, even past the selection
      }
      restore(bm);
      return changed();
    }
    const done: Node[] = [];
    for (let t of nodes) {
      const s = t === sc ? so : 0;
      const e = t === ec ? eo : t.length;
      if (e <= s) continue;
      const own = inMark(t);
      if (own) {
        if (href) own.setAttribute("href", href);
        done.push(own);
        continue;
      }
      if (e < t.length) t.splitText(e);
      if (s > 0) t = t.splitText(s);
      const w = document.createElement(sel);
      if (href) w.setAttribute("href", href);
      t.replaceWith(w);
      w.append(t);
      done.push(w);
    }
    // Select inside the marks so active() reports them.
    const nr = document.createRange();
    const last = done[done.length - 1];
    const end = last.lastChild ?? last;
    nr.setStart(done[0].firstChild ?? done[0], 0);
    nr.setEnd(
      end,
      end.nodeType === 3 ? (end as Text).length : end.childNodes.length,
    );
    select(nr);
    changed();
  }

  /** Turn blocks into a kind; returns the block to put the caret in. */
  function applyKind(bs: HTMLElement[], tag: BlockTag): HTMLElement | null {
    if (!bs.length) return null;
    if (tag === "UL" || tag === "OL") return toggleList(bs, tag);
    if (tag === "HR") {
      const last = bs[bs.length - 1];
      const top = topOf(last)!;
      const hr = document.createElement("hr");
      if (top === last && isEmpty(last) && last.tagName === "P")
        top.replaceWith(hr);
      else top.after(hr);
      let next = hr.nextElementSibling as HTMLElement | null;
      if (!next?.matches("p,h1,h2,h3,blockquote,pre"))
        hr.after((next = fill(document.createElement("p"))));
      return next;
    }
    const off = bs.every((b) => kindOf(b) === tag);
    let n: HTMLElement | null = null;
    for (const b of bs) {
      if (b.dataset.toggle !== undefined)
        delete (b.nextElementSibling as HTMLElement | null)?.dataset.tbody; // body becomes a plain block
      n = retag(
        b.tagName === "LI" ? lift(b) : b,
        off ? "P" : (BASE[tag] ?? tag),
      );
      for (const k of KIND_ATTRS) delete n.dataset[k];
      if (off) continue;
      if (tag === "TODO") n.dataset.todo = "false";
      if (tag === "CALLOUT") n.dataset.callout = "💡";
      if (tag === "TOGGLE") {
        n.dataset.toggle = "open";
        if (
          !(n.nextElementSibling as HTMLElement | null)?.hasAttribute(
            "data-tbody",
          )
        ) {
          const body = fill(document.createElement("p"));
          body.dataset.tbody = "";
          n.after(body);
        }
      }
    }
    return n;
  }

  function setBlock(tag: BlockTag) {
    const r = range();
    if (!r) return;
    record();
    const bm = bookmark();
    const target = applyKind(leaves(r), tag);
    root.focus();
    if (tag === "HR" && target) caret(target, 0);
    else restore(bm);
    changed();
  }

  /** Put a block (image, embed) after the caret's block, or in place of an empty paragraph. */
  function insertBlock(node: HTMLElement, caretInside = false) {
    const r = range();
    const top =
      topOf(r?.startContainer) ?? (root.lastElementChild as HTMLElement);
    record();
    if (top.tagName === "P" && isEmpty(top) && !top.attributes.length)
      top.replaceWith(node);
    else top.after(node);
    let next = node.nextElementSibling as HTMLElement | null;
    if (!next) node.after((next = fill(document.createElement("p"))));
    root.focus();
    const at = caretInside ? node : next;
    caret(at.matches(LEAF) ? at : (at.querySelector(LEAF) ?? at), 0);
    changed();
  }

  /** Move a top-level block (a toggle takes its body along) before/after another. */
  function moveBlock(el: HTMLElement, target: HTMLElement, after: boolean) {
    if (el === target) return;
    const body =
      el.dataset.toggle !== undefined &&
      (el.nextElementSibling as HTMLElement | null)?.hasAttribute("data-tbody")
        ? el.nextElementSibling!
        : null;
    if (body === target) return;
    record();
    const r = range();
    const leaf = leafOf(r?.startContainer);
    const k = leaf && r ? before(leaf, r).length : 0;
    const anchor =
      after &&
      (target as HTMLElement).dataset.toggle !== undefined &&
      target.nextElementSibling?.hasAttribute("data-tbody")
        ? target.nextElementSibling!
        : target;
    if (after) anchor.after(el);
    else target.before(el);
    if (body) el.after(body);
    if (leaf && root.contains(leaf) && document.activeElement === root)
      caret(...pointIn(leaf, k));
    changed();
  }

  /** Cmd+K / link popover: empty href removes the link. */
  function setLink(href: string, bm: ReturnType<typeof bookmark> = bookmark()) {
    root.focus();
    restore(bm);
    const r = range();
    const a =
      r && (r.startContainer.parentElement?.closest("a") as HTMLElement | null);
    if (r?.collapsed && a && root.contains(a)) {
      record();
      if (href) a.setAttribute("href", href);
      else a.replaceWith(...a.childNodes);
      return changed();
    }
    toggleMark("A", href);
  }

  function active() {
    const r = range();
    const n = r?.startContainer;
    const e = n && (n.nodeType === 1 ? (n as Element) : n.parentElement);
    const b = leafOf(n);
    const has = (s: string) => !!e?.closest(s) && root.contains(e!.closest(s));
    return {
      strong: has("strong"),
      em: has("em"),
      code: has("code"),
      s: has("s"),
      link: has("a") ? (e!.closest("a")!.getAttribute("href") ?? "") : null,
      block: b ? kindOf(b) : ("P" as BlockTag),
      collapsed: !r || r.collapsed,
      undo: undos.length > 0,
      redo: redos.length > 0,
    };
  }

  // ── ghost text (inline suggestion) ────────────────────────────────────
  let ghost: HTMLElement | null = null;
  function showGhost(text: string) {
    const r = range();
    if (!text || !r) return clearGhost();
    if (!ghost) {
      if (!r.collapsed) return;
      ghost = document.createElement("span");
      ghost.dataset.ghost = "";
      ghost.contentEditable = "false";
      ghost.setAttribute("aria-hidden", "true");
      r.insertNode(ghost);
      const prev = ghost.previousSibling;
      if (prev?.nodeType === 3) caret(prev, (prev as Text).length);
      else
        caret(
          ghost.parentNode!,
          [...ghost.parentNode!.childNodes].indexOf(ghost),
        );
    }
    ghost.textContent = text;
  }
  function clearGhost() {
    ghost?.remove();
    ghost = null;
  }
  function acceptGhost() {
    if (!ghost) return false;
    record();
    const t = document.createTextNode(ghost.textContent!);
    ghost.replaceWith(t);
    ghost = null;
    caret(t, t.length);
    changed();
    return true;
  }
  const atGhost = (r: Range) => {
    if (!ghost || !r.collapsed) return false;
    const prev = ghost.previousSibling;
    return (
      (r.startContainer === prev && r.startOffset === (prev as Text).length) ||
      (r.startContainer === ghost.parentNode &&
        r.startOffset === [...ghost.parentNode!.childNodes].indexOf(ghost))
    );
  };

  // ── inline replace with diff (agentic actions) ────────────────────────
  /** Swap the selection (clamped to one block) for a read-only box; render a diff in it, then accept or reject. */
  function beginReplace(r = range()) {
    if (!r || r.collapsed) return null;
    const sb = leafOf(r.startContainer);
    if (sb && leafOf(r.endContainer) !== sb) r.setEnd(sb, sb.childNodes.length); // ponytail: one block per AI action
    record();
    clearGhost();
    const orig = r.toString().replaceAll(ZW, "");
    const box = document.createElement("span");
    box.dataset.diff = "";
    box.dataset.orig = orig;
    box.contentEditable = "false";
    box.textContent = orig;
    r.deleteContents();
    r.insertNode(box);
    const finish = (text: string) => {
      const t = document.createTextNode(text);
      box.replaceWith(t);
      root.focus();
      caret(t, t.length);
      changed();
    };
    return {
      orig,
      render(parts: DiffPart[]) {
        box.replaceChildren(
          ...parts.map((p) => {
            if (p.op === "=") return document.createTextNode(p.text);
            const e = document.createElement(p.op === "-" ? "del" : "ins");
            e.textContent = p.text;
            return e;
          }),
        );
      },
      accept: (text: string) => finish(text),
      reject: () => finish(orig),
    };
  }

  /** Select the whole current block's text (slash actions work on the block). */
  function selectBlock() {
    const b = leafOf(range()?.startContainer);
    if (!b) return null;
    const r = document.createRange();
    r.selectNodeContents(b);
    select(r);
    return r;
  }

  // ── events ────────────────────────────────────────────────────────────
  const onBeforeInput = (e: InputEvent) => {
    const t = e.inputType;
    if (t === "historyUndo" || t === "historyRedo") {
      e.preventDefault();
      return t === "historyUndo" ? undo() : redo();
    }
    if (t.startsWith("format")) {
      e.preventDefault();
      if (t === "formatBold") toggleMark("STRONG");
      else if (t === "formatItalic") toggleMark("EM");
      else if (t === "formatStrikeThrough") toggleMark("S");
      return;
    }
    if (t === "insertFromDrop" || t === "deleteByDrag")
      return e.preventDefault(); // ponytail: no drag-and-drop of text
    const r = range();
    if (!r) return;
    if (t === "insertParagraph" || t === "insertLineBreak") {
      e.preventDefault();
      clearGhost();
      record();
      const b = leafOf(r.startContainer);
      if (t === "insertParagraph" || b?.tagName === "PRE") splitBlock();
      else {
        const br = document.createElement("br");
        r.deleteContents();
        r.insertNode(br);
        if (b && !after(b, r) && br.nextElementSibling?.nodeName !== "BR")
          br.after(document.createElement("br")); // a trailing <br> does not render: add a sentinel
        caret(br.parentNode!, [...br.parentNode!.childNodes].indexOf(br) + 1);
      }
      return changed();
    }
    if (t === "insertText" && e.data) {
      const d = e.data;
      if (r.collapsed && r.startContainer.nodeType === 3) {
        const tn = r.startContainer as Text;
        const off = r.startOffset;
        const text = tn.data.slice(0, off) + d;
        const atom = o.atom?.(text);
        if (atom) {
          e.preventDefault();
          record();
          tn.deleteData(off - (atom.len - d.length), atom.len - d.length);
          caret(tn, off - (atom.len - d.length));
          insertNode(atom.node);
          return changed();
        }
        const b = leafOf(tn);
        if (
          o.rules !== false &&
          b &&
          b.tagName !== "PRE" &&
          !tn.parentElement!.closest("code")
        ) {
          const blk = b.tagName === "P" ? matchBlock(before(b, r) + d) : null;
          if (blk) {
            e.preventDefault();
            record();
            const x = document.createRange();
            x.setStart(b, 0);
            x.setEnd(tn, off);
            x.deleteContents();
            fill(b);
            caret(applyKind([b], blk)!, 0);
            return changed();
          }
          const m = matchInline(text);
          if (m) {
            e.preventDefault();
            record();
            tn.deleteData(m.from, off - m.from);
            const rest = tn.splitText(m.from);
            const el = document.createElement(m.tag.toLowerCase());
            el.textContent = m.inner;
            rest.before(el);
            rest.insertData(0, ZW);
            caret(rest, 1);
            return changed();
          }
        }
      }
      if (ghost) {
        const g = ghost.textContent!;
        if (atGhost(r) && g.startsWith(d))
          g.length > d.length
            ? (ghost.textContent = g.slice(d.length))
            : clearGhost();
        else clearGhost();
      }
      return record("type");
    }
    if (t.startsWith("delete")) {
      clearGhost();
      if (t === "deleteContentBackward" && r.collapsed) {
        const b = leafOf(r.startContainer);
        if (b && kindOf(b) !== "P" && before(b, r) === "") {
          e.preventDefault();
          record();
          return (
            caret(b.tagName === "LI" ? lift(b) : applyKind([b], kindOf(b))!, 0),
            changed()
          );
        }
      }
      return record("delete");
    }
    record();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (o.onKey?.(e)) return e.preventDefault();
    if (ghost && e.key === "Tab" && !e.shiftKey)
      return (e.preventDefault(), void acceptGhost());
    if (ghost && e.key === "Escape") return (e.preventDefault(), clearGhost());
    if (
      e.altKey &&
      e.shiftKey &&
      (e.key === "ArrowUp" || e.key === "ArrowDown")
    ) {
      const top = topOf(range()?.startContainer);
      const to = (
        e.key === "ArrowUp"
          ? top?.previousElementSibling
          : top?.nextElementSibling
      ) as HTMLElement | null;
      e.preventDefault();
      if (top && to) moveBlock(top, to, e.key === "ArrowDown");
      return;
    }
    if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    const run: Record<string, () => void> = {
      z: () => (e.shiftKey ? redo() : undo()),
      y: redo,
      b: () => toggleMark("STRONG"),
      i: () => toggleMark("EM"),
      e: () => toggleMark("CODE"),
      k: () => o.onLink?.(),
    };
    if (run[k]) {
      e.preventDefault();
      run[k]();
    }
  };
  const onInput = (e: Event) => !(e as InputEvent).isComposing && changed();
  const onPaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const files = [...(e.clipboardData?.files ?? [])];
    if (files.length && o.onFiles) return o.onFiles(files);
    const text = e.clipboardData?.getData("text/plain") ?? "";
    if (!text) return;
    record();
    const r = range();
    if (leafOf(r?.startContainer)?.tagName === "PRE") insertText(text);
    else
      text
        .replace(/\r/g, "")
        .split("\n")
        .forEach((line, i) => (i && splitBlock(), line && insertText(line))); // ponytail: paste is plain text, one paragraph per line
    changed();
  };
  const onSel = () => {
    const r = range();
    if (!r) return;
    if (ghost && !atGhost(r)) clearGhost();
    o.onSelect?.();
  };
  root.addEventListener("beforeinput", onBeforeInput);
  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("input", onInput);
  root.addEventListener("paste", onPaste);
  document.addEventListener("selectionchange", onSel);
  normalise();

  return {
    root,
    range,
    bookmark,
    restore,
    undo,
    redo,
    record,
    toggleMark,
    setBlock,
    insertBlock,
    moveBlock,
    topOf,
    kindOf,
    setLink,
    active,
    insertText: (s: string) => (record(), insertText(s), changed()),
    insertNode: (n: Node, trail = " ") => (
      record(),
      insertNode(n, trail),
      changed()
    ),
    deleteBefore,
    /** Block text before a collapsed caret, or null. */
    textBefore: () => {
      const r = range();
      const b = leafOf(r?.startContainer);
      return r?.collapsed && b ? before(b, r) : null;
    },
    /** Block text after the caret, or null. */
    textAfter: () => {
      const r = range();
      const b = leafOf(r?.startContainer);
      return r && b ? after(b, r) : null;
    },
    /** Caret box (falls back to the block box on empty lines). */
    caretRect: () => {
      const r = range();
      if (!r) return null;
      const rect = r.getBoundingClientRect();
      return rect.height
        ? rect
        : (leafOf(r.startContainer) ?? root).getBoundingClientRect();
    },
    showGhost,
    clearGhost,
    acceptGhost,
    ghostText: () => ghost?.textContent ?? "",
    beginReplace,
    selectBlock,
    setHtml: (html: string) => (record(), (root.innerHTML = html), changed()),
    setEditable: (on: boolean) =>
      (root.contentEditable = on ? "true" : "false"),
    focus: () => root.focus(),
    destroy() {
      root.removeEventListener("beforeinput", onBeforeInput);
      root.removeEventListener("keydown", onKeyDown);
      root.removeEventListener("input", onInput);
      root.removeEventListener("paste", onPaste);
      document.removeEventListener("selectionchange", onSel);
      clearGhost();
    },
  };
}
