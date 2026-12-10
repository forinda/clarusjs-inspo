// Page-number list for pagination: first and last pages, a window around the current page, and "gap" where
// numbers are skipped. The list keeps the same length while you page (when total allows), so buttons don't jump.

export type PageItem = number | "gap";

/** Pages to show for `cur` of `total`, with `sib` pages either side of the current one. */
export const pageList = (cur: number, total: number, sib = 1): PageItem[] => {
  const slots = sib * 2 + 5; // first, last, current, siblings, two gaps
  if (total <= slots) return Array.from({ length: total }, (_, i) => i + 1);
  const lo = Math.max(cur - sib, 1);
  const hi = Math.min(cur + sib, total);
  const showL = lo > 3;
  const showR = hi < total - 2;
  if (!showL) return [...range(1, 3 + 2 * sib), "gap", total];
  if (!showR) return [1, "gap", ...range(total - (2 + 2 * sib), total)];
  return [1, "gap", ...range(lo, hi), "gap", total];
};
const range = (a: number, b: number) =>
  Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** "41–60 of 389" for page `cur` with `size` items per page. */
export const rangeText = (cur: number, size: number, count: number) =>
  count === 0
    ? "0 results"
    : Math.min(count, (cur - 1) * size + 1) +
      "–" +
      Math.min(count, cur * size) +
      " of " +
      count;
