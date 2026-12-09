---
title: UI principles
description: Hierarchy, grouping, contrast, alignment, consistency, whitespace and type scale, with the numeric defaults that make each one easy to apply.
---

# UI principles

Good interface design is mostly restraint backed by a system: a few type sizes, one accent, spacing taken from a scale, and groups the eye can see before it reads a word. This page covers the core visual principles and the numbers that turn each one into a default you can actually use.

## Where the principles come from

Figma's UI design principles resource is a good table of contents. It names hierarchy, progressive disclosure, consistency, contrast, proximity and alignment, and adds the 60-30-10 color rule. It is light on numbers, so this page fills them in from Nielsen Norman Group (NN/g), Butterick's *Practical Typography*, the 8pt grid literature and Material Design 3 (M3).

A 100-product review of real apps on Mobbin found the same thing from the other direction. The highest-scoring products were not the most original. They were the most restrained and the most systematic: one saturated accent on neutral chrome, one focal element per view, conventional navigation, and complexity revealed in layers.

## Visual hierarchy

Hierarchy means the eye takes in elements "in the order of intended importance". The three levers are scale, color/contrast and grouping (spacing). Decide what appears first, what comes second, and what can wait for a scroll.

NN/g gives practical limits:

- Use about **3 type sizes** (small, medium, large) in a view.
- Keep large elements to **2 at most**, and make the most important one the biggest.
- In complex designs, use no more than **3 contrast variations**.
- Example web sizes: body 14–16px, subheads 18–22px, headers up to 32px.

The best products in the review put one giant number first and supporting detail second: Oura's sleep score, a fintech balance, WHOOP's recovery ring. That is hierarchy at its simplest. One thing wins, everything else supports it.

Check your hierarchy with the **squint or blur test**. Blur the screen and see what still stands out. In NN/g's Spotify example, a heavy blur exposed a strongly colored item as an unintended focal point.

<theme-frame caption="Split hero: the headline and one primary button win; the screenshot supports them.">

<hero-section variant="split" />

</theme-frame>

<theme-frame caption="Type-only hero: with no image, size and weight alone carry the hierarchy.">

<hero-section variant="type" />

</theme-frame>

## Grouping: proximity, common region and similarity

Gestalt grouping tells people what belongs together before they read anything. The relative strength runs from **common region** (a shared border or background), to **proximity** (closeness), to **similarity** (shared color, shape or size).

- **Proximity.** Items close together are read as one group, and closeness can override similar color or shape. NN/g's example: a 12-field form reads better as 3 groups of 4, with each label close to its own field and actions near the content they affect.
- **Common region.** A card, border or tinted background groups its contents more strongly than spacing. Use it when whitespace isn't enough, for example to separate app chrome from content. Don't box groups that spacing already makes clear, and avoid decorative borders and full-width color bands that act as "false floors" and stop scrolling.
- **Similarity.** Elements that share color, shape or size look related, and color is stronger than shape. Reserve link color for things that are clickable. If every button is the same color, the primary action disappears.

NN/g's rule is to **use whitespace first and add containers only when whitespace fails**. A useful working heuristic (a practitioner rule, not a sourced law): make the gap between groups at least **2×** the gap within a group, for example 8px from label to input and 24px between field groups.

<theme-frame caption="Strip: stats grouped by spacing alone.">

<stats-section variant="strip" />

</theme-frame>

<theme-frame caption="Cards: the same stats grouped by common region. Is the extra container earning its place?">

<stats-section variant="cards" />

</theme-frame>

## Contrast and emphasis

Contrast directs attention. Figma's example is a red "Delete account" button next to a gray "Keep account". NN/g adds that contrast is relative: an element stands out through value and saturation against its neighbors, not through its own color alone. Use bright, saturated color for the important item and calmer color for the rest, and keep warm bright colors like red for warnings and errors.

Give buttons clear emphasis tiers:

| Tier | Style | How many |
|---|---|---|
| Primary | Filled with the accent | One per view |
| Secondary | Outline or subtle background | Several allowed |
| Tertiary | Text only | As needed |

The 60-30-10 rule keeps color in check: 60% dominant surfaces, 30% secondary surfaces (cards, sidebars, navigation), 10% accent (buttons and attention items). Top scorers in the review spent color once. Vercel's black "Add New", Claude's terracotta send button and Deel's red used only for overdue items each give a single element all the attention. The lowest scorers used a separate hue for every tab, tag and status.

<theme-frame caption="Three tiers: only the featured plan gets the accent fill, so it is the one you notice.">

<pricing-section variant="three" />

</theme-frame>

## Alignment and grids

Snap elements to shared edges, keep padding and gaps consistent, and use auto layout so spacing holds when content changes. Figma recommends **12 columns on desktop and 4 on mobile**. Symmetrical, ordered layouts read as grouped and are easier to process. Google's centered homepage with its mirrored buttons is the classic example.

For larger screens, M3 defines window width classes: compact under 600, medium 600–839, expanded 840–1199, large 1200–1599 and extra-large 1600dp and up. Material's recommended default shows one pane below 840dp, two at expanded width and up to three from 1200dp, with a **24dp spacer** between panes.

