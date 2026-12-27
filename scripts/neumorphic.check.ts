// Checks the neumorphism helpers: slider keys clamp, dial angles, and the calculator's key sequence.
import assert from "node:assert/strict";
import {
  sliderKey,
  dialAngle,
  press,
  calcStart,
  type Calc,
} from "../src/lib/neumorphic.ts";

assert.equal(sliderKey("ArrowUp", 21, 10, 30), 22);
assert.equal(sliderKey("ArrowLeft", 10, 10, 30), 10);
assert.equal(sliderKey("PageUp", 25, 10, 30), 30);
assert.equal(sliderKey("Home", 25, 10, 30), 10);
assert.equal(sliderKey("a", 25, 10, 30), null);
assert.equal(dialAngle(10, 10, 30), -135);
assert.equal(dialAngle(30, 10, 30), 135);

const run = (keys: string[]) => keys.reduce<Calc>(press, calcStart).shown;
assert.equal(run(["1", "2", "+", "3", "="]), "15");
assert.equal(run(["2", "+", "3", "×", "4", "="]), "20");
assert.equal(run(["0", ".", "1", "+", "0", ".", "2", "="]), "0.3");
assert.equal(run(["9", "+", "−", "4", "="]), "5");
assert.equal(run(["5", "÷", "0", "="]), "Error");
assert.equal(run(["5", "÷", "0", "=", "7"]), "7");
assert.equal(run(["5", "±"]), "-5");
assert.equal(run(["5", "0", "%"]), "0.5");
assert.equal(run(["1", "2", "AC"]), "0");
assert.equal(
  run(["1", "2", "3", "4", "5", "6", "7", "8", "9", "1"]),
  "123456789",
);
// A tiny % result shows as 1e-10; a point after it starts a new number instead of "1e-10."
assert.equal(
  run(["0", ".", "0", "0", "0", "0", "0", "0", "0", "1", "%", "%", "."]),
  "0.",
);
assert.equal(run(["5", "%", "."]), "0.05");
// ...but the scientific result is still the operand: 2 × 1e-10, then + 0 =, keeps the product.
assert.equal(
  run([
    "2",
    "×",
    "0",
    ".",
    "0",
    "0",
    "0",
    "0",
    "0",
    "0",
    "0",
    "1",
    "%",
    "+",
    "0",
    "=",
  ]),
  "2e-10",
);

console.log("neumorphic ok");
