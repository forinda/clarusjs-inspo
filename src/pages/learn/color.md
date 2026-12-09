---
title: Color and accent
description: How to spend one accent on neutral chrome, pick a harmony scheme, build ramps in OKLCH, and adapt a theme for dark mode.
---

# Color and accent

Good product color is mostly restraint: neutral surfaces, one saturated accent, and color used to carry meaning. This page covers the rules, the harmony schemes, why perceptual color spaces matter, and how Design Builder's theme engine turns a few inputs into a full palette.

## Spend color once

Figma's UI principles give the **60-30-10 rule**: about 60% dominant surfaces, 30% secondary areas such as cards and sidebars, and 10% accent ([Figma](https://www.figma.com/resource-library/ui-design-principles/)). Realtime Colors makes the same point another way: background, text and one accent are usually enough, and a whole platform rarely needs more than about six colors ([Realtime Colors](https://www.realtimecolors.com/)).

The 100-product Mobbin review behind Design Builder found the same thing in practice. The top scorers spend saturated color on a single element per view: Vercel's black "Add New" button, Attio's blue "New Person", Claude's terracotta send button, Deel's red used only for overdue items. That isolation is what makes the element stand out. The low scorers do the opposite. Salesforce runs one brand hue through the nav, charts and links at once, ClickUp gives a separate hue to every tab, tag and status, and Discord loads one accent with four meanings ([Plausible](https://mobbin.com/screens/7ee592b2-3a01-4725-959b-23d645054fa9), [Salesforce](https://mobbin.com/screens/8c6525f8-0fec-4aaf-a66e-6cbc0ba67ced), [ClickUp](https://mobbin.com/screens/fcd7d80b-ab9c-4d07-8429-1bd6d77fbc83)).

Three habits follow:

- **Color is meaning, not decoration.** Reserve the accent for the primary action, selection, focus and links. Intercom's yellow internal-note composer is a good example: the color signals a mode, so nobody sends a private note to a customer by mistake ([Intercom](https://mobbin.com/screens/d4d6efaf-d387-4211-9bdf-1c207d1f2714)).
- **Personality on the marketing site, restraint in the app.** Arc, Retool, Resend and Framer are expressive on their sites and neutral inside the product.
- **Score color separately.** Duolingo scores high on hierarchy and consistency but low on color restraint, and its gamified purpose arguably justifies that. Color is one dimension, not the whole grade.

Linear took this into its theme generator. It deliberately limited how much brand blue feeds the generated themes, for a "more neutral, timeless look" ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)). shadcn/ui goes further: its default "primary" is a hueless near-black, and the accent hue is opt-in ([shadcn](https://ui.shadcn.com/docs/theming)).

<theme-frame caption="Complementary (the default): blue accent, its orange complement kept to small icons and highlights.">

<feature-section variant="grid" />

</theme-frame>

## Harmony schemes

A harmony scheme decides where extra hues sit on the color wheel relative to the main accent. Realtime Colors offers the classic six: monochromatic, analogous, complementary, split-complementary, triadic and tetradic ([Realtime Colors](https://www.realtimecolors.com/)). In a product UI the main accent still does the work. The supporting hues belong in the 10%: chart series, tags, icons, small highlights.

| Scheme | Extra hues | When it works |
|---|---|---|
| Monochromatic | Same hue, lighter and darker | Calmest. Hierarchy comes from lightness alone. A safe default for tools. |
| Analogous | Neighbors about 30° each side | Harmonious and low-risk, but accents look alike, so they separate weakly. |
| Complementary | The opposite hue (180°) | Strongest contrast. Keep the complement small. |
| Split-complementary | 150° and 210° | Most of the complement's contrast with less tension. |
| Triadic | 120° apart | Vivid and playful. Let one hue dominate. |
| Square (tetradic) | 90° apart | Richest palette. Good for chart categories, risky as UI chrome. |

Compare the same section under a monochromatic and a triadic scheme. The layout is identical; only the supporting accents change.

<theme-frame harmony="mono" caption="Monochromatic: one hue in several lightness steps. Quiet, and the primary action still stands out.">

<feature-section variant="grid" />

</theme-frame>

<theme-frame harmony="triadic" caption="Triadic: three hues 120° apart. Livelier, and it needs one hue to lead.">

<feature-section variant="grid" />

</theme-frame>

Data visualization is where wider schemes earn their place. Categorical chart colors should hold lightness and chroma roughly constant and space the hues out, rather than reuse the brand scale. Cursor's low-saturation sage-and-slate chart series scored well in the review for this reason ([Cursor](https://mobbin.com/screens/3a84294a-2371-44ba-8a09-fdfd163fb453)).

<theme-frame harmony="square" hue="30" caption="Square at an orange hue: four evenly spaced hues suit chart series and activity markers, not the navigation.">

<dashboard-section variant="sidebar" />

</theme-frame>

## Why OKLCH

HSL gives every hue the same 0–100% saturation range, but screens and eyes do not. At the same HSL lightness, yellow looks much lighter than blue, so changing the hue changes the visual weight of everything ([Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)). Stripe hit this and moved its palette to CIELAB ([Stripe](https://stripe.com/blog/accessible-color-systems)). Linear moved from HSL to LCH because there "a red and a yellow at lightness 50 look about equally light", and cut 98 hand-set variables per theme down to 3 inputs: base color, accent color and contrast ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)).

OKLCH is the CSS version of this idea. **L** is perceived lightness from 0 to 1, **C** is chroma (colorfulness, practically below 0.37), and **H** is hue in degrees, with red near 20, yellow near 90, green near 140, blue near 220 and purple near 320. Hue stays stable as chroma drops, so a desaturated blue is still blue. When a color falls outside what a screen can show, reduce chroma and keep hue ([Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)). Material's HCT space follows the same rule: "HCT keeps the tone, and reduces chroma until the color is feasible" ([material-color-utilities](https://github.com/material-foundation/material-color-utilities/blob/main/concepts/color_spaces.md)).

The payoff is **predictable ramps**. Fix a lightness for each role, let the user pick any hue, and every hue lands at the same visual weight. That is what makes "drag one color, the whole UI updates" safe.

## Tinted neutrals

Pure grays look flat next to a colored accent. Most systems tint their neutrals slightly. Tailwind's "gray" carries chroma between 0.002 and 0.034 at a blue hue near 264, and Tailwind v4 adds tinted neutral families such as taupe, mauve, mist and olive ([Tailwind](https://tailwindcss.com/docs/colors)). Material derives its neutral palettes from the same source color as the primary, so the grays lean toward the brand ([Android: Dynamic colors](https://developer.android.com/develop/ui/views/theming/dynamic-colors)). The working range is small: neutral chroma between 0 and about 0.03, at the accent's hue.

## Dark mode is a remap, not an inversion

Material 2 used #121212 rather than black, made higher surfaces lighter, and switched accents to lighter, less saturated tones because saturated colors "vibrate" on dark surfaces ([M2 dark theme](https://m2.material.io/design/color/dark-theme)). Material 3's baseline primary goes from #6750A4 in light to #D0BCFF in dark ([Android: Dynamic colors](https://developer.android.com/develop/ui/views/theming/dynamic-colors)). shadcn's dark theme steps background, card and muted surfaces up in lightness, and moves its destructive red from L 0.577 C 0.245 to L 0.704 C 0.191 ([shadcn](https://ui.shadcn.com/docs/theming)). The recipe that falls out is about **+0.05 L per elevation level**, and dark accents about **0.10–0.15 lighter with 15–25% less chroma**.

<theme-frame [dark]="true" caption="The same section in dark mode: off-black surfaces that lighten with elevation, and a lighter, softer accent.">

<feature-section variant="grid" />

</theme-frame>

## Themes from an image

Products that put photos or artwork first often take color from the content. Spotify's playback views extract the background from the album artwork, with a dark fallback ([Spotify for Developers](https://developer.spotify.com/documentation/design)). Material's dynamic color builds a whole scheme from one source color ([Android: Dynamic colors](https://developer.android.com/develop/ui/views/theming/dynamic-colors)). The hard part is choosing which color in an image should become the accent: the most common color is usually a background gray or sky, not the color people notice.

## In Design Builder

The theme engine follows the rules above. It works in OKLCH and takes a handful of inputs: accent hue, accent chroma, neutral tint, contrast, light or dark, and a harmony scheme.

**Roles.** Every color in the UI comes from a small set of roles. `bg` and `surface` are near-white in light mode, tinted toward the accent hue by the tint amount. `fg` is the main text and `muted` the secondary text, both dark neutrals; the contrast input widens or narrows the gap between them and the background, so text levels read as a hierarchy. `accent` sits at a fixed lightness of 0.6 with the chosen chroma, so every hue has the same weight. `accent-soft` is a pale, low-chroma version for selected rows and badges, and `on-accent` is the neutral text that sits on an accent fill.

**Harmony.** The scheme adds three supporting accents. Monochromatic keeps the base hue at three lightness steps with falling chroma. Analogous adds hues 30° each side plus a lighter one 60° away. Complementary adds the opposite hue, a lighter softer version of it, and a darker version of the base. Split-complementary adds 150° and 210° and a pale 180°. Triadic adds 120° and 240° plus a lighter 120°. Square adds 90°, 180° and 270°. Components use these only for icons, chart series and small markers.

**Dark mode.** Surfaces step up from about 0.16 to 0.21 to 0.25 lightness. The accent rises to 0.72 lightness and loses 20% of its chroma, and the supporting accents get the same treatment.

**Warnings.** The controls flag a very saturated accent (chroma above 0.25), heavily tinted neutrals (above 0.03), triadic or square schemes at high chroma, and a contrast setting so low that text levels stop reading as distinct.

**From an image.** Upload a picture in the theme panel and the engine shrinks it, converts each pixel to OKLCH, and ignores grays, near-blacks and near-whites because they carry no hue. The remaining pixels go into 24 hue bins of 15°, each pixel weighted by its chroma, so a small patch of vivid color outweighs a large area of dull color. The heaviest bin becomes the accent hue. Its chroma comes from the stronger pixels in that bin, clamped to a usable range; the neutral tint comes from the image's overall colorfulness; and a mostly dark image switches the theme to dark.

Try it in the [Playground](/playground) to see one theme across every layout, or in the [Composer](/composer) to check a whole page.

## Sources

- [Figma: UI design principles](https://www.figma.com/resource-library/ui-design-principles/)
- [Realtime Colors](https://www.realtimecolors.com/)
- [Evil Martians: OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- [Stripe: Designing accessible color systems](https://stripe.com/blog/accessible-color-systems)
- [Linear: How we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui)
- [material-color-utilities: color spaces](https://github.com/material-foundation/material-color-utilities/blob/main/concepts/color_spaces.md)
- [Android: Dynamic colors](https://developer.android.com/develop/ui/views/theming/dynamic-colors)
- [Material 2: Dark theme](https://m2.material.io/design/color/dark-theme)
- [shadcn/ui theming](https://ui.shadcn.com/docs/theming)
- [Tailwind CSS colors](https://tailwindcss.com/docs/colors)
- [Spotify for Developers: Design](https://developer.spotify.com/documentation/design)
- Mobbin screens: [Plausible](https://mobbin.com/screens/7ee592b2-3a01-4725-959b-23d645054fa9), [Salesforce](https://mobbin.com/screens/8c6525f8-0fec-4aaf-a66e-6cbc0ba67ced), [ClickUp](https://mobbin.com/screens/fcd7d80b-ab9c-4d07-8429-1bd6d77fbc83), [Intercom](https://mobbin.com/screens/d4d6efaf-d387-4211-9bdf-1c207d1f2714), [Cursor](https://mobbin.com/screens/3a84294a-2371-44ba-8a09-fdfd163fb453)
