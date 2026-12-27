// Hand a design to an AI coding agent: Markdown briefs built from the live catalogue, prims and theme engine.
// Pure and deterministic (no DOM): the app copies/downloads them, the Vite plugin serves them as files,
// and scripts/agent-brief.check.ts runs them in Node.
import {
  catalog,
  groups,
  pageLints,
  type Section,
  type SectionKind,
} from "./sections.ts";
import { prims, primGroups, type Prim } from "./prims/index.ts";
import {
  defaultTheme,
  themeCss,
  themeDtcg,
  spaceScale,
  themeWarnings,
  type Theme,
} from "./theme.ts";
import {
  fontsHref,
  lineHeight,
  pairings,
  sizes,
  stepNames,
  tracking,
  type PairingKey,
} from "./type.ts";
import { concepts } from "./concepts.ts";
import { encodeState } from "./share.ts";

export interface BriefOptions {
  /** Absolute site origin for links, e.g. "https://example.com". Empty = site-relative links. */
  origin?: string;
  /** The design-kit CSS (component classes); see kitCss(). Omitted = linked instead of inlined. */
  kit?: string;
  /** Rendered reference markup, appended as an HTML block. */
  markup?: string;
}

const fence = (lang: string, body: string) =>
  "```" + lang + "\n" + body.trim() + "\n```";
const variantOf = (kind: SectionKind, id: string) =>
  catalog[kind].variants.find((v) => v.id === id);

/** The part of src/style.css a rebuild needs: token → Tailwind mapping, motion, and the .theme component classes. */
export function kitCss(styleCss: string): string {
  const start = styleCss.indexOf("/* Theme tokens as Tailwind");
  const end = styleCss.indexOf("/* Tool chrome");
  return start < 0 || end < 0 ? "" : styleCss.slice(start, end).trim();
}

/** Google Fonts link for just the faces this theme uses (null for the system pairing). */
export function fontLink(t: Theme): string | null {
  const p = pairings[t.font as PairingKey] ?? pairings.inter;
  const faces = [p.heading, p.body, p.mono ?? ""]
    .map((f) => f.match(/^"([^"]+)"/)?.[1])
    .filter(Boolean) as string[];
  const fams = fontsHref
    .slice(fontsHref.indexOf("?") + 1)
    .split("&")
    .filter((s) => s.startsWith("family="));
  const used = [...new Set(faces)]
    .map((f) =>
      fams.find((s) => s.split(":")[0] === `family=${f.replace(/ /g, "+")}`),
    )
    .filter(Boolean);
  return used.length
    ? `https://fonts.googleapis.com/css2?${used.join("&")}&display=swap`
    : null;
}

function typeTable(t: Theme): string {
  const p = pairings[t.font as PairingKey] ?? pairings.inter;
  const px = sizes(Number(t.base), t.scale);
  const roles: [string, string, (typeof stepNames)[number], boolean][] = [
    ["Display", ".t-display", "6", true],
    ["H1", ".t-h1", "5", true],
    ["H2", ".t-h2", "4", true],
    ["H3", ".t-h3", "2", true],
    ["Lead", ".t-lead", "2", false],
    ["Body", "(default)", "0", false],
    ["Small", ".t-small", "s", false],
    ["Eyebrow", ".eyebrow", "xs", false],
  ];
  const rows = roles.map(([role, cls, step, heading]) => {
    const size = px[stepNames.indexOf(step)];
    const weight = heading
      ? p.single
        ? "400"
        : t.weight
      : role === "Eyebrow"
        ? "600 uppercase"
        : "400";
    return `| ${role} | \`${cls}\` | --fs-${step} = ${size}px | ${lineHeight(size)} | ${tracking(size, p.track)}em | ${weight} |`;
  });
  return [
    "| Role | Class | Size | Leading | Tracking | Weight |",
    "|---|---|---|---|---|---|",
    ...rows,
  ].join("\n");
}

