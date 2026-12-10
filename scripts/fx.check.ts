// Checks the forex maths the gallery variants show: pips, pip value, margin, crosses, candles, SMA.
import assert from "node:assert/strict";
import {
  candles,
  marginUsd,
  offset,
  pairs,
  pip,
  pipValueUsd,
  rate,
  sma,
  quoteOf,
  liveRate,
  parts,
  pct,
} from "../src/lib/fx.ts";

const eurusd = pairs[0];
const usdjpy = pairs[2];
const near = (a: number, b: number, e = 1e-9) =>
  assert.ok(Math.abs(a - b) < e, `${a} ≉ ${b}`);

assert.equal(pip("USD"), 0.0001);
assert.equal(pip("JPY"), 0.01);
// 1 standard lot of EUR/USD: $10 a pip; of USD/JPY: ¥1000 a pip in dollars
near(pipValueUsd(1, eurusd), 10);
near(pipValueUsd(1, usdjpy), 1000 / 151.62, 1e-9);
// margin: 1 lot EUR/USD at 30:1 holds €100k / 30 in dollars
near(marginUsd(1, eurusd, 30), (100_000 * 1.0842) / 30);
near(marginUsd(0.5, usdjpy, 50), 1000);
// crosses agree with the legs
near(rate("EUR", "JPY"), rate("EUR", "USD") * rate("USD", "JPY"), 1e-9);
near(offset(1.08, 20, "USD"), 1.082);
// spread splits evenly
const q = quoteOf(1.1, eurusd);
near(q.ask - q.bid, 0.6 * 0.0001);
// candles are well-formed and end on the given close
const cs = candles(60, 1.0842, 0.0015, 4);
assert.equal(cs.length, 60);
near(cs[59].c, 1.0842);
for (let i = 0; i < cs.length; i++) {
  const c = cs[i];
  assert.ok(c.h >= Math.max(c.o, c.c) && c.l <= Math.min(c.o, c.c));
  if (i) near(c.o, cs[i - 1].c);
}
assert.deepEqual(candles(5, 2, 0.01, 1), candles(5, 2, 0.01, 1));
assert.deepEqual(sma([1, 2, 3, 4], 2), [null, 1.5, 2.5, 3.5]);
near(liveRate("EUR", "USD", 0), rate("EUR", "USD"));
for (const t of [3, 17, 40])
  near(liveRate("NZD", "CAD", t), 1 / liveRate("CAD", "NZD", t));
assert.ok(
  Math.abs(liveRate("EUR", "USD", 40) / rate("EUR", "USD") - 1) < 0.003,
);
assert.deepEqual(parts(1.08423, "USD"), {
  lead: "1.08",
  pips: "42",
  pipette: "3",
});
assert.deepEqual(parts(151.623, "JPY"), {
  lead: "151.",
  pips: "62",
  pipette: "3",
});
assert.equal(pct(-0.5), "−0.50%");
console.log("fx ok");
