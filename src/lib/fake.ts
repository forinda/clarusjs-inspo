// Seeded demo data via Faker. Same seed, same data on the server render and in the browser, so hydration matches.
// English locale only: importing `@faker-js/faker` root would pull every locale into the bundle.
import { faker } from "@faker-js/faker/locale/en";

/** Run `make` with Faker seeded to `seed`; call it once per list, at module level or in a derived(). */
export function fake<T>(seed: number, make: (f: typeof faker) => T): T {
  faker.seed(seed);
  return make(faker);
}

/** `count` items from `make`, seeded. */
export const fakeList = <T>(
  seed: number,
  count: number,
  make: (f: typeof faker, i: number) => T,
): T[] =>
  fake(seed, (f) => Array.from({ length: count }, (_, i) => make(f, i)));

/** "Ada Lovelace" -> "AL" for initials avatars (photos stay out, per project convention). */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
