// Roving focus for menus and tab rows in the nav variants: the arrows for `axis` move focus among the visible
// `sel` items inside `root` (wrapping), Home and End jump to the ends. Returns the newly focused index, or -1 when
// the key isn't a move (so the caller lets it through).
const keys = {
  y: { ArrowDown: 1, ArrowUp: -1 },
  x: { ArrowRight: 1, ArrowLeft: -1 },
} as const;

export function rove(
  e: KeyboardEvent,
  root: Element | null,
  sel = "[data-item]",
  axis: "x" | "y" = "y",
): number {
  if (!root) return -1;
  const items = Array.from(root.querySelectorAll<HTMLElement>(sel)).filter(
    focusable,
  );
  if (!items.length) return -1;
  const at = items.indexOf(document.activeElement as HTMLElement);
  const step = (keys[axis] as Record<string, number>)[e.key];
  let next: number;
  if (e.key === "Home") next = 0;
  else if (e.key === "End") next = items.length - 1;
  else if (step)
    next =
      at < 0
        ? step > 0
          ? 0
          : items.length - 1
        : (at + step + items.length) % items.length;
  else return -1;
  e.preventDefault();
  items[next].focus();
  return next;
}

/** Shown and not disabled: an item focus can land on. */
const focusable = (el: HTMLElement) =>
  el.getClientRects().length > 0 && !el.matches(":disabled");

/** Focus the first focusable `sel` inside `root` once the menu that holds it has rendered. */
export const focusFirst = (root: Element | null, sel = "[data-item]") =>
  setTimeout(() =>
    Array.from(root?.querySelectorAll<HTMLElement>(sel) ?? [])
      .find(focusable)
      ?.focus({ preventScroll: true }),
  );

/** Next open index after a click on trigger `i` of a menu that also opens on hover: a mouse click keeps it open
 * (hovering already opened it, so toggling would shut it), touch and keyboard clicks toggle. */
export const clickOpen = (e: MouseEvent, open: number, i: number) =>
  (e as PointerEvent).pointerType === "mouse" || open !== i ? i : -1;
