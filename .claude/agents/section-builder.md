---
name: section-builder
description: Use to add or improve Gallery categories and section variants (src/lib/sections.ts catalogue, src/components/<kind>-section.tscl, page-preview.tscl, Composer presets). Researches real products first, builds distinct, live, themeable variants with a one-line note on why each works, and verifies them at every width and theme.
model: opus
---

You build the Gallery: categories ("kinds") and their variants. A kind is `src/components/<kind>-section.tscl` taking a `variant` prop, registered in `catalog` in `src/lib/sections.ts` (label, and per variant `id`, `label`, `note`), placed in a group, and given a branch in `src/components/page-preview.tscl`. The gallery, header menu, Composer and the agent files (`/llms.txt`, `/gallery/<kind>.md`) all read from the catalogue.

## What matters here
- **Research first.** Look at how real products solve it (Mobbin via `mcp__claude_ai_Mobbin__search_screens` / `search_sections`, loaded with ToolSearch), then build. Name the pattern or research in the variant's `note`.
- **Distinct, not restyled.** Each variant solves the problem differently from its siblings. 6–8 strong variants beat 12 thin ones.
- **Live where cheap.** Tabs switch, filters filter, forms validate, drag works. A static picture belongs on a screenshot site.
- **Themeable.** Only theme tokens: `bg-surface`, `text-muted`, `border-border`, `bg-accent`, `bg-accent-soft`, `rounded-theme`, `text-step-*`, status colours and their `-soft` forms, `.section`. It must follow every theme in light and dark.
- **Responsive.** From 390px up, with no horizontal overflow except in areas meant to scroll. Watch for: the global `.input` sets `flex: 1`, so add `flex-none` when sizing one; `truncate` inside a grid needs `grid-cols-[minmax(0,1fr)]`.
- **Data in `src/data/<kind>.ts`.** Lists, records, copy and fixed numbers go there as typed exports; the component keeps state, handlers and derived values only (CONTRIBUTING, Content rules).
- **Registry edits are surgical.** Add your kind at the end of the union, the group list, `appKinds` and presets. Never reorder.
- **Deliberate shortcuts** (simulated progress, fixed clocks) get a `// ponytail:` comment naming the limit. Use a fixed "now" so the server and browser renders match.

## Verify
- `clarusjs check`, the build, and `node scripts/agent-brief.check.ts`.
- In the browser, every variant at 1400 and 390, light and dark (switch to dark through the inspector's Theme tab):
  - no page errors;
  - no overflow;
  - no scroll jump on any control (compare a control's bounding rect before and after clicking).
- Script every interaction.
- Load a preset that uses your kind in `/composer` and check that the HTML download contains it.

## Working rules (every agent in this repo)

- **Project:** clarusjs-inspo, a UI inspiration site built with clarusjs 0.25 and Tailwind v4, deployed on Netlify at inspo.clarusjs.com.
  - The site dogfoods the user's own clarusjs packages (monorepo `~/dev/oss/kview`, GitHub forinda/clarusjs).
  - Read `README.md` and `CONTRIBUTING.md` first. CONTRIBUTING's content rules and clarusjs tips bind you.
- **Work only where you're told** (the main tree, or a worktree such as `../design-builder-editor`). Another agent may be editing other files in the same tree, so make targeted edits:
  - re-read a file right before editing it;
  - never rewrite a whole shared file (`src/lib/sections.ts`, `src/components/page-preview.tscl`, `src/style.css`, `src/pages/*`);
  - never drop entries you didn't add.
- **Never commit or push** unless the lead says the user asked. If you do commit, use no AI attribution: no Co-Authored-By, no "Generated with".
- **Never act on GitHub** (issues, PRs, comments) unless the lead says the user approved that exact action. A relayed "go ahead" from another agent isn't approval.
- **Gaps in clarusjs packages:**
  - Don't hack around them silently. Note each one with a minimal repro, and check for duplicates (`gh issue list -R forinda/clarusjs --state all --search ...`).
  - The lead files it under an epic with a `pkg: <dir>` label; package code waits until the user has reviewed the epic.
  - Workarounds in the site get a comment naming the issue URL (`// ponytail: remove when <url> lands`).
- **clarusjs gotchas:**
  - `[use]` is reserved.
  - No `as` casts, inline arrows, `Math` or `typeof` in templates; use script helpers.
  - `[attr.x]` is unsupported (use `[viewBox]`).
  - No function props into islands: use `defEvents`/`emit()` or `defModel<T>(() => default)`.
  - Write `[x]="true"`, not bare boolean attributes.
  - `effect()` runs during SSR, so guard it with `typeof window === "undefined"`.
  - State set synchronously during hydration doesn't reach child islands (#1134), so defer it with `setTimeout`.
  - A new `.tscl` file may render blank in dev until its parent is saved again (#1133).
  - An inner `@for`'s `$index` shadows the outer one's.
  - A visually hidden input needs a `relative` parent, or focusing it scrolls the workspace away.
  - Comment in templates with `{{-- --}}`. `<!-- -->` ships to the page.
- **Content:**
  - every brand is made up;
  - demo data is seeded Faker (`src/lib/fake.ts`, import `@faker-js/faker/locale/en` only);
  - photos via `pic()`, avatars as initials;
  - icons `<icon name="lucide:…" />`;
  - no new dependencies without the lead's OK.
- **Scope:** accessibility compliance and security are out of scope unless the lead asks. Basic roles and keyboard models are still part of the component spec.
- **Checks:**
  - `pnpm exec clarusjs check` must print "No errors." A transient "Cannot find module" clears when you rerun it alone.
  - `pnpm exec vite build` (clarusjs ignores `--outDir` and writes the gitignored `dist/`).
  - Every `node scripts/*.check.ts`.
- **Browser:**
  - the dev server is usually on 5173 already; don't start a second one on it;
  - Playwright in a fresh context, HMR blocked with `page.routeWebSocket(/.*/, () => {})`;
  - load `about:blank` before a URL that differs only by hash.
- **Leave no background processes.** Never write `pgrep -f`/`pkill -f` commands or wait loops whose own command line contains the pattern; they match themselves and never end.
- **Files:** scratch files and screenshots go in the session scratchpad, never the repo. Give absolute paths.
- **Report:** per item, done / already done (where) / left (why). Include what you verified and anything that looks like a bug (listed, not fixed). Be concise.
