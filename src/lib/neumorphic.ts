// Logic shared by the neumorphism variants: ARIA slider keys, dial geometry and a four-function calculator.

export const clamp = (v: number, min: number, max: number) =>
  v < min ? min : v > max ? max : v;

/** WAI-ARIA slider keys: arrows step, PageUp/Down step x10, Home/End jump. null when the key isn't one. */
export function sliderKey(
  key: string,
  v: number,
  min: number,
  max: number,
  step = 1,
): number | null {
  const big = step * 10;
  const next: Record<string, number> = {
    ArrowRight: v + step,
    ArrowUp: v + step,
    ArrowLeft: v - step,
    ArrowDown: v - step,
    PageUp: v + big,
    PageDown: v - big,
    Home: min,
    End: max,
  };
  return key in next ? clamp(next[key], min, max) : null;
}

/** Point on a circle; 0deg is 12 o'clock, clockwise. */
export function polar(cx: number, cy: number, r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

/** SVG arc path from one angle to another (clockwise), for dial tracks and rings. */
export function arc(
  cx: number,
  cy: number,
  r: number,
  from: number,
  to: number,
) {
  const s = polar(cx, cy, r, from);
  const e = polar(cx, cy, r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

/** Map a value onto a dial's sweep: min at `start` degrees, max at `start + sweep`. */
export const dialAngle = (
  v: number,
  min: number,
  max: number,
  start = -135,
  sweep = 270,
) => start + ((v - min) / (max - min)) * sweep;

/** Angle (0 at 12 o'clock, clockwise, -180..180) of a pointer relative to a centre. */
export const pointerAngle = (dx: number, dy: number) =>
  (Math.atan2(dx, -dy) * 180) / Math.PI;

export type Op = "+" | "−" | "×" | "÷";
export interface Calc {
  shown: string;
  acc: number | null;
  op: Op | null;
  fresh: boolean;
  /** The display can't be edited (1e-10 from %): the next digit or point starts a new number. Unlike fresh,
   *  it still counts as the entered operand, so 2 × 1e-10 + … keeps the multiplication. */
  restart?: boolean;
}
export const calcStart: Calc = { shown: "0", acc: null, op: null, fresh: true };

const apply = (a: number, op: Op, b: number) =>
  op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : a / b;

// Rounds away float noise (0.1 + 0.2) and caps the digits so the display never overflows.
const fmt = (n: number) =>
  Number.isFinite(n) ? String(Number.parseFloat(n.toPrecision(10))) : "Error";

/** One key press on a phone-style calculator (immediate execution, like iOS: 2 + 3 × 4 = 20). */
export function press(c: Calc, key: string): Calc {
  if (key === "AC") return calcStart;
  if (c.shown === "Error") c = calcStart;
  if (/^[0-9]$/.test(key)) {
    if (c.fresh || c.restart)
      return { ...c, shown: key, fresh: false, restart: false };
    if (c.shown.replace(/[-.]/g, "").length >= 9) return c;
    return { ...c, shown: c.shown === "0" ? key : c.shown + key };
  }
  if (key === ".") {
    if (c.fresh || c.restart)
      return { ...c, shown: "0.", fresh: false, restart: false };
    return c.shown.includes(".") ? c : { ...c, shown: c.shown + "." };
  }
  if (key === "±")
    return {
      ...c,
      shown: c.shown.startsWith("-")
        ? c.shown.slice(1)
        : c.shown === "0"
          ? "0"
          : "-" + c.shown,
    };
  if (key === "%") {
    const shown = fmt(Number(c.shown) / 100);
    // Scientific notation (1e-10) isn't editable: the next digit or point starts a new number.
    return { ...c, shown, restart: /e/.test(shown) };
  }
  const cur = Number(c.shown);
  const total =
    c.acc !== null && c.op && !c.fresh
      ? apply(c.acc, c.op, cur)
      : (c.acc ?? cur);
  if (key === "=") {
    if (c.acc === null || !c.op) return { ...c, fresh: true };
    return {
      shown: fmt(apply(c.acc, c.op, cur)),
      acc: null,
      op: null,
      fresh: true,
    };
  }
  // an operator: chain the pending one, or just swap it if no new number was typed
  const op = key as Op;
  return { shown: fmt(total), acc: total, op, fresh: true };
}
