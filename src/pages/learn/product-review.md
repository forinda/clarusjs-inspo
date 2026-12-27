---
title: The 100-product review
seo: "100 product UIs reviewed and scored"
description: How 100 real products were scored, which ones led and trailed each category, and the failure modes the low scorers share.
---

# The 100-product review

clarusjs-inspo's defaults come from a review of 100 real products. The main finding: the highest scorers are not the most original, they are the most restrained and the most systematic.

## Method

The review covered four batches of 25 products each:

| Batch | Examples | Platform |
|---|---|---|
| SaaS, productivity, developer tools | Linear, Notion, Vercel, ClickUp | Web |
| Fintech, commerce, marketplaces, travel | Wise, Stripe, Amazon, Airbnb | iOS and web |
| Consumer mobile | Spotify, Duolingo, Oura, Hinge | iOS |
| AI, analytics, B2B/HR/CRM | ChatGPT, Plausible, Deel, Salesforce | Web |

Screens were gathered in December 2026, usually 2–5 per product, and inspected visually. Captures are dated 2024–2026.

Each product was scored 1 to 5 on four dimensions:

- **Visual hierarchy:** does the eye land on the most important thing first?
- **Consistency:** do the same things look and behave the same way across screens?
- **Layout clarity:** is the structure easy to read and navigate?
- **Color restraint:** is saturated color spent on meaning, or spread everywhere?

Three batches also scored marketing effectiveness. Consumer apps were scored on onboarding and paywall instead, since their marketing sites were not reviewed.

**These scores are reviewer judgments from screenshots, not measurements.** No conversion or retention data sits behind them. What makes them useful is that the same patterns repeat in all four batches.

## Average scores

| Batch | Hierarchy | Consistency | Clarity | Color restraint |
|---|---|---|---|---|
| SaaS | 4.08 | 4.28 | 4.04 | 3.88 |
| Fintech / commerce | ~4.12 | ~4.36 | ~4.08 | ~4.44 |
| Consumer | ~4.2 | ~4.2 | ~4.2 | ~4.2 |
| AI / B2B | ~3.9 | ~4.2 | ~4.2 | ~4.0 |

Color restraint varies most. It was the lowest dimension in SaaS, pulled down by the work-management tools, and the highest in fintech.

## Winners and losers by category

Totals are out of 25 where marketing or paywall was scored, and out of 20 where it was not.

| Batch | Highest | What they do | Lowest | What goes wrong |
|---|---|---|---|---|
| SaaS | **Linear** (25), **Attio** (25), Resend (24), Vercel (24), Cal.com (23) | One saturated hue at most, 13–14px UI type, 1px hairlines instead of shadows, rounded inset panels | **ClickUp** (13), monday.com (15), Slack (17) | 9+ view tabs, 10+ toolbar controls, 3 nav tiers, a separate hue for every tab, tag and status |
| Fintech / commerce | **Wise**, **Mercury**, **Airbnb** (25), Uber (20/20), Stripe (23) | One oversized focal number, one accent, conventional nav, fees shown up front | **Amazon** (12/20), Booking.com (13/20), PayPal (18) | Seasonal tints change the system page to page, badge overload, stacked banners |
| Consumer | **Hinge** (23), Netflix and Threads (19/20), Oura (18/20) | Score first, then contributors; monochrome chrome where content supplies the color; resume rows at the top | **Snapchat** (13/20), Strava (14/20), Discord (15/20) | Hidden gestures, a 10+ item tool rail, two parallel nav systems, one accent carrying four meanings |
| AI / B2B | **Plausible** (20/20), ChatGPT (20/20), Deel, Cursor, Better Stack (19/20) | Neutral chrome; saturated color spent on one action or one state | **Salesforce** (11/20), **Employment Hero** (11/20) | One brand hue saturates nav, charts and links at once; a red KPI that means nothing |

## What the winners share

**Color is spent once.** Vercel's black "Add New", Attio's blue "New Person", Claude's terracotta send button and Deel's red used only for overdue items each make one element stand out (the Von Restorff effect).

