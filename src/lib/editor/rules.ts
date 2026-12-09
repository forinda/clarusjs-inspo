// Markdown-style input rules as pure string matchers (no DOM), so they can be checked in Node.

/** Block kinds. TODO/TOGGLE are p[data-todo]/p[data-toggle], CALLOUT is blockquote[data-callout], HR a divider. */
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
export type MarkTag = "STRONG" | "EM" | "CODE" | "S";

const blockMarkers: Record<string, BlockTag> = {
  "#": "H1",
  "##": "H2",
  "###": "H3",
  "-": "UL",
  "*": "UL",
  "1.": "OL",
  ">": "BLOCKQUOTE",
  "[]": "TODO",
  "!": "CALLOUT",
};

/** `text` = the block's text before the caret plus the character being typed. */
export function matchBlock(text: string): BlockTag | null {
  if (text === "```") return "PRE";
  if (text === "---") return "HR";
  if (!text.endsWith(" ")) return null;
  return blockMarkers[text.slice(0, -1)] ?? null;
}

const inlineRules: [RegExp, MarkTag, number][] = [
  [/\*\*([^*\s](?:[^*]*[^*\s])?)\*\*$/, "STRONG", 2],
  [/~~([^~\s](?:[^~]*[^~\s])?)~~$/, "S", 2],
  [/(?:^|[\s(])_([^_\s](?:[^_]*[^_\s])?)_$/, "EM", 1],
  [/(?:^|[^`])`([^`\s][^`]*)`$/, "CODE", 1],
];

/** `text` = text before the caret plus the typed character. Returns where the marked run starts and its inner text. */
export function matchInline(
  text: string,
): { from: number; inner: string; tag: MarkTag } | null {
  for (const [re, tag, n] of inlineRules) {
    const m = re.exec(text);
    if (m) return { from: text.length - m[1].length - 2 * n, inner: m[1], tag };
  }
  return null;
}

/** Trigger query before the caret: `/he` -> "he" for "/", `@an` -> "an" for "@". Null when not in a trigger. */
export function matchTrigger(
  text: string,
  char: "/" | "@" | "#",
): string | null {
  const m = new RegExp(`(?:^|\\s)\\${char}([\\w-]{0,24})$`).exec(text);
  return m ? m[1] : null;
}
