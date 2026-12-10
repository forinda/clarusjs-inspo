// Contract for the /components catalogue. Each group file exports `Prim[]`; components/prim-<group>.tscl renders them.
export type PrimGroup =
  "forms" | "pickers" | "overlays" | "display" | "editors";

export interface Prim {
  /** kebab-case id, also the [name] passed to prim-<group>.tscl. */
  id: string;
  /** Display name, e.g. "CheckboxGroup". */
  name: string;
  group: PrimGroup;
  /** One line: what it is. */
  summary: string;
  /** Real use cases, 3–5, each concrete ("Accepting terms at sign-up"). */
  uses: string[];
  /** When to pick something else, 1–3, naming the alternative ("More than 5 options: use Select"). */
  avoid: string[];
  /** Keyboard model, e.g. [["Space", "Toggle"], ["↑ ↓", "Move between options"]]. Empty if none. */
  keys: [string, string][];
  /** Labels of the use-case demos the component renders (2–3), in order; demo index = [demo] prop. */
  demos: string[];
  /** Copyable source on ui.clarusjs.com (full URL), when it has a matching component or block. */
  ui?: string;
}
