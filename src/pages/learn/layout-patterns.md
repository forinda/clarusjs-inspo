---
title: Layout patterns
description: Cards, bento, masonry, carousels, card stacks, KPI cards, lists and tables, what each is for and how strong the evidence behind it is.
---

# Layout patterns

Each container pattern fits one shape of content and one user task. Pick the pattern from the task (browse, search, compare, decide), not from what looks current.

## Choosing a pattern

Four questions decide most cases: are the items alike or mixed, is the user browsing or looking for something specific, does order or ranking matter, and how visual is the content?

| If the content is... | Use | Why |
|---|---|---|
| Many similar rows that people sort, filter or compare | Table | Tables support finding, comparing and acting on records |
| Similar items found by name, date or rank | List | Lists show order and scan fastest |
| Mixed items people browse | Card grid | Cards hold different content types in one shape |
| Image-led items of different heights, order unimportant | Masonry | Packs uneven items without cropping |
| 4–8 hand-picked features of unequal importance | Bento | Tile size carries importance |
| Optional extras on a long page | Horizontal shelf | Keeps secondary content out of the main path |

This decision guide is a synthesis. No controlled study compares task performance across cards, lists and tables; the guidance comes from [NN/g](https://www.nngroup.com/articles/cards-component/) and design systems.

## How strong is the evidence?

Not all of this guidance rests on the same footing. clarusjs-inspo labels it in three grades.

| Pattern | Evidence grade | Basis |
|---|---|---|
| Carousels | Research | NN/g eyetracking and studies; Baymard's ecommerce benchmark |
| Cards, tables, lists | Expert consensus | NN/g heuristics, design systems |
| KPI cards | Expert consensus | Dashboard design texts (4–6 KPIs, primary top-left) |
| Bento, masonry | No outcome data | Practitioner guides only |
| Card stacks, shelves | No outcome data | No research source found |

A vendor blog claims bento layouts give "35% longer session times". It names no study, so treat it as unverified.

## Cards

A card is "a container for a few short, related pieces of information" that links to the full details ([NN/g](https://www.nngroup.com/articles/cards-component/)). It has a container (border or contrasting background, optional shadow and rounded corners), content (image, title, short summary), and actions, usually one link covering the whole card plus optional secondary controls.

**Use cards** when people browse rather than search, when content is mixed, and on dashboards. NN/g's examples include Pinterest and the Salesforce dashboard, whose cards each open a report. In the 100-product review, cards were near-universal on mobile fintech (about 24 of 25), and 7 SaaS apps used card grids.

**Avoid cards** when users search for one item, compare options on the same attributes, or need a ranking. Cards play down order and take more space per item than a list. Keep one concept per card, make the whole card clickable, and put the most important cards top-left.

<theme-frame caption="Card grid: mixed content, each card one concept and one link.">

<content-grid layout="cards" />

</theme-frame>

## Bento grids

Bento tiles span different numbers of columns and rows on a grid of equal row heights. The name comes from the compartments of a Japanese bento box, and the pattern is commonly credited to Apple's keynote slides and product pages.

**Numbers to follow** ([SaaSFrame](https://www.saasframe.io/blog/designing-bento-grids-that-actually-work-a-2026-practical-guide)):

- 4–8 tiles, typically 4–7. More than that and each tile is too small to read.
- Size tiles by importance. The largest tile goes to the capability that sells the product. Equal tiles say "equally important".
- Keep background, radius, padding and type scale the same, so the variety comes from content.
- Keep captions to 2 lines or fewer.

**Avoid bento** for a single message (use a hero) or for many features (use a list or table). Common mistakes are decorative tiles with icons or gradients instead of real product UI, too many tiles, and every tile animating at once. Bento is a desktop layout: on phones each tile goes full width and stacks, which flattens the hierarchy.

**Examples:** Folk (2 large tiles over 3 small), Huly, Hugging Face (the collaboration tile is widest), and Apple's iPhone pages, where the camera tile is about twice the size of the chip comparison. In the review, about 8 SaaS marketing sites and 6 fintech widget dashboards used bento, and Oura uses 2×2 metric tiles. **There is no published outcome data for bento.** One unquantified 2026 editorial says it is fading.

<theme-frame caption="Bento: tile size signals importance.">

<content-grid layout="bento" />

</theme-frame>

## Masonry

Masonry packs items of different heights into columns, Pinterest-style. **Use it** for image-led browsing where order matters little. **Avoid it** where sequence or ranking matters, because reading order across rows is ambiguous.

It is rare in the review: Pinterest, Midjourney's gapless 4-column grid, and the Arc and Supabase marketing sites. No fintech product used it. **There is no published outcome data for masonry.**

On the web, native CSS masonry (`display: grid-lanes`) was on by default only in Safari 26.4+ at research time, about 11% global support, and is not Baseline ([caniuse](https://caniuse.com/css-grid-lanes)). WebKit's suggested fallbacks are a plain grid with cropped images or Masonry.js ([WebKit](https://webkit.org/blog/17758/when-will-css-grid-lanes-arrive-how-long-until-we-can-use-it/)).

<theme-frame caption="Masonry: uneven heights, order does not matter.">

<content-grid layout="masonry" />

</theme-frame>

## Carousels and shelves

Carousels have the strongest research of any pattern here, and most of it is critical. Baymard found 33% of top US/EU ecommerce sites have a homepage carousel and 46% of those carousels have usability issues. Users rarely see later slides, and static sections performed as well as well-built carousels ([Baymard](https://baymard.com/research-articles/homepage-carousel)). NN/g found users often scroll past large rotating heroes and may judge the page by the first frame alone ([NN/g](https://www.nngroup.com/articles/designing-effective-carousels/)).

**Rules:**

- **5 frames or fewer**, with the count and current position shown. Dots are a weak cue.
- **Never auto-advance.** This is clarusjs-inspo's rule. The research is slightly softer: NN/g says avoid it when frames cannot be timed for reading (about 3 words per second), when content looks like ads, and on mobile. Baymard allows desktop rotation every 5–7 s only with pause on hover and a permanent stop once the user interacts.
- Show part of the next frame ("bleed") to signal there is more.
- Never make a slide the only route to content. Put the most general content on slide 1.

**Examples:** Baymard credits Amazon (stops on interaction, repeats content in the navigation) and faults AT&T (key offer only in a slide). What the evidence condemns is the **auto-rotating homepage hero**. The user-driven horizontal shelf that Netflix, DoorDash and Apple Music stack down the page is a different pattern: no auto-advance, the next item peeks in, and the content is reachable elsewhere ([DoorDash](https://mobbin.com/screens/fbaa81bb-f914-4be7-ba07-03cfcbf5606c), [Apple Music](https://mobbin.com/screens/8c345080-d9bd-4ad5-a6c7-8e5b32445b20)). Shelves appear in 19 of the 100 products. No study measures shelf effectiveness.

<theme-frame caption="Shelf: user-driven, next item peeks in, no auto-advance.">

<content-grid layout="carousel" />

</theme-frame>

## Card stacks

A card stack shows one card at a time on top of a pile. **Use it** for quick one-at-a-time yes/no decisions on items judged mostly by image, or as a visual hint that a collection exists, such as a wallet of accounts. **Avoid it** when people need to compare items or come back to them.

Only 2 products in the review used one: Monzo's account stack and Tinder's swipe deck. Hinge deliberately replaced the deck with a scrolling profile where each photo or prompt card can be liked on its own ([Hinge](https://mobbin.com/screens/f5c4bea5-46cc-4e1f-8819-c6839a2c178c)). No research source was found for this pattern.

<theme-frame caption="Card stack: one decision at a time. Click to move through the deck.">

<content-grid layout="stack" />

</theme-frame>

## KPI and dashboard cards

KPI cards turn metrics into something you can read at a glance and then drill into.

- **Show 4–6 KPIs** in the top view, with trend indicators ([BI book](https://ljkelly3141.github.io/bi-book/15.4-dashboard-design-principles.html)).
- Put the primary KPI top-left. Attention is strongest on the first tile and falls off left to right.
- A new user should find the dashboard's main message in about 5 seconds.

**Make the tiles selectors.** The highest scorers in the review use KPI tiles as controls: Plausible's six tiles and Amplitude's four each swap the one main chart, and Deel's two big-money cards filter the payments table ([Plausible](https://mobbin.com/screens/7ee592b2-3a01-4725-959b-23d645054fa9), [Deel](https://mobbin.com/screens/2b18ac2e-4083-483c-84b5-e955b2a2b5d1)). This replaces a grid of small charts with one chart and fewer things to read. KPI strips also appear in 7 AI/B2B apps and in Stripe, Shopify and Lemon Squeezy.

The counter-example is Salesforce's dashboard, which shows a giant red number for a neutral KPI, so red stops meaning "bad" ([Salesforce](https://mobbin.com/screens/8c6525f8-0fec-4aaf-a66e-6cbc0ba67ced)).

<theme-frame caption="KPI tiles as selectors: click one to swap the chart.">

<content-grid layout="kpi" />

</theme-frame>

## Lists

Lists suit similar items that people find by name, date or rank. They show order clearly and scan faster than cards when items share the same details ([NICE Design System](https://design-system.nice.org.uk/components/card)). Avoid them for mixed-media browsing.

In the review, 10 SaaS and 13 fintech products used dense lists, and 11 consumer apps used single-column feeds. Medium's reading list is a clean example: one row type, repeated ([Medium](https://mobbin.com/screens/bd3a9570-4f3b-4727-a0cc-70c0422016ac)).

<theme-frame caption="List: one row type, clear order, fast to scan.">

<content-grid layout="list" />

</theme-frame>

## Tables

NN/g names four table tasks: find records that match criteria, compare data, view or edit one row, and act on records singly or in batches ([NN/g](https://www.nngroup.com/articles/data-tables/)). If users need those tasks, use a table. Avoid tables for browse-first visual content.

**Rules (expert consensus):**

- Make the first column a human-readable identifier and put important columns first.
- Freeze header rows when the table is larger than the screen.
- Use inline row actions only for 1–2 actions. Beyond that, use checkboxes with batch actions.
- For deep edits, prefer a side panel to a modal, because modals hide the neighbouring rows.
- On mobile, lock the first column, signal horizontal scroll with a cut-off column, and let users hide columns ([NN/g](https://www.nngroup.com/articles/mobile-tables/)).

About 19 of the 100 products use tables (8 SaaS, 3 fintech, 8 AI/B2B). The standard kit, seen in full in HubSpot and Deel, has saved-view tabs, filter chips with "Advanced filters", a bulk-action bar that appears only on selection, column configuration, pagination, and a sticky totals footer for money ([HubSpot](https://mobbin.com/screens/7d991fbc-b0bd-4063-82cc-b247a590c954)).

<theme-frame caption="Table: compare many similar records on shared columns.">

<content-grid layout="table" />

</theme-frame>

## In clarusjs-inspo

The [Playground](/playground) renders one theme across every pattern above, so you can switch a dataset between cards, list, table, bento and masonry and see which reads best. The [Composer](/composer) uses the dashboard and data-table patterns for app screens.

## Sources

- [NN/g, Cards Component](https://www.nngroup.com/articles/cards-component/)
- [NN/g, Designing Effective Carousels](https://www.nngroup.com/articles/designing-effective-carousels/)
- [NN/g, Data Tables](https://www.nngroup.com/articles/data-tables/)
- [NN/g, Mobile Tables](https://www.nngroup.com/articles/mobile-tables/)
- [Baymard, Homepage Carousel](https://baymard.com/research-articles/homepage-carousel)
- [SaaSFrame, Bento Grid Design 2026 guide](https://www.saasframe.io/blog/designing-bento-grids-that-actually-work-a-2026-practical-guide)
- [NICE Design System, Card](https://design-system.nice.org.uk/components/card)
- [BI book, Dashboard Design Principles](https://ljkelly3141.github.io/bi-book/15.4-dashboard-design-principles.html)
- [caniuse, CSS Grid Lanes](https://caniuse.com/css-grid-lanes) and [WebKit blog, Grid Lanes](https://webkit.org/blog/17758/when-will-css-grid-lanes-arrive-how-long-until-we-can-use-it/)
- Mobbin captures: [Plausible](https://mobbin.com/screens/7ee592b2-3a01-4725-959b-23d645054fa9), [Deel](https://mobbin.com/screens/2b18ac2e-4083-483c-84b5-e955b2a2b5d1), [HubSpot](https://mobbin.com/screens/7d991fbc-b0bd-4063-82cc-b247a590c954), [Salesforce](https://mobbin.com/screens/8c6525f8-0fec-4aaf-a66e-6cbc0ba67ced), [Hinge](https://mobbin.com/screens/f5c4bea5-46cc-4e1f-8819-c6839a2c178c), [DoorDash](https://mobbin.com/screens/fbaa81bb-f914-4be7-ba07-03cfcbf5606c), [Apple Music](https://mobbin.com/screens/8c345080-d9bd-4ad5-a6c7-8e5b32445b20), [Medium](https://mobbin.com/screens/bd3a9570-4f3b-4727-a0cc-70c0422016ac)
- clarusjs-inspo research report, "UI UX product design foundations" (100-product Mobbin review)
