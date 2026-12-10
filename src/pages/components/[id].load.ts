import { prims } from "~/lib/prims/index.ts";

/** One static page per component, so search engines can index each one (/components itself is one page). */
export function entries() {
  return prims.map((p) => ({ id: p.id }));
}
