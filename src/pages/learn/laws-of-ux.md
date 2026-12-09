---
title: Laws of UX
description: The Laws of UX that matter most for layout and product UI, each with what it means for a screen, a real product example and how Design Builder applies it.
---

# Laws of UX

The Laws of UX are short statements from psychology and HCI research that explain why some layouts work and others don't. This page covers the dozen that matter most when you arrange a screen, each with a real example from a 100-product Mobbin review.

## Before you start

Lawsofux.com lists 30 laws in one flat list. Most come from cognitive psychology, Gestalt perception and HCI timing research; only Jakob's Law and Postel's Law come from web and engineering practice. The product examples below are reviewer judgments from Mobbin captures, not measurements.

The laws are guides, not formulas. Several pull against each other, and those tensions are where design judgment lives:

| Tension | Why it matters |
|---|---|
| Hick's Law vs Jakob's Law | A long but familiar menu is fine; cutting it can slow people down |
| Von Restorff vs Similarity | Highlight one thing; highlight everything and nothing stands out |
| Doherty vs labor illusion | Fast is the default, but a deliberate delay can make work seem more valuable |
| Occam's Razor vs Tesler's Law | Removing elements doesn't remove complexity; it moves it |

## Jakob's Law

**Users spend most of their time on other sites, so they prefer yours to work the same way.**

- **For layout:** use established patterns. The logo top-left links home, search sits in the header, the cart sits top-right. Spend your originality where it differentiates.
- **Example:** ChatGPT's sidebar-plus-composer layout set the convention other AI products copy. The review's top scorers all had a conventional navigation shell, while low scorers ran two navigation systems in parallel (Discord's rail plus tabs, Amplitude's top bar plus sidebar).
- **In Design Builder:** the composer warns when a page has two navigation shells.

<theme-frame caption="A conventional nav: logo left, links, one call to action on the right.">

<site-nav variant="simple" />

</theme-frame>

## Hick's Law

**The time to make a decision increases with the number and complexity of choices.**

- **For layout:** when speed matters, show fewer options, highlight a recommended one and break complex tasks into steps. Don't apply it to familiar menus: scanning known labels isn't a Hick's choice, and over-nesting slows experts.
- **Example:** ChatGPT's home is a single input, with navigation pushed into the sidebar. Cash App's tab bar has three items.
- **In Design Builder:** the composer suggests switching from top tabs to a sidebar past 5–6 destinations.

## Fitts's Law

**The time to reach a target depends on its distance and size.**

- **For layout:** make primary targets large and place them near where the user's pointer or thumb already is. Leave space between targets, and keep destructive actions away from the primary one. Making everything big flattens the hierarchy.
- **Example:** Deel places its "Pay selected" button right next to the computed total in a sticky footer. Cash App uses two large pill buttons (Add money, Withdraw) under the balance.
- **In Design Builder:** compare the [composer](/composer) in desktop and mobile view to see whether the primary action stays easy to reach.

## Miller's Law and chunking

**People hold only a few items in working memory, so group information into meaningful chunks.**

- **For layout:** chunk content into visually distinct sections and format long strings (phone, card and account numbers). Lawsofux puts working memory at roughly 4–7 chunks and warns against using "7" as a hard limit for menus.
- **Example:** Amplitude's home groups its headline numbers into four KPI tiles. Oura arranges detail metrics in 2×2 tiles.
- **In Design Builder:** the KPI layout guidance says 4–6 tiles, with the tiles acting as selectors for one chart.

<theme-frame caption="A KPI row: a few chunked numbers you can take in at a glance.">

<content-grid layout="kpi" />

</theme-frame>

## Proximity, common region and similarity

**Things that are close, share a boundary, or look alike are seen as a group.**

- **For layout:** spacing should encode relationships. A label sits closer to its own field than to the previous one. Use cards or tinted backgrounds when spacing isn't enough, and keep clickable styling consistent and distinct from static text. Uniform spacing everywhere erases structure, and boxes inside boxes add noise.
- **Example:** Zendesk groups ticket properties in a left-hand form. Mercury's home uses a card per module. Monzo uses similarity, giving pence a consistent smaller style.
- **In Design Builder:** see [UI principles](/learn/ui-principles) for a side-by-side of grouping by spacing versus by cards.

