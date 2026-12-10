// Word-level diff (LCS) for the agentic editor's inline accept/reject view.
export type DiffPart = { op: "=" | "-" | "+"; text: string };

// ponytail: O(n·m) LCS table; fine for a paragraph, use Myers' diff for whole documents.
export function wordDiff(a: string, b: string): DiffPart[] {
  // U+FFFC (a chip in the text) is a word of its own, so punctuation next to it doesn't replace it
  const x = a.match(/\s+|\uFFFC|[^\s\uFFFC]+/g) ?? [];
  const y = b.match(/\s+|\uFFFC|[^\s\uFFFC]+/g) ?? [];
  const n = x.length,
    m = y.length;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] =
        x[i] === y[j]
          ? L[i + 1][j + 1] + 1
          : Math.max(L[i + 1][j], L[i][j + 1]);
  const out: DiffPart[] = [];
  const push = (op: DiffPart["op"], text: string) => {
    const last = out[out.length - 1];
    if (last?.op === op) last.text += text;
    else out.push({ op, text });
  };
  let i = 0,
    j = 0;
  while (i < n && j < m) {
    if (x[i] === y[j]) (push("=", x[i++]), j++);
    else if (L[i + 1][j] >= L[i][j + 1]) push("-", x[i++]);
    else push("+", y[j++]);
  }
  while (i < n) push("-", x[i++]);
  while (j < m) push("+", y[j++]);
  return out;
}
