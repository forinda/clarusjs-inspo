<div align="center">

<img src="public/logo.svg" alt="" width="56" height="56" />

# clarusjs-inspo

**UI inspiration you can build from.**

Researched page sections, app screens and components, one theme engine to restyle them all,<br />
and exports that both people and AI agents can use.

[**Open the site →**](https://inspo.clarusjs.com) &nbsp;·&nbsp;
[Gallery](https://inspo.clarusjs.com/gallery) &nbsp;·&nbsp;
[Composer](https://inspo.clarusjs.com/composer) &nbsp;·&nbsp;
[Components](https://inspo.clarusjs.com/components) &nbsp;·&nbsp;
[Learn](https://inspo.clarusjs.com/learn)

![370 section variants](https://img.shields.io/badge/section_variants-370-111?style=flat-square)
![53 components](https://img.shields.io/badge/components-53-111?style=flat-square)
![Built with clarusjs](https://img.shields.io/badge/built_with-clarusjs-4f6bed?style=flat-square)
![Tailwind v4](https://img.shields.io/badge/tailwind-v4-38bdf8?style=flat-square)

<img src=".github/assets/home.png" alt="clarusjs-inspo homepage" width="100%" />

</div>

## What it is

Most inspiration sites show you screenshots. clarusjs-inspo shows you **live, themeable UI** you can pick apart, recombine and take with you.

Every section variant comes with a note on *why* it works: the research, the pattern, the trade-off. Change the colour, type or density once, and every preview on the site follows. When a page looks right, export it as HTML, design tokens, or a brief an AI agent can build from.

## Tour

### Gallery: 370 section variants in 51 categories

Browse marketing sections, app screens and full domain apps, each variant interactive and annotated. Search across every section and variant, and copy any variant for an agent in one click.

<img src=".github/assets/gallery.png" alt="Gallery showing the visual workflow builder variant" width="100%" />

| Group | Categories |
|---|---|
| **Marketing** | Navigation, Hero, Banner, Logo bar, Features, Stats, Integrations, Process, Comparison, Pricing, Testimonials, Case studies, Portfolio, Team, Blog, FAQ, Newsletter, Contact, Final CTA, Footer |
| **App screens** | Dashboard, Data table, Sign in / up, Settings, Onboarding, User profiles, Changelog |
| **Domain apps** | Shop, Social media, Project management, Work and HR, Transport, Maps, Finance, Investing, Photography, Music and arts, Sports and fitness, Learning platform, BI and analytics, Marketing tools, DevOps & monitoring, Developer tools, Workflows & automation, File management |
| **Components** | Inputs, Overlays |
| **Effects** | CSS effects, Animated actions, Parallax |

### Composer: build a page from sections that already work

Start from one of 16 presets (SaaS homepage, online store, developer platform, operations workspace…) or from scratch. Add, reorder and swap sections, preview desktop and mobile, and watch the **Checks** panel explain contrast, rhythm and hierarchy issues as you go.

<img src=".github/assets/composer.png" alt="Composer with the SaaS homepage preset" width="100%" />

### Components: 53 primitives with a keyboard model

Forms, pickers, overlays, navigation, display and rich-text editors, each in realistic scenarios, with docs on when to use it, when to pick something else, and every key it responds to.

<img src=".github/assets/components.png" alt="Components page showing DatePicker" width="100%" />

### Theme engine

One OKLCH theme drives everything:

- **Colour:** hue, chroma, colour harmonies with a live wheel, and status colours that stay in gamut.
- **Surfaces:** tint, contrast and corner radius.
- **Typography:** curated font pairings and type scales, with body size and weight.
- **Layout:** density and section spacing.
- **Light and dark**, with warnings when a choice hurts legibility.

### Learn

Short, practical guides behind the choices the site makes: [UI principles](https://inspo.clarusjs.com/learn/ui-principles), [laws of UX](https://inspo.clarusjs.com/learn/laws-of-ux), [colour](https://inspo.clarusjs.com/learn/color), [typography](https://inspo.clarusjs.com/learn/typography), [spacing](https://inspo.clarusjs.com/learn/spacing), [layout patterns](https://inspo.clarusjs.com/learn/layout-patterns), [page anatomy](https://inspo.clarusjs.com/learn/page-anatomy), [design systems](https://inspo.clarusjs.com/learn/design-systems) and a [100-product review](https://inspo.clarusjs.com/learn/product-review).

## Exports

| For | What you get |
|---|---|
| **People** | A standalone HTML page, CSS variables, and a share link that encodes the whole design in the URL |
| **Design tools** | [DTCG](https://www.designtokens.org/) design tokens (JSON) |
| **AI agents** | `DESIGN.md` brief, [`/llms.txt`](https://inspo.clarusjs.com/llms.txt), Markdown for every gallery category (`/gallery/<kind>.md`), component (`/components/<id>.md`) and guide (`/learn/<slug>.md`), plus `/design-kit.css` and `/spec.md?d=<code>` for a shared design |

## Built with

- [**clarusjs**](https://clarusjs.com): `.tscl` components compile to server-rendered HTML with small interactive islands, so most of the site ships no JavaScript.
- [**Tailwind CSS v4**](https://tailwindcss.com) with theme tokens as CSS variables.
- [**Iconify**](https://iconify.design) (Lucide) icons, [Faker](https://fakerjs.dev) for seeded demo data, and [Picsum](https://picsum.photos) for placeholder photos. Every brand shown is made up.
- Deployed on [**Netlify**](https://www.netlify.com): static pages plus one function for `/spec.md`.

This site also dogfoods the clarusjs packages. Framework gaps found while building it are filed upstream in [forinda/clarusjs](https://github.com/forinda/clarusjs/issues).

## Run it locally

Requires Node 24+ (Netlify builds on 24) and [pnpm](https://pnpm.io).

```sh
git clone https://github.com/forinda/clarusjs-inspo.git
cd clarusjs-inspo
pnpm install
pnpm dev            # http://localhost:5173
```

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server with hot reload |
| `pnpm check` | Type-check templates and scripts, run template lint rules |
| `pnpm build` | Production build into `dist/` |
| `pnpm preview` | Serve the production build |
| `pnpm format` | Format `.tscl` and `.ts` files with Prettier |

Self-checks for the core libraries live in `scripts/*.check.ts`. Run one with `node scripts/<name>.check.ts`. Set `NO_ANALYTICS=1` to build without analytics.

## Project layout

```text
src/
├── pages/           routes: index, gallery, composer, components, playground, learn/*.md
├── layouts/         page shells (base, learn)
├── components/      one <kind>-section.tscl per gallery category, prim-* demos, UI parts
├── lib/
│   ├── sections.ts  the catalogue: categories, variants, groups and presets
│   ├── prims/       component docs (forms, pickers, overlays, display, editors)
│   ├── theme.ts     OKLCH theme engine, CSS variables and DTCG export
│   ├── agent-brief.ts  llms.txt and the Markdown files for agents
│   ├── share.ts     design ⇄ URL encoding
│   └── fake.ts, img.ts  seeded demo data and placeholder photos
├── head.ts          analytics injection
└── style.css        Tailwind entry and shared styles
scripts/             self-checks and the hero video recorder
public/              logo, favicon, OG image, hero video
```

### Adding a gallery category

1. Create `src/components/<kind>-section.tscl`, taking a `variant` prop.
2. Register the kind, its label and its variants (`id`, `label`, `note`) in `catalog` in `src/lib/sections.ts`, and add it to a group.
3. Add a branch for it in `src/components/page-preview.tscl`.
4. Run `pnpm check` and `node scripts/agent-brief.check.ts`.

The gallery, header menu, Composer and agent files all read from the catalogue, so the new category shows up everywhere.
