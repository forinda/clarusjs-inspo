// Checks the confetti physics: the cone points where asked, pieces fall and are dropped when spent.
import assert from "node:assert/strict";
import { rng, spawn, step } from "../src/lib/confetti.ts";

const r = rng(7);
const up = spawn(
  { x: 100, y: 300, count: 200, angle: -90, spread: 60, colors: ["red"] },
  r,
);
assert.equal(up.length, 200);
assert.ok(
  up.every((p) => p.vy < 0),
  "an upward burst starts moving up",
);
assert.ok(
  up.every(
    (p) =>
      Math.abs(p.vx) <= Math.abs(p.vy) * Math.tan((31 * Math.PI) / 180) + 1e-9,
  ),
  "inside the cone",
);

const right = spawn(
  { x: 0, y: 0, count: 50, angle: 0, spread: 20, colors: ["a", "b"] },
  rng(3),
);
assert.ok(right.every((p) => p.vx > 0 && (p.color === "a" || p.color === "b")));

// same seed, same burst
assert.deepEqual(
  spawn({ x: 1, y: 1, count: 5, colors: ["x"] }, rng(9)),
  spawn({ x: 1, y: 1, count: 5, colors: ["x"] }, rng(9)),
);

// gravity wins: after a while everything is falling, and after its life everything is gone
let ps = spawn(
  { x: 100, y: 300, count: 100, colors: ["red"], life: 2 },
  rng(1),
);
for (let t = 0; t < 1.2; t += 1 / 60) ps = step(ps, 1 / 60, 10_000);
assert.ok(ps.length > 0 && ps.every((p) => p.vy > 0), "falling by 1.2s");
for (let t = 0; t < 2; t += 1 / 60) ps = step(ps, 1 / 60, 10_000);
assert.equal(ps.length, 0, "spent after life");

// pieces below the bottom edge are dropped early
let low = spawn(
  { x: 0, y: 500, count: 20, angle: 90, speed: 800, colors: ["c"], life: 10 },
  rng(2),
);
for (let t = 0; t < 1; t += 1 / 60) low = step(low, 1 / 60, 300);
assert.equal(low.length, 0, "dropped once off the bottom");
console.log("confetti ok");
