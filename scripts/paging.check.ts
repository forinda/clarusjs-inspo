// Checks the pagination page list keeps a constant length and puts gaps in the right places.
import assert from "node:assert/strict";
import { pageList, rangeText } from "../src/lib/paging.ts";

assert.deepEqual(pageList(1, 5), [1, 2, 3, 4, 5]);
assert.deepEqual(pageList(1, 7), [1, 2, 3, 4, 5, 6, 7]);
assert.deepEqual(pageList(1, 20), [1, 2, 3, 4, 5, "gap", 20]);
assert.deepEqual(pageList(4, 20), [1, 2, 3, 4, 5, "gap", 20]);
assert.deepEqual(pageList(5, 20), [1, "gap", 4, 5, 6, "gap", 20]);
assert.deepEqual(pageList(16, 20), [1, "gap", 15, 16, 17, "gap", 20]);
assert.deepEqual(pageList(17, 20), [1, "gap", 16, 17, 18, 19, 20]);
assert.deepEqual(pageList(20, 20), [1, "gap", 16, 17, 18, 19, 20]);
for (let c = 1; c <= 50; c++) assert.equal(pageList(c, 50).length, 7);
for (let c = 1; c <= 50; c++) assert.equal(pageList(c, 50, 2).length, 9);
for (let c = 1; c <= 50; c++) assert.ok(pageList(c, 50).includes(c));
assert.equal(rangeText(3, 20, 389), "41–60 of 389");
assert.equal(rangeText(20, 20, 389), "381–389 of 389");
assert.equal(rangeText(1, 20, 0), "0 results");
console.log("paging ok");