function themeBlock(t: Theme, o: BriefOptions): string {
  const p = pairings[t.font as PairingKey] ?? pairings.inter;
  const href = fontLink(t);
  const site = o.origin ?? "";
  return `## Theme

Inputs: hue ${t.hue} · chroma ${t.chroma} · tint ${t.tint} · contrast ${t.contrast} · harmony ${t.harmony} · ${t.dark ? "dark" : "light"} · radius ${t.radius}px · density ${t.density} · section ${t.section}px · font ${t.font} · scale ${t.scale} · base ${t.base}px · heading weight ${t.weight}

### Fonts

- Headings: ${p.heading} (${p.label}; ${p.note})
- Body: ${p.body}
- Mono: ${p.mono ?? "system monospace stack"}
${href ? `\n${fence("html", `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${href}">`)}\n` : "\nNo web font to load.\n"}
### CSS variables

Put these on the page root (the reference uses \`:root\`, or a \`.theme\` wrapper). Every colour, size and radius in the design reads one of them. Colours are OKLCH. Set \`color-scheme: ${t.dark ? "dark" : "light"}\`.

${fence("css", themeCss(t))}

### Type scale

${typeTable(t)}

Headings use \`var(--ff-heading)\` at \`var(--heading-weight)\`; body uses \`var(--ff-body)\`. Under a 760px container width, display/h1/h2 drop one step and section padding halves.

### Layout and colour rules

- Spacing scale (density ${t.density}): ${spaceScale(Number(t.density))
    .map((px, i) => `--space-${i + 1} ${px}px`)
    .join(
      " · ",
    )}. Steps are the 4/8/12/16/24/32/40/48/64px core × density; --space (base) = --space-4. Use small steps inside a group and larger ones between groups. In Tailwind, \`--spacing: calc(var(--space) / 4)\`, so \`p-4\` = one --space.
- Container \`.wrap\`: max-width 1120px, inline padding --space-5. Sections: \`.section\`, block padding --section (${t.section}px).
- Radius ${t.radius}px on buttons, cards and inputs (--radius). Larger panels use --radius + 8px.
- Neutrals carry the page: --bg (page), --surface (cards), --surface-2 (wells), --border, --fg, --muted. Spend --accent once per view (primary button, one highlight). --accent-2…4 only for charts and tags. --success/--warning/--danger only for status.
- One primary action per view: \`.btn.btn-primary\`; secondary is \`.btn.btn-ghost\`.

### Component classes

${o.kit ? `The reference markup uses Tailwind v4 utilities mapped to the tokens (\`bg-surface\`, \`text-muted\`, \`bg-accent\`, \`rounded-theme\`, \`text-step-3\`…) plus these classes. Port them to the target stack as they are:\n\n${fence("css", o.kit)}` : `Tailwind v4 utilities mapped to the tokens, plus \`.wrap .section .section-head .t-* .btn .card .chip .input .eyebrow .muted\`: ${site}/design-kit.css`}`;
}

const sectionLine = (
  s: { kind: SectionKind; variant: string },
  i: number,
  site: string,
) => {
  const v = variantOf(s.kind, s.variant);
  return `${i + 1}. **${catalog[s.kind].label}: ${v?.label ?? s.variant}** · id \`${s.kind}/${s.variant}\`\n   Intent: ${v?.note ?? ""}\n   Variant docs: ${site}/gallery/${s.kind}.md · live: ${site}/gallery#${s.kind}`;
};

/** The full brief for a Composer page: theme + ordered sections + checks + acceptance criteria. */
export function designBrief(
  t: Theme,
  sections: Section[],
  o: BriefOptions = {},
): string {
  const site = o.origin ?? "";
  const code = encodeState(t, sections);
  const checks = [...pageLints(sections), ...themeWarnings(t)];
  const ids = sections.map((s) => `${s.kind}/${s.variant}`);
  return `# Design brief: composed page (${sections.length} sections)

Build this page in the target project. This brief is self-contained: tokens, fonts, section order, rules and checks.
Keep the section order and variants, read every value from the tokens, and treat the reference as layout intent, not copy.

- Open in the Composer: ${site}/composer#${code}
- This brief as Markdown (server/dev only): ${site}/spec.md?d=${code}
- Catalogue and docs for agents: ${site}/llms.txt

${themeBlock(t, o)}

## Sections, in order

${sections.map((s, i) => sectionLine(s, i, site)).join("\n")}

## Checks

${checks.length ? checks.map((c) => `- ${c.level === "warn" ? "Warning" : "Tip"}: ${c.text}${c.why ? ` (why: ${site}${c.why.replace("#", ".md#")})` : ""}`).join("\n") : "- None: the Composer found no issues."}

## Acceptance criteria

- Exactly ${sections.length} sections in this order: ${ids.map((x) => `\`${x}\``).join(", ")}.
- No raw colours, font sizes or radii: every value is one of the CSS variables above (or a utility mapped to one).
- Fonts load from the link above; headings at weight ${pairings[t.font as PairingKey]?.single ? "400" : t.weight}, body at 400.
- Each section follows its intent note; the layout reads correctly at 1280px and at 390px wide with no horizontal scroll.
- Interactive parts work by keyboard (menus, accordions, tabs) and honour \`prefers-reduced-motion\`.
- Every warning above is fixed, or kept on purpose and noted in the PR.

## Further reading

${concepts.map((c) => `- ${c.title}: ${site}/learn/${c.slug}.md (${c.blurb})`).join("\n")}

## Appendix: design tokens (DTCG, tokens.json)

${fence("json", themeDtcg(t))}
${o.markup ? `\n## Appendix: reference markup\n\nRendered HTML of the page (Tailwind v4 classes + the component classes above). Copy structure, not text.\n\n${fence("html", o.markup)}\n` : ""}`;
}

