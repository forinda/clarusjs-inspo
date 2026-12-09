// HTML and Markdown out of an editor root. Skips ghost text, resolves pending diffs to the original,
// strips the zero-width caret helpers.
import { ZW } from "./editor.ts";

/** Clean HTML: ghost/diff/caret helpers removed, atoms kept as their spans. */
export function toHtml(root: HTMLElement): string {
  const c = root.cloneNode(true) as HTMLElement;
  c.querySelectorAll("[data-ghost]").forEach((g) => g.remove());
  c.querySelectorAll<HTMLElement>("[data-diff]").forEach((d) =>
    d.replaceWith(d.dataset.orig ?? ""),
  );
  c.querySelectorAll("[contenteditable]").forEach((e) =>
    e.removeAttribute("contenteditable"),
  );
  c.querySelectorAll("p,h1,h2,h3,li,blockquote").forEach(
    (b) =>
      b.lastChild?.nodeName === "BR" &&
      b.childNodes.length > 1 &&
      b.lastChild.remove(),
  );
  return c.innerHTML.replaceAll(ZW, "").replace(/<p><br><\/p>$/, "");
}

function inline(n: Node): string {
  if (n.nodeType === 3) return (n as Text).data.replaceAll(ZW, "");
  if (n.nodeType !== 1) return "";
  const e = n as HTMLElement;
  if (e.dataset.ghost !== undefined) return "";
  if (e.dataset.diff !== undefined) return e.dataset.orig ?? "";
  if (e.dataset.var !== undefined) return `{{${e.dataset.var}}}`;
  const inner = [...e.childNodes].map(inline).join("");
  const wrap = (m: string) => (inner.trim() ? m + inner + m : inner);
  switch (e.tagName) {
    case "STRONG":
      return wrap("**");
    case "EM":
      return wrap("_");
    case "S":
      return wrap("~~");
    case "CODE":
      return "`" + inner + "`";
    case "A":
      return `[${inner}](${e.getAttribute("href") ?? ""})`;
    case "BR":
      return e.nextSibling ? "\n" : "";
    default:
      return inner;
  }
}

// ponytail: no escaping of literal markdown characters in text; fine for round-tripping editor output
export function toMarkdown(root: HTMLElement): string {
  const blocks: string[] = [];
  const kids = [...root.children] as HTMLElement[];
  for (let i = 0; i < kids.length; i++) {
    const b = kids[i];
    const text = inline(b).trimEnd();
    const d = b.dataset;
    if (d.todo !== undefined)
      blocks.push(`- [${d.todo === "true" ? "x" : " "}] ${text}`);
    else if (d.toggle !== undefined) {
      const body =
        kids[i + 1]?.dataset.tbody !== undefined
          ? inline(kids[++i]).trim()
          : "";
      blocks.push(
        `<details><summary>${text}</summary>\n\n${body}\n\n</details>`,
      );
    } else if (d.callout !== undefined) blocks.push(`> ${d.callout} ${text}`);
    else
      switch (b.tagName) {
        case "H1":
        case "H2":
        case "H3":
          blocks.push("#".repeat(+b.tagName[1]) + " " + text);
          break;
        case "BLOCKQUOTE":
          blocks.push(
            text
              .split("\n")
              .map((l) => "> " + l)
              .join("\n"),
          );
          break;
        case "PRE":
          blocks.push(
            "```\n" +
              b.textContent!.replaceAll(ZW, "").replace(/\n+$/, "") +
              "\n```",
          );
          break;
        case "UL":
        case "OL":
          blocks.push(
            [...b.children]
              .map(
                (li, i) =>
                  (b.tagName === "UL" ? "- " : `${i + 1}. `) +
                  inline(li).trimEnd(),
              )
              .join("\n"),
          );
          break;
        case "HR":
          blocks.push("---");
          break;
        case "FIGURE": {
          const img = b.querySelector("img");
          blocks.push(
            `![${img?.alt ?? ""}](${img?.getAttribute("src") ?? ""})`,
          );
          break;
        }
        default:
          if (text.trim()) blocks.push(text);
      }
  }
  return blocks.join("\n\n");
}

/** Plain text with atoms as their labels (for AI context and word counts). */
export const plainText = (root: HTMLElement) =>
  [...root.children]
    .map((b) => b.textContent!.replaceAll(ZW, ""))
    .join("\n")
    .trim();
