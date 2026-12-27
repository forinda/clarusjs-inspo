// The site's MCP server: lets AI agents explore the designs: search section designs in plain
// words, list and open sections, components and Learn guides, and read a Composer design as a build brief.
// Built from the factories in ./core.ts; content comes from the agent files (llms.txt, *.md). Endpoint: src/pages/mcp.ts.
import { z } from "zod";
import { catalog, groups, type SectionKind } from "../sections.ts";
import { prims } from "../prims/index.ts";
import { concepts } from "../concepts.ts";
import { files, spec } from "../agent-server.ts";
import {
  createMcpServer,
  defineTool,
  listTool,
  lookupTool,
  searchTool,
  ToolError,
  type ToolResult,
} from "./core.ts";

let cache: Record<string, string> | null = null;
const all = () => (cache ??= files());
const lowered = new Map<string, string>();
const lowerOf = (path: string, body: string) => {
  let l = lowered.get(path);
  if (l === undefined) lowered.set(path, (l = body.toLowerCase()));
  return l;
};
const title = (md: string, fallback: string) =>
  md.match(/^#\s+(.+)$/m)?.[1] ?? fallback;
/** Distinct query words, at most 12, so a long query can't multiply the scan. */
const words = (q: string) =>
  [...new Set(q.toLowerCase().split(/\s+/).filter(Boolean))].slice(0, 12);

/** Section variants matching every word of `query` (kind, group, label or note), best first. */
export function searchVariants(query: string, group = "") {
  const ws = words(query);
  const g = group.toLowerCase();
  return groups
    .filter((x) => !g || x.label.toLowerCase() === g)
    .flatMap((x) =>
      x.kinds.flatMap((k) =>
        catalog[k].variants.map((v) => {
          const head =
            `${k} ${catalog[k].label} ${v.id} ${v.label}`.toLowerCase();
          const hay = `${head} ${x.label} ${v.note}`.toLowerCase();
          const score = ws.every((w) => hay.includes(w))
            ? ws.reduce((s, w) => s + (head.includes(w) ? 3 : 1), 0)
            : -1;
          return { kind: k, group: x.label, v, score };
        }),
      ),
    )
    .filter((m) => m.score >= 0)
    .sort((a, b) => b.score - a.score);
}

/** Agent files (sections, components, guides) containing every word of `query`, best first, with a snippet. */
export function searchDocs(query: string) {
  const ws = words(query);
  return Object.entries(all())
    .filter(([path]) => path.endsWith(".md"))
    .map(([path, body]) => ({ path, body, lower: lowerOf(path, body) }))
    .filter(({ lower }) => ws.every((w) => lower.includes(w)))
    .map(({ path, body, lower }) => {
      const t = title(body, path);
      const score = ws.reduce(
        (sum, w) =>
          sum +
          lower.split(w).length -
          1 +
          (t.toLowerCase().includes(w) ? 10 : 0) +
          (path.includes(w) ? 10 : 0),
        0,
      );
      const at = Math.max(0, lower.indexOf(ws[0]) - 120);
      return {
        path,
        title: t,
        score,
        snippet: body
          .slice(at, at + 320)
          .replace(/\s+/g, " ")
          .trim(),
      };
    })
    .sort((a, b) => b.score - a.score);
}

/** Largest preview file read (Markdown or JPEG); the built ones are tens of KB. */
const MAX_PREVIEW = 512 * 1024;

/** A file the build wrote (scripts/previews.ts), read whole; null when it is missing, too big or fails mid-read. */
async function fetchBuilt(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url);
    if (!res.ok || Number(res.headers.get("content-length") ?? 0) > MAX_PREVIEW)
      return null;
    const body = new Uint8Array(await res.arrayBuffer());
    return body.byteLength > MAX_PREVIEW ? null : body;
  } catch {
    return null;
  }
}

