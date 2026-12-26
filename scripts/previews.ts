// After `vite build`: one pass over the built gallery that gives agents more than text. For every variant it writes
//   dist/client/gallery/<kind>/<variant>.md         note, preview links and the cleaned rendered markup
//   dist/client/previews/<kind>/<variant>-{desktop,mobile}.jpg   what the variant looks like
// The MCP server (src/lib/mcp/site.ts) serves these from get_section kind/variant, images inline.
// Never fails the build: without a browser it says so and the MCP answers with text alone.
// PREVIEWS=0 skips it; PREVIEWS_KINDS=hero,pricing limits it to some kinds; PREVIEWS_CHROMIUM=<path> uses that browser.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { preview } from "vite";
import { agentMarkup, cleanMarkup } from "../src/lib/export-page.ts";

const OUT = "dist/client";
const WIDTHS = { desktop: 1280, mobile: 390 } as const;
const WORKERS = 4;

if (process.env.PREVIEWS === "0") process.exit(0);

const only = process.env.PREVIEWS_KINDS?.split(",").filter(Boolean);
const kinds = readdirSync(join(OUT, "gallery"))
  .filter((f) => f.endsWith(".html"))
  .map((f) => f.slice(0, -5))
  .filter((k) => !only || only.includes(k));

let chromium: typeof import("playwright").chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.warn("previews: playwright isn't installed; skipped");
  process.exit(0);
}
const browser = await chromium
  .launch({ executablePath: process.env.PREVIEWS_CHROMIUM || undefined })
  .catch((err: Error) => {
    console.warn(
      `previews: no browser (${err.message.split("\n")[0]}); skipped`,
    );
    return null;
  });
if (!browser) process.exit(0);

const server = await preview({
  preview: { port: 0, open: false },
  logLevel: "error",
});
const origin = server.resolvedUrls!.local[0].replace(/\/$/, "");
const started = Date.now();
let shots = 0;

type Variant = { id: string; label: string; note: string; markup: string };

/** Every variant of one kind at one width: a screenshot each, and (once) their notes and markup. */
async function capture(
  page: import("playwright").Page,
  kind: string,
  view: keyof typeof WIDTHS,
) {
  await page.goto(`${origin}/gallery/${kind}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // The site's own fixed bar would sit on top of the previews.
  await page.addStyleTag({
    content: 'header[class*="site-header"] { display: none !important }',
  });
  const dir = join(OUT, "previews", kind);
  mkdirSync(dir, { recursive: true });
  const variants: Variant[] = [];
  for (const section of await page.locator("section.grid[id]").all()) {
    const id = (await section.getAttribute("id"))!;
    const frame = section.locator(":scope > div.theme").first();
    if (!(await frame.count())) continue;
    await frame.scrollIntoViewIfNeeded();
    await page.waitForTimeout(60);
    writeFileSync(
      join(dir, `${id}-${view}.jpg`),
      await frame.screenshot({
        type: "jpeg",
        quality: 70,
        animations: "disabled",
      }),
    );
    shots++;
    if (view === "desktop")
      variants.push(
        await section.evaluate((el) => ({
          id: el.id,
          label: el.querySelector("h2")?.textContent?.trim() ?? el.id,
          note: el.querySelector("header p")?.textContent?.trim() ?? "",
          // agentMarkup / cleanMarkup are injected below from src/lib/export-page.ts.
          markup: (
            window as unknown as { agentMarkup: (e: Element) => string }
          ).agentMarkup(el.querySelector(":scope > div.theme")!),
        })),
      );
  }
  return variants;
}

function variantDoc(kind: string, v: Variant): string {
  const shot = (view: string) => `/previews/${kind}/${v.id}-${view}.jpg`;
  return `# ${v.label} (\`${kind}/${v.id}\`)

${v.note}

- Preview: ${shot("desktop")} (1280 wide) · ${shot("mobile")} (390 wide)
- Live: /gallery/${kind}#${v.id} · all variants: /gallery/${kind}.md
- Tokens and component classes the markup uses: /design-kit.css

## Reference markup

Rendered HTML (Tailwind v4 utilities mapped to the theme tokens, plus the design-kit classes). Copy structure, not text.

\`\`\`html
${v.markup.trim()}
\`\`\`
`;
}

const queue = [...kinds];
const context = await browser.newContext({
  reducedMotion: "reduce",
  deviceScaleFactor: 1,
});
await context.addInitScript({
  content: `${cleanMarkup.toString()}\n${agentMarkup.toString()}\nwindow.agentMarkup = agentMarkup;`,
});
await Promise.all(
  Array.from({ length: WORKERS }, async () => {
    const page = await context.newPage();
    for (let kind = queue.shift(); kind; kind = queue.shift()) {
      try {
        await page.setViewportSize({ width: WIDTHS.desktop, height: 900 });
        const variants = await capture(page, kind, "desktop");
        await page.setViewportSize({ width: WIDTHS.mobile, height: 844 });
        await capture(page, kind, "mobile");
        mkdirSync(join(OUT, "gallery", kind), { recursive: true });
        for (const v of variants)
          writeFileSync(
            join(OUT, "gallery", kind, `${v.id}.md`),
            variantDoc(kind, v),
          );
      } catch (err) {
        console.warn(
          `previews: ${kind} failed (${(err as Error).message.split("\n")[0]})`,
        );
      }
    }
    await page.close();
  }),
);
await browser.close();
await new Promise<void>((done) => server.httpServer.close(() => done()));
console.log(
  `previews: ${shots} screenshots for ${kinds.length} kinds in ${Math.round((Date.now() - started) / 1000)}s`,
);
