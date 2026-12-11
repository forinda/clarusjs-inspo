// Checks the data-table helpers: paging, header checkbox state, attendance maths and enrolment rules.
import assert from "node:assert/strict";
import {
  attendance,
  bulkState,
  canTake,
  electives,
  headState,
  pageCount,
  pageSlice,
  toggleVisible,
} from "../src/lib/tables.ts";

const list = Array.from({ length: 23 }, (_, i) => i + 1);
assert.deepEqual(pageSlice(list, 3, 10), [21, 22, 23]);
assert.equal(pageCount(23, 10), 3);
assert.equal(pageCount(0, 10), 1, "an empty table still has page 1");

const vis = ["a", "b", "c"];
assert.equal(headState(vis, new Set()), "none");
assert.equal(
  headState(vis, new Set(["b", "z"])),
  "some",
  "rows off screen don't count",
);
assert.equal(headState(vis, new Set(vis)), "all");
const picked = toggleVisible(vis, new Set(["b", "z"]));
assert.deepEqual(
  [...picked].sort(),
  ["a", "b", "c", "z"],
  "some -> all, keeps other pages",
);
assert.deepEqual(
  [...toggleVisible(vis, picked)],
  ["z"],
  "all -> none on this page only",
);

const w = attendance(["present", "late", "absent", "leave", ""]);
assert.deepEqual(w, {
  present: 1,
  late: 1,
  absent: 1,
  leave: 1,
  unmarked: 1,
  rate: 67,
});
assert.equal(
  attendance(["leave", ""]).rate,
  null,
  "nothing countable, no rate",
);

const subjects = [
  { id: "en", name: "English", core: true },
  { id: "ma", name: "Maths", core: true },
  { id: "bi", name: "Biology", core: false },
  { id: "ch", name: "Chemistry", core: false },
  { id: "ar", name: "Art", core: false },
];
const taking = new Set(["en", "ma", "bi", "ch"]);
assert.equal(electives(taking, subjects), 2);
assert.equal(canTake(subjects[0], taking, subjects, 2), false, "core is fixed");
assert.equal(canTake(subjects[4], taking, subjects, 2), false, "cap reached");
assert.equal(
  canTake(subjects[2], taking, subjects, 2),
  true,
  "a taken elective can be dropped at the cap",
);
assert.equal(canTake(subjects[4], taking, subjects, 3), true);

assert.equal(bulkState("bi", [new Set(["bi"]), new Set(["bi"])]), "all");
assert.equal(bulkState("bi", [new Set(["bi"]), new Set()]), "some");
assert.equal(bulkState("ar", [new Set(), new Set()]), "none");
console.log("tables ok");
