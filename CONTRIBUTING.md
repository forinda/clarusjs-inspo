# Contributing to clarusjs-inspo

Thanks for helping. Contributions of every size are welcome: a new section variant, a whole gallery category, a component demo, a Learn guide, or a bug fix.

## Before you start

- **Bugs and small fixes:** open a pull request directly.
- **New categories, components or larger changes:** open an issue first. Describe what it covers and which real products it draws on, so we can agree on scope before you build.
- **Bugs in clarusjs itself** belong in [forinda/clarusjs](https://github.com/forinda/clarusjs/issues). If this site needs a workaround meanwhile, link the issue in a comment next to it.

## Setup

You need Node 24+ and [pnpm](https://pnpm.io).

```sh
git clone https://github.com/forinda/clarusjs-inspo.git
cd clarusjs-inspo
pnpm install
pnpm dev
```

Install the [clarusjs VS Code extension](https://marketplace.visualstudio.com/search?term=clarusjs&target=VSCode) for `.tscl` highlighting and type checking in the editor.

## What makes a good variant

Every variant on the site has to earn its place:

- **Distinct.** It should solve the problem differently from the variants already in its category, not just restyle one.
- **Grounded.** Its `note` says in one line why it works or when to use it. Cite the pattern or the research where there is one.
- **Live.** Make it interactive where that's cheap: tabs switch, filters filter, forms validate. A static picture belongs on a screenshot site.
- **Themeable.** Use the theme tokens (`bg-surface`, `text-muted`, `border-border`, `bg-accent`, `rounded-theme`, `text-step-*`, status colours) rather than fixed colours, so it follows every theme in light and dark.
- **Responsive.** It must work from 390px wide up, with no sideways scrolling except in areas meant to scroll.

### Content rules

- **Every brand is made up.** No real company names, logos or products.
- **Demo data is seeded.** Use `fake()` / `fakeList()` from `src/lib/fake.ts`, so the server render and the browser match. Import Faker only from `@faker-js/faker/locale/en`.
- **Demo data lives in `src/data/`, not in components.** The lists, records, copy and fixed numbers a component shows go in its kind's module, `src/data/<kind>.ts` (Components page demos: `src/data/prims/<group>.ts`), as plain typed `export const`s. The component imports them and keeps only state, handlers and derived values. A `state()` that starts from data starts from the export (`let subs = state(subtasks)`); update it with new arrays, never by mutating the export.
- **Photos** come from `pic()` in `src/lib/img.ts`. Avatars use initials.
- **Icons:** `<icon name="lucide:…" />`, with a static name.
- **No new dependencies** without discussing it in an issue first.

## Adding a gallery category

1. Create `src/components/<kind>-section.tscl`. It takes a `variant` prop and renders one variant per value.
2. Register the kind in `catalog` in `src/lib/sections.ts`: its label, plus each variant's `id`, `label` and `note`. Add the kind to a group, and optionally to a Composer preset.
3. Add a branch for it in `src/components/page-preview.tscl`.

The gallery, header menu, Composer and the files for AI agents all read from the catalogue, so the category shows up everywhere. To add a variant to an existing category, do steps 1 and 2 only.

## clarusjs tips

A few things that catch people out in `.tscl` templates:

- Keep logic in the `<script>`: no `as` casts or inline arrow functions in templates.
- Pass callbacks to interactive children as events (`defEvents` and `emit()`), not as function props.
- `effect()` also runs during the server render. Guard browser-only code with `typeof window === "undefined"`.
- Write boolean props as `[x]="true"`.
- A visually hidden input (`sr-only`) belongs inside a `relative` label. Otherwise, focusing it can scroll the page away.

The [clarusjs docs](https://clarusjs.com) cover the rest.

## Before you open a pull request

Run these and make sure they pass:

```sh
pnpm check                              # must print "No errors."
pnpm build
node scripts/agent-brief.check.ts       # plus any other scripts/*.check.ts you touched
pnpm format
```

Then check your change in the browser:

- at desktop width and at 390px wide;
- in light and dark;
- by clicking every control, watching for errors in the console and for the page jumping.

In the pull request:

- Keep it focused: one category, component or fix.
- Say what changed and why. For new UI, add a screenshot or short clip.
- Mark deliberate shortcuts in the code with a comment naming the limit, for example `// ponytail: walks days from a fixed date; parse cron if this goes real`.
