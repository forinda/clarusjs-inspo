// Forex demo data and maths shared by the forex gallery variants. Everything is deterministic (seeded), so the
// server render and the browser agree; live ticks only start in the browser.

export type Ccy = "USD" | "EUR" | "GBP" | "JPY" | "CHF" | "AUD" | "CAD" | "NZD";
export const ccys: Ccy[] = [
  "EUR",
  "USD",
  "GBP",
  "JPY",
  "CHF",
  "AUD",
  "CAD",
  "NZD",
];
export const flag: Record<Ccy, string> = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
  JPY: "🇯🇵",
  CHF: "🇨🇭",
  AUD: "🇦🇺",
  CAD: "🇨🇦",
  NZD: "🇳🇿",
};
export const ccyName: Record<Ccy, string> = {
  USD: "US dollar",
  EUR: "Euro",
  GBP: "British pound",
  JPY: "Japanese yen",
  CHF: "Swiss franc",
  AUD: "Australian dollar",
  CAD: "Canadian dollar",
  NZD: "New Zealand dollar",
};

// US dollars per unit of each currency: one table, so every pair, cross and conversion agrees.
export const usdPer: Record<Ccy, number> = {
  USD: 1,
  EUR: 1.0842,
  GBP: 1.2671,
  JPY: 1 / 151.62,
  CHF: 1 / 0.9012,
  AUD: 0.6573,
  CAD: 1 / 1.3605,
  NZD: 0.6034,
};
// Today's move of each currency against a basket, in %. A pair moves by base minus quote.
export const dayChg: Record<Ccy, number> = {
  USD: 0.12,
  EUR: -0.18,
  GBP: 0.31,
  JPY: -0.42,
  CHF: 0.05,
  AUD: 0.47,
  CAD: -0.09,
  NZD: 0.22,
};

export type Pair = { base: Ccy; quote: Ccy; spread: number };
export const pairs: Pair[] = [
  { base: "EUR", quote: "USD", spread: 0.6 },
  { base: "GBP", quote: "USD", spread: 0.9 },
  { base: "USD", quote: "JPY", spread: 0.8 },
  { base: "USD", quote: "CHF", spread: 1.1 },
  { base: "AUD", quote: "USD", spread: 0.7 },
  { base: "USD", quote: "CAD", spread: 1.2 },
  { base: "NZD", quote: "USD", spread: 1.4 },
  { base: "EUR", quote: "GBP", spread: 1.0 },
  { base: "EUR", quote: "JPY", spread: 1.3 },
  { base: "GBP", quote: "JPY", spread: 2.1 },
];
export const sym = (p: Pair) => p.base + "/" + p.quote;

/** One pip: 0.01 for yen quotes, else 0.0001. */
export const pip = (quote: Ccy) => (quote === "JPY" ? 0.01 : 0.0001);
/** Decimals a price shows: one past the pip (the pipette). */
export const digits = (quote: Ccy) => (quote === "JPY" ? 3 : 5);
/** Mid price of base in quote, from the USD table. */
export const rate = (base: Ccy, quote: Ccy) => usdPer[base] / usdPer[quote];
export const pairChg = (p: Pair) => dayChg[p.base] - dayChg[p.quote];
export const price = (n: number, quote: Ccy) => n.toFixed(digits(quote));
/** Bid and ask around a mid, the spread split evenly. */
export const quoteOf = (mid: number, p: Pair) => {
  const half = (p.spread * pip(p.quote)) / 2;
  return { bid: mid - half, ask: mid + half };
};

export const LOT = 100_000;
/** USD value of one pip for a position of `lots`. */
export const pipValueUsd = (lots: number, p: Pair) =>
  lots * LOT * pip(p.quote) * usdPer[p.quote];
/** USD margin held for `lots` at `leverage`:1 (the base notional over leverage). */
export const marginUsd = (lots: number, p: Pair, leverage: number) =>
  (lots * LOT * usdPer[p.base]) / leverage;
/** Price `pips` away from `from`; positive is up. */
export const offset = (from: number, pips: number, quote: Ccy) =>
  from + pips * pip(quote);

// Seeded noise in [-0.5, 0.5): the same seed and index always give the same value.
export const noise = (i: number, seed: number) => {
  const r = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return r - Math.floor(r) - 0.5;
};

export type Candle = { o: number; h: number; l: number; c: number; v: number };
/** `n` candles ending near `end`; `vol` is a typical bar's range as a fraction of price. */
export const candles = (
  n: number,
  end: number,
  vol: number,
  seed: number,
): Candle[] => {
  const out: Candle[] = [];
  let c = end;
  // walk backwards so the last close lands on `end`
  for (let i = n - 1; i >= 0; i--) {
    const o = c - (noise(i, seed) + noise(i, seed + 3) * 0.4) * vol * end;
    const hi = Math.max(o, c) + Math.abs(noise(i, seed + 7)) * vol * end;
    const lo = Math.min(o, c) - Math.abs(noise(i, seed + 11)) * vol * end;
    out.unshift({
      o,
      h: hi,
      l: lo,
      c,
      v: Math.round(800 + (noise(i, seed + 13) + 0.5) * 2400),
    });
    c = o;
  }
  return out;
};

/** Simple moving average; null until `n` values are in. */
export const sma = (xs: number[], n: number): (number | null)[] =>
  xs.map((_, i) =>
    i < n - 1
      ? null
      : xs.slice(i - n + 1, i + 1).reduce((a, b) => a + b, 0) / n,
  );

const seedOf = (c: Ccy) => ccys.indexOf(c) + 1;
// A currency's drift from the table at tick `t` (0 at t = 0): a slow swing plus a little noise.
const wob = (c: Ccy, t: number) =>
  c === "USD" || t === 0
    ? 0
    : 0.00022 * (Math.sin(t * 0.21 + seedOf(c)) - Math.sin(seedOf(c))) +
      0.00005 * noise(t, seedOf(c));
/** Mid of base in quote at tick `t`; t = 0 is the table rate. */
export const liveRate = (base: Ccy, quote: Ccy, t: number) =>
  // a ratio of the two drifts, so liveRate(a, b, t) is exactly 1 / liveRate(b, a, t)
  (rate(base, quote) * (1 + wob(base, t))) / (1 + wob(quote, t));
/** Day change in % including the live move away from the table rate. */
export const liveChg = (p: Pair, mid: number) =>
  pairChg(p) + (mid / rate(p.base, p.quote) - 1) * 100;

/** A price split the way trading screens set it: the lead, the big pip digits, the small pipette. */
export const parts = (n: number, quote: Ccy) => {
  const s = price(n, quote);
  return { lead: s.slice(0, -3), pips: s.slice(-3, -1), pipette: s.slice(-1) };
};
/** Signed percentage with a real minus sign. */
export const pct = (n: number, d = 2) =>
  (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(d) + "%";
export const usd = (n: number, d = 2) =>
  (n < 0 ? "−" : "") +
  "$" +
  Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