## Consistency

Elements should look and behave the same everywhere. A button that changes size halfway through a flow breaks familiarity. Have a clear reason for any deviation.

The practical tool is **design tokens**: store colors, spacing, type sizes and corner radii as named variables and build from shared components. M3's corner scale is a good example of a small, fixed set: 0, 4, 8, 12, 16, 28 and fully rounded. Its three card types (elevated, filled, outlined) all use the same 12dp corner.

## Whitespace and spacing

Use an **8pt base grid with 4pt half-steps** for small internal spacing like button padding and icon margins. Multiples of 8 render as whole pixels across device densities, and the system gives designers and developers a shared shorthand instead of nudging by eye. Treat it as a guideline. Exceptions such as image sizes are fine.

Use a non-linear scale so neighboring steps look clearly different: **4, 8, 12, 16, 24, 32, 48, 64, 96**. Common starting points from a Refactoring UI summary: card padding 16–24px, gaps between cards 16–32px, and in forms 24px between groups, 8px from label to input and 4px from input to help text. When a layout feels cramped, add more padding than feels necessary, then reduce.

## Type scale

Pick a constrained scale instead of inventing sizes. Modular ratios multiply a base size by a fixed step:

| Ratio | Name | Typical use |
|---|---|---|
| 1.2 | Minor Third | Product UI |
| 1.25 | Major Third | Product UI |
| 1.333 | Perfect Fourth | Marketing pages |
| 1.5–1.618 | Perfect Fifth, Golden | Editorial only |

From a 16px base, 1.25 gives 16, 20, 25, 31, 39, 49. One practitioner notes the golden ratio breaks down below a 14px body.

Other defaults that hold up:

- **Body size:** 15–25px on the web (Butterick).
- **Line length:** 45–90 characters per line.
- **Line height:** falls as size rises. About 1.5 for body text, about 1.2 for large headings. Butterick's 120–145% is for prose.
- **Weights:** 3–4 at most. Don't use bold and italic together.
- **All caps:** less than one line, with 5–12% extra letterspacing.

M3 shows what a complete scale looks like. It has 15 roles; a few of them:

| Role | Size / line height | Weight |
|---|---|---|
| Display L | 57 / 64 | Regular |
| Headline L | 32 / 40 | Regular |
| Title M | 16 / 24 | Medium |
| Body L | 16 / 24 | Regular |
| Label S | 11 / 16 | Medium |

Every role is Regular except title M/S and the labels, which are Medium. Within one view you still use only about three of them.

## Progressive disclosure

Show the most important options first and reveal specialized ones on request. Anything on the first screen signals importance. NN/g recommends **no more than 2 levels**, because 3 or more usually confuse people. Oura does this well: score, then contributors, then the detailed metrics.

## Quick reference

| Principle | Default to start from |
|---|---|
| Hierarchy | ~3 type sizes, at most 2 large elements, one focal element |
| Grouping | Whitespace first; between-group gap at least 2× within-group gap |
| Contrast | One filled primary per view; 60-30-10 color split |
| Alignment | 12 columns desktop, 4 mobile |
| Consistency | Tokens for color, spacing, type and radius |
| Whitespace | 8pt base, 4pt half-steps, scale 4–96 |
| Type scale | Ratio 1.2–1.25 for UI; 45–90 characters per line |
| Disclosure | At most 2 levels |

## In clarusjs-inspo

The [playground](/playground) renders one theme across every layout, so you can see these principles at work. Change the hue or harmony and check whether the primary action still wins, or switch a section between variants and run the squint test on each. The [composer](/composer) lets you stack sections into a full page and see whether its hierarchy holds from top to bottom.

## Sources

- [Figma: UI design principles](https://www.figma.com/resource-library/ui-design-principles/)
- [NN/g: Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- [NN/g: Proximity](https://www.nngroup.com/articles/gestalt-proximity/)
- [NN/g: Similarity](https://www.nngroup.com/articles/gestalt-similarity/)
- [NN/g: Common region](https://www.nngroup.com/articles/common-region/)
- [NN/g: Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- [IxDF: Gestalt principles](https://ixdf.org/literature/topics/gestalt-principles)
- [Butterick: Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html)
- [Creative Market: Typographic scale](https://creativemarket.com/blog/typographic-scale)
- [DEV Community: Type scales](https://dev.to/raxxostudios/5-type-scales-i-use-in-2026-and-the-one-i-quietly-dropped-4bpo)
- [spec.fm: 8-point grid](https://spec.fm/specifics/8-pt-grid)
- [Refactoring UI summary (derivative)](https://cdn.jsdelivr.net/npm/claude-code-skills@0.5.0/data/skills/ux-ui-design-system/references/refactoring-ui.md)
- [material-web type scale tokens](https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-typescale.scss)
- [material-web shape tokens](https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-shape.scss)
- [Android Developers: Window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)
- [Mobbin: Oura](https://mobbin.com/screens/121db3f0-43f9-4642-830e-d82d26190ba9)
- [Mobbin: Deel](https://mobbin.com/screens/2b18ac2e-4083-483c-84b5-e955b2a2b5d1)