<theme-frame caption="Sidebar dashboard: each card is a common region, and the nav is grouped apart from the content.">

<dashboard-section variant="sidebar" />

</theme-frame>

## Aesthetic-Usability Effect

**Users often perceive aesthetically pleasing design as more usable.**

- **For layout:** polish earns tolerance for small problems. The same polish can also hide usability problems during testing, so don't read positive reactions to a pretty prototype as proof it works.
- **Example:** Claude's serif greeting and warm neutrals feel considered. Mercury's elegant display type and restrained palette scored top marks.
- **In Design Builder:** theme warnings flag the usual ways a pretty theme goes wrong, such as an over-saturated accent or heavily tinted neutrals.

## Doherty Threshold

**Productivity soars when a computer and its users interact at a pace under 400 ms.**

- **For layout:** every action needs feedback within 400 ms. For longer waits, NN/g's limits apply: show nothing under 1 s, a skeleton for full-page loads under 10 s, a spinner for a single module at 2–10 s, and a progress bar beyond 10 s.
- **Example:** Mercury puts a command palette in its sidebar. Perplexity shows a live list of steps while an answer streams, and v0 reports "Thought for 3s / Worked for 12s".
- **In Design Builder:** theme changes in the [playground](/playground) update every layout immediately, so you compare variants without waiting.

## Peak-End Rule

**People judge an experience mostly by how they felt at its peak and at its end.**

- **For layout:** design the most intense moment and the final one. Negative moments are remembered more vividly, so a painful last step colors the whole flow.
- **Example:** Wise's legacy hero made its peak the moment of truth, a fee calculator showing what the recipient gets and how much you could save. Plausible's celebration of a site's first event is another peak.
- **In Design Builder:** the composer recommends ending a page with a final call to action before the footer.

## Von Restorff Effect

**When several similar things are present, the one that differs is the one remembered.**

- **For layout:** make the key action visually distinct, and use contrast sparingly so it keeps its power. Highlighting everything cancels the effect.
- **Example:** Claude's only saturated element is the send button. Deel uses red only for overdue items. Highlighted "Most popular" pricing tiers apply the same idea.
- **In Design Builder:** the theme warns when the accent is very saturated and asks that saturated color be spent once per view.

<theme-frame caption="One plan carries the accent and a badge; the others stay quiet.">

<pricing-section variant="three" />

</theme-frame>

## Tesler's Law

**For any system there is a certain amount of complexity that cannot be reduced.**

- **For layout:** the system or the designer should absorb that complexity, not the user. "Simplifying" by deleting needed controls only pushes the work onto people or support.
- **Example:** Wise reduces a currency transfer to "recipient gets". Oura hides a complex picture behind a single score, with contributors one level down. ElevenLabs moves complexity into a settings panel with sensible defaults and "Reset values".
- **In Design Builder:** presets give you a complete page to start from instead of an empty canvas.

## Goal-Gradient Effect

**The tendency to approach a goal increases with proximity to the goal.**

- **For layout:** show clear progress. An artificial head start increases motivation.
- **Example:** Vercel's "Production Checklist 4/6", Dropbox's "Get started" meter and Attio's "Getting started 4/6" all make the remaining steps visible.
- **In Design Builder:** the composer's checks list works the same way: fix one warning and the count drops.

## Serial Position Effect

**Users best remember the first and last items in a series.**

- **For layout:** put key items at the start and end of lists and navigation bars, and the least important ones in the middle.
- **Example:** Netflix puts a hero, then a "Continue Watching" row with red progress bars, at the top. Apple Music leads with "Top Picks for You".
- **In Design Builder:** the composer checks that the hero is the first content section and that the page ends with a call to action.

## Quick reference

