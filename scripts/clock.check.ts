// Checks the clock maths: zone offsets (half-hour and DST), wall parts, hand angles, durations.
import assert from "node:assert/strict";
import {
  DEMO_NOW,
  hands,
  offsetLabel,
  offsetMin,
  partsIn,
  split,
  stopwatch,
} from "../src/lib/clock.ts";

assert.equal(offsetMin("UTC", DEMO_NOW), 0);
assert.equal(offsetMin("Asia/Kolkata", DEMO_NOW), 330);
assert.equal(offsetMin("America/New_York", DEMO_NOW), -240); // DST started 8 Mar 2026
assert.equal(offsetMin("America/New_York", Date.UTC(2026, 0, 10)), -300);
assert.equal(offsetMin("Australia/Adelaide", DEMO_NOW), 630);
const k = partsIn("Asia/Kolkata", DEMO_NOW);
assert.deepEqual([k.h, k.m], [20, 0]);
const t = partsIn("Asia/Tokyo", Date.UTC(2026, 2, 12, 20, 0));
assert.deepEqual([t.h, t.date], [5, 13]); // next day
assert.deepEqual(hands(3, 0, 0), { h: 90, m: 0, s: 0 });
assert.equal(hands(6, 30, 0).h, 195);
assert.equal(hands(0, 0, 30, 500, true).s, 183);
assert.equal(hands(0, 0, 30, 500, false).s, 180);
assert.equal(offsetLabel(330), "+5:30");
assert.equal(offsetLabel(-240), "−4");
assert.equal(offsetLabel(0), "±0");
assert.deepEqual(split(90061000), { d: 1, h: 1, m: 1, s: 1 });
assert.deepEqual(split(-5), { d: 0, h: 0, m: 0, s: 0 });
assert.equal(stopwatch(65400, true), "01:05.4");
assert.equal(stopwatch(3725000), "1:02:05");
console.log("clock ok");
