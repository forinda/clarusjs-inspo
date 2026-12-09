---
title: Whitespace and spacing
description: The shared 4/8px spacing scale, section padding, density, grouping by space, and what the whitespace research actually shows.
---

# Whitespace and spacing

Spacing is the most standardized part of a design system: nearly every major system ships the same 4px-based scale. What separates good layouts from crowded ones is not the raw values but how space is spent: small gaps inside a group, larger gaps between groups, generous padding between page sections. This page covers the scale, section padding, density, grouping, and what the evidence on whitespace really says, labelling each rule as a **study**, a **design-system spec**, or **convention**.

## The 4/8 core

**The scale is effectively standardized** (design-system spec). Carbon uses 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 and 160px across 13 tokens ([Carbon](https://carbondesignsystem.com/elements/spacing/overview/)). Atlassian names tokens as a percentage of an 8px base, so `space.100` is 8px ([Atlassian](https://atlassian.design/foundations/spacing)). Polaris names them as a percentage of a 4px base, so `space-400` is 16px, up to 128px ([Polaris](https://polaris-react.shopify.com/tokens/space)). Radix uses 4–64px in 9 steps ([Radix](https://www.radix-ui.com/themes/docs/theme/spacing)), and Tailwind v4 multiplies a single `--spacing` variable ([Tailwind](https://tailwindcss.com/docs/padding)).

The common core is **4, 8, 12, 16, 24, 32, 40, 48, 64**. Systems differ only in off-grid extras (2, 6, 20) and in the top step (80, 128 or 160). Steps are dense at the small end and sparse at the large end. None of the systems checked names spacing tokens with t-shirt sizes. Multiplier names such as `space-400` let the base be rescaled later; ordinal names such as Carbon's `spacing-05` are stable but cannot take half-steps added afterwards.

The 8-point grid convention adds a **4pt baseline for text**, and distinguishes a "hard grid" that snaps everything to a visible grid from a faster "soft grid" that only measures in 8pt increments between elements ([Spec.fm](https://spec.fm/specifics/8-pt-grid)).

| Band | Values | Used for |
|---|---|---|
| Micro | 0–8px | Icon-to-text gaps; padding of badges, inputs, table cells |
| Component | 12–24px | Button padding, avatar-to-content gaps |
| Layout | 32–80px | Space between page sections |

Those bands come from Atlassian's token guidance (design-system spec) ([Atlassian](https://atlassian.design/foundations/spacing)). App UI lives mostly in the 4–24px band.

## Internal and external spacing

**Spacing belongs to the parent, not the component.** Every Layout's Stack applies a top margin only between siblings, and defaults to **1.5rem, one body line-height**, because "one line of text is a natural unit for vertical rhythm" ([Every Layout](https://every-layout.dev/layouts/stack/)). Carbon's Stack component follows the same principle: components don't set their own outer margins, the layout does.

**Internal ≤ external** means the padding inside a group should be no larger than the space around it (convention). Its only explicit source is a design-education site ([Cieden](https://cieden.com/book/sub-atomic/spacing/spacing-best-practices)). It is NN/g's proximity principle in numeric form: things that are closer together read as belonging together.

## Grouping by space

NN/g's form guidance regroups a 15-field form into 3 groups of 4–6 fields, and places each label closer to its own field than to the next one ([NN/g: Form white space](https://www.nngroup.com/articles/form-design-white-space/)). Section text should sit closer to its own heading than to the preceding section ([NN/g: Proximity](https://www.nngroup.com/articles/gestalt-proximity/)). Neither article gives pixel ratios.

The common numeric rendering is a **heuristic, not a finding**: make the gap between groups **at least 2× the gap within a group**. Treat it as a starting point and check the result by eye.

**Heading spacing** follows the same logic. Put a heading closer to the content it introduces than to the content above it. A common heuristic is space above a heading at least 2× the space below it. Tie paragraph and stack spacing to body line-height, as Every Layout does. Strict baseline grids remain contested on the web, but `text-box-trim` (Baseline 2026) removes the font's built-in half-leading, so the visible gaps match the spacing tokens ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim)).

Refactoring UI's process advice: **start with too much whitespace and remove it**. Starting tight leads designers to stop once the layout "isn't actively bad" ([Refactoring UI summary](https://rjseymour66.github.io/webdev/refactoring-ui/)).

<theme-frame caption="Grouped by space: each question sits close to its answer and well apart from the next.">

<faq-section variant="accordion" />

</theme-frame>

## Section padding

**Macro whitespace differs sharply by surface.** Linear's marketing sections measured **128px of top and bottom padding at 1440px**, and Stripe's sections inset their first heading 80–96px (author's measurement of [linear.app](https://linear.app/) and [stripe.com](https://stripe.com/)). Published section-padding tokens cluster at **96–120px on desktop, 64–80px on tablet and 40–64px on mobile** ([UMD](https://designsystem.umd.edu/foundation/vertical-spacing); [Cinch](https://cds.cinch.co.uk/foundations/spacing); [Fluxion](https://odettereelease.github.io/Fluxion-docs/foundations/spacing/)). Cinch warns that 128px is for "impactful landing pages", not mobile, because of scroll length.

Across the sourced examples, **mobile section padding is about half of desktop**, the same ratio as Linear's heading sizes from desktop to mobile (64→38px, 48→24px). Macro space and display type scale down together. Carbon tells designers to shift one or more steps along the scale at breakpoints, and adds that "dense sections are acceptable, but the whole page should leave room for white space" ([Carbon](https://carbondesignsystem.com/elements/spacing/overview/)). Carbon and Atlassian both treat section spacing as the top of the same scale, not a separate system.

A three-step preset falls out of this: **64 (compact), 96 (default) and 128 (spacious)** on desktop. The split into those three steps is an inference from the sourced range, not a published standard.

<theme-frame section="64" caption="64px section padding: compact, closer to a product page than a landing page.">

<feature-section variant="grid" />

</theme-frame>

<theme-frame section="128" caption="128px section padding: Linear's spacious landing-page rhythm.">

<feature-section variant="grid" />

</theme-frame>

## Density

**Density modes are rare and simple** (design-system spec). Material's model steps density 0, −1, −2, −3, each removing 4dp of component height, so a 36px button becomes 24px at −3; that model is dated and was marked beta ([Material density](https://material.io/design/layout/applying-density.html)). Carbon data tables come in 24, 32, 40 and 48px rows plus an extra-large size ([Carbon data table](https://carbondesignsystem.com/components/data-table/style)). Radix scales the whole UI to 90–110% with one setting, the simplest density knob any of these systems exposes ([Radix](https://www.radix-ui.com/themes/docs/theme/spacing)). Windows offers a Compact layout for "information rich UI" ([Microsoft](https://learn.microsoft.com/en-us/windows/apps/design/style/spacing)), and Atlassian lists density as future work. A density control should change row height and inner padding together.

<theme-frame density="0.75" caption="Density 0.75: tighter rows and padding for scanning many records.">

<data-table-section variant="toolbar" />

</theme-frame>

<theme-frame density="1.25" caption="Density 1.25: roomier rows and controls for fewer, more important records.">

<data-table-section variant="toolbar" />

</theme-frame>

## Crowding, not row height

**Space separates high and low scorers more clearly than type does.** In the 100-product Mobbin review, Linear's issue rows are about 44px tall, with no dividers, tinted group bands and empty row width ([Linear](https://mobbin.com/screens/ef923b0e-9a40-4fdd-80f2-f3aafb4f36ce)). ClickUp's rows are about 36px, barely shorter, but each carries 1–3 colored chips, two avatars and a priority flag under two toolbar rows ([ClickUp](https://mobbin.com/screens/fcd7d80b-ab9c-4d07-8429-1bd6d77fbc83)). Salesforce splits a record into three bordered panes about 8px apart, stacked under six horizontal bands ([Salesforce](https://mobbin.com/screens/fc55b02c-ef7b-4784-9629-cd9dd418e244)).

What reads as cramped is the **number of competing groups and elements per row, and separation by boxes and color instead of space**, not the row height itself. This is a reading of four products from roughly 2× downscaled previews, accurate to about ±4px, so treat it as an informed observation rather than a measurement.

## What the whitespace research shows

The evidence is thinner than the folklore. The claim that "whitespace increases comprehension by ~20%" is usually attributed to HFI or to Lin (2004), but **it does not trace to any primary study**. Lin (2004) is about older adults and hypertext structure, and its abstract never mentions margins ([researchr](https://researchr.org/publication/Lin04-8/bibtex); [Fast Company](https://www.fastcompany.com/3046656/why-white-space-is-crucial-to-ux-design)). Don't repeat the 20% figure.

The traceable result is a small 2004 Wichita State study (study). **Margins improved reading speed and comprehension compared with no margins, while leading affected only preference** ([Chaparro et al. 2004](https://portfolio.erau.edu/en/publications/reading-online-text-a-comparison-of-four-white-space-layouts/)). A 2005 follow-up found that layout enhancements changed satisfaction and fatigue but not speed or comprehension ([Chaparro et al. 2005](https://works.bepress.com/barbara-chaparro/116)).

The defensible claim is this: **some margin around text measurably helps; beyond that, more space mainly improves preference and perceived quality.** Those are real goals, but they are not comprehension gains.

| Claim | Evidence level |
|---|---|
| 4/8/12/16/24/32/40/48/64 core | Design-system spec |
| Spacing owned by the parent layout | Convention |
| Internal ≤ external | Convention |
| Between-group gap ≥ 2× within-group | Heuristic |
| Space above heading ≥ 2× below | Heuristic |
| Section padding 96–128 desktop, about half on mobile | Design-system spec, measured sites |
| Margins beat no margins | Study (small) |
| "Whitespace boosts comprehension 20%" | No traceable source |

## In clarusjs-inspo

**Spacing base.** The theme's density setting multiplies a 16px base space token, and Tailwind's spacing unit is a quarter of it, so the whole 4px-step scale stretches or shrinks together. Button and input padding and table row padding are multiplied by density directly, so row height and inner padding move as one, as the density section recommends. The slider runs from 0.5× to 1.5× in 0.25 steps.

**Section padding.** Marketing sections take 64, 96 (the default) or 128px of vertical padding, and the padding is halved on narrow containers, matching the roughly 0.5× mobile ratio in the sourced examples.

**Section heads.** A section heading block is capped at 640px wide with a gap of half the base space between its lines, and sits 2.5× the base space above the content it introduces.

**Tokens.** The theme exposes the core as `--space-1` … `--space-9` (4, 8, 12, 16, 24, 32, 40, 48, 64 px at density 1), each multiplied by density; `--space` is `--space-4`. The Composer's Export tab carries the same scale in the CSS variables and in the DTCG `space` group, along with the base and the section padding.

Try it in the [Playground](/playground) to see one spacing setting across every layout, or in the [Composer](/composer) to check a whole page's rhythm. Type sizes and leading are covered in [Typography](/learn/typography).

## Sources

- [Carbon: Spacing](https://carbondesignsystem.com/elements/spacing/overview/), [Carbon: Data table style](https://carbondesignsystem.com/components/data-table/style)
- [Atlassian: Spacing](https://atlassian.design/foundations/spacing)
- [Polaris: Space tokens](https://polaris-react.shopify.com/tokens/space)
- [Radix Themes: Spacing](https://www.radix-ui.com/themes/docs/theme/spacing)
- [Tailwind CSS: Padding](https://tailwindcss.com/docs/padding)
- [Spec.fm: 8-point grid](https://spec.fm/specifics/8-pt-grid)
- [Every Layout: Stack](https://every-layout.dev/layouts/stack/)
- [Cieden: Spacing best practices](https://cieden.com/book/sub-atomic/spacing/spacing-best-practices)
- [NN/g: Form design white space](https://www.nngroup.com/articles/form-design-white-space/), [NN/g: Proximity](https://www.nngroup.com/articles/gestalt-proximity/)
- [MDN: text-box-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim)
- [Refactoring UI summary](https://rjseymour66.github.io/webdev/refactoring-ui/)
- [UMD: Vertical spacing](https://designsystem.umd.edu/foundation/vertical-spacing)
- [Cinch: Spacing](https://cds.cinch.co.uk/foundations/spacing)
- [Fluxion: Spacing](https://odettereelease.github.io/Fluxion-docs/foundations/spacing/)
- [Material: Applying density](https://material.io/design/layout/applying-density.html)
- [Microsoft: Spacing](https://learn.microsoft.com/en-us/windows/apps/design/style/spacing)
- [researchr: Lin 2004](https://researchr.org/publication/Lin04-8/bibtex)
- [Fast Company: Why white space is crucial to UX design](https://www.fastcompany.com/3046656/why-white-space-is-crucial-to-ux-design)
- [Chaparro et al. 2004: Reading online text](https://portfolio.erau.edu/en/publications/reading-online-text-a-comparison-of-four-white-space-layouts/)
- [Chaparro et al. 2005](https://works.bepress.com/barbara-chaparro/116)
- Measured sites: [linear.app](https://linear.app/), [stripe.com](https://stripe.com/)
- Mobbin screens: [Linear](https://mobbin.com/screens/ef923b0e-9a40-4fdd-80f2-f3aafb4f36ce), [ClickUp](https://mobbin.com/screens/fcd7d80b-ab9c-4d07-8429-1bd6d77fbc83), [Salesforce](https://mobbin.com/screens/fc55b02c-ef7b-4784-9629-cd9dd418e244)
