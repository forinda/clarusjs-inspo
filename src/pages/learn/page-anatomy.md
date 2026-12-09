---
title: Page anatomy
description: The sections of a marketing or service page, the order that works and why, the app screens behind them, and the rules the Composer checks.
---

# Page anatomy

Most good SaaS and service pages use the same sections in nearly the same order. The evidence supports clarity, real product UI, focused calls to action and readable pricing tables. It does not support any particular layout fashion.

## The recommended order

Practitioner sources agree on this sequence: hero, social proof, features, how it works, testimonials, pricing, FAQ, final call to action, footer ([BetterLaunch](https://www.betterlaunch.co/blog/saas-landing-page); [Userpilot](https://userpilot.com/blog/saas-landing-pages/)). The logic follows the visitor's questions in order:

1. **What is this?** The hero answers with a value proposition and one primary action.
2. **Do other people trust it?** A logo bar or quotes, right after the hero.
3. **What does it do?** Features, ideally showing the real product.
4. **What does it cost?** Pricing, once the visitor understands the value.
5. **What's stopping me?** An FAQ handles objections.
6. **What now?** A final call to action, so the reader does not have to scroll back up.

This order is expert consensus, not tested data. Treat it as a strong default.

**Homepages and campaign pages are different templates.** Unbounce's review of SaaS landing pages found 91% of paid-traffic pages have no top navigation and 73% have a single CTA ([Unbounce](https://unbounce.com/conversion-rate-optimization/the-state-of-saas-landing-pages/)). Those are campaign pages built for one action. A homepage keeps full navigation because visitors arrive with many different goals.

## Navigation

Put the logo on the left and the primary CTA on the right. That is the layout visitors already expect from other sites (Jakob's Law). A centred logo is more brand-forward but leaves less room for visible links. On campaign pages, consider no navigation at all.

<theme-frame caption="Conventional nav: logo left, links, one CTA right.">

<site-nav variant="simple" />

</theme-frame>

## Hero

The hero holds the value proposition, a short subhead and one primary action. Unbounce found the average H1 is 44 characters, usually under 8 words. Hero visuals show the software in 40% of pages, people in 27%, illustration in 8%, and nearly 25% have no image.

In the 100-product review, 13 of 25 SaaS heroes used a **centred headline, a CTA pair and a product screenshot** below. Seven used abstract or 3D art and five used a split layout. The recurring formula is an announcement pill, a 2-line headline, a one-line subhead, a filled primary button plus an outline or text secondary, a product shot, then a logo bar ([Linear](https://mobbin.com/sites/sections/40a46191-a57a-4bab-9a92-94fc14cad817), [Attio](https://mobbin.com/sites/sections/0bd5c4b3-a434-4be5-a20a-bf97cf821a24)).

| Hero type | Good for | Trade-off |
|---|---|---|
| Screenshot | Software products | Needs a real, tidy UI to show |
| Split | Copy and proof side by side | Stacks to one column on mobile |
| Type-led | Services, or products hard to screenshot | Relies on copy alone |

The screenshot hero has research behind it. In Baymard's testing, real UI images near the top of the homepage drew users in and encouraged deeper exploration, and about 20% of SaaS sites fail to show their UI well ([Baymard](https://baymard.com/blog/saas-website-ux-best-practices)). Fintech adds its own norm, **show the number**: Wise's legacy hero was a fee calculator, and Airbnb shows a "Prices include all fees" pill ([Wise](https://mobbin.com/sites/sections/ed4009c4-f3a6-4228-9287-548135488099)).

<theme-frame caption="Screenshot hero: headline, two CTAs, real product UI below.">

<hero-section variant="screenshot" />

</theme-frame>

<theme-frame caption="Type-led hero: no visual, the headline does the work.">

<hero-section variant="type" />

</theme-frame>

## Social proof

A logo bar sits directly under the hero in the SaaS formula. Practitioners also say proof spread through the page works better than one stacked block, and that proof next to a CTA reduces last-minute hesitation. Those claims are opinion, not tested data. For service pages, put trust signals on every page that has a CTA, because visitors who land on a service or blog page never see the homepage ([LowCode Agency](https://www.lowcode.agency/blog/b2b-website-trust-signals)). Named clients are more credible than anonymous ones.

<theme-frame caption="Logo bar: quick proof right after the hero.">

<logo-bar />

</theme-frame>

## Features

Choose the layout from how many features you have and how unequal they are:

- **Bento** for 4–8 features of unequal importance. The biggest tile goes to the main selling point.
- **Alternating rows** for a few deep features, each with its own visual.
- **Icon grid** for many equal features or services that people scan quickly.

There is no reliable data on whether bento, alternating rows or tabs convert better. The durable part is showing real product UI. SaaS feature pages should show more detailed UI than the homepage ([Baymard](https://baymard.com/blog/saas-website-ux-best-practices)).

<theme-frame caption="Alternating rows: few features, each with a visual.">

<feature-section variant="alternating" />

</theme-frame>

## Stats and testimonials

A stats strip gives fast proof as a few large numbers. Stat cards add a context line under each number. Fintech and marketplaces lean on this kind of proof: ratings with counts, Etsy's "Sales 18.4k", Mercury's regulatory disclaimer pill ([Mercury](https://mobbin.com/sites/sections/36860ef7-69eb-4cac-9ad4-cf2c5c097dba)).

Unbounce found 54% of SaaS landing pages have a testimonial. A quote grid shows breadth. A single large quote gives one strong, named voice. Specific, named quotes beat vague ones.

<theme-frame caption="Testimonial grid: breadth of proof.">

<testimonial-section variant="grid" />

</theme-frame>

## Pricing

Pricing has the strongest evidence of any section. Every site in Baymard's SaaS benchmark has a pricing page, nearly all use a plan matrix, and 44% of those matrices score "mediocre or worse". The average matrix lists about 40 features. 25% hide features behind "View more", and users then wrongly concluded the features were missing ([Baymard](https://baymard.com/blog/saas-website-ux-best-practices)).

**Rules:**

- **Three tiers is a sound default.** Across 250 SaaS pricing pages the average is 3.5 options ([Process Street](https://www.process.st/saas-pricing-page-design/)). More tiers mean slower decisions (Hick's Law).
- **Highlight one plan.** A single highlighted plan stands out from its neighbours (Von Restorff effect). This is convention, not tested: no primary source on the effect of a "Most popular" badge was found. Usage-priced tools often skip it. None of the four AI/B2B pricing pages reviewed highlighted a plan, and PostHog, Datadog and Intercom present rate cards instead ([PostHog](https://posthog.com/pricing); [Intercom](https://mobbin.com/sites/sections/55afbb9b-9f7c-42c0-97ad-957cc7d30896)).
- **Make the value metric plain.** In Process Street's testing of 30 sites, the top-rated page had an obvious metric (storage), and the worst, Mixpanel's, had an unclear one ("data points").
- **Comparison tables:** group features under labelled subheadings ordered by importance, keep plan-name headers sticky, explain jargon inline, and never hide rows behind "View more".

<theme-frame caption="Three tiers, one highlighted.">

<pricing-section variant="three" />

</theme-frame>

<theme-frame caption="Comparison table: grouped rows, plan names always visible.">

<pricing-section variant="compare" />

</theme-frame>

## FAQ, final CTA and footer

An **FAQ** handles objections. Users in Process Street's testing liked an FAQ that kept the plan matrix uncluttered. An accordion suits FAQs because the questions are independent: people scan the questions and open only the answers they need ([NN/g](https://www.nngroup.com/articles/accordions-on-desktop/)). With only a few questions, two open columns work too.

The **final CTA** repeats the main action so the reader does not scroll back up. It is the one place where saturated colour can fill a whole section.

The **footer** carries link columns on homepages and docs-heavy products. Baymard recommends linking integrations pages from the footer, among other places. Campaign pages use a minimal footer with no exits.

<theme-frame caption="Final CTA banner: the one accent-filled section.">

<cta-section variant="banner" />

</theme-frame>

## Service pages

A service page should work like a sales conversation: problem, approach, proof, objections, CTA ([Orbit Media](https://www.orbitmedia.com/blog/b2b-service-page-checklist/)). Link each service to a matching case study written as problem, approach, result. Where a SaaS page uses pricing and product UI, a service page uses process and proof. This evidence is almost entirely practitioner opinion.

## App screens

Behind the marketing site sits the app, and the app should be quieter.

**Sidebar dashboards.** About 42 of the web products in the review use a persistent left sidebar or icon rail. The default SaaS shell is a light sidebar, an inset content panel, a Cmd-K command palette and a right-side detail sheet ([Vercel](https://mobbin.com/screens/ee9c9ca1-d199-4d29-8532-eec6ed7b5ca0)). Top tabs work for products with few destinations, such as Deel and Plausible.

**The data-table kit.** Saved-view tabs, filter chips with "Advanced filters", a bulk-action bar that appears only on selection, column configuration, pagination, a confirmation toast and a sticky totals footer for money. HubSpot and Deel show every piece ([HubSpot](https://mobbin.com/screens/7d991fbc-b0bd-4063-82cc-b247a590c954)).

<theme-frame caption="Sidebar dashboard: neutral chrome, KPI strip, one chart.">

<dashboard-section variant="sidebar" />

</theme-frame>

<theme-frame caption="Data-table kit: views, filters, bulk bar on selection.">

<data-table-section variant="toolbar" />

</theme-frame>

## Rules of thumb the Composer checks

The [Composer](/composer) checks the page you build and shows these warnings and tips. Each comes from the research above.

**Marketing pages**

- **Have a hero** (unless it is a pricing page). Visitors need a value proposition and one primary action at the top.
- **Use only one hero.** Several heroes compete for attention. One focal point per view is a habit of every high scorer in the review.
- **Put the hero first.** It should be the first content section after the navigation.
- **Don't repeat pricing, FAQ, final CTA, footer or navigation.** A second copy splits attention and usually means the page needs editing.
- **Include social proof.** With no logo bar or testimonials, nothing backs up the hero's claim.
- **Show proof before pricing.** The consensus order is hero, proof, features, pricing: trust comes before cost.
- **End with a final CTA.** The last content section before the footer should give the reader an action.
- **Minimal footer means no top nav.** A minimal footer marks a campaign page, and 91% of the paid-traffic pages in Unbounce's sample had no top navigation.
- **Type-led hero: consider showing the product.** Baymard found real UI near the top draws users in.
- **Four tiers: highlight one and keep the value metric plain.** More options slow the decision.

**App screens**

- **One navigation shell.** Two dashboard shells on one screen means two navigation systems. Running parallel navigation was a recurring failure among low scorers (Discord, Amplitude, Slack).
- **Top tabs only scale to 5–6 destinations.** Switch to a sidebar as the product grows.
- **Keep 4–6 KPIs and use the accent once per view.** The top B2B scorers kept their chrome neutral.

## In Design Builder

Start from a preset in the [Composer](/composer) (SaaS homepage, campaign page, service page, pricing page or app dashboard), swap section variants, and watch the checks update. Use the [Playground](/playground) to test the same theme across layouts.

## Sources

- [Unbounce, State of SaaS Landing Pages](https://unbounce.com/conversion-rate-optimization/the-state-of-saas-landing-pages/)
- [Baymard, SaaS website UX best practices](https://baymard.com/blog/saas-website-ux-best-practices)
- [Process Street, SaaS pricing page design](https://www.process.st/saas-pricing-page-design/)
- [BetterLaunch, SaaS landing page](https://www.betterlaunch.co/blog/saas-landing-page) and [Userpilot, SaaS landing pages](https://userpilot.com/blog/saas-landing-pages/)
- [NN/g, Accordions on Desktop](https://www.nngroup.com/articles/accordions-on-desktop/)
- [Orbit Media, B2B service page checklist](https://www.orbitmedia.com/blog/b2b-service-page-checklist/)
- [LowCode Agency, B2B trust signals](https://www.lowcode.agency/blog/b2b-website-trust-signals)
- [PostHog pricing](https://posthog.com/pricing)
- Mobbin captures: [Linear hero](https://mobbin.com/sites/sections/40a46191-a57a-4bab-9a92-94fc14cad817), [Attio hero](https://mobbin.com/sites/sections/0bd5c4b3-a434-4be5-a20a-bf97cf821a24), [Wise hero](https://mobbin.com/sites/sections/ed4009c4-f3a6-4228-9287-548135488099), [Mercury hero](https://mobbin.com/sites/sections/36860ef7-69eb-4cac-9ad4-cf2c5c097dba), [Intercom pricing](https://mobbin.com/sites/sections/55afbb9b-9f7c-42c0-97ad-957cc7d30896), [Vercel](https://mobbin.com/screens/ee9c9ca1-d199-4d29-8532-eec6ed7b5ca0), [HubSpot](https://mobbin.com/screens/7d991fbc-b0bd-4063-82cc-b247a590c954)
- Design Builder research report, "UI UX product design foundations", and `src/lib/sections.ts`
