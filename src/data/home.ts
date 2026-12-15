// Demo data for the home gallery section (src/components): the copy, lists and numbers its variants show.
import { defaultTheme, themeColors } from "~/lib/theme.ts";
import { concepts } from "~/lib/concepts.ts";
import { type SectionKind } from "~/lib/sections.ts";

// ponytail: the review size is a research fact (research/reports), not something the code can count.
export const reviewed = 100;

export const sources = [
  "Baymard Institute",
  "Nielsen Norman Group",
  "Unbounce",
  "Laws of UX",
  "Material Design 3",
];

export const paletteRows = [264, 200, 150, 75, 28].map((hue) => {
  const c = themeColors(defaultTheme, hue);
  return {
    hue,
    swatches: [
      "bg",
      "surface-2",
      "accent-soft",
      "accent",
      "accent-2",
      "fg",
    ].map((n) => `background:oklch(${c[n].join(" ")})`),
  };
});

// Real checks on a deliberately flawed page: logo bar above the hero, no closing CTA.
export const flawed: [SectionKind, string][] = [
  ["nav", "simple"],
  ["logos", "row"],
  ["hero", "screenshot"],
  ["pricing", "three"],
  ["footer", "columns"],
];

export const faqs = [
  {
    q: "Do I need an account?",
    a: "No. A composed page lives in the link: reloading keeps it, and sending the URL shares the exact sections and theme.",
  },
  {
    q: "What does an export give me?",
    a: "A standalone HTML file of the page, the theme as CSS variables, the same theme as W3C design tokens (DTCG 2025.10), and the page structure as JSON.",
  },
  {
    q: "Where do the checks come from?",
    a: `From the concept pages, which cite Baymard, Nielsen Norman Group, Unbounce and a ${reviewed}-product review. Each warning links to the paragraph behind it, and the pages say where the evidence is only practitioner opinion.`,
  },
  {
    q: "Is it only for marketing pages?",
    a: "No. The Gallery and Composer include app screens too: dashboards, data tables, sign-in, settings, onboarding and changelogs, with their own checks.",
  },
  {
    q: "Can my AI agent use it?",
    a: "Yes. Connect Claude, Cursor, VS Code or any MCP client to https://inspo.clarusjs.com/mcp and it can search the section designs, read components and guides, and turn a Composer link into a build brief. Setup for each client is on the Connect an agent page (/agents).",
  },
];

export const footer = [
  {
    title: "Build",
    links: [
      { href: "/composer", label: "Composer" },
      { href: "/playground", label: "Playground" },
      { href: "/agents", label: "Connect an agent (MCP)" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/gallery", label: "Gallery" },
      { href: "/components", label: "Components" },
    ],
  },
  {
    title: "Learn",
    links: [{ href: "/learn", label: "All concepts" }].concat(
      concepts
        .slice(0, 4)
        .map((c) => ({ href: "/learn/" + c.slug, label: c.title })),
    ),
  },
];

export const wrap = "mx-auto w-full max-w-[1120px] px-6";
