---
title: Design systems
seo: "Design systems: tokens, naming and scales"
description: How tiered tokens, careful naming, small scales and plain versioning rules keep a design system predictable as it grows.
---

# Design systems

A design system stays predictable when its architecture is boring: a few tiers of tokens, names that say what a value is for, small scales, and clear rules for changing any of it. Style matters less than structure.

## Tokens in three tiers

A design token is a named value: a color, a spacing step, a radius. The pattern that lasts has three tiers ([Fowler](https://martinfowler.com/articles/design-token-based-ui-architecture.html); [Always Twisted](https://www.alwaystwisted.com/articles/design-token-naming-conventions)):

| Tier | Holds | Example |
|---|---|---|
| Primitive | The raw palette and scales | `blue.600`, `space.400` |
| Semantic | Intent: what a value is for | `color.background.danger` |
| Component | One component's decisions, used sparingly | `button.primary.background` |

Components consume semantic or component tokens, never primitives directly. That single rule is what makes theming possible: **a theme swaps the values behind semantic names, it never renames them**. A button that asks for `color.background.danger` does not care whether that resolves to a red at one lightness or another.

Real systems follow this. Material 3 has reference tokens (`md.ref`), system tokens (`md.sys`, roles such as `md.sys.color.primary`) and component tokens (`md.comp`). GitHub Primer layers base, functional and component tokens. Atlassian names colors as foundation, property, modifier, as in `color.background.brand.bold` ([M3 tokens](https://m3.material.io/foundations/design-tokens/overview); [Primer](https://primer.style/foundations/primitives); [Atlassian tokens](https://atlassian.design/components/tokens/all-tokens)).

## Naming rules

Nathan Curtis's taxonomy gives each token name up to four levels, in a fixed order ([Curtis](https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676)):

- **Namespace**: the system, theme or domain.
- **Object**: a component, element or component group.
- **Base**: category (`color`), concept (`feedback`, `action`) and property (`background`, `text`).
- **Modifier**: variant (`primary`), state (`hover`), scale step, or mode (`on-dark`).

His example is `color-action-background-secondary-hover-on-light`. The rules around it matter more than the example:

- **Include only the levels you need.** Do not add every level out of habit.
- **Avoid homonyms.** A word like `type` means too many things.
- **Keep groups consistent inside and distinct from each other.**
- **Handle overlap with aliases.** If a form control's error text is the same as the global error color, alias one to the other instead of copying the value.
- **Start tokens inside a component and promote them later.** A token becomes global once roughly three or more components need it, not before. Promoting early grows the public surface you then have to version.

## Scales: multiplier or ordinal

Predictable systems use small, named, non-linear scales on a 4px base, so neighboring steps look clearly different. The usual spacing scale is 4, 8, 12, 16, 24, 32, 48, 64, 96. IBM Carbon and Atlassian converge on nearly the same steps ([Carbon](https://carbondesignsystem.com/elements/spacing/overview/); [Atlassian](https://atlassian.design/foundations/spacing); exact values typical, not re-verified).

How you number the steps decides how the scale can grow:

| Naming | Example | Strength | Limit |
|---|---|---|---|
| Multiplier | `space.100` = base unit, `space.200` = twice it (Atlassian, Polaris) | You can insert `space.050` or `space.150` later without renaming | Names are longer |
| Ordinal | `space.1` to `space.9` (Radix) | Simple to read | No room for a new step between two existing ones |

The same thinking applies to the other scales:

- **Type.** Use a modular ratio: about 1.2–1.25 for product UI, 1.333 or more for marketing and editorial pages ([DEV](https://dev.to/raxxostudios/5-type-scales-i-use-in-2026-and-the-one-i-quietly-dropped-4bpo)). Material 3 has 15 type roles (Display, Headline, Title, Body, Label, each large, medium and small) ([M3 typography](https://m3.material.io/styles/typography/type-scale-tokens)). Keep to about three sizes in any one view ([NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)).
- **Radius.** A short set such as 0, 2, 4, 8, 12, 16, 24 and full. Material 3's corner scale runs none, 4, 8, 12, 16, 28 and full ([M3 shape](https://m3.material.io/styles/shape/corner-radius-scale)).
- **Elevation and layers.** Four to six named layers. Material 3 uses six elevation levels and expresses them mostly through surface tone rather than shadow ([M3 elevation](https://m3.material.io/styles/elevation/tokens)). Z-index values should come from named layers, never ad hoc numbers.

## Theme and mode are separate axes

Curtis treats theme and mode as orthogonal ([Curtis](https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676)). A **theme** is a brand or product identity: accent hue, radius, type. A **mode** is a context the same theme runs in: light, dark, dense. Any theme should work in any mode. Keep them as two independent switches and you get themes × modes for free. Merge them ("blue-dark", "blue-light", "green-dark") and every new theme multiplies the work.

The three frames below show the same KPI cards. The first two change only the mode; the third keeps the mode and changes only the theme.

<theme-frame caption="Theme: default blue. Mode: light.">

<content-grid layout="kpi" />

</theme-frame>

<theme-frame [dark]="true" caption="Same theme, dark mode. Every semantic token resolves to a new value; no component changed.">

<content-grid layout="kpi" />

</theme-frame>

<theme-frame hue="150" caption="A green theme in light mode. Only the accent hue input changed; spacing, radius and type stayed put.">

<content-grid layout="kpi" />

</theme-frame>

## The DTCG format

Tokens need a file format that design tools and build tools both read. The W3C Design Tokens Community Group (DTCG) published its **first stable specification, 2025.10, on 28 October 2025**. It is a Community Group report, not a W3C Standard ([W3C DTCG](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)).

The format is plain JSON ([Format 2025.10](https://www.designtokens.org/tr/2025.10/format/)):

- A token is an object with a required `$value` and optional `$type`, `$description`, `$deprecated` and `$extensions`. A group is any object without `$value`, and `$type` can be inherited from a group.
- Types include `color`, `dimension` (a value plus `px` or `rem`), `fontFamily`, `fontWeight`, `duration`, `cubicBezier` and `number`, plus composites such as `border`, `shadow`, `gradient` and `typography`.
- Aliases use curly braces, `{color.blue.600}`, so a semantic token can point at a primitive.
- Colors can be written in OKLCH, Display P3 and the other CSS Color 4 spaces.
- `$deprecated` makes deprecation machine-readable.

Style Dictionary, Tokens Studio and Terrazzo are the reference implementations, and Figma, Penpot, Sketch and Framer support the format. Figma Variables gained native JSON import and export in November 2025 ([Figma Schema 2025](https://www.figma.com/blog/schema-2025-design-systems-recap/)). One forum report says Figma's export omits descriptions, so check round trips before trusting them.

## Versioning and governance

Systems decay in predictable ways: **drift** (hard-coded values, forked components), **unclear ownership**, and **API bloat** from too many variants ([NN/g](https://nngroup.com/articles/design-system-maturity)). The basics that counter each one:

- **One source of truth.** Keep tokens in one DTCG file that generates both the design library and the code.
- **Lint against raw values.** Salesforce ships a linter and validator that finds hard-coded values and legacy tokens in SLDS 2 code ([Salesforce](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds1-slds2.html)).
- **Use semantic versioning strictly.** Renaming or removing a token or prop is a major change. Adding one is minor. Fixes are patches.
- **Deprecate in stages.** Mark the item, keep it for at least one major release or a dated window, ship a codemod, then remove it. Shopify deprecated Polaris React and tied the cut-off to a dated API version, but community threads show confusion over how long the old library would stay available. State the end-of-life date ([Shopify](https://shopify.dev/changelog/posts/polaris-unified-web-components-are-now-stable)).
- **Gate new variants.** Every variant has to be designed, built, documented and versioned forever. Ask for two or three real product needs before adding one.
- **Name an owner.** NN/g's maturity model counts governance as its own dimension: who approves new components and who reviews breaking changes. Sparkbox's maturity model shows teams cycling between growing adoption and "surviving the teenage years", which makes durability an organizational problem as much as a technical one ([Sparkbox](https://sparkbox.com/foundry/design_system_maturity_model)).

## In clarusjs-inspo

clarusjs-inspo's theme is a small token system. A few inputs (accent hue and chroma, neutral tint, contrast, radius, density, light or dark, harmony) generate semantic color roles such as `bg`, `surface`, `fg`, `muted`, `accent` and `on-accent`, plus a base radius and spacing unit. Every component reads only those roles, which is why one change in the [Playground](/playground) restyles every layout at once.

Open the **Export** tab in the [Composer](/composer) to copy the current theme two ways: as CSS custom properties for a `:root` block, and as DTCG JSON with colors in OKLCH and dimensions in pixels, ready for Style Dictionary or a design tool.

## Sources

- [Martin Fowler: Design token-based UI architecture](https://martinfowler.com/articles/design-token-based-ui-architecture.html)
- [Always Twisted: Design token naming conventions](https://www.alwaystwisted.com/articles/design-token-naming-conventions)
- [Nathan Curtis: Naming tokens in design systems](https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676)
- [Material 3: design tokens](https://m3.material.io/foundations/design-tokens/overview), [typography](https://m3.material.io/styles/typography/type-scale-tokens), [shape](https://m3.material.io/styles/shape/corner-radius-scale), [elevation](https://m3.material.io/styles/elevation/tokens)
- [DEV: Type scales I use in 2026](https://dev.to/raxxostudios/5-type-scales-i-use-in-2026-and-the-one-i-quietly-dropped-4bpo)
- [NN/g: Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- [GitHub Primer: primitives](https://primer.style/foundations/primitives)
- [Atlassian: tokens](https://atlassian.design/components/tokens/all-tokens) and [spacing](https://atlassian.design/foundations/spacing)
- [IBM Carbon: spacing](https://carbondesignsystem.com/elements/spacing/overview/)
- [W3C DTCG: first stable version](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- [DTCG Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/)
- [Figma: Schema 2025 design systems recap](https://www.figma.com/blog/schema-2025-design-systems-recap/)
- [NN/g: Design system maturity](https://nngroup.com/articles/design-system-maturity)
- [Sparkbox: Design system maturity model](https://sparkbox.com/foundry/design_system_maturity_model)
- [Salesforce LWC: SLDS 1 vs SLDS 2](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds1-slds2.html)
- [Shopify: Polaris unified web components](https://shopify.dev/changelog/posts/polaris-unified-web-components-are-now-stable)
