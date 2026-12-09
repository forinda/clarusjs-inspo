// Agent endpoints, loaded by the Vite plugin in vite.config.ts: static files (written into the build)
// and the /spec.md?d=<code> brief (served by src/pages/spec.md.ts, a Netlify Function in production).
import { agentFiles, designBrief } from "./agent-brief.ts";
import { kit } from "./kit.ts";
import { decodeState } from "./share.ts";

const learn = import.meta.glob<string>("/src/pages/learn/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const files = () =>
  agentFiles(
    kit,
    Object.fromEntries(
      Object.entries(learn).map(([path, md]) => [
        path.split("/").pop()!.replace(/\.md$/, ""),
        md,
      ]),
    ),
  );

/** null when the code doesn't decode to a design. */
export function spec(code: string, origin: string): string | null {
  const design = decodeState(code);
  return design && designBrief(design.theme, design.sections, { origin, kit });
}
