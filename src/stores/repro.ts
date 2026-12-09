import { state } from "clarusjs/runtime";

// Browser-only seed: the server renders 0, the browser starts at the number in the hash.
export const count = state(
  typeof window !== "undefined" ? Number(location.hash.slice(1)) || 0 : 0,
);