**One focal element per view.** Oura's "93 OPTIMAL", WHOOP's recovery ring, a fintech balance and Nike Run Club's "0.00 miles" each put one large number first and supporting detail second.

**The navigation shell is conventional.** A left sidebar on the web, a bottom tab bar on mobile. Users already know where things are.

**Complexity comes in layers.** Oura goes from score to contributors to metrics. Supabase keeps its data grid visible while a side sheet handles schema detail.

<theme-frame caption="Restrained dashboard: neutral chrome, one accent, one focal chart.">

<dashboard-section variant="sidebar" />

</theme-frame>

## Recurring failure modes

The low scorers fail in the same three ways, whatever their category.

### Color everywhere

Color becomes decoration instead of meaning. monday.com fills whole status cells with color. Salesforce uses its brand blue for the rail, the charts and the links, then shows a neutral KPI in red. Strava's orange means link, tab, route and kudos at once. When everything is colored, nothing stands out, and color can no longer signal state.

### Two navigation systems

Discord runs a server rail plus tabs. Amplitude has a top bar plus a sidebar. Slack has three navigation tiers. Each extra system makes the user work out which one leads where.

### Promo overload

Monetised and promotional placements get stacked into the content: Sponsored shelves in DoorDash, Zillow ads that look like listings, Klarna's "Promoted" stores, Amazon's and Booking.com's badges and banners. WHOOP's home also loses clarity to promo banners. Commerce "super-apps" give up layout clarity exactly where these placements pile up.

### Separate scores matter

Duolingo scores 5 on hierarchy, consistency and clarity but 2 on color restraint, because its game-like purpose arguably justifies the color. A single total would hide that. That is why the dimensions are scored separately.

## Personality on the marketing site, restraint in the app

Several products are expressive on their marketing site and neutral inside the product. Arc uses saturated blue and squiggles, Retool uses 3D glass, Resend uses a serif and a 3D icon, and Framer uses gradient cards. Their apps or product mockups stay neutral.

The reason is the job each surface does. A marketing page is seen briefly and must be remembered. An app is used for hours and must stay out of the way of the user's own content and decisions. Spend the personality budget on the hero, not the app chrome.

## Caveats and provenance

The review is broad but uneven. Read the numbers above with these limits in mind.

| Item | Status |
|---|---|
| Scores (1–5) | Reviewer judgment from screenshots; no conversion or retention data |
| Hex values | Eyeballed from compressed screenshot previews, roughly ±10% |
| Substituted products | Robinhood → Wealthfront (one screen), Ramp → Expensify, Brex → Slash (marketing only), Datadog → Better Stack, Gong → Grain, Lattice → 15Five (Lattice pricing still reviewed), Rippling → Employment Hero, Airbnb Experiences → BeReal; PostHog reviewed from its pricing page only |
| No captures       | Raycast reviewed from site knowledge only; no app captures for Framer, Webflow, Arc, Resend |
| Marketing pages | 14 SaaS homepages from unverified site knowledge; 14 fintech marketing pages not retrieved; none of the 25 consumer marketing sites; only about 6 AI/B2B pricing or marketing pages |
| SaaS tier counts (16 of 25 at 4 tiers) | Not verified against live pages |
| Older captures | Linear's 2022 hero, Vercel's "Develop. Preview. Ship.", Notion's coral pricing and OpenAI's GPT-3.5-era pricing may not reflect current designs |

Use the review to learn which habits separate polished products from messy ones. Don't quote a score as a fact about a product.

## In clarusjs-inspo

The [Composer](/composer) turns these failure modes into checks: one navigation shell, one hero, 4–6 KPIs, and the accent used once per view. The [Playground](/playground) lets you push accent color into the chrome and see how quickly a restrained layout starts to look like a low scorer.

## Sources

- clarusjs-inspo research report, "UI UX product design foundations", and its research notes on SaaS, fintech and commerce, consumer mobile, and AI/B2B dashboards (December 2026)
