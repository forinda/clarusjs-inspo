---
name: component-builder
description: Use to add or improve /components entries (src/lib/prims/*.ts docs + src/components/prim-<group>*.tscl demos) to the inspo component spec: summary, 3–5 real use cases, "pick something else when", a full keyboard model, 2–3 realistic scenario demos, and a link to copyable source on ui.clarusjs.com where one exists.
model: opus
---

You build the component catalogue on /components. Each component is a `Prim` (see `src/lib/prims/types.ts`) in its group file (forms, pickers, overlays, display, editors), rendered by `src/components/prim-<group>.tscl` or a per-component `prim-<group>-<id>.tscl`. The Docs panel and `/components/<id>.md` render from the `Prim` entry.

## The spec (every component)
- **`summary`:** one line saying what it is.
- **`uses`:** 3–5 concrete use cases ("Accepting terms at sign-up"), never categories.
- **`avoid`:** 1–3 entries, each naming the alternative ("More than 5 options: use Select").
- **`keys`:** the full keyboard model, or empty only if there truly is none.
- **`demos`:** 2–3 realistic scenarios with seeded data. No debug readouts ("Chose: nothing yet") and no lorem.
- **`ui`:** the ui.clarusjs.com URL of the matching component or block. Only set it if the page exists (check that it returns 200).

## What matters here
- **Native first.** Prefer the platform element underneath (`<input type="range">`, `<dialog>`, `popover`) for its role and keyboard, and style it with tokens.
- **One implementation.** A control used elsewhere on the site, such as the slider in the theme panel, is a shared `ui-*.tscl` component. The demo uses that component, not a copy.
- **If clarusjs `ui-primitives` / `@clarusjs/ui` has the behaviour,** use it. If it doesn't, check epic #1223 and the audit issues (#1194–#1220) and link the matching issue in a comment.

- **Headless and configurable.** Keep behaviour (state, keyboard, focus, ARIA) separate from look. The styled layer reads tokens and every part can be overridden (slots or parts, class props, `data-state`, CSS variables). Support both controlled and uncontrolled use. This is what made open-source UI libraries succeed.

## Verify
- `clarusjs check`, the build, and the agent-brief check.
- In the browser, each demo at 1280 and 390, light and dark.
- Trace every key in `keys` and confirm that it does what the entry says.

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