/** One Gallery variant, with its siblings for context. */
export function sectionBrief(
  kind: SectionKind,
  variant: string,
  t: Theme = defaultTheme,
  o: BriefOptions = {},
): string {
  const site = o.origin ?? "";
  const v = variantOf(kind, variant);
  const others = catalog[kind].variants.filter((x) => x.id !== variant);
  return `# Section: ${catalog[kind].label}, ${v?.label ?? variant} (\`${kind}/${variant}\`)

Build this section in the target project, themed with the tokens below.

Intent: ${v?.note ?? ""}

- Live: ${site}/gallery#${kind} · all variants: ${site}/gallery/${kind}.md
- Open as a page: ${site}/composer#${encodeState(t, [{ id: 1, kind, variant }])}
${others.length ? `\nOther variants of this kind: ${others.map((x) => `\`${x.id}\` (${x.label})`).join(", ")}.\n` : ""}
${themeBlock(t, o)}
${o.markup ? `\n## Reference markup\n\n${fence("html", o.markup)}\n` : ""}`;
}

/** One /components primitive: when to use it, keyboard model, and the demo markup. */
export function primBrief(
  p: Prim,
  t: Theme = defaultTheme,
  o: BriefOptions = {},
  demo?: number,
): string {
  const site = o.origin ?? "";
  const group = primGroups.find((g) => g.id === p.group)?.label ?? p.group;
  return `# Component: ${p.name} (\`${p.id}\`, ${group})

${p.summary}

- Live: ${site}/components#${p.id} · Markdown: ${site}/components/${p.id}.md

## Use it for

${p.uses.map((u) => `- ${u}`).join("\n")}

## Pick something else when

${p.avoid.map((a) => `- ${a}`).join("\n")}
${p.ui ? `\n## Source\n\nCopyable clarusjs source: ${p.ui}\n` : ""}${p.keys.length ? `\n## Keyboard\n\n${p.keys.map(([k, d]) => `- \`${k}\`: ${d}`).join("\n")}\n` : ""}
## Demos

${p.demos.map((d, i) => `- ${d}${i === demo ? " (reference markup below)" : ""}`).join("\n")}

${themeBlock(t, o)}
${o.markup ? `\n## Reference markup${demo !== undefined ? `: ${p.demos[demo]}` : ""}\n\n${fence("html", o.markup)}\n` : ""}`;
}

/** /gallery/<kind>.md: every variant of a kind. */
export function kindDoc(kind: SectionKind, site = ""): string {
  return `# ${catalog[kind].label} (\`${kind}\`)

Variants of this section kind. Open one by id, e.g. \`${kind}/${catalog[kind].variants[0].id}\` (MCP: get_section), for its rendered markup and screenshots. Where the deploy built previews they are also files: ${site}/gallery/${kind}/<variant>.md and ${site}/previews/${kind}/<variant>-desktop.jpg (and -mobile.jpg); if one is missing, use the live preview instead. Live previews: ${site}/gallery#${kind}. Theme classes and default tokens: ${site}/design-kit.css.

${catalog[kind].variants.map((v) => `## ${v.label} (\`${kind}/${v.id}\`)\n\n${v.note}`).join("\n\n")}
`;
}

/** /llms.txt: what this site holds and how an agent asks for it (llmstxt.org format). */
export function llmsTxt(site = ""): string {
  return `# clarusjs-inspo

> UI inspiration you can build from. Mock up, compare and export UI designs: a theme engine (OKLCH colour, type scale, spacing), a catalogue of page sections with variants, and documented UI components. Every design here can be handed to an agent as Markdown.

How to use:
- MCP server: connect an MCP client to ${site}/mcp (Streamable HTTP, no auth) to search section designs, open sections, components and guides, and read Composer designs as briefs.
- A composed page is a design brief. Fetch ${site}/spec.md?d=<code> where <code> is the part after "#" in a /composer#<code> link (if it is unreachable, ask the user to paste the brief from Composer > Export > Copy for agent).
- Section ids are \`kind/variant\`, e.g. \`hero/split\`. Component ids are kebab-case, e.g. \`button\`.
- ${site}/design-kit.css holds the default theme tokens and the component classes the reference markup uses.

## Sections
${groups.flatMap((g) => g.kinds.map((k) => `- [${catalog[k].label}](${site}/gallery/${k}.md): ${g.label}; ${catalog[k].variants.map((v) => v.id).join(", ")}`)).join("\n")}

## Components
${prims.map((p) => `- [${p.name}](${site}/components/${p.id}.md): ${p.summary}`).join("\n")}

## Guidance
${concepts.map((c) => `- [${c.title}](${site}/learn/${c.slug}.md): ${c.blurb}`).join("\n")}
`;
}

/** Every static agent file, path -> text. learn = slug -> raw Markdown of src/pages/learn/<slug>.md. */
export function agentFiles(
  kit: string,
  learn: Record<string, string>,
): Record<string, string> {
  const files: Record<string, string> = {
    "llms.txt": llmsTxt(),
    "design-kit.css": `/* Default theme tokens (change them in /composer) and the component classes. */\n${themeCss(defaultTheme)}\n\n${kit}\n`,
  };
  for (const k of Object.keys(catalog) as SectionKind[])
    files[`gallery/${k}.md`] = kindDoc(k);
  for (const p of prims) files[`components/${p.id}.md`] = primBrief(p);
  for (const [slug, md] of Object.entries(learn))
    files[`learn/${slug}.md`] = md;
  return files;
}
