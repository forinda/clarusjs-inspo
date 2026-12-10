import { kinds } from "~/lib/sections.ts";

/** One static page per Gallery category, so search engines can index each one (the Gallery itself is one page). */
export function entries() {
  return kinds.map((kind) => ({ kind }));
}
