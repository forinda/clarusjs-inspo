import assert from "node:assert/strict";
import { fake, fakeList, initials } from "../src/lib/fake.ts";

// Deterministic: same seed, same data, regardless of what ran in between.
const a = fakeList(7, 3, (f) => f.person.fullName());
fake(99, (f) => f.lorem.words(5));
assert.deepEqual(fakeList(7, 3, (f) => f.person.fullName()), a);
assert.equal(initials("Ada King Lovelace"), "AK");
console.log("fake ok", a);