/** One variant: its Markdown (note + rendered markup) and screenshots, or its note alone if previews weren't built. */
async function variantAnswer(
  site: string,
  kind: SectionKind,
  v: { id: string; label: string; note: string },
  view: "desktop" | "mobile" | "both" | "none",
): Promise<ToolResult> {
  const md = await fetchBuilt(`${site}/gallery/${kind}/${v.id}.md`);
  // Site paths in the head become absolute; the markup below "## Reference markup" stays as rendered.
  const absolute = (doc: string) => {
    const cut = doc.indexOf("## Reference markup");
    const head = cut < 0 ? doc : doc.slice(0, cut);
    return (
      head.replace(/(^|\s)\/(?=[a-z])/g, `$1${site}/`) +
      (cut < 0 ? "" : doc.slice(cut))
    );
  };
  const text = md
    ? absolute(new TextDecoder().decode(md))
    : `# ${v.label} (\`${kind}/${v.id}\`)\n\n${v.note}\n\nLive: ${site}/gallery/${kind}#${v.id}. No rendered markup or screenshot was built for this deploy.`;
  const views =
    view === "both" ? ["desktop", "mobile"] : view === "none" ? [] : [view];
  const images: ToolResult["content"] = [];
  for (const w of views) {
    const jpg = await fetchBuilt(`${site}/previews/${kind}/${v.id}-${w}.jpg`);
    if (jpg)
      images.push({
        type: "image",
        mimeType: "image/jpeg",
        data: Buffer.from(jpg).toString("base64"),
      });
  }
  return { content: [{ type: "text", text }, ...images] };
}

const groupNames = () => groups.map((g) => g.label).join(", ");

const INSTRUCTIONS = `clarusjs-inspo: UI design examples to build from. Page sections (kind/variant ids such as hero/split), documented UI components, and practical guides on colour, type, spacing, layout and UX.
Explore with search_sections (plain words) or list_sections; open a category with get_section for every variant's notes, then get_section with a kind/variant id for that variant's rendered markup and a screenshot to look at. The markup uses the classes in get_design_kit. Components: list_components, get_component. Guides: list_guides, get_guide. search_docs searches all of it. A /composer#<code> link the user shares is a composed page: get_design_brief turns it into a build brief.`;