| Law | Layout default |
|---|---|
| Jakob's | Conventional nav shell, one navigation system |
| Hick's | One primary action; a recommended option |
| Fitts's | Large primary target near the related content |
| Miller / chunking | Group into sections; 4–6 KPIs |
| Proximity / region / similarity | Spacing first, containers when needed |
| Aesthetic-Usability | Polish, but test the task, not the look |
| Doherty | Feedback under 400 ms |
| Peak-End | Design the best moment and the last one |
| Von Restorff | Accent spent once per view |
| Tesler | Absorb complexity with defaults |
| Goal-Gradient | Show progress with a head start |
| Serial Position | Key items first and last |

## In Design Builder

Open the [playground](/playground) to see how one theme behaves across every layout, and the [composer](/composer) to build a page and read its checks. Each check traces back to one of the laws above, so when you fix one, ask which law it was protecting.

## Sources

- [Laws of UX](https://lawsofux.com/)
- [Aesthetic-Usability Effect](https://lawsofux.com/aesthetic-usability-effect/)
- [Doherty Threshold](https://lawsofux.com/doherty-threshold/)
- [Goal-Gradient Effect](https://lawsofux.com/goal-gradient-effect/)
- [Peak-End Rule](https://lawsofux.com/peak-end-rule/)
- [Tesler's Law](https://lawsofux.com/teslers-law/)
- [Working Memory](https://lawsofux.com/working-memory/)
- [Jakob's Law](https://lawsofux.com/jakobs-law/)
- [Hick's Law](https://lawsofux.com/hicks-law/)
- [Fitts's Law](https://lawsofux.com/fittss-law/)
- [Miller's Law](https://lawsofux.com/millers-law/)
- [Chunking](https://lawsofux.com/chunking/)
- [Law of Proximity](https://lawsofux.com/law-of-proximity/)
- [Law of Common Region](https://lawsofux.com/law-of-common-region/)
- [Law of Similarity](https://lawsofux.com/law-of-similarity/)
- [Von Restorff Effect](https://lawsofux.com/von-restorff-effect/)
- [Serial Position Effect](https://lawsofux.com/serial-position-effect/)
- [NN/g: Response times](https://www.nngroup.com/articles/response-times-3-important-limits/)
- [NN/g: Skeleton screens](https://www.nngroup.com/articles/skeleton-screens/)
- [Mobbin: ChatGPT](https://mobbin.com/screens/9729b1c4-e00e-48c9-96dd-9cb6731faaac)
- [Mobbin: Claude](https://mobbin.com/screens/a584de73-9ae1-4c5c-851d-73c1131e0a21)
- [Mobbin: Cash App](https://mobbin.com/screens/968d4ec4-578a-47ec-8c6d-4d249af10544)
- [Mobbin: Deel](https://mobbin.com/screens/2b18ac2e-4083-483c-84b5-e955b2a2b5d1)
- [Mobbin: Amplitude](https://mobbin.com/screens/3ffec12b-3f3c-43e3-973e-dcdff73baf78)
- [Mobbin: Mercury](https://mobbin.com/screens/d575358b-679b-4d52-aa98-5026970291b3)
- [Mobbin: Wise legacy hero](https://mobbin.com/sites/sections/ed4009c4-f3a6-4228-9287-548135488099)
- [Mobbin: Perplexity](https://mobbin.com/screens/75d9f23e-7934-44c7-b1fd-77a77ba712e6)
- [Mobbin: v0](https://mobbin.com/screens/85059a8f-014c-4ae3-b07f-58c29b3e5b66)
- [Mobbin: Vercel](https://mobbin.com/screens/e092c546-46a0-44b7-aa71-26c092ade7f2)
- [Mobbin: Dropbox](https://mobbin.com/screens/f50a9281-f63a-4734-bc69-44cf1ad1e766)
- [Mobbin: Netflix](https://mobbin.com/screens/599382a7-1baa-4c8c-aaf6-88a02601cb8e)
- [Mobbin: Oura](https://mobbin.com/screens/121db3f0-43f9-4642-830e-d82d26190ba9)
- [Mobbin: Zendesk](https://mobbin.com/screens/f76a2868-fbd1-4e29-941b-c6d57343cba8)
