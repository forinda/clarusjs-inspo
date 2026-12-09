// Responsive toolbar overflow: how many of a bar's [data-ov] children fit, recomputed on resize.
// Widths are measured while an item is visible and cached, so hidden items still count correctly.
// Children marked [data-ov-pin] always stay (their width is reserved); the "More" button gets `moreW`.

/** Pure fit: how many leading items fit in `avail` px, reserving `moreW` when not all of them do. */
export function fitCount(
  widths: number[],
  avail: number,
  moreW: number,
): number {
  const total = widths.reduce((a, b) => a + b, 0);
  if (total <= avail) return widths.length;
  let used = moreW;
  let n = 0;
  for (const w of widths) {
    if (used + w > avail) break;
    used += w;
    n++;
  }
  return n;
}

// Give a shrink-to-fit parent (e.g. an absolute bubble) a definite width such as `w-max`: otherwise
// hiding items shrinks the parent, which hides more items.
export function watchOverflow(
  bar: HTMLElement,
  onFit: (n: number) => void,
  moreW = 34,
) {
  const cache: number[] = [];
  let raf = 0;
  let last = -1;
  const measure = () => {
    if (!bar.clientWidth) return; // not laid out yet: measuring now would hide everything
    const cs = getComputedStyle(bar);
    const gap = parseFloat(cs.columnGap) || 0;
    const items = [...bar.querySelectorAll<HTMLElement>(":scope > [data-ov]")];
    items.forEach((el, i) => {
      if (el.offsetWidth)
        cache[i] =
          el.offsetWidth +
          gap +
          parseFloat(getComputedStyle(el).marginLeft) +
          parseFloat(getComputedStyle(el).marginRight);
    });
    const pinned = [
      ...bar.querySelectorAll<HTMLElement>(":scope > [data-ov-pin]"),
    ].reduce((s, el) => s + el.offsetWidth + gap, 0);
    // + gap: every cached width carries one gap, but the last visible item has none after it.
    const avail =
      bar.clientWidth -
      parseFloat(cs.paddingLeft) -
      parseFloat(cs.paddingRight) -
      pinned +
      gap;
    const n = fitCount(
      items.map((_, i) => cache[i] ?? 32),
      avail,
      moreW + gap,
    );
    if (n !== last) onFit((last = n));
  };
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(measure);
  });
  ro.observe(bar); // its first callback runs after layout and does the initial measure
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
  };
}