/** The site's tools; `site` is the origin used in links. Also listed on /agents. */
export function siteTools(origin: string) {
  const site = origin.replace(/\/$/, "");
  const open = (path: string) => {
    const [dir, name] = path.replace(/\.md$/, "").split("/");
    return dir === "gallery"
      ? `get_section {"kind":"${name}"}`
      : dir === "components"
        ? `get_component {"id":"${name}"}`
        : `get_guide {"slug":"${name}"}`;
  };

  return [
    searchTool({
      name: "search_sections",
      description:
        'Search page-section designs in plain words, for example "pricing section", "data table bulk actions", "testimonial carousel". Returns matching variants (kind/variant id, category, why it works) with a link to see each live; open a category with get_section. Optional group filter; paged.',
      groupDescription: "Group label, e.g. Marketing",
      find: (q, f) => searchVariants(q, f.group),
      format: (m) =>
        `- **${m.kind}/${m.v.id}**: ${catalog[m.kind].label} · ${m.v.label} (${m.group})\n  ${m.v.note}\n  ${site}/gallery/${m.kind}#${m.v.id}`,
      empty:
        'No matching sections. Try a broader kind ("pricing", "hero") or list_sections.',
    }),
    defineTool({
      name: "list_sections",
      description:
        "Every page-section category in the gallery (hero, pricing, data table…), grouped, each with its variants and a one-line note on why each works. Optional group filter.",
      input: z.object({
        group: z.string().optional().describe("Group label, e.g. Marketing"),
      }),
      run: ({ group }) => {
        const list = groups.filter(
          (x) => !group || x.label.toLowerCase() === group.toLowerCase(),
        );
        if (!list.length)
          throw new ToolError(`No group "${group}". Groups: ${groupNames()}`);
        return list
          .map(
            (x) =>
              `## ${x.label}\n` +
              x.kinds
                .map(
                  (k) =>
                    `- ${k}: ${catalog[k].label}\n` +
                    catalog[k].variants
                      .map((v) => `  - ${k}/${v.id}: ${v.label}. ${v.note}`)
                      .join("\n"),
                )
                .join("\n"),
          )
          .join("\n\n");
      },
    }),
    defineTool({
      name: "get_section",
      description:
        "A section category or one variant. A kind (pricing) lists every variant with its note. A kind/variant id (pricing/toggle) returns that variant: its note, its rendered reference markup and a screenshot you can look at (view: desktop, mobile, both or none).",
      input: z.object({
        kind: z
          .string()
          .trim()
          .min(1)
          .describe("A kind (pricing) or kind/variant (pricing/toggle)"),
        view: z
          .enum(["desktop", "mobile", "both", "none"])
          .default("desktop")
          .describe("Screenshots to include with a kind/variant id"),
      }),
      run: async ({ kind: id, view }) => {
        const [kind, variant] = id.split("/") as [SectionKind, string?];
        const doc = all()[`gallery/${kind}.md`];
        if (!doc)
          throw new ToolError(
            `Nothing for "${id}". Call search_sections or list_sections for ids.`,
          );
        if (!variant) return doc;
        const v = catalog[kind].variants.find((x) => x.id === variant);
        if (!v)
          throw new ToolError(
            `No variant "${variant}" in ${kind}. Its variants: ${catalog[kind].variants.map((x) => x.id).join(", ")}.`,
          );
        return variantAnswer(site, kind, v, view);
      },
    }),
    listTool({
      name: "list_components",
      description:
        "Documented UI components (button, combobox, dialog…): id, name, group and summary.",
      list: () =>
        prims
          .map((p) => `- ${p.id}: ${p.name} (${p.group}). ${p.summary}`)
          .join("\n"),
    }),
    lookupTool({
      name: "get_component",
      description:
        "One component as Markdown: when to use it and when not, keyboard model, states and reference markup.",
      param: "id",
      get: (id) => all()[`components/${id.toLowerCase()}.md`],
      hint: "Call list_components for ids.",
    }),
    listTool({
      name: "list_guides",
      description:
        "Learn guides: practical, sourced guidance on colour, type, spacing, layout, page anatomy and laws of UX.",
      list: () =>
        concepts.map((c) => `- ${c.slug}: ${c.title}. ${c.blurb}`).join("\n"),
    }),
    lookupTool({
      name: "get_guide",
      description: "One Learn guide as Markdown, by slug (e.g. typography).",
      param: "slug",
      get: (slug) => all()[`learn/${slug}.md`],
      hint: "Call list_guides for slugs.",
    }),
    searchTool({
      name: "search_docs",
      description:
        "Full-text search over sections, components and guides. Every word must appear; returns the best matches with a snippet and the tool call that opens each.",
      find: (q) => searchDocs(q),
      format: (m) =>
        `### ${m.title}\n${open(m.path)} · ${site}/${m.path}\n…${m.snippet}…`,
      empty: "No matches. Try fewer or other words, or the list_* tools.",
      maxLimit: 20,
    }),
    defineTool({
      name: "get_design_brief",
      description:
        "A page composed in /composer, as a Markdown build brief: theme tokens, the sections in order with their notes, checks and links to each section's docs (get_section has the reference markup). Pass the whole /composer#… link or the code after #.",
      input: z.object({
        code: z
          .string()
          .trim()
          .min(1)
          .describe("A /composer#… link or its code"),
      }),
      run: ({ code }) => {
        const brief = spec(
          code.includes("#") ? code.slice(code.indexOf("#") + 1) : code,
          site,
        );
        if (!brief)
          throw new ToolError(
            "That doesn't decode to a design. Pass the part after # in a /composer#… link.",
          );
        return brief;
      },
    }),
    listTool({
      name: "get_design_kit",
      description:
        "The default theme's CSS variables and the component classes the reference markup uses (design-kit.css).",
      list: () => all()["design-kit.css"],
    }),
  ];
}

export function createSiteMcp(origin: string) {
  const site = origin.replace(/\/$/, "");
  const resourceList = () =>
    Object.keys(all())
      .filter((p) => p.endsWith(".md") || p === "llms.txt")
      .map((p) => ({
        uri: `${site}/${p}`,
        name: p,
        title: title(all()[p], p),
        mimeType: "text/markdown",
      }));

  return createMcpServer({
    name: "clarusjs-inspo",
    version: "1.0.0",
    instructions: INSTRUCTIONS,
    tools: siteTools(site),
    resources: {
      list: resourceList,
      read: (uri) =>
        uri.startsWith(site + "/")
          ? all()[uri.slice(site.length + 1)]
          : undefined,
    },
  });
}
