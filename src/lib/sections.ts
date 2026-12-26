// Section catalogue, page presets and page-level checks for the composer.
// Notes and checks cite research/reports/UI UX product design foundations.md.

export type SectionKind =
  | "nav"
  | "hero"
  | "logos"
  | "features"
  | "stats"
  | "pricing"
  | "testimonials"
  | "faq"
  | "cta"
  | "integrations"
  | "process"
  | "team"
  | "cases"
  | "blog"
  | "contact"
  | "comparison"
  | "newsletter"
  | "banner"
  | "portfolio"
  | "auth"
  | "settings"
  | "onboarding"
  | "changelog"
  | "pm"
  | "work"
  | "transport"
  | "photography"
  | "music"
  | "sports"
  | "lms"
  | "analytics"
  | "martech"
  | "devops"
  | "devtools"
  | "maps"
  | "finance"
  | "investing"
  | "inputs"
  | "overlays"
  | "effects"
  | "effects2"
  | "shop"
  | "profile"
  | "social"
  | "motion"
  | "parallax"
  | "footer"
  | "dashboard"
  | "table"
  | "automation"
  | "files"
  | "aichat"
  | "helpbot"
  | "forex"
  | "clocks"
  | "wayfinding"
  | "filters"
  | "celebrate"
  | "mail"
  | "chat"
  | "glass"
  | "neumorphic";

export interface Variant {
  id: string;
  label: string;
  note: string;
}

export interface Section {
  id: number;
  kind: SectionKind;
  variant: string;
}

export const catalog: Record<
  SectionKind,
  { label: string; variants: Variant[] }
> = {
  nav: {
    label: "Navigation",
    variants: [
      {
        id: "simple",
        label: "Logo left, CTA right",
        note: "Jakob's Law: the layout users already expect.",
      },
      {
        id: "centered",
        label: "Centered logo",
        note: "Brand-forward; fewer visible links.",
      },
      {
        id: "pill",
        label: "Floating pill",
        note: "Translucent blurred pill off the top edge, like the floating tab bars in fintech apps. Trend styling: pair it with a calm page.",
      },
      {
        id: "mega",
        label: "Mega menu",
        note: "Groups many product areas into labelled columns with a featured card. Use only when one menu hides a lot.",
      },
      {
        id: "announce",
        label: "Announcement bar",
        note: "One dismissible accent bar for a launch. Stacked banners are a habit of the lowest-scoring products.",
      },
      {
        id: "mobile",
        label: "Hamburger drawer",
        note: "Hides links behind a toggle. NN/g: visible nav used by 89%, hidden menus by 44%; use only where space forces it.",
      },
      {
        id: "headroom",
        label: "Hide on scroll",
        note: "Slides away while you read down, comes back after a short scroll up (a tolerance stops trackpad flicker), stays near the top and on focus; with shrink and reading-progress versions.",
      },
      {
        id: "preview",
        label: "Mega menu with preview",
        note: "A short list beside a picture of the hovered item, as on analytics and research-tool sites: people see where a link leads before they commit; arrows move the preview too.",
      },
      {
        id: "store",
        label: "Three-tier store header",
        note: "Utility row, search-and-bag row, then a category row with flyouts, as on large retail sites; on a phone the categories scroll sideways instead of hiding behind a burger.",
      },
      {
        id: "drill",
        label: "Drill-down drawer",
        note: "One level at a time with a Back row naming the parent, as in retail apps; deep trees stay readable where nested accordions turn into a wall. Arrows, Right/Left and Esc work.",
      },
      {
        id: "locale",
        label: "Language and currency",
        note: "One compact EN · USD control opens both lists, each language in its own name; links relabel and prices convert in place, so the choice confirms itself.",
      },
      {
        id: "account",
        label: "Signed-in app bar",
        note: "Inbox with an unread count and an account menu on the right, the two things that change while you work; reading clears the badge, opening one closes the other.",
      },
      {
        id: "search",
        label: "Search-first",
        note: "The field sits right after the logo, as on ticketing and travel sites where visitors know what they want: recent searches on focus, grouped matches as you type, / to focus.",
      },
      {
        id: "islands",
        label: "Split islands",
        note: "Links and actions in two detached floating cards over the hero, as on brand-platform sites; the hero shows through the middle and each card collapses on its own.",
      },
      {
        id: "ticker",
        label: "Ticker strip",
        note: "Several short updates scroll in one strip with a pause button, instead of stacked banners; hover pauses it and reduced motion stops it.",
      },
      {
        id: "glide",
        label: "Gliding highlight",
        note: "A highlight slides from link to link under the pointer or focus, as on developer-tool sites; it shows where a click will land without moving the layout.",
      },
      {
        id: "priority",
        label: "Priority+ links",
        note: "Links that don't fit fold into a More menu that lists exactly the hidden ones, so the bar keeps as many visible links as width allows instead of all or none.",
      },
      {
        id: "subtabs",
        label: "Two-tier project tabs",
        note: "A thin global bar says where you are, a tablist with counts moves within it, as in code hosts and cloud consoles; arrows select, and it scrolls on a phone.",
      },
      {
        id: "sidebar",
        label: "Collapsible sidebar",
        note: "Full labels while people learn the app, an icon rail once they know it, with labels back as tooltips; the toggle sits at the bottom and [ toggles it.",
      },
      {
        id: "tabbar",
        label: "Bottom tab bar",
        note: "Four destinations in the thumb zone with the main action raised in the middle as a sheet, not a fifth place; visiting Inbox clears its badge.",
      },
    ],
  },
  hero: {
    label: "Hero",
    variants: [
      {
        id: "screenshot",
        label: "Centered + product UI",
        note: "13 of 25 SaaS heroes. Real UI near the top draws users in (Baymard).",
      },
      {
        id: "split",
        label: "Split text / product",
        note: "Copy and proof side by side; stacks on mobile.",
      },
      {
        id: "type",
        label: "Type-led",
        note: "Oversized headline, no visual. Relies on copy alone.",
      },
      {
        id: "gradient",
        label: "Animated gradient",
        note: "Screenshot hero over a slow tinted gradient. Atmosphere, but loud accents compete with the product.",
      },
      {
        id: "rotating",
        label: "Rotating audience word",
        note: "One headline for several audiences; visitors pick theirs. Never auto-cycles.",
      },
      {
        id: "form",
        label: "Email capture",
        note: "Inline signup for campaign pages where signing up is the only goal (73% of paid-traffic pages have a single CTA).",
      },
      {
        id: "video",
        label: "Video tour frame",
        note: "Play button over a tilted product shot that flattens on hover. When a walkthrough explains better than a still.",
      },
      {
        id: "bgvideo",
        label: "Background video",
        note: "Muted looping clip behind the headline with a scrim for contrast. Poster first, pause control, still image when motion is reduced.",
      },
      {
        id: "stagger",
        label: "Staggered entrance",
        note: "Eyebrow, headline, copy and buttons fade up in sequence, then a logo row.",
      },
      {
        id: "prompt",
        label: "Prompt box",
        note: "AI-tool pattern: the hero is the input. Starter chips beat a blank box, and the first draft appears in place.",
      },
      {
        id: "search",
        label: "Search-led",
        note: "Marketplace and template-gallery pattern: when visitors arrive knowing what they want, the search box is the CTA. Filters as you type.",
      },
      {
        id: "install",
        label: "Install command",
        note: "Developer-tool pattern: the first step is the copyable command itself, with package-manager tabs. Copying it is the conversion.",
      },
      {
        id: "app",
        label: "App download",
        note: "Mobile-app pattern: phone mock with a working tab bar, both store buttons, and a QR code only on wide screens, where the visitor is on the wrong device.",
      },
      {
        id: "waitlist",
        label: "Waitlist + live count",
        note: "Pre-launch pattern: one email field, a rising count and initials as proof, then your place in line and a referral link that moves you up.",
      },
      {
        id: "quote",
        label: "Split with testimonial",
        note: "B2B pattern: the visual is a customer quote with one hard number, not the product. Use when trust sells more than the UI does.",
      },
      {
        id: "editorial",
        label: "Editorial type + inline photos",
        note: "Studio and agency pattern: a magazine masthead and a big headline with small photo pills set inside the sentence.",
      },
      {
        id: "bento",
        label: "Bento hero",
        note: "Headline as the biggest tile in a grid of proof tiles (a stat, a photo, a working toggle). Shows breadth above the fold.",
      },
      {
        id: "converter",
        label: "Quote widget",
        note: "Money-transfer pattern: a working calculator is the hero. The visitor sees their own number and the fee before signing up.",
      },
      {
        id: "demo",
        label: "Try-it demo",
        note: "Scheduling-tool pattern: the product runs in the hero. Pick a day and a slot, confirm, and the value is proven before the first click away.",
      },
      {
        id: "collage",
        label: "Floating collage",
        note: "Consumer pattern: photos float around a centred headline and drift with the pointer; on phones they become a short row above it.",
      },
    ],
  },
  logos: {
    label: "Logo bar",
    variants: [
      {
        id: "row",
        label: "Logo row",
        note: "Social proof right under the hero.",
      },
      {
        id: "marquee",
        label: "Scrolling strip",
        note: "Any number of logos in one short line; no single logo stands out.",
      },
      {
        id: "grid",
        label: "Logo wall",
        note: "Every logo gets equal weight: when the customer names are the proof.",
      },
      {
        id: "stat",
        label: "Logos + headline",
        note: "A headline number beside the logos, when the size of the customer base matters most.",
      },
      {
        id: "filter",
        label: "Filter by industry",
        note: "Industry chips narrow the wall to companies like the visitor's. Proof that feels relevant beats proof that's merely big.",
      },
      {
        id: "quotes",
        label: "Logos that speak",
        note: "Pointing at or focusing a logo shows that team's one-line quote below. Names first, voices on demand.",
      },
      {
        id: "double",
        label: "Two-way marquee",
        note: "Two rows of wordmarks drifting in opposite directions; pauses on hover. Shows breadth without a grid.",
      },
      {
        id: "cases",
        label: "Logo case cards",
        note: "Each logo carries one hard number and a link to its story. Turns a logo row into a path to proof.",
      },
      {
        id: "tiers",
        label: "Enterprise and startups",
        note: "Big names large in one row, fast-growing startups smaller below. Speaks to both buyers without mixing them.",
      },
      {
        id: "investors",
        label: "Backed by",
        note: "Investor wordmarks and named angels beside the round size. Signals staying power to cautious buyers.",
      },
      {
        id: "press",
        label: "Press mentions",
        note: "Outlet wordmarks with the headline each ran. A quote from the press is checkable; a bare logo isn't.",
      },
      {
        id: "partners",
        label: "Partner tiers",
        note: "Partner wordmarks with Gold, Silver or Registered badges. For products sold or set up through partners.",
      },
      {
        id: "regions",
        label: "By region",
        note: "Tabs for Americas, EMEA and APAC show customers near the visitor. Local proof for international sales.",
      },
      {
        id: "dark",
        label: "Dark band",
        note: "Light wordmarks on an inverted band. Breaks up a long light page and makes the strip read as its own beat.",
      },
      {
        id: "paged",
        label: "Paged grid",
        note: "Six logos a page with arrows and a page count. Shows many customers in a fixed height.",
      },
      {
        id: "wall",
        label: "Fading wall",
        note: "A dense grid of wordmarks fading out at the edges under a big count. Volume as the message.",
      },
      {
        id: "spotlight",
        label: "Spotlight",
        note: "One logo lit at a time, stepping on its own with a pause button; still when reduced motion is on.",
      },
      {
        id: "awards",
        label: "Awards",
        note: "Award titles with who gave them and when. Third-party rankings in place of customer logos.",
      },
      {
        id: "pausable",
        label: "Pausable marquee",
        note: "A logo marquee with a visible pause button, so moving content can be stopped without hovering.",
      },
      {
        id: "sentence",
        label: "Inline sentence",
        note: "Four wordmarks set inline in one sentence with the total. Quiet proof for minimal pages.",
      },
    ],
  },
  features: {
    label: "Features",
    variants: [
      {
        id: "bento",
        label: "Bento",
        note: "4–8 features of unequal importance; tile size = importance.",
      },
      {
        id: "alternating",
        label: "Alternating rows",
        note: "Few deep features, each with a visual.",
      },
      {
        id: "grid",
        label: "Icon grid",
        note: "Many equal features or services, scanned quickly.",
      },
      {
        id: "tabs",
        label: "Feature tabs",
        note: "Four features in the space of one, but scanners who don't click miss three of them.",
      },
      {
        id: "steps",
        label: "How it works",
        note: "Numbered steps joined by a line, revealed on scroll. Onboarding and setup stories.",
      },
      {
        id: "sticky",
        label: "Sticky scroll",
        note: "Heading and list stay pinned while visual cards scroll past. Long feature tours.",
      },
      {
        id: "hover",
        label: "Hover-lift cards",
        note: "Cards lift and reveal a link on hover: makes clickability obvious.",
      },
      {
        id: "checklist",
        label: "Feature checklist",
        note: "Copy left, long checklist right. Everything visible; suits a single-plan message (25% of pricing pages hide features).",
      },
      {
        id: "accordion",
        label: "Accordion + visual",
        note: "One feature open at a time, its screenshot beside it. Tabs that still read top to bottom; on phones the visual moves inside the open item.",
      },
      {
        id: "index",
        label: "Feature index",
        note: "A long list of feature names; pointing at one swaps the preview. Shows breadth at a glance, depth on demand, as support-platform sites do.",
      },
      {
        id: "oldnew",
        label: "Old way / new way",
        note: "One toggle flips the same chores from pain to fix. The reader supplies the 'before' from memory, so the contrast lands harder than a feature list.",
      },
      {
        id: "roles",
        label: "Pick your role",
        note: "Role chips re-cut the same product for each buyer. Use when several teams buy it and each needs a different first reason.",
      },
      {
        id: "metrics",
        label: "Metric-led",
        note: "Each feature leads with the outcome it moves, with a source line under it. Numbers before names, for buyers who have to justify the spend.",
      },
      {
        id: "widgets",
        label: "Live widget bento",
        note: "Each tile is the feature, working: drag a threshold, toggle a segment, pick a format. Trying beats reading about it.",
      },
      {
        id: "shortcuts",
        label: "Keyboard shortcuts",
        note: "Keys listed beside a panel that reacts to them. For tools sold on speed to people who live in them; rows are tappable on phones.",
      },
      {
        id: "changelog",
        label: "Changelog feed",
        note: "Features as dated releases, filterable by type. Proves the product is moving, which a static grid can't.",
      },
      {
        id: "hotspots",
        label: "Annotated screenshot",
        note: "Numbered dots on one screenshot, a note per dot, stepped in order. A guided tour without a video; keep it to 3–5 dots.",
      },
      {
        id: "carousel",
        label: "Card carousel",
        note: "Feature cards with visuals in a snap-scrolling row. Many features in little height, but later cards get fewer views.",
      },
      {
        id: "categories",
        label: "Grouped, expandable",
        note: "Features grouped into a few jobs, four shown per group and the rest a click away. A long list that still scans.",
      },
      {
        id: "search",
        label: "Searchable directory",
        note: "Search and filter every feature, with the plan it's on. Answers 'can it do X?' directly, and an empty result turns into a request.",
      },
    ],
  },
  stats: {
    label: "Stats",
    variants: [
      {
        id: "strip",
        label: "Number strip",
        note: "Fast proof: a few headline numbers, no prose.",
      },
      { id: "cards", label: "Stat cards", note: "Numbers with context lines." },
      {
        id: "counter",
        label: "Count-up numbers",
        note: "Large numbers count up on load. Best with 3 or 4 key metrics.",
      },
      {
        id: "chart",
        label: "Stats + mini charts",
        note: "A small trend under each number shows direction, at the cost of extra noise.",
      },
      {
        id: "split",
        label: "Split stats",
        note: "Headline and paragraph explain a 2×2 grid of numbers.",
      },
      {
        id: "rings",
        label: "Progress rings",
        note: "Percentages as rings: reads as share of a whole. Only for values that have a 100%.",
      },
      {
        id: "bento",
        label: "Hero stat + tiles",
        note: "One headline number large, the rest small. Tile size = importance.",
      },
      {
        id: "accent",
        label: "Accent band",
        note: "Numbers on a full accent panel. Spends the page's colour: not on a page that also has an accent CTA banner.",
      },
      {
        id: "delta",
        label: "KPI with trend",
        note: "Value plus change vs last period, as in dashboards. Direction matters as much as the number.",
      },
      {
        id: "progress",
        label: "Goal progress",
        note: "Bars against targets: for public goals and milestones.",
      },
      {
        id: "compare",
        label: "Before / after",
        note: "Concrete time saved per task: proof in the reader's own units.",
      },
      {
        id: "ticker",
        label: "Scrolling ticker",
        note: "Stats scroll past in a band. Decorative; nobody reads a moving number closely.",
      },
      {
        id: "period",
        label: "Period switch",
        note: "7 days, 30 days or 12 months rewrites every number and its change. One block that answers “compared to when?”.",
      },
      {
        id: "sparkline",
        label: "With sparklines",
        note: "Each number with a 12-week line beside it. The trend says more than the figure alone.",
      },
      {
        id: "breakdown",
        label: "Stacked breakdown",
        note: "One bar split by share with a legend; pointing at a source dims the rest. Parts of a whole without a pie chart.",
      },
      {
        id: "milestones",
        label: "Milestones",
        note: "The company's growth as four dated numbers on a rule. Momentum told as a short timeline.",
      },
      {
        id: "hero",
        label: "One big number",
        note: "A single giant figure with what it counts and how. Strongest when one number carries the whole claim.",
      },
      {
        id: "live",
        label: "Live counter",
        note: "A count that ticks up while you watch, with the rate beside it. Shows scale is happening now.",
      },
      {
        id: "table",
        label: "Sortable table",
        note: "Rows of figures you can sort by either column, with changes coloured by direction. For readers who compare.",
      },
      {
        id: "icons",
        label: "Icon stats",
        note: "Four short figures under round icons. Fast to scan; keep each label to two words.",
      },
    ],
  },
  pricing: {
    label: "Pricing",
    variants: [
      {
        id: "three",
        label: "3 tiers, middle highlighted",
        note: "Average SaaS offers 3.5 plans. Highlight one.",
      },
      {
        id: "four",
        label: "4 tiers",
        note: "Most common in the SaaS batch (16/25); more choice = slower decisions (Hick's Law).",
      },
      {
        id: "compare",
        label: "Comparison table",
        note: "Group features, keep plan names visible, never hide rows (Baymard).",
      },
      {
        id: "toggle",
        label: "Monthly / annual toggle",
        note: "Billing switch with a savings badge, annual preselected. When most buyers pay yearly.",
      },
      {
        id: "slider",
        label: "Usage calculator",
        note: "Slider over the value metric with a live price. Usage-priced products use calculators, not 3 cards with a badge.",
      },
      {
        id: "single",
        label: "Single plan",
        note: "One offer, everything included, plus a sales line for large buyers. Gives up tier anchoring.",
      },
      {
        id: "cards-horizontal",
        label: "Tier rows",
        note: "Tiers as aligned rows: four tiers in less height, less detail per tier.",
      },
      {
        id: "seats",
        label: "Seat stepper",
        note: "One seat count above the tiers turns every card into a team total. Team plans sell on the bill, not the unit price; tiers that cap out grey themselves.",
      },
      {
        id: "builder",
        label: "Plan builder",
        note: "Pick a plan unit, set quantities, read a monthly and yearly total. For products billed on several meters at once (sites plus editors).",
      },
      {
        id: "blocks",
        label: "Volume blocks",
        note: "Type an estimate, see the blocks you'd buy and the tier row light up. Graduated volume pricing made legible: the table is the price list.",
      },
      {
        id: "credits",
        label: "Credit top-ups",
        note: "One-off credit packs priced per 1k, beside a live balance and what it buys. Credit products sell outcomes; the conversion answers how much is enough.",
      },
      {
        id: "quiz",
        label: "Plan recommender",
        note: "Three questions pick the plan and say why. Cuts the choice to one answer for buyers who can't map features to needs.",
      },
      {
        id: "addons",
        label: "Base plan + add-ons",
        note: "One plan, optional add-ons as switches, an itemised bill that follows. Keeps the tier count low while still selling extras.",
      },
      {
        id: "paywall",
        label: "Trial paywall",
        note: "Plan options as one radio list with a single button, beside a dated trial timeline. App paywall pattern: the reminder date answers the fear of being charged.",
      },
      {
        id: "currency",
        label: "Regional currency",
        note: "Currency switch with prices set per region (not converted) and their USD equivalent. Parity pricing for markets where list price would shut buyers out.",
      },
      {
        id: "pwyw",
        label: "Pay what you want",
        note: "Suggested amounts, a floor, unlock tiers and the creator's share. Anchors on the suggestion while rewarding anyone who pays more.",
      },
      {
        id: "discount",
        label: "Startup / nonprofit pricing",
        note: "A program switch reprices the cards and opens an eligibility check by email domain. Publishes the discount instead of hiding it behind sales.",
      },
      {
        id: "carousel",
        label: "Plan carousel",
        note: "Swipeable plan cards that open on the featured plan, with a corner ribbon and dots. Mobile-first: one plan at a time beats five squeezed columns.",
      },
      {
        id: "overage",
        label: "Allowance + overage",
        note: "Included credits, per-credit overage and a spend cap, with the projected bill and a cheaper-plan hint. Takes the fear out of usage pricing.",
      },
      {
        id: "enterprise",
        label: "Self-serve + sales split",
        note: "Self-serve plan beside a validated enterprise form that rejects personal email. Routes big buyers to sales without hiding the price for everyone else.",
      },
    ],
  },
  testimonials: {
    label: "Testimonials",
    variants: [
      { id: "grid", label: "Quote grid", note: "Breadth of proof." },
      {
        id: "single",
        label: "Single large quote",
        note: "One strong, named voice.",
      },
      {
        id: "marquee",
        label: "Sliding feedback",
        note: "Two rows of quotes scroll in opposite directions; pauses on hover. Keep quotes to one or two lines.",
      },
      {
        id: "slider",
        label: "Quote slider",
        note: "One large quote at a time with arrows and dots. Later quotes are only seen by those who click.",
      },
      {
        id: "carousel",
        label: "Rated card carousel",
        note: "Star-rated cards in a swipeable row. Short section, but cards past the edge are easy to miss.",
      },
      {
        id: "masonry",
        label: "Wall of love",
        note: "Mixed-length quotes with sources in columns. Many voices; gets long, so place it low.",
      },
      {
        id: "featured",
        label: "Featured story",
        note: "One quote with a concrete result plus three short quotes for breadth.",
      },
      {
        id: "video",
        label: "Video stories",
        note: "Short customer videos with a poster, length and the line they say. Faces and voices prove more than text; captions keep it readable muted.",
      },
      {
        id: "wall",
        label: "Wall of love, by source",
        note: "Posts grouped by where they were said, with a filter per source and counts. Showing the source makes each quote checkable.",
      },
      {
        id: "rating",
        label: "Ratings summary",
        note: "Average, star distribution and the reviews under it; a bar filters by stars, sort by recent or helpful. Mixed ratings read as honest, so 3 and 4 stars stay in.",
      },
      {
        id: "logos",
        label: "Logo switcher",
        note: "Customer wordmarks as tabs; each opens its story with one hard number. Recognisable names first, the proof one click away.",
      },
      {
        id: "metrics",
        label: "Results first",
        note: "Each card leads with a before → after number, then the quote that explains it. Numbers carry the claim; the person makes it believable.",
      },
      {
        id: "social",
        label: "Social posts",
        note: "Quotes kept in the shape of the post they came from, with handle, date and likes. Feels unprompted, which is the point.",
      },
      {
        id: "roles",
        label: "By team",
        note: "Tabs for Engineering, Product, Marketing and Founders, two quotes each. Visitors find someone in their own job.",
      },
      {
        id: "portrait",
        label: "Portrait spotlight",
        note: "One big photo and one long quote at a time, with named chips to jump between people. Depth over breadth.",
      },
      {
        id: "journey",
        label: "Customer journey",
        note: "One customer's first week, month, half-year and year as steps. Shows the product keeps paying off, not just the first impression.",
      },
      {
        id: "switch",
        label: "Switching stories",
        note: "Pick what you're moving from: spreadsheets, legacy BI or a homegrown stack. Reasons, typical switch time and a quote from someone who did it.",
      },
      {
        id: "badges",
        label: "Review-site badges",
        note: "Standings from independent review sites; each badge filters the quotes from that site. Third-party scores borrow trust the brand can't claim itself.",
      },
      {
        id: "community",
        label: "Community wall",
        note: "A grid of customer initials with the headline count; pointing at or picking one shows that person's line. Scale first, a voice on demand.",
      },
      {
        id: "highlight",
        label: "Highlighted pull quote",
        note: "Editorial quote with its key phrase marked, and the full story a click away. The mark tells skimmers what to take away.",
      },
    ],
  },
  faq: {
    label: "FAQ",
    variants: [
      {
        id: "accordion",
        label: "Accordion",
        note: "Progressive disclosure: questions scan, answers on demand.",
      },
      {
        id: "columns",
        label: "Two columns",
        note: "Everything visible; good for few questions.",
      },
      {
        id: "tabs",
        label: "Tabbed by topic",
        note: "Grouping keeps each list short on long FAQs. Five tabs or fewer.",
      },
      {
        id: "search",
        label: "Searchable",
        note: "Live filter for large help sets; overkill under about 6 questions.",
      },
      {
        id: "contact",
        label: "FAQ + contact card",
        note: "A 'still have questions?' route beside the answers, so nobody hits a dead end.",
      },
      {
        id: "animated",
        label: "Animated accordion",
        note: "Same accordion, smooth open/close, one item at a time. Polish only.",
      },
      {
        id: "sidebar",
        label: "Topic sidebar",
        note: "Topics in a side list, that topic's questions beside it; chips replace the list on phones. Good once there are more than about eight questions.",
      },
      {
        id: "cards",
        label: "Answer cards",
        note: "Each question is a card that turns over to its answer in place. Scannable at a glance; keep answers to two lines.",
      },
      {
        id: "feedback",
        label: "With helpful votes",
        note: "Accordion that asks “Was this helpful?” under each answer. The votes show which answers to rewrite.",
      },
      {
        id: "split",
        label: "Split with contact",
        note: "Heading, a line of reassurance and a contact button on the left; questions on the right. The way out is always in view.",
      },
      {
        id: "numbered",
        label: "Numbered list",
        note: "Large numerals and question headings, answers open in place. Editorial; suits a short, ordered list.",
      },
      {
        id: "chat",
        label: "Chat",
        note: "Suggested questions as chips; each one asked adds the exchange as chat bubbles. Friendly, and only shows what's asked.",
      },
      {
        id: "expandall",
        label: "Expand all",
        note: "Several answers open at once, with an Expand all / Collapse all switch and a count. For readers who compare answers or search the page.",
      },
      {
        id: "popular",
        label: "Most read",
        note: "The three most-read questions as cards with their read counts, the rest as links. Leads with what most people need.",
      },
      {
        id: "plans",
        label: "Answers by plan",
        note: "A plan switch rewrites every answer for that plan. One list instead of a question per plan.",
      },
      {
        id: "permalinks",
        label: "With permalinks",
        note: "Every question has a copy-link button, so support can send the exact answer. All answers stay open for search.",
      },
      {
        id: "ask",
        label: "Ask a question",
        note: "Accordion beside a form to send a new question, naming who answers and how fast. Catches what the list misses.",
      },
      {
        id: "glossary",
        label: "Glossary",
        note: "Product terms with short definitions, filtered by first letter. For products with their own vocabulary.",
      },
      {
        id: "native",
        label: "Native details",
        note: "Built on <details name>: opening one closes the others, with no script at all. Works before anything loads.",
      },
      {
        id: "nested",
        label: "Nested topics",
        note: "Topics with an icon and question count open into their own question list. Two short levels instead of one long one.",
      },
    ],
  },
  cta: {
    label: "Final CTA",
    variants: [
      {
        id: "banner",
        label: "Accent banner",
        note: "The one place saturated colour fills a section.",
      },
      { id: "split", label: "Split with form", note: "Captures email inline." },
      {
        id: "gradient",
        label: "Animated gradient",
        note: "Final CTA on a moving accent gradient. Expressive: once per page.",
      },
      {
        id: "newsletter",
        label: "Newsletter card",
        note: "Compact email capture for content-led pages that ask for less than a trial.",
      },
      {
        id: "image",
        label: "CTA + product shot",
        note: "Copy beside real product UI bleeding off the edge (Baymard: real UI draws users in).",
      },
      {
        id: "marquee",
        label: "Scrolling marquee",
        note: "Huge scrolling band of reassurance phrases above one button. Loud; expressive pages only.",
      },
      {
        id: "calculator",
        label: "Savings calculator",
        note: "A team-size slider turns into hours saved a month, beside the button. The visitor works out the value themselves; state the estimate's basis.",
      },
      {
        id: "countdown",
        label: "Countdown offer",
        note: "A ticking days–hours–minutes timer on a time-boxed discount. Only for a real deadline; a fake one costs trust.",
      },
      {
        id: "checklist",
        label: "Trial checklist",
        note: "What the trial includes as a checklist beside the button, with what happens when it ends. Answers “what's the catch?” first.",
      },
      {
        id: "dual",
        label: "Two paths",
        note: "Self-serve and sales-led side by side as equal cards. Lets each buyer pick their own route instead of one button for all.",
      },
      {
        id: "video",
        label: "Video tour",
        note: "A two-minute tour poster with a play button beside the trial CTA. For visitors who want to see it before signing up.",
      },
      {
        id: "terminal",
        label: "Install command",
        note: "The one command to start, with a copy button. Developer products: the CTA is the first step itself.",
      },
      {
        id: "avatars",
        label: "Join the crowd",
        note: "Stacked customer initials and a count above an email field. Social proof right at the decision point.",
      },
      {
        id: "steps",
        label: "Three steps",
        note: "How to start in three numbered steps, with the button labelled for step one. Makes the effort look small and concrete.",
      },
      {
        id: "plans",
        label: "Plan picker",
        note: "A plan switch updates the price and the button's words. One CTA that fits Free, Pro and Business.",
      },
      {
        id: "persona",
        label: "Pick your role",
        note: "“Which describes you?” chips rewrite the headline and button. Speaks to each reader without four sections.",
      },
      {
        id: "dismissible",
        label: "Dismissible bar",
        note: "A slim announcement bar for a new feature, with a close button. Light touch; respect the dismissal.",
      },
      {
        id: "quote",
        label: "Quote and CTA",
        note: "A customer's result in large type beside a small card offering the same. The quote does the persuading.",
      },
      {
        id: "stats",
        label: "Stats and CTA",
        note: "The case in three numbers, then one button. For skimmers who scrolled to the bottom.",
      },
      {
        id: "booking",
        label: "Book a slot",
        note: "Day chips and time slots inline; the button names the chosen time. Removes the calendar round-trip for sales demos.",
      },
    ],
  },
  integrations: {
    label: "Integrations",
    variants: [
      {
        id: "grid",
        label: "App tile grid",
        note: "Each app gets a name and one line; easy to scan. Best with 8 or fewer.",
      },
      {
        id: "marquee",
        label: "Scrolling app rows",
        note: "Two rows of icons scroll past a heading. Suggests a big catalogue; decoration more than reference.",
      },
      {
        id: "hub",
        label: "Hub and spokes",
        note: "Your product at the centre of the stack. Up to about 8 apps.",
      },
      {
        id: "tabs",
        label: "Filter by category",
        note: "Category tabs filter the tiles. Worth it once the list is long.",
      },
      {
        id: "split",
        label: "Copy + icon cloud",
        note: "Short pitch and a link to the full directory beside an icon cloud.",
      },
      {
        id: "cards",
        label: "Connect cards",
        note: "Cards with a Connect button, like the in-app setup screen. Takes the most space.",
      },
      {
        id: "directory",
        label: "Searchable directory",
        note: "Search plus category checkboxes and install counts, as on the Apollo and Mixpanel marketplaces. For catalogues past a dozen apps.",
      },
      {
        id: "showcase",
        label: "List + live preview",
        note: "Pick an app, see the message Acme posts there, like Dovetail's integrations section. Shows the outcome, not the logo.",
      },
      {
        id: "featured",
        label: "Flagship + the rest",
        note: "One integration told in depth with a working slash command, two small cards for Hooks and the API, as Linear does with Slack.",
      },
      {
        id: "usecase",
        label: "By team",
        note: "Pick a team and its apps light up while the rest dim, after Intercom's per-team app links. Keeps the whole catalogue in view.",
      },
      {
        id: "recipes",
        label: "Rule builder",
        note: "When X, then Y, picked from two menus, in the style of Zapier templates. Sells what the integration does, in a sentence.",
      },
      {
        id: "flow",
        label: "Sources and destinations",
        note: "Data comes in on the left and goes out on the right, as on Customer.io and Segment. Toggle each side to see the count change.",
      },
      {
        id: "api",
        label: "API snippet",
        note: "Pitch beside a tabbed code sample with Copy, as on Stripe and ClickUp. For buyers whose tool is not on the list.",
      },
      {
        id: "request",
        label: "Search or request",
        note: "Search the catalogue; a miss turns into a Request button. Turns a dead end into a lead, as Notion and Raycast do.",
      },
      {
        id: "stack",
        label: "Build your stack",
        note: "Pick the apps you use and a side card totals setup time. Makes the setup cost concrete before sign-up.",
      },
      {
        id: "status",
        label: "Connected apps",
        note: "The in-app settings list: sync status, account and a switch per app, like Attio and Slack settings. For product tours and docs.",
      },
      {
        id: "matrix",
        label: "Capability matrix",
        note: "Apps by feature (two-way sync, real-time) with chips that filter to what you need. Answers the depth question a logo grid hides.",
      },
      {
        id: "wizard",
        label: "Connect wizard",
        note: "Choose, allow, done: the OAuth consent flow in miniature, with the scopes listed. Shows how little setup takes.",
      },
      {
        id: "bento",
        label: "Bento tiles",
        note: "A big hub tile with the logos, a webhook tile with Copy and a security tile, after Attio's tech-stack bento. Covers three objections at once.",
      },
      {
        id: "spotlight",
        label: "One at a time",
        note: "One integration per slide with how it works and a customer quote; arrows and dots move on. Depth over breadth.",
      },
    ],
  },
  process: {
    label: "Process",
    variants: [
      {
        id: "steps",
        label: "Numbered steps",
        note: "Steps in a row joined by a line. Quick to scan.",
      },
      {
        id: "timeline",
        label: "Vertical timeline",
        note: "Phase labels (Day 1, Week 1…) per step, revealed on scroll. When timing matters.",
      },
      {
        id: "slider",
        label: "One step at a time",
        note: "Step N of 4 with a progress bar. Focus on one step; hides the rest.",
      },
      {
        id: "cards",
        label: "Step cards",
        note: "Numbered cards with icons. More visual weight than the row.",
      },
      {
        id: "split",
        label: "Sticky heading",
        note: "Heading and button stay put while steps scroll. Longer step descriptions.",
      },
      {
        id: "accordion",
        label: "Expandable steps",
        note: "Compact rows, one open at a time; details hidden until clicked.",
      },
      {
        id: "zigzag",
        label: "Alternating blocks",
        note: "Steps alternate sides with a large visual each. Tells a story; long.",
      },
      {
        id: "bignum",
        label: "Big numerals",
        note: "Ruled rows with an oversized 01–04 that takes the accent on hover, in the editorial style of agency sites like Trawelt. The number is the visual.",
      },
      {
        id: "stacked",
        label: "Stacking cards",
        note: "Each step card sticks and the next slides over it as you scroll, as on Kalstore. Pure CSS sticky; the heading stays beside it.",
      },
      {
        id: "dates",
        label: "Plan from a date",
        note: "Asana's templates schedule every task from one start or due date; here, pick either and each step gets real weekdays, with a warning when a deadline is too close.",
      },
      {
        id: "duration",
        label: "Time per step",
        note: "Minutes per step and a total in the heading; ticking what doesn't apply takes it off. Answers 'how long will this take?' honestly.",
      },
      {
        id: "media",
        label: "Steps with a preview",
        note: "Vertical step tabs beside a product preview that changes with them, as on Function's how-it-works. Arrow keys move between steps.",
      },
      {
        id: "roles",
        label: "Who does what",
        note: "Each step split into your part and ours, with a switch to show only yours. For services where effort is the worry.",
      },
      {
        id: "cycle",
        label: "Loop",
        note: "Four stages around a repeat icon; pick one to read it. For work that never ends, like Flora's ideate, iterate, scale.",
      },
      {
        id: "gantt",
        label: "Week chart",
        note: "Phases as overlapping bars across eight weeks; click one for its deliverables. Shows parallel work a numbered list hides.",
      },
      {
        id: "compare",
        label: "Old way vs new",
        note: "A switch between six steps today and three with the product. Makes the saving countable.",
      },
      {
        id: "chat",
        label: "As a conversation",
        note: "The process as the questions buyers ask, revealed two at a time in chat bubbles. Reads like support, not a brochure.",
      },
      {
        id: "minimal",
        label: "Bracketed columns",
        note: "Four ruled columns with [1]–[4] in mono and an uppercase title, as on Clay and Beside. Quietest option; sits under a busy hero.",
      },
      {
        id: "tracker",
        label: "Order tracker",
        note: "A status bar with times per stage and a button to advance it, like a delivery tracker. For processes the customer waits on.",
      },
      {
        id: "paths",
        label: "Pick your path",
        note: "Choose new or switching and the steps change to match. One section, two audiences, no irrelevant steps.",
      },
    ],
  },
  team: {
    label: "Team",
    variants: [
      {
        id: "grid",
        label: "Avatar grid",
        note: "Name and role per person; 4 across, up to about 8 people.",
      },
      {
        id: "founder",
        label: "Founder letter",
        note: "Portrait beside a signed letter. Trust and voice for small companies.",
      },
      {
        id: "values",
        label: "Company values",
        note: "Value cards with icons: culture rather than headcount.",
      },
      {
        id: "flip",
        label: "Hover bio cards",
        note: "Bio slides up on hover or focus. Personality without length; hidden until touched.",
      },
      {
        id: "carousel",
        label: "People carousel",
        note: "Swipeable row of people; those past the edge are easy to miss.",
      },
      {
        id: "stats",
        label: "Team + stats",
        note: "Group photo, headcount strip and open roles. Careers pages.",
      },
      {
        id: "compact",
        label: "Directory",
        note: "Dense rows for large teams where cards get too long.",
      },
      {
        id: "departments",
        label: "By department",
        note: "Department chips with head counts filter the people grid. Shows how the company is shaped, not just who's in it.",
      },
      {
        id: "bio",
        label: "Bio panel",
        note: "A list of names beside one large profile with photo and bio. Depth for each person without a page per person.",
      },
      {
        id: "locations",
        label: "By location",
        note: "People grouped by region with their city. Shows a remote team's spread and the hours they overlap.",
      },
      {
        id: "hiring",
        label: "With a hiring card",
        note: "The team grid ends in a dashed “This could be you” card linking to open roles. Turns the team page into a recruiting page.",
      },
      {
        id: "advisors",
        label: "Advisors",
        note: "Named advisors with where they're from and what they help with. Borrowed credibility for an early-stage team.",
      },
      {
        id: "org",
        label: "Org chart",
        note: "Founders above, team leads below, joined by a rule. Who leads what at a glance; keep it to two levels.",
      },
      {
        id: "why",
        label: "Why I joined",
        note: "Tabs per person, each with one line on why they joined. Culture in their words, not a values list.",
      },
      {
        id: "directory",
        label: "Searchable directory",
        note: "A compact list with search across name, role and city, plus a count. For teams too big to browse.",
      },
      {
        id: "photos",
        label: "Photo hover",
        note: "Greyscale portraits turn to colour on hover with contact links. Uniform until you look closer.",
      },
      {
        id: "leaders",
        label: "Leaders first",
        note: "Founders large with photo and bio, everyone else in a compact row below. Hierarchy without an org chart.",
      },
      {
        id: "rituals",
        label: "Team rituals",
        note: "The team's week as four rituals beside a headcount. Tells candidates and customers how decisions get made.",
      },
      {
        id: "contact",
        label: "Your contact",
        note: "One named person, their hours and reply time, with message and call buttons. A face to talk to, not a form.",
      },
      {
        id: "groups",
        label: "Team groups",
        note: "Each team as stacked avatars that open into its members. The whole company in one compact grid.",
      },
    ],
  },
  cases: {
    label: "Case studies",
    variants: [
      {
        id: "cards",
        label: "Story cards",
        note: "Company, headline result, summary, link. The default proof block.",
      },
      {
        id: "featured",
        label: "Featured story",
        note: "Strongest result large, two small links beside it.",
      },
      {
        id: "filter",
        label: "Filter by industry",
        note: "Chips filter stories so visitors find one like theirs. Once there are enough.",
      },
      {
        id: "metrics",
        label: "Results by company",
        note: "Rows of three result numbers each: show the number, no story.",
      },
      {
        id: "slider",
        label: "Story slider",
        note: "One story at a time with arrows and dots; others behind clicks.",
      },
      {
        id: "before-after",
        label: "Challenge, solution, result",
        note: "Three-column problem, approach, result story. Service pages.",
      },
      {
        id: "logos",
        label: "Logo picker",
        note: "Click a company tile to read its story below. Many customers in little space.",
      },
      {
        id: "directory",
        label: "Story directory",
        note: "Search plus industry chips over a dense bordered index with a live count, as on Retool's customer page. For a library of dozens.",
      },
      {
        id: "multi-filter",
        label: "Filter bar + load more",
        note: "Industry, size and region dropdowns, Clear all, and Load more with a running count, like Zendesk's story library. When visitors filter on several things at once.",
      },
      {
        id: "bento",
        label: "Metric bento",
        note: "One accent tile leads with the before/after number; smaller logo tiles fill the grid, as on Mintlify's customer page.",
      },
      {
        id: "photo-overlay",
        label: "Photo stories",
        note: "Team photos with the company and headline laid over them, one tall and two short, like Attio's customers page. People sell a story better than logos.",
      },
      {
        id: "quote-stats",
        label: "Quote with stats",
        note: "Alternating rows pairing a named quote with two result numbers, as Customer.io does. Voice and proof in the same glance.",
      },
      {
        id: "video",
        label: "Video story",
        note: "A recorded customer story with clickable chapters and a progress bar, as on Zendesk's story pages. Chapters let busy buyers skip to the part they care about.",
      },
      {
        id: "calculator",
        label: "Results calculator",
        note: "A team-size slider projects hours and money saved from the stories' averages. Turns other people's results into the visitor's own number.",
      },
      {
        id: "timeline",
        label: "Rollout timeline",
        note: "Steps from pilot to full rollout on a filling rail, one panel per step, arrow keys to move. Answers how long the switch will take.",
      },
      {
        id: "impact",
        label: "Before / after bars",
        note: "One number per company as bars that animate between Before and After. The change itself is the proof.",
      },
      {
        id: "accordion",
        label: "Expanding stories",
        note: "Each row opens into challenge, solution and results, and rows stay open so the one you click never moves. Many full stories without leaving the page.",
      },
      {
        id: "carousel",
        label: "Story carousel",
        note: "A scroll-snap row of story cards with a peek of the next and arrow buttons. Many stories in one band; swipe on phones.",
      },
      {
        id: "aggregate",
        label: "Totals first",
        note: "Customer-wide totals in big numbers, then three single-stat stories. Leads with scale when no one story is big enough alone.",
      },
      {
        id: "gated",
        label: "Gated case study",
        note: "The full story as a PDF behind a validated work-email field, as B2B sites like Gong do. Trades depth for a lead.",
      },
    ],
  },
  blog: {
    label: "Blog",
    variants: [
      {
        id: "grid",
        label: "Post cards",
        note: "Cover, category, title, excerpt, byline: the standard.",
      },
      {
        id: "featured",
        label: "Featured + list",
        note: "One lead post and three smaller ones.",
      },
      {
        id: "list",
        label: "Text rows",
        note: "Dense, scannable rows without covers. Frequent publishers.",
      },
      {
        id: "magazine",
        label: "Editorial mosaic",
        note: "Asymmetric grid with an editorial voice; heavier to scan.",
      },
      {
        id: "categories",
        label: "Topic filter",
        note: "Chips filter posts with a live count. Keep to 4–6 topics.",
      },
      {
        id: "carousel",
        label: "Post carousel",
        note: "Swipeable row with a peek of the next card. At most 5 frames, never auto-advance.",
      },
      {
        id: "minimal",
        label: "Latest links",
        note: "Three title links and View all: shows the blog is active.",
      },
      {
        id: "search",
        label: "Search",
        note: "A search field over every post with a live result count and a hint when nothing matches. For blogs past a few dozen posts.",
      },
      {
        id: "loadmore",
        label: "Load more",
        note: "Three posts at a time with a Load more button and a running count. Keeps the page short without hiding the archive.",
      },
      {
        id: "bookmarks",
        label: "Reading list",
        note: "A bookmark on each post and a Saved filter with its count. Lets readers come back to what they meant to read.",
      },
      {
        id: "archive",
        label: "Monthly archive",
        note: "Posts grouped by month, each month folding open. A calm way to browse years of writing.",
      },
      {
        id: "sidebar",
        label: "With sidebar",
        note: "Latest posts beside a Most read list and topic tags. The classic blog layout; the sidebar is for second choices.",
      },
      {
        id: "overlay",
        label: "Overlay hero",
        note: "One large post with its title over the photo, four small ones beside it. Gives the lead story the room it needs.",
      },
      {
        id: "authors",
        label: "By author",
        note: "Author chips with initials filter the posts. Suits blogs where people follow particular writers.",
      },
      {
        id: "sort",
        label: "Sort",
        note: "A compact list you can sort newest first or quickest read first. Respects the reader's time.",
      },
      {
        id: "series",
        label: "Series",
        note: "A multi-part series with progress, ticks on parts read and a Continue button. Brings readers back for the next part.",
      },
      {
        id: "horizontal",
        label: "Horizontal cards",
        note: "Thumbnail left, title and meta right, two columns. Denser than image-on-top cards with the photo still doing work.",
      },
      {
        id: "index",
        label: "Typographic index",
        note: "Titles set large with category and read time at the edge, no images. Editorial; let the headlines sell.",
      },
      {
        id: "inline",
        label: "Inline subscribe card",
        note: "A subscribe card sits in the post grid as one of the cards. Asks at the moment the reader is browsing.",
      },
      {
        id: "tags",
        label: "Tag filter",
        note: "Multi-select tags show posts with any of them, with a Clear link. Finer than categories for cross-cutting topics.",
      },
    ],
  },
  contact: {
    label: "Contact",
    variants: [
      {
        id: "form",
        label: "Contact form",
        note: "Name, email, topic, message; confirms inline.",
      },
      {
        id: "split",
        label: "Details + form",
        note: "Email, phone and address beside a short form, for people who won't fill one in.",
      },
      {
        id: "booking",
        label: "Time slot picker",
        note: "Day and slot picker instead of email back-and-forth. Demos and appointments.",
      },
      {
        id: "cards",
        label: "Channel cards",
        note: "Sales, Support, Press: routes people before they write.",
      },
      {
        id: "map",
        label: "Map + office card",
        note: "For businesses people visit in person.",
      },
      {
        id: "locations",
        label: "Office tabs",
        note: "Several offices with hours in one panel.",
      },
      {
        id: "minimal",
        label: "Big email link",
        note: "One large email link. Agencies and freelancers.",
      },
      {
        id: "wizard",
        label: "Step by step",
        note: "Topic first, then name and message, then a confirmation, with a progress bar. One small question at a time.",
      },
      {
        id: "router",
        label: "Router",
        note: "“What do you need?” options route to the right team, showing who answers, how fast and the next step.",
      },
      {
        id: "chat",
        label: "Chat",
        note: "A support chat window with a named person and their reply time; sending adds the exchange. Feels like a conversation, not a ticket.",
      },
      {
        id: "validate",
        label: "With validation",
        note: "Errors appear after the first submit, then update as you type, each tied to its field. Says how to fix, not just what's wrong.",
      },
      {
        id: "callback",
        label: "Request a callback",
        note: "A phone number and a preferred time window, confirmed in plain words. For buyers who'd rather talk than type.",
      },
      {
        id: "deflect",
        label: "Help first",
        note: "As you describe the problem, matching help articles appear above the send button. Answers many questions before they become tickets.",
      },
      {
        id: "response",
        label: "Response times",
        note: "Each channel with its hours and median reply time. Sets expectations and lets people pick the fastest route.",
      },
      {
        id: "upload",
        label: "With attachments",
        note: "A problem report with a drop zone for screenshots or logs, listed with sizes and remove buttons.",
      },
      {
        id: "community",
        label: "Community links",
        note: "Forum, chat, code and office hours as linked cards. Often faster than support, and the answer helps others.",
      },
      {
        id: "sales",
        label: "Sales form",
        note: "Team size decides the questions: larger teams are asked about SSO and procurement, and get an account executive.",
      },
      {
        id: "copy",
        label: "Copy details",
        note: "Email, phone and address each with a copy button. For people who'll contact you from another app.",
      },
      {
        id: "feedback",
        label: "Feedback",
        note: "Four faces to rate, then a note whose prompt changes with the rating. Quick to answer, useful to read.",
      },
      {
        id: "mailto",
        label: "Big email",
        note: "The address set huge as a mailto link with one line of reassurance. For studios and small teams.",
      },
    ],
  },
  comparison: {
    label: "Comparison",
    variants: [
      {
        id: "table",
        label: "Feature table",
        note: "Rows × you and two rivals, your column tinted. The most scannable comparison.",
      },
      {
        id: "two-column",
        label: "Old way vs new",
        note: "Muted old-way list beside your list. Persuasive without naming a rival.",
      },
      {
        id: "switcher",
        label: "Competitor tabs",
        note: "One comparison per rival behind tabs: visitors see the tool they use now.",
      },
      {
        id: "cards",
        label: "Side-by-side cards",
        note: "Your card raised and accented between muted rivals (Von Restorff). Fewer rows than a table.",
      },
      {
        id: "slider",
        label: "Before / after slider",
        note: "Drag to reveal the tidy after over the cluttered before. Impression, not facts.",
      },
      {
        id: "scorecard",
        label: "Rating scorecard",
        note: "Bars per criterion against the category average. Only as credible as its source.",
      },
      {
        id: "migration",
        label: "Switching guide",
        note: "What carries over, import steps and a CTA: answers switching cost.",
      },
      {
        id: "diff",
        label: "Differences only",
        note: "A feature table with a switch that hides rows where everyone matches. Gets straight to what sets you apart.",
      },
      {
        id: "cost",
        label: "Real yearly cost",
        note: "Team size sets seats; each rival's add-ons are counted in, with the saving below. Compares like with like, with sources.",
      },
      {
        id: "grouped",
        label: "Grouped table",
        note: "Feature rows in collapsible categories with counts. Long comparisons stay scannable.",
      },
      {
        id: "pick",
        label: "Pick any two",
        note: "Two selects choose which products to put side by side. Lets each visitor compare against the tool they actually use.",
      },
      {
        id: "myths",
        label: "Myths and facts",
        note: "Common objections as quotes, each revealing the facts on request. Meets the doubt head-on.",
      },
      {
        id: "setup",
        label: "Setup race",
        note: "Bars race from sign-up to first booking for each tool, with the source. Time to value, made visible.",
      },
      {
        id: "footnotes",
        label: "With footnotes",
        note: "Table cells carry a * that reveals the fine print below. Honest about the partials without cluttering the grid.",
      },
      {
        id: "verdict",
        label: "Honest verdict",
        note: "“Choose X if…” for each product, including the rivals. Candour earns more trust than another checkmark.",
      },
      {
        id: "stacked",
        label: "Stacked for phones",
        note: "Each feature folds open to show every product's answer. A comparison that works at 390 px.",
      },
      {
        id: "bars",
        label: "Rating bars",
        note: "Review scores per criterion as grouped bars with a legend and the source date.",
      },
      {
        id: "quiz",
        label: "Fit quiz",
        note: "Three yes/no questions recommend a product, sometimes a rival. Helps undecided visitors choose.",
      },
      {
        id: "hidden",
        label: "Hidden costs",
        note: "The add-ons and one-off fees each rival charges, beside “Included”. Shows the price a buyer will actually pay.",
      },
      {
        id: "switchers",
        label: "Switcher quotes",
        note: "Quotes from people who moved, filtered by where they came from. Proof from someone in the visitor's shoes.",
      },
    ],
  },
  newsletter: {
    label: "Newsletter",
    variants: [
      {
        id: "inline",
        label: "Inline signup",
        note: "Heading, one field, one button, inline confirmation. Works anywhere.",
      },
      {
        id: "ebook",
        label: "Lead magnet",
        note: "Book cover, what's inside, form. Trades an email for a real asset.",
      },
      {
        id: "banner",
        label: "Slim banner",
        note: "Accent strip with a field between sections; easy to scroll past.",
      },
      {
        id: "card",
        label: "Social-proof card",
        note: "Avatar stack and reader count beside the form.",
      },
      {
        id: "split",
        label: "Issue preview",
        note: "A mock issue beside the form: shows exactly what subscribers get.",
      },
      {
        id: "topics",
        label: "Topic preferences",
        note: "Pick topics, then subscribe. Sets expectations; one more decision.",
      },
      {
        id: "popup",
        label: "Modal offer",
        note: "Modal over a dimmed page. Keep modals for justified interruptions.",
      },
      {
        id: "frequency",
        label: "Pick a frequency",
        note: "Daily, weekly or monthly, each saying what you'll get; the button names your choice. Fewer unsubscribes from people who wanted less.",
      },
      {
        id: "archive",
        label: "Past issues",
        note: "Recent issues listed beside the form with the reader count. Lets people judge the writing before they hand over an email.",
      },
      {
        id: "preview",
        label: "Email preview",
        note: "A mock of the actual email beside the signup. Shows exactly what will land in the inbox.",
      },
      {
        id: "confirm",
        label: "Confirm your inbox",
        note: "After signing up: check your inbox, a resend button with a cooldown, and a way to fix a typo. Double opt-in done kindly.",
      },
      {
        id: "validate",
        label: "With validation",
        note: "One field whose error appears on submit and clears as you type, linked to the input. Catches typos before they bounce.",
      },
      {
        id: "author",
        label: "From the author",
        note: "A photo, a first-person note and a signature above the form. People subscribe to a person more readily than to a brand.",
      },
      {
        id: "referral",
        label: "Referral rewards",
        note: "A progress bar toward three rewards that unlock as friends subscribe. Turns readers into the growth channel.",
      },
      {
        id: "sample",
        label: "Sample issue",
        note: "A real issue readable in place, then the signup. Proof of quality beats a promise of it.",
      },
      {
        id: "format",
        label: "Email or RSS",
        note: "A switch between an email form and a copyable feed link. Respects readers who don't want more email.",
      },
      {
        id: "dark",
        label: "Dark band",
        note: "A bold inverted band with a large headline and the reader count. Stands out at the end of a long light page.",
      },
      {
        id: "underline",
        label: "Underline input",
        note: "The email field sits inside a sentence as an underlined blank. Feels like a request, not a form.",
      },
      {
        id: "bar",
        label: "Slim bar",
        note: "A one-line bar with an inline form and a dismiss button, for the end of an article.",
      },
      {
        id: "weekday",
        label: "Delivery day",
        note: "Seven day buttons choose when the digest lands; the button repeats the day. A small choice that raises open rates.",
      },
    ],
  },
  banner: {
    label: "Banner",
    variants: [
      {
        id: "strip",
        label: "Announcement strip",
        note: "One thin bar with a badge and link. One at a time: stacked banners mark low scorers.",
      },
      {
        id: "promo",
        label: "Promo code",
        note: "Accent panel with a copyable code, for a time-boxed offer.",
      },
      {
        id: "countdown",
        label: "Event countdown",
        note: "Days/hours/minutes to a real deadline. Fake scarcity timers are a dark pattern.",
      },
      {
        id: "ticker",
        label: "News ticker",
        note: "Scrolling announcements in one row; moving text is easy to ignore.",
      },
      {
        id: "dismissible",
        label: "Dismissible notice",
        note: "Card notice users can clear once read.",
      },
      {
        id: "split",
        label: "Event card",
        note: "Photo plus date, time, speakers and register button for one event.",
      },
      {
        id: "cookie",
        label: "Cookie consent",
        note: "Accept all, necessary only and customise, with equal weight and a way to change it later. Refusing is as easy as accepting.",
      },
      {
        id: "status",
        label: "Service status",
        note: "One bar whose colour and words follow the state: operational, degraded or outage, with a link to details. Say what's affected and that data is safe.",
      },
      {
        id: "maintenance",
        label: "Scheduled maintenance",
        note: "When, how long and what's affected, with an add-to-calendar button. Warn ahead so nobody's surprised.",
      },
      {
        id: "locale",
        label: "Region switch",
        note: "Offers the site in the visitor's language and currency, with a clear way to stay. Ask once; remember the answer.",
      },
      {
        id: "app",
        label: "App smart banner",
        note: "A compact bar with the app icon, rating and an Open button, dismissible. For products that work better in the app.",
      },
      {
        id: "trial",
        label: "Trial days left",
        note: "Days remaining with a progress bar and upgrade buttons, saying the data stays. Urgency without a threat.",
      },
      {
        id: "update",
        label: "Update available",
        note: "A floating notice that a new version is ready, with a Refresh button. For web apps that ship often.",
      },
      {
        id: "beta",
        label: "Beta opt-in",
        note: "A switch to try a new feature in place, with a feedback link once on. Easy in, easy out.",
      },
      {
        id: "rotating",
        label: "Rotating announcements",
        note: "Several announcements in one bar, stepped with arrows and a count. Keeps one slot for many messages, under the visitor's control.",
      },
      {
        id: "shipping",
        label: "Free-shipping progress",
        note: "How far from free shipping, a bar that fills, and a one-tap add-on to get there. Raises order value honestly.",
      },
      {
        id: "survey",
        label: "One-question survey",
        note: "A 0–10 scale inline, then a thank-you that fits the score. One tap to answer, so people do.",
      },
      {
        id: "live",
        label: "Live now",
        note: "A pulsing Live label, what's on and how many are watching, with Join. For events happening right now.",
      },
      {
        id: "offline",
        label: "Offline notice",
        note: "Follows the browser's connection: offline says changes are kept and will sync. Includes a button to try it.",
      },
      {
        id: "stacked",
        label: "Stacked notices",
        note: "Several account notices, each with its action and its own dismiss, and a count. Better than one banner shouting over another.",
      },
    ],
  },
  portfolio: {
    label: "Portfolio",
    variants: [
      {
        id: "grid",
        label: "Project grid",
        note: "Photo, project, client, tags in 3 columns: the scannable default.",
      },
      {
        id: "masonry",
        label: "Masonry gallery",
        note: "Mixed-height photos with hover titles. Image-led work; no outcome data for masonry.",
      },
      {
        id: "filter",
        label: "Filterable work",
        note: "Discipline chips filter the grid. Keep categories few (Hick's Law).",
      },
      {
        id: "lightbox",
        label: "Lightbox",
        note: "Thumbs open a large view with prev/next, without leaving the page.",
      },
      {
        id: "showcase",
        label: "Featured project",
        note: "Strongest project large; thumbs swap it in.",
      },
      {
        id: "before-after",
        label: "Before / after",
        note: "Drag between two versions. Redesign and retouch work.",
      },
      {
        id: "list",
        label: "Editorial index",
        note: "Year, project, client rows with a hover preview. Large archives.",
      },
      {
        id: "numbered",
        label: "Numbered tiles",
        note: "Big numbered photo tiles with the project's headline number in the corner, as on Cloudstudio. Leads with an outcome, not just a picture.",
      },
      {
        id: "split",
        label: "Split case cards",
        note: "Stacked cards: year, title, line, tags and a Case study link beside a wide screenshot, as metic. does. One project per row reads like a short pitch.",
      },
      {
        id: "filmstrip",
        label: "Project filmstrips",
        note: "One row per project with its tagline, feeling and industry over a scrollable strip of frames, as TinyWins does. Shows the breadth of a system, not one hero shot.",
      },
      {
        id: "industry",
        label: "Industry index",
        note: "A plain text list of industries filters an uneven two-column grid, as MOUTHWASH Studio does. Quieter than chips for image-led work.",
      },
      {
        id: "carousel",
        label: "Work carousel",
        note: "A point of view first, then a scroll-snap row of projects with arrows, as Wild does. Many projects in one band.",
      },
      {
        id: "canvas",
        label: "Pannable work canvas",
        note: "Projects scattered on a board you drag around, the infinite-canvas portfolio from Framer templates and Codrops demos; arrow keys pan, Tab finds each tile, Re-centre brings you home.",
      },
      {
        id: "case-study",
        label: "Case study page",
        note: "Hero shot, a role/timeline/team column, brief, approach and outcome numbers. The shape of a full project page.",
      },
      {
        id: "freelancer",
        label: "Freelancer intro",
        note: "Initials, an availability badge, a one-line pitch, copy-email and three recent projects. For a person, not a studio.",
      },
      {
        id: "table",
        label: "Sortable archive",
        note: "Every project as a table; click a header to sort by year, client, discipline or length. For long archives and hiring managers.",
      },
      {
        id: "density",
        label: "Grid density",
        note: "A 2/3/4 column switch, like Behance and Dribbble's view sizes, with captions dropping at the densest. Browse fast or look close.",
      },
      {
        id: "device",
        label: "Device preview",
        note: "Switch a project between a browser frame and a phone frame. Shows responsive work on the screen it was made for.",
      },
      {
        id: "awards",
        label: "Awards list",
        note: "Year, award, jury and project in rows, filterable by year. Recognition as proof, kept to one quiet list.",
      },
      {
        id: "process",
        label: "Process tabs",
        note: "Four steps as tabs with arrow keys, each with its weeks, text and a picture. Answers how working together will go.",
      },
    ],
  },
  auth: {
    label: "Sign in / up",
    variants: [
      {
        id: "centered",
        label: "Centered sign-in",
        note: "One column, one primary action, SSO and email link below a divider.",
      },
      {
        id: "split",
        label: "Split brand panel",
        note: "Form beside a brand photo and testimonial; panel hides on narrow screens.",
      },
      {
        id: "magic",
        label: "Magic link",
        note: "Email only, then check your inbox. No password to forget.",
      },
      {
        id: "signup",
        label: "Sign-up + strength",
        note: "Live password strength; create disabled until Fair.",
      },
      {
        id: "steps",
        label: "Multi-step sign-up",
        note: "Account, workspace, invite. A 12-field form reads better as 3 groups of 4.",
      },
      {
        id: "otp",
        label: "Verification code",
        note: "Six digit boxes; verify enables when all are filled.",
      },
      {
        id: "card",
        label: "Compact card",
        note: "Small card with remember me and forgot link, for low-emphasis sign-ins.",
      },
      {
        id: "passkey",
        label: "Passkey first",
        note: "One button asks the device for a passkey, with a password as the quiet fallback. Nothing to type or phish (Linear, Nike, Indeed).",
      },
      {
        id: "identifier",
        label: "Identifier first",
        note: "Email first, then the form routes: a company domain goes to its SSO provider, anyone else gets a password. One field until the system knows who you are (Google, Plain, Slack).",
      },
      {
        id: "lastused",
        label: "Last used",
        note: "The provider you used last leads as the primary button with a Last used tag; the others follow in a fixed order. Ends the which-did-I-use guess (Linear, Plain).",
      },
      {
        id: "methods",
        label: "Second-factor methods",
        note: "Authenticator, text or backup code switch one field's rules and hint, with Trust this device. A way out when the phone isn't at hand (GitHub, Google).",
      },
      {
        id: "reset",
        label: "Password reset",
        note: "Email, check your inbox, then a new password with rules that tick as you type and a show toggle. The whole recovery path in one card (Atlassian, Air).",
      },
      {
        id: "modal",
        label: "Sign-in dialog",
        note: "A gated article opens a native dialog to sign in and continue in place. Keeps the reader on the page they came for (Medium, Substack).",
      },
      {
        id: "accounts",
        label: "Account chooser",
        note: "Saved accounts as one-tap rows, with remove mode and Use another account. Faster than typing an email for people with several (Google, Microsoft).",
      },
      {
        id: "invite",
        label: "Accept invite",
        note: "Who invited you and to what, the email locked to the invite, then name and password to join or a quiet decline. Context before the form (Notion, Figma).",
      },
      {
        id: "phone",
        label: "Phone number",
        note: "Country picker sets the dial code and number length, then a 6-digit code with a resend timer. For apps where the phone is the account (WhatsApp, Uber).",
      },
      {
        id: "qr",
        label: "QR sign-in",
        note: "Scan with the app you're already signed into; the code counts down and offers a fresh one when it expires. No typing on a shared screen (WhatsApp Web, Discord).",
      },
      {
        id: "errors",
        label: "Wrong password, lockout",
        note: "Wrong passwords count down to a short lockout with a timer and reset link, and Caps Lock is flagged. Errors that tell you what to do next (GitHub, banks).",
      },
      {
        id: "tabs",
        label: "Sign in / sign up tabs",
        note: "One card, two tabs: switching adds the name field and changes the button. Both paths in one place for shops and marketplaces (Etsy, Booking).",
      },
      {
        id: "consent",
        label: "OAuth consent",
        note: "An app asks for access: who it is, which account, required scopes locked and optional ones untickable, then Allow or Cancel. Permission you can read (GitHub, Google).",
      },
    ],
  },
  settings: {
    label: "Settings",
    variants: [
      {
        id: "sidebar",
        label: "Sidebar settings",
        note: "Left nav switches panels; save bar appears only after an edit.",
      },
      {
        id: "tabs",
        label: "Tabbed settings",
        note: "Same panels under top tabs. No more than 5 tabs.",
      },
      {
        id: "toggles",
        label: "Notification matrix",
        note: "Events × channel switches; dense and scannable.",
      },
      {
        id: "members",
        label: "Members & invites",
        note: "Roles, invite field, pending invites.",
      },
      {
        id: "billing",
        label: "Billing",
        note: "Plan, usage meters, payment method, invoices at a glance.",
      },
      {
        id: "danger",
        label: "Danger zone",
        note: "Type the name to confirm. Confirmations only for destructive actions.",
      },
      {
        id: "appearance",
        label: "Appearance",
        note: "Light/dark/system previews, density and accent swatches.",
      },
      {
        id: "search",
        label: "Searchable settings",
        note: "One box filters every setting and highlights the match, as in VS Code and macOS System Settings. Long settings pages stop needing a map.",
      },
      {
        id: "inline",
        label: "Edit in place",
        note: "Values read as text; Edit opens one row as a form (QuickBooks, Remote). Nothing changes by accident, and Esc backs out.",
      },
      {
        id: "preview",
        label: "Live preview",
        note: "Text size, highlight and background beside a sample post that follows them, like X's Display settings. People judge looks by seeing, not by reading labels.",
      },
      {
        id: "sessions",
        label: "Sessions & devices",
        note: "Every signed-in device with place and last seen, sign out one or all others (GitHub, Google). The current device is marked and can't be revoked by mistake.",
      },
      {
        id: "keys",
        label: "API keys",
        note: "Name a key, see the secret once with a copy button, then only its last four characters (Stripe, OpenAI). Revoke sits on every row.",
      },
      {
        id: "integrations",
        label: "Integrations",
        note: "Category chips over connect/disconnect cards with a live connected count, as in Linear and Notion. Status sits beside the action that changes it.",
      },
      {
        id: "drill",
        label: "Drill-down list",
        note: "iOS Settings pattern: a grouped list opens one screen at a time with Back in the header. Fits a phone width and keeps each screen short.",
      },
      {
        id: "shortcuts",
        label: "Shortcut recorder",
        note: "Click a binding and press the new keys; clashes are flagged on the spot (VS Code, Linear). Reset brings the defaults back.",
      },
      {
        id: "export",
        label: "Export your data",
        note: "Pick parts with their sizes, see the total, choose a format, then request (Google Takeout, Slack). Progress and a ready state follow in place.",
      },
      {
        id: "locale",
        label: "Language & region",
        note: "Time zone, date and time format and week start beside a sample date that updates, as in Todoist and Google Calendar. Format codes alone are hard to read.",
      },
      {
        id: "plans",
        label: "Change plan",
        note: "Cycle toggle, plan radios and the prorated amount due today before Confirm, like the Stripe customer portal. No surprise on the next invoice.",
      },
      {
        id: "profile",
        label: "Profile with checks",
        note: "Username availability and format checked as you type, bio counter and an initials avatar (GitHub, Vercel). Save stays off until the handle is valid.",
      },
      {
        id: "cards",
        label: "Per-card save",
        note: "Each setting is its own card with a hint footer and a Save that wakes only on change, as in Vercel's project settings. One change never drags others along.",
      },
    ],
  },
  onboarding: {
    label: "Onboarding",
    variants: [
      {
        id: "checklist",
        label: "Getting-started checklist",
        note: "Setup as small visible steps with progress. Five tasks or fewer.",
      },
      {
        id: "empty",
        label: "Empty state",
        note: "A blank screen turned into a start: one primary, one secondary action.",
      },
      {
        id: "tour",
        label: "Product tour",
        note: "Points at real UI one step at a time. Always offer Skip.",
      },
      {
        id: "welcome",
        label: "Welcome modal",
        note: "One question to tailor the workspace, with Skip.",
      },
      {
        id: "templates",
        label: "Start from template",
        note: "Ready structures next to Blank; previews must differ clearly.",
      },
      {
        id: "progress",
        label: "Setup wizard",
        note: "Sidebar steps and one focused panel, when order matters.",
      },
      {
        id: "import",
        label: "Import data",
        note: "Drop zone, connectors and sample data so nobody hits a dead end.",
      },
      {
        id: "persona",
        label: "Role & goals survey",
        note: "Two short questions, role then goals, with the workspace they'll create building up beside them (Notion, ClickUp). Answers visibly change something.",
      },
      {
        id: "invite",
        label: "Invite teammates",
        note: "Paste many emails at once; each becomes a chip, bad ones flagged, plus a copyable link and Skip (Slack, Linear). Collaboration is the strongest retention hook.",
      },
      {
        id: "carousel",
        label: "Intro slides",
        note: "Three or four paged value slides with dots, arrow keys and Skip, as in Headspace and most mobile first runs. Skip goes straight to the start button.",
      },
      {
        id: "hotspots",
        label: "Hotspot beacons",
        note: "Pulsing dots on the real UI, opened in any order with a count of what's explored (Appcues, Intercom). Less pushy than a forced tour.",
      },
      {
        id: "sample",
        label: "Sample data mode",
        note: "Ship the dashboard full of labelled sample numbers, with one button to clear them (Stripe test mode, Amplitude demo). Nobody's first screen is empty.",
      },
      {
        id: "workspace",
        label: "Name your workspace",
        note: "Name fills the URL, availability checked as you type, a sidebar preview shows the result (Slack, Linear). The URL can still be edited.",
      },
      {
        id: "connect",
        label: "Install & verify",
        note: "Platform tabs, a copyable snippet and a Check that listens for the first event (PostHog, Sentry). Setup ends on proof it works, not on hope.",
      },
      {
        id: "profile",
        label: "About you",
        note: "Name, role, time zone and avatar colour next to a message as teammates will see it (Slack). The preview explains why each field is asked.",
      },
      {
        id: "goals",
        label: "Daily goal",
        note: "Pick a pace and see what it adds up to per week, with a reminder time (Duolingo). A small commitment people choose themselves.",
      },
      {
        id: "launcher",
        label: "Checklist launcher",
        note: "A floating pill with a progress ring opens the setup checklist over the app (Intercom, Userpilot). Always reachable, never in the way.",
      },
      {
        id: "quickstart",
        label: "Developer quickstart",
        note: "Numbered steps with one language switch for every code block, copy buttons and done marks (Stripe, Vercel docs). Time to first API call is the metric.",
      },
      {
        id: "permissions",
        label: "Permission pre-prompt",
        note: "Explain what notifications are for before the browser asks, with Not now and a blocked-state fix (iOS soft ask, Slack). A denied system prompt is hard to undo.",
      },
      {
        id: "success",
        label: "All set",
        note: "A recap of what got set up and a choice of where to start, the button following the pick (Asana, Linear). Onboarding ends on a next step, not a dead end.",
      },
    ],
  },
  changelog: {
    label: "Changelog",
    variants: [
      {
        id: "timeline",
        label: "Release timeline",
        note: "Dates, versions, New/Improved/Fixed badges. Scannable history.",
      },
      {
        id: "cards",
        label: "Release cards",
        note: "Photo-led cards for headline releases; less detail each.",
      },
      {
        id: "compact",
        label: "Filterable list",
        note: "One line per change with type filters. Power users, long histories.",
      },
      {
        id: "featured",
        label: "Featured release",
        note: "Latest release large, older ones listed below.",
      },
      {
        id: "roadmap",
        label: "Roadmap board",
        note: "Planned, in progress, shipped. Signals momentum; sets expectations.",
      },
      {
        id: "widget",
        label: "What's new popover",
        note: "In-app bell with unread dot and a short panel.",
      },
      {
        id: "email",
        label: "Release email",
        note: "Highlights and one CTA for lapsed users.",
      },
      {
        id: "gutter",
        label: "Date gutter, long-form posts",
        note: "Linear and Campsite: a sticky date column beside full posts with an image, improvements and fixes; copy a link to any post.",
      },
      {
        id: "weekly",
        label: "Fortnightly digests",
        note: "Notion's developer changelog: one collapsible digest per period, so small fixes ship without a post each.",
      },
      {
        id: "subscribe",
        label: "Subscribe header",
        note: "Attio and Miro: the changelog opens with an email sign-up (validated) and an RSS link, then the latest post.",
      },
      {
        id: "tags",
        label: "Category tags",
        note: "Attio-style coloured tags (Feature, Enhancement, Design, Fix); pick several to narrow the list.",
      },
      {
        id: "search",
        label: "Searchable release notes",
        note: "One line per change with its version; search highlights the match. For people checking if a bug is fixed.",
      },
      {
        id: "since",
        label: "Changes since your version",
        note: "Stripe's API upgrade view: pick the version you run and see every change since, removals flagged.",
      },
      {
        id: "strip",
        label: "Home page strip",
        note: "Cursor and Linear home pages: the last few releases as scrolling cards with arrows and a link to the full log.",
      },
      {
        id: "api",
        label: "API changelog",
        note: "Breaking, Deprecated and Added badges with before/after snippets; filter to what needs action (Stripe, GitHub).",
      },
      {
        id: "tour",
        label: "What's new tour",
        note: "Figma and Slack's post-update dialog: three steps with dots, Back and Next, then it folds into a reopen button.",
      },
      {
        id: "reactions",
        label: "Updates with reactions",
        note: "Canny and GitHub releases: emoji reactions show which changes landed, at the cost of one click.",
      },
      {
        id: "archive",
        label: "Release archive by year",
        note: "Year tabs over months: a compact index for a long history, arrow keys move between years.",
      },
      {
        id: "platform",
        label: "Release notes per platform",
        note: "Slack and Figma: iOS, Android, Web and Desktop ship on their own clocks, so each tab has its own version and notes.",
      },
      {
        id: "release",
        label: "Open-source release",
        note: "GitHub release page: tag, copyable install command, highlights, contributors and the downloadable assets.",
      },
    ],
  },
  pm: {
    label: "Project management",
    variants: [
      {
        id: "list",
        label: "Issues by status",
        note: "Grouped rows; status by icon shape, colour only on small label dots (Linear).",
      },
      {
        id: "board",
        label: "Kanban board",
        note: "Few stages, work flows through them. Arrow moves a card on.",
      },
      {
        id: "table",
        label: "Sortable task table",
        note: "Scan owners and due dates; click a header to sort. Overdue is a dot, not a red fill.",
      },
      {
        id: "timeline",
        label: "Gantt timeline",
        note: "Overlap across weeks, today line, dashed dependent bars.",
      },
      {
        id: "calendar",
        label: "Month task calendar",
        note: "Date-bound work; click a day to list what's due.",
      },
      {
        id: "sprint",
        label: "Cycle overview",
        note: "4 KPI tiles, burn-up of scope vs done, breakdown tabs.",
      },
      {
        id: "detail",
        label: "Issue detail",
        note: "Description, properties sidebar worded as actions, activity feed.",
      },
      {
        id: "roadmap",
        label: "Quarterly roadmap",
        note: "Initiatives by quarter with health and progress. Planning, not scheduling.",
      },
      {
        id: "inbox",
        label: "Notification inbox",
        note: "Linear's Inbox: unread dot plus weight, opening marks read, archive clears it. Triage your attention, not the issues.",
      },
      {
        id: "workload",
        label: "Team workload",
        note: "Asana Workload: points against each person's capacity line; pick a task, move it to someone with room, bars rebalance.",
      },
      {
        id: "backlog",
        label: "Cycle planning",
        note: "Jira backlog: pull issues up into the cycle against the team's velocity; over it, Start is blocked and says by how much.",
      },
      {
        id: "triage",
        label: "Triage queue",
        note: "Linear Triage: outside requests one at a time, accept, duplicate or decline, with undo. Nothing reaches the backlog unread.",
      },
      {
        id: "create",
        label: "Quick create with tokens",
        note: "Linear and Todoist quick add: #label, @person, p1, fri become property chips as you type; click a chip to drop it.",
      },
      {
        id: "mywork",
        label: "My work",
        note: "Asana My Tasks: one person's work in Today, This week, Later; tick to finish, push back a bucket instead of re-dating.",
      },
      {
        id: "updates",
        label: "Project updates",
        note: "Linear project updates: post health plus a short note; the project's pill changes with the post, so status has a reason.",
      },
      {
        id: "swimlanes",
        label: "Board with swimlanes",
        note: "Jira swimlanes: status columns crossed with rows by person or priority; fold a lane to focus. Scrolls sideways on phones.",
      },
      {
        id: "goals",
        label: "Goals and key results",
        note: "Lattice and Asana Goals: objectives roll up from measurable key results; check in with − / + and health follows progress.",
      },
      {
        id: "hill",
        label: "Hill chart",
        note: "Basecamp's Shape Up hill: uphill is unknowns, downhill is execution. Slide a scope over the top; progress, not percent done.",
      },
      {
        id: "retro",
        label: "Retro board",
        note: "Parabol and EasyRetro: three columns, add cards, 3 votes each to rank what to fix first; sort by votes to close.",
      },
      {
        id: "poker",
        label: "Planning poker",
        note: "Jira and Parabol estimation: votes stay face down until reveal, then average, agreement and accept the most common card.",
      },
    ],
  },
  work: {
    label: "Work and HR",
    variants: [
      {
        id: "directory",
        label: "People directory",
        note: "Search, department filter, list/grid toggle.",
      },
      {
        id: "timeoff",
        label: "Time off",
        note: "Balances, request form counting working days, team calendar.",
      },
      {
        id: "timesheet",
        label: "Weekly timesheet",
        note: "Hours grid with live row, day and week totals against 40h.",
      },
      {
        id: "approvals",
        label: "Approvals inbox",
        note: "Grouped requests, approve/decline in place with undo.",
      },
      {
        id: "shifts",
        label: "Shift schedule",
        note: "Drag shifts between people and days or click one to edit; open shifts, leave, hours, cost and coverage recount live, and overlaps, short rest and overtime are flagged on the shift and block publishing until fixed.",
      },
      {
        id: "calendar",
        label: "Team calendar",
        note: "Drag on empty time to slot in an activity, drag to move, pull the edge to resize (15-minute snap); click to view or edit beside the grid. Overlaps sit side by side, double-booked people are flagged; week, day and agenda views.",
      },
      {
        id: "payroll",
        label: "Payroll run",
        note: "Stepper, cost summary strip, per-employee table (Gusto, Deel).",
      },
      {
        id: "orgchart",
        label: "Org chart",
        note: "Tree of person cards; click a manager to fold the team.",
      },
      {
        id: "onboarding",
        label: "New-hire checklist",
        note: "Phases with progress and owners; open phases start expanded.",
      },
      {
        id: "profile",
        label: "Employee profile",
        note: "BambooHR and Rippling: one record in tabs (personal, job, time off, documents); arrow keys move tabs, documents to sign carry a count.",
      },
      {
        id: "pipeline",
        label: "Hiring pipeline",
        note: "Ashby and Greenhouse: a column per stage with days in stage and score; advance or reject in place, rejected ones restorable.",
      },
      {
        id: "review",
        label: "Self review",
        note: "Lattice and Culture Amp: a 5-step scale per competency as a radio group with arrow keys; submit waits for every rating and a real example.",
      },
      {
        id: "kudos",
        label: "Kudos wall",
        note: "Bonusly: a monthly allowance, points tied to a company value, and a public feed others can cheer. Amounts over what's left are disabled.",
      },
      {
        id: "pulse",
        label: "Engagement results",
        note: "Culture Amp: eNPS plus favourable, neutral and unfavourable per question with the change since last time; filter by team, lowest first.",
      },
      {
        id: "expenses",
        label: "Expense report",
        note: "Expensify and Ramp: policy checks inline on the line they concern (missing receipt, meal over limit needs a reason); submit counts what's left to fix.",
      },
      {
        id: "clock",
        label: "Time clock",
        note: "Homebase and Deputy: one big next action (clock in, break, clock out), hours worked so far, and today's punches with lateness flagged.",
      },
      {
        id: "comp",
        label: "Merit raises",
        note: "Pave and Carta: each raise shown inside the role's pay band with compa-ratio, against a shared budget that turns red when spent.",
      },
      {
        id: "oneonone",
        label: "1:1 agenda",
        note: "Fellow and Lattice 1:1s: a shared agenda either side adds to, tick off as discussed, promote a point to an action item; private notes stay private.",
      },
      {
        id: "benefits",
        label: "Benefits enrollment",
        note: "Gusto and Justworks: plan cards show your monthly cost, coverage tier changes it, and the summary gives the per-paycheck number people decide on.",
      },
      {
        id: "skills",
        label: "Skills matrix",
        note: "Team skills grid: click a cell to set a level; the footer counts who can teach each skill and flags any with fewer than two.",
      },
    ],
  },
  transport: {
    label: "Transport",
    variants: [
      {
        id: "ride",
        label: "Ride request",
        note: "Options pair ETA with price; the button names the choice.",
      },
      {
        id: "tracking",
        label: "Driver en route",
        note: "Time window first, 4-step bar, then the driver with call/chat.",
      },
      {
        id: "tickets",
        label: "Journey results",
        note: "Depart, duration, arrive, changes, price; Fastest/Cheapest computed.",
      },
      {
        id: "seat",
        label: "Seat picker",
        note: "Taken seats crossed, not colour only; legend and per-passenger summary.",
      },
      {
        id: "boarding",
        label: "Boarding pass",
        note: "QR and copyable reference dominate; wallet actions beside.",
      },
      {
        id: "timetable",
        label: "Departures board",
        note: "High-contrast board with statuses. Only where a board is expected.",
      },
      {
        id: "formation",
        label: "Train formation",
        note: "DB Navigator's coach sequence and SBB's train formation: coaches drawn against platform sectors A–F with your reserved coach marked, amenity chips that light the coaches with bikes or a quiet zone, and a reversed formation that moves every coach to the other end.",
      },
      {
        id: "scooter",
        label: "Nearby vehicles",
        note: "List synced to battery pins, so nobody taps tiny pins.",
      },
      {
        id: "planner",
        label: "Transit route planner",
        note: "Options as line-chip strips with walk legs; expand one for stops. Leave-by beats arrive-by.",
      },
      {
        id: "flight",
        label: "Flight status",
        note: "One status word, then gate and times with the old value struck through on change.",
      },
      {
        id: "charging",
        label: "EV charging and parking",
        note: "Connector filter first; free/total per site in list and pin, price per kWh beside.",
      },
      {
        id: "fleet",
        label: "Fleet tracking",
        note: "Status filter drives table and map together; exceptions (idle, late) sort to the top.",
      },
      {
        id: "rental",
        label: "Car rental results",
        note: "Kayak and Hertz: class chips, a free-cancellation filter and a sort; the total for the trip leads, the day rate sits under it.",
      },
      {
        id: "fares",
        label: "Low-fare calendar",
        note: "Ryanair and Google Flights: a month of prices with the cheapest day marked in green; arrow keys move between days.",
      },
      {
        id: "line",
        label: "Live line diagram",
        note: "Transit and Citymapper: the line as a strip of stops with trains drawn where they are; your stop pinned with next arrivals.",
      },
      {
        id: "status",
        label: "Service status",
        note: "TfL and MTA: one status word per line, details on demand, and a star to follow your lines with a My lines filter.",
      },
      {
        id: "checkin",
        label: "Bags at check-in",
        note: "Airline check-in: a stepper per passenger and bag type, with the running total on the button that pays it.",
      },
      {
        id: "parking",
        label: "Parking session",
        note: "EasyPark and ParkMobile: set the end time with ±15 min, see the cost before starting; extend or stop once it runs.",
      },
      {
        id: "pass",
        label: "Transit card and fare cap",
        note: "TfL and OMNY: balance on the card, preset top-ups, and progress to the weekly cap so riders see when rides turn free.",
      },
      {
        id: "carpool",
        label: "Carpool results",
        note: "BlaBlaCar: pick-up and drop-off with walking distance, seats left, and a seat count that filters out rides too full.",
      },
    ],
  },
  analytics: {
    label: "BI and analytics",
    variants: [
      {
        id: "explore",
        label: "Exploration builder",
        note: "Metric, group-by and filter chips rebuild the chart live; line/bar/area/table on the same data.",
      },
      {
        id: "scorecard",
        label: "KPI scorecard",
        note: "Value against target, sparkline and signed period-over-period delta. Near-miss in warning, not red.",
      },
      {
        id: "filterbar",
        label: "Dashboard filter bar",
        note: "Date preset, compare-to-previous and segment drive every tile at once; active filters stay visible.",
      },
      {
        id: "funnel",
        label: "Funnel analysis",
        note: "Step bars with conversion from previous and from start; the biggest drop-off is called out.",
      },
      {
        id: "cohort",
        label: "Retention cohorts",
        note: "Heatmap of week-N retention by signup week; hover for counts, % or users toggle.",
      },
      {
        id: "pivot",
        label: "Pivot table",
        note: "Expandable row groups, subtotals and a pinned totals row; sort any column.",
      },
      {
        id: "alerts",
        label: "Anomaly alerts",
        note: "Threshold band on the chart, alert feed with severity, acknowledge and mute.",
      },
      {
        id: "sql",
        label: "SQL editor and results",
        note: "Schema tree, editor with run, sortable results grid with row count and timing.",
      },
      {
        id: "paths",
        label: "User paths",
        note: "Columns of next steps, as in Plausible's journey explorer and Mixpanel Flows: pick a start, then a step; drop-off stays visible in every column.",
      },
      {
        id: "realtime",
        label: "Realtime overview",
        note: "One big number for the last 30 minutes over per-minute bars, as in GA4 Realtime; top pages and sources update with it, and pause freezes the feed.",
      },
      {
        id: "attribution",
        label: "Attribution models",
        note: "Same conversion paths, five credit rules, as in GA4 model comparison: switching the model moves credit between channels and shows the shift against last click.",
      },
      {
        id: "geo",
        label: "Geo tile map",
        note: "Equal-size country tiles shaded by value, so small countries stay visible and clickable; a ranked list and a detail card stay in sync with the map.",
      },
      {
        id: "notebook",
        label: "Analysis notebook",
        note: "Prose, charts and numbers in one reading order, as in Hex and Amplitude Notebooks: the argument leads, charts back it up; edit notes in place, fold charts.",
      },
      {
        id: "dashgrid",
        label: "Dashboard layout editor",
        note: "Edit mode makes the grid's rules visible (dashed tiles, handles, S/M/L widths), as in Metabase and Looker; drag to reorder, or use arrow buttons from the keyboard.",
      },
      {
        id: "metrictree",
        label: "Metric tree",
        note: "The north-star metric broken into the inputs that multiply or add up to it; expand a driver to find what moved, with the biggest leaf mover flagged.",
      },
      {
        id: "forecast",
        label: "Forecast with interval",
        note: "Actuals solid, forecast dashed inside a shaded 80% or 95% band; the target line answers the real question: when do we hit it, if the trend holds?",
      },
      {
        id: "ask",
        label: "Ask in plain words",
        note: "A question becomes chips showing how it was read, a chart, and the SQL on request, as in ThoughtSpot and Metabase's Metabot; unknown terms say so instead of guessing.",
      },
      {
        id: "catalog",
        label: "Metric catalog",
        note: "One governed definition per metric with owner, formula, source and certified or draft status, as in dbt's semantic layer and Looker; search and filter by domain.",
      },
      {
        id: "heatmap",
        label: "Page heatmap",
        note: "Clicks, scroll depth and rage clicks over the same page, as in Hotjar and Microsoft Clarity; each view comes with the one or two findings it shows.",
      },
      {
        id: "sessions",
        label: "Session replay",
        note: "Replay beside a timeline of events marked by kind, as in PostHog and FullStory; click an event to jump there, rage clicks and errors stand out in colour.",
      },
    ],
  },
  devops: {
    label: "DevOps & monitoring",
    variants: [
      {
        id: "health",
        label: "Service health overview",
        note: "Status dot, 90-day uptime bars and p95 per service; issues sort first and an incident banner links out. Hover a bar for that day.",
      },
      {
        id: "logs",
        label: "Live log stream",
        note: "Tail follows new lines until you scroll up; level chips with counts, search highlights matches, pause buffers instead of dropping.",
      },
      {
        id: "metrics",
        label: "Latency percentiles",
        note: "p50/p95/p99 on one axis with a dashed SLO line; crosshair tooltip on hover or arrow keys, range picker and series toggles.",
      },
      {
        id: "pipeline",
        label: "Deployment pipeline",
        note: "Stages left to right with job status; retry the failed job, then approve the production gate. Run timeline logs every step.",
      },
      {
        id: "incident",
        label: "Incident timeline",
        note: "Severity and status stepper up top, newest update first, responders with roles beside. Postmortem link appears on resolve.",
      },
      {
        id: "cluster",
        label: "Cluster heatmap",
        note: "Nodes as cards, pods as squares tinted by CPU or memory; pending dashed, crash-looping ringed. Select a pod for details.",
      },
      {
        id: "cost",
        label: "Cloud cost breakdown",
        note: "Month to date against budget with forecast; daily stacked bars by service, team or environment. Hover a row to isolate it.",
      },
      {
        id: "statuspage",
        label: "Public status page",
        note: "One plain status sentence first, then components with 90-day bars and past incidents by day. Subscribe in the header.",
      },
      {
        id: "oncall",
        label: "On-call schedule",
        note: "Who's on now up top, the week as layers below (incident.io, PagerDuty). Pick a shift to hand it over; overrides show dashed and leave the rotation intact.",
      },
      {
        id: "alerts",
        label: "Alert triage inbox",
        note: "Firing, acknowledged and resolved as tabs with counts; select rows for bulk ack or resolve, as in PagerDuty and Grafana Alerting. Severity chip leads each row.",
      },
      {
        id: "deploys",
        label: "Deployments with instant rollback",
        note: "Newest first with commit, author and build time; roll back confirms inline and pins production until you undo, the way Vercel's instant rollback works.",
      },
      {
        id: "traces",
        label: "Trace waterfall",
        note: "Spans as bars on one time axis, nested by parent with collapse (Jaeger, Honeycomb). Errors read red at a glance; pick a span for its attributes.",
      },
      {
        id: "slo",
        label: "SLO error budget",
        note: "Budget left, events used and burn rate, then the budget drawn down over 30 days (Google SRE workbook, Nobl9). Change the target and the verdict follows.",
      },
      {
        id: "errors",
        label: "Error tracking issue",
        note: "Grouped exceptions with a 14-day sparkline and users hit, then stack trace with in-app frames first and breadcrumbs, as Sentry does. Resolve or ignore moves the issue.",
      },
      {
        id: "envs",
        label: "Environment promotion",
        note: "Services by environment with versions side by side; amber marks what the next column lacks and Promote moves it one step right (Argo CD, Humanitec).",
      },
      {
        id: "uptime",
        label: "Synthetic check by region",
        note: "One endpoint from six regions with DNS, connect, TLS, wait and download stacked per bar (Checkly, Pingdom). Assertions say which rule failed; run it again on demand.",
      },
      {
        id: "runbook",
        label: "Incident runbook",
        note: "Steps as an accordion that advances on done, each with its command to copy and a progress bar on top, like FireHydrant and Rootly runbooks.",
      },
      {
        id: "plan",
        label: "Infrastructure plan review",
        note: "Add, change and destroy counts first, then each resource's attribute diff on expand. Apply needs the workspace name typed, as Terraform Cloud asks when something gets destroyed.",
      },
      {
        id: "queue",
        label: "Background job queues",
        note: "Queues with size, latency and failures in one table, then the failed set with its error, retry and delete, as in the Sidekiq and BullMQ dashboards. Pause a queue in place.",
      },
      {
        id: "topology",
        label: "Service dependency map",
        note: "Services as nodes with their calls drawn between them; pick one to light up its edges and list callers and callees (Datadog service map, Kiali). Erroring nodes are ringed.",
      },
    ],
  },
  devtools: {
    label: "Developer tools",
    variants: [
      {
        id: "pr",
        label: "Pull request diff",
        note: "Unified/split diff with both line numbers and tinted +/- rows; inline review thread, checks list, merge blocked until checks pass.",
      },
      {
        id: "ci",
        label: "CI run and job logs",
        note: "Stage chips over a job accordion; open a job for step logs in mono. Re-run the failed job and the deploy job unblocks.",
      },
      {
        id: "api",
        label: "API explorer",
        note: "Endpoints grouped with method chips, request builder tabs, then status, timing and a JSON response that folds per node.",
      },
      {
        id: "conflicts",
        label: "Merge conflict resolver",
        note: "VS Code and GitHub's conflict editor: each conflict sits between its markers with Accept current, incoming or both above it; the counter and next/previous walk what's left, and Mark as resolved waits for zero.",
      },
      {
        id: "flags",
        label: "Feature flags",
        note: "One switch per environment per flag, search, and a production rollout slider with estimated reach and targeting rules.",
      },
      {
        id: "terminal",
        label: "In-browser terminal",
        note: "Simulated shell: help, ls, status, deploy streams output; history on arrow keys, quick-command chips for touch.",
      },
      {
        id: "webhooks",
        label: "Webhook deliveries",
        note: "Deliveries by status code with request and response bodies side by side; redeliver adds a new attempt instead of overwriting.",
      },
      {
        id: "quickstart",
        label: "SDK quickstart",
        note: "Three steps sharing one language tab (Node, Python, Go, curl), copy per block, and the expected response to check against.",
      },
      {
        id: "envvars",
        label: "Environment variables",
        note: "Masked values with reveal, environment chips per row and a filter; add validates the key and catches duplicates. Sensitive values never reveal again, as on Vercel and Netlify.",
      },
      {
        id: "codesearch",
        label: "Code search",
        note: "Results grouped by file with line numbers and highlighted matches; language chips carry counts and filter in place, like GitHub code search and Sourcegraph.",
      },
      {
        id: "regex",
        label: "Regex tester",
        note: "Pattern, flag toggles and test text side by side with matches highlighted live and a groups table; an invalid pattern shows the engine's error, as regex101 does.",
      },
      {
        id: "schema",
        label: "Database table browser",
        note: "Tables in a sidebar, then structure (types, defaults, PK and FK badges) or data tabs; a foreign key jumps to its table (Supabase, TablePlus).",
      },
      {
        id: "versions",
        label: "API version upgrade",
        note: "Pinned dated version, newer ones to pick, and every breaking change in between; try it with a header, upgrade, and roll back inside 72 hours, as Stripe does.",
      },
      {
        id: "commits",
        label: "Commit history with graph",
        note: "Branch lanes drawn beside the commit list, merge on top; pick a commit for its files with +/− bars and copy the SHA (GitHub, GitKraken).",
      },
      {
        id: "profiler",
        label: "Flame graph",
        note: "Call stacks as stacked frames sized by time; click to zoom, breadcrumbs to zoom out, search highlights frames and sums their self time (Speedscope, Chrome DevTools).",
      },
      {
        id: "network",
        label: "Network requests panel",
        note: "Requests with status, size, time and a waterfall; type filters with counts and a headers/response pane for the selected row, as in browser DevTools.",
      },
      {
        id: "device",
        label: "CLI device login",
        note: "The terminal shows a code, the browser asks for it, then lists what the CLI may do before Authorize: the OAuth device flow as GitHub CLI runs it.",
      },
      {
        id: "oauth",
        label: "OAuth app settings",
        note: "Client ID to copy, secret shown once, redirect URIs that must be https (http only for localhost), and scopes with a live preview of the consent screen.",
      },
      {
        id: "cron",
        label: "Cron expression builder",
        note: "Presets, the expression split into its five fields, a plain-English reading and the next five runs; a bad field is named and tinted, as crontab.guru does.",
      },
      {
        id: "packages",
        label: "Dependency updates",
        note: "Outdated packages with current to latest, patch/minor/major and advisory severity; select security fixes in one click and update, like Dependabot and Renovate.",
      },
    ],
  },
  automation: {
    label: "Workflows & automation",
    variants: [
      {
        id: "builder",
        label: "Visual workflow builder",
        note: "Trigger, steps and an if/else branch as connected cards; + between nodes inserts a step, an inspector edits the selected one, and Live stays off until every step is set up.",
      },
      {
        id: "rules",
        label: "Rule builder",
        note: "When / If / Then rows of dropdown chips with add and remove; a plain-sentence summary and a check against the last real event before you save.",
      },
      {
        id: "apps",
        label: "Integration picker",
        note: "Search across apps, triggers and actions with category counts; the side panel lists what an app can do and connects it in place.",
      },
      {
        id: "runs",
        label: "Run history",
        note: "Status per run with duration and trigger; expand for step-by-step logs, the failing line in danger, and retry from the failed step.",
      },
      {
        id: "approvals",
        label: "Approval flow",
        note: "Approver chain as a vertical stepper with who and when; approve or reject inline, rejecting needs a reason, and skipped steps say why.",
      },
      {
        id: "schedule",
        label: "Scheduled jobs",
        note: "Plain-language schedule beside the cron string, a pause switch per job and the next five runs recalculated as you edit.",
      },
      {
        id: "templates",
        label: "Template gallery",
        note: "Category chips and search over templates drawn as app chains; the preview lists steps and which apps you still need to connect.",
      },
      {
        id: "formmap",
        label: "Form to record mapping",
        note: "Each target field picks a form answer, a transform or a fixed value; auto-map, a live preview from the last submission and required fields flagged.",
      },
      {
        id: "webhook",
        label: "Webhook catcher",
        note: "Stripe-style event log: a copyable catch URL, received events by time, the selected payload as JSON, and Send test event to feed later steps real fields.",
      },
      {
        id: "usage",
        label: "Task usage and limits",
        note: "Used against plan with the cycle's pace projected (dashed bars), where the tasks go per workflow, and a pause-or-overage choice priced from the projection, as Zapier and Make bill.",
      },
      {
        id: "applets",
        label: "Applet cards",
        note: "IFTTT-style one-sentence recipes (If this, then that) as tinted cards with a switch each; Connected shows only what's on. One tap, no builder.",
      },
      {
        id: "datapicker",
        label: "Data picker",
        note: "Zapier's data picker: earlier steps' outputs listed with sample values, a click inserts the field at the cursor, and the preview fills it from the last run, flagging fields nothing provides.",
      },
      {
        id: "errors",
        label: "Error inbox",
        note: "Failures grouped by cause like Sentry issues, not one row per run: count and sparkline, a fix hint, then replay the affected runs, mute or resolve.",
      },
      {
        id: "ai",
        label: "Describe to draft",
        note: "Zapier Copilot-style prompt with examples; the draft appears step by step as editable cards, flags apps to connect, and stays off until each is connected.",
      },
      {
        id: "versions",
        label: "Version history and diff",
        note: "Published versions with author and message; pick one to see a step diff against live (added, removed), and restore it as a draft rather than overwriting live, as n8n does.",
      },
      {
        id: "connections",
        label: "Connected accounts",
        note: "App accounts with health (connected, expiring, reconnect needed), reconnect in place, and disconnect that first lists the workflows it will stop.",
      },
      {
        id: "replay",
        label: "Run replay",
        note: "Step through one past run like an n8n execution: a stepper, scrubber and arrow keys move between steps, with each step's input and output side by side and the failure in danger.",
      },
      {
        id: "escalation",
        label: "Escalation policy",
        note: "PagerDuty-style levels: who, how and how long to wait before the next, with the time until the last level recalculated and a repeat count.",
      },
      {
        id: "sequence",
        label: "Drip sequence",
        note: "Customer.io-style email sequence: waits between emails with steppers, a day strip that moves as you change them, open rates per email and stop-on-reply.",
      },
      {
        id: "parser",
        label: "Email parser",
        note: "Mailparser-style highlight-to-extract: pick a field, click the words in a sample email that fill it; save once every field has a value.",
      },
    ],
  },
  files: {
    label: "File management",
    variants: [
      {
        id: "manager",
        label: "File manager",
        note: "Folder tree, breadcrumbs, grid/list toggle and sort; multi-select opens a bulk bar, and dragging files onto a folder moves them with undo.",
      },
      {
        id: "upload",
        label: "Upload queue",
        note: "Drop zone or browse, two uploads at a time with per-file progress and time left; cancel, retry a dropped connection and clear finished.",
      },
      {
        id: "share",
        label: "Share dialog",
        note: "Invite by email with a role, change or remove access per person; link sharing with scope, permission, expiry and copy.",
      },
      {
        id: "preview",
        label: "File preview and versions",
        note: "Image, PDF and document viewers with details, activity and version history; preview an old version, then restore it as a new one.",
      },
      {
        id: "storage",
        label: "Storage breakdown",
        note: "Used against quota as one stacked bar by type, largest files, and clean-up suggestions you review before anything is deleted.",
      },
      {
        id: "trash",
        label: "Trash",
        note: "Soonest-to-expire first with days left; restore says where the file went back to, and delete forever confirms inline.",
      },
      {
        id: "recent",
        label: "Recent and starred",
        note: "Pick-up-where-you-left-off cards with thumbnails, then recents grouped by day with Recent, Starred and Shared tabs and a star toggle.",
      },
      {
        id: "picker",
        label: "File picker",
        note: "Google Picker-style chooser for another app: sources down the side, up to three picks numbered in order, a link tab that validates, and Insert with the count.",
      },
      {
        id: "sync",
        label: "Sync status",
        note: "The Dropbox desktop menu: one status line (syncing, paused, up to date), per-file progress, and conflicts and bad names resolved in the row (keep both, mine, theirs, rename).",
      },
      {
        id: "request",
        label: "File request",
        note: "Dropbox File requests: name, destination folder, deadline and late uploads; the result is a link to copy and who has sent what, with a reminder for the rest.",
      },
      {
        id: "rename",
        label: "Batch rename",
        note: "macOS Finder's Rename items: replace, add text or name plus number, with an old-to-new preview that flags clashes and empty names before you commit.",
      },
      {
        id: "search",
        label: "Search with filter chips",
        note: "Google Drive search: type, owner and date chips narrow the results, matches highlighted in names and content snippets, and a no-results state that offers to clear filters.",
      },
      {
        id: "tags",
        label: "Colour tags",
        note: "Finder-style tags: a sidebar of coloured tags with counts filters the list, and ticking files opens a tag bar that adds or removes a tag across the selection.",
      },
      {
        id: "photos",
        label: "Photo library",
        note: "Google Photos layout: photos grouped by day and place, a tick per photo or per day for selection, and a lightbox with arrow keys and Esc.",
      },
      {
        id: "access",
        label: "Folder access matrix",
        note: "Box-style permissions as a grid of people by folders: each cell shows the inherited role in grey or the folder's own in bold, with a count of overrides and reset.",
      },
      {
        id: "columns",
        label: "Column view",
        note: "macOS Finder columns: each folder opens in the next column, the path shows above, and a file ends the row with a preview; the columns scroll sideways on phones.",
      },
      {
        id: "selective",
        label: "Selective sync",
        note: "Dropbox selective sync: a folder tree with tri-state checkboxes and sizes, how much will download or free up against disk space, and Update only when something changed.",
      },
      {
        id: "transfer",
        label: "Send large files",
        note: "WeTransfer's single card: files against a 2 GB cap, recipients and message validated on send, an upload progress view, then a copyable link that expires.",
      },
      {
        id: "duplicates",
        label: "Duplicate finder",
        note: "Gemini-style clean-up: identical files grouped with every location, pick the copy to keep (newest by default), include or skip groups, and a confirm before Trash.",
      },
      {
        id: "checkout",
        label: "Check out and check in",
        note: "SharePoint-style locking: check a file out to edit, others see who has it and can ask to release it, and checking in needs a note that becomes the next version.",
      },
    ],
  },
  martech: {
    label: "Marketing tools",
    variants: [
      {
        id: "email",
        label: "Email campaign builder",
        note: "Block list beside a live preview; subject A/B variants, send test and schedule in one bar.",
      },
      {
        id: "campaigns",
        label: "Campaign list",
        note: "Status chips (draft, scheduled, sending, sent) with open and click rates; failed rows in danger.",
      },
      {
        id: "social",
        label: "Social scheduler",
        note: "Week queue with best-time slots; per-network preview updates as you write and counts characters.",
      },
      {
        id: "ads",
        label: "Ad campaign manager",
        note: "Spend pacing bar against budget, CPC/CTR/ROAS per row, pause toggles that update totals.",
      },
      {
        id: "segment",
        label: "Audience builder",
        note: "AND/OR rule rows with a live audience count and estimate bar; empty audience warns before send.",
      },
      {
        id: "abtest",
        label: "A/B test result",
        note: "Variants side by side with lift, confidence and a winner only past the threshold.",
      },
      {
        id: "utm",
        label: "UTM link builder",
        note: "Fields build the tagged URL as you type; copy and recent links below.",
      },
      {
        id: "seo",
        label: "Keyword tracker",
        note: "Position with signed change, volume and ranking URL; up in success, down in danger.",
      },
      {
        id: "journey",
        label: "Automation flow",
        note: "Trigger, wait, split and messages as one vertical flow, as in Klaviyo flows: select a step for its sent, open, click and revenue, and set each message Live, Manual or Draft.",
      },
      {
        id: "calendar",
        label: "Marketing calendar",
        note: "A month of campaigns coloured by channel, as in HubSpot's and CoSchedule's calendars; toggle channels off to see gaps and clashes, and pick a day for its list.",
      },
      {
        id: "popup",
        label: "Sign-up form builder",
        note: "Offer, trigger and frequency on the left, a live desktop or mobile preview on the right, as in Klaviyo and Shopify forms; a plain sentence says when it shows.",
      },
      {
        id: "inbox",
        label: "Social inbox",
        note: "Every network's messages in one queue with sentiment, as in Sprout Social's Smart Inbox; saved replies fill the box and answered messages move to Done.",
      },
      {
        id: "sov",
        label: "Share of voice",
        note: "Your share of mentions against competitors as one 100% bar, with sentiment per brand and what people talk about, as in Brandwatch and Talkwalker.",
      },
      {
        id: "influencer",
        label: "Creator discovery",
        note: "Filter creators by audience size, engagement floor and niche, as in Modash and Upfluence; cost per engager beats follower count, and the shortlist totals reach and cost.",
      },
      {
        id: "leads",
        label: "Lead scoring",
        note: "Scores built from visible signals, as in HubSpot lead scoring; drag the MQL threshold and watch who qualifies, and open a lead to see where its points came from.",
      },
      {
        id: "sms",
        label: "SMS composer",
        note: "Encoding, segment count and cost update as you type, as in Attentive and Twilio's tools; one emoji switches to Unicode and the counter says why it doubled.",
      },
      {
        id: "budget",
        label: "Budget allocator",
        note: "Sliders split a fixed budget with diminishing returns per channel, as in Google's Meridian and Recast; 'next $1k' shows the marginal gain, and Optimise balances it.",
      },
      {
        id: "reviews",
        label: "Review replies",
        note: "Rating breakdown that filters the list, as in Birdeye and Google Business Profile; unanswered low ratings are flagged, and replies post in place.",
      },
      {
        id: "preferences",
        label: "Preference center",
        note: "Topics, frequency and a pause before the unsubscribe-all link, as in Substack and Mailchimp; a live line says how many emails a month to expect.",
      },
      {
        id: "deliverability",
        label: "Sender health",
        note: "Spam and bounce rates gauged against Gmail and Yahoo's bulk-sender limits, plus SPF, DKIM, DMARC and one-click unsubscribe checks with the record to copy.",
      },
    ],
  },
  photography: {
    label: "Photography",
    variants: [
      {
        id: "explore",
        label: "Justified photo grid",
        note: "Equal-height rows keep aspect ratios; lightbox with arrow keys and photographer credit.",
      },
      {
        id: "profile",
        label: "Photographer booking",
        note: "Work first, then packages with price, then a date. Rating and response time near the button.",
      },
      {
        id: "exif",
        label: "Photo detail with EXIF",
        note: "Image dominant; camera, lens and exposure in a quiet side panel, not over the photo.",
      },
      {
        id: "proofing",
        label: "Client proofing",
        note: "Heart to pick, counter against the package limit, compare two side by side.",
      },
      {
        id: "licence",
        label: "Print and licence store",
        note: "Use type before size: personal, editorial, commercial. Price updates as you choose.",
      },
      {
        id: "editor",
        label: "Edit adjustments",
        note: "Sliders apply live; hold to see the original. Reset per slider, not just all.",
      },
      {
        id: "collections",
        label: "Collections",
        note: "Stacked covers with counts; sort and new collection. Curators and agencies.",
      },
      {
        id: "upload",
        label: "Upload and describe",
        note: "Shopify and Flickr's uploader: each file shows Ready or Needs alt, tags as chips, and Publish waits until every photo has alt text.",
      },
      {
        id: "focal",
        label: "Focal point",
        note: "Sanity's hotspot and Shopify's focal point: set one spot, and every crop (square, 4:5, banner, story) keeps it in frame.",
      },
      {
        id: "crop",
        label: "Crop and straighten",
        note: "Lightroom and Instagram's crop: ratio presets, a straighten slider that scales to hide corners, a thirds grid and the output size.",
      },
      {
        id: "cull",
        label: "Culling contact sheet",
        note: "Lightroom's Library and Photo Mechanic: rate 1 to 5 and pick or reject from the keyboard, then filter to the keepers.",
      },
      {
        id: "map",
        label: "Places map",
        note: "Apple Photos' Places and Flickr's map: pins sized by photo count; pick one for its photos beside the map.",
      },
      {
        id: "timeline",
        label: "Library by month",
        note: "Google Photos: sticky month headings, a month scrubber that scrolls the grid, and a Select mode for batch actions.",
      },
      {
        id: "challenge",
        label: "Photo challenge",
        note: "500px Quests and GuruShots: a weekly theme, a fixed vote budget shown up front, and a live leaderboard.",
      },
      {
        id: "album",
        label: "Shared album",
        note: "Apple Shared Albums and Google Photos: contributor badges on each photo, likes, and an activity thread beside the grid.",
      },
      {
        id: "stats",
        label: "Photographer insights",
        note: "Unsplash stats: views or downloads for 7, 30 or 90 days, change against the period before, and top photos re-ranked.",
      },
      {
        id: "delivery",
        label: "Client delivery",
        note: "Pixieset and Pic-Time: choose sets and a size, see the file count and weight, then a zip with progress.",
      },
      {
        id: "duplicates",
        label: "Duplicate cleanup",
        note: "Apple Photos' Duplicates and Google Photos: bursts grouped, the sharpest pre-kept, one tap to keep another, space freed shown.",
      },
      {
        id: "search",
        label: "Search by what's in it",
        note: "Google Photos search: plain words match detected subjects, places and years, with suggestion chips and an honest empty state.",
      },
      {
        id: "memories",
        label: "Memories story",
        note: "Apple Memories and Instagram stories: segmented progress, tap right for next and left for back, arrow keys and autoplay.",
      },
    ],
  },
  music: {
    label: "Music and arts",
    variants: [
      {
        id: "player",
        label: "Now playing",
        note: "Art, title, scrubber with times, transport; queue beside. Space bar toggles play.",
      },
      {
        id: "album",
        label: "Album and tracklist",
        note: "Big art and one play button; numbered rows turn into the playing indicator.",
      },
      {
        id: "playlists",
        label: "Playlist grid",
        note: "Mood chips filter cover cards; play on hover so the grid stays browseable.",
      },
      {
        id: "podcast",
        label: "Podcast episodes",
        note: "Per-episode progress and played state; resume where you left off.",
      },
      {
        id: "gigs",
        label: "Gig tickets",
        note: "Date list, then ticket tiers with quantity and a running total. Fees shown up front.",
      },
      {
        id: "exhibition",
        label: "Exhibition page",
        note: "Dates, hours and a ticket button above the fold; works list below.",
      },
      {
        id: "lyrics",
        label: "Synced lyrics",
        note: "Current line large, past lines dim; click a line to jump there.",
      },
      {
        id: "artist",
        label: "Artist page",
        note: "Spotify's artist profile: one big play button, follow with a live count, five popular tracks with See more, discography tabs.",
      },
      {
        id: "waveform",
        label: "Waveform with timed comments",
        note: "SoundCloud: click the waveform to seek, listener avatars pinned to moments, and a comment box stamped with the current time.",
      },
      {
        id: "queue",
        label: "Play queue",
        note: "Spotify and Apple Music's Up Next: drag or arrow buttons to reorder, remove per row, clear, and autoplay shown after.",
      },
      {
        id: "eq",
        label: "Equalizer",
        note: "Spotify and Apple Music's EQ: presets, six vertical band sliders, a live response curve, and Custom once you touch a band.",
      },
      {
        id: "radio",
        label: "Live radio",
        note: "TuneIn and BBC Sounds: genre filter, stations with what's on and how many are listening, a LIVE badge and what's next.",
      },
      {
        id: "setlist",
        label: "Concert setlist",
        note: "setlist.fm: one tour's shows as tabs, each night's songs in the order played with the encore split out, covers credited, tour debuts and rarities marked by how many nights a song came up, and save the night as a playlist.",
      },
      {
        id: "releases",
        label: "Release radar",
        note: "Spotify's Release Radar and Apple Music pre-add: Out now to save, Upcoming with a countdown and Pre-save.",
      },
      {
        id: "charts",
        label: "Weekly chart",
        note: "Spotify Charts and Billboard: rank with movement (up, down, new), peak and weeks on chart, switchable by region.",
      },
      {
        id: "metronome",
        label: "Metronome",
        note: "Soundbrenner and Pro Metronome: big BPM with tempo name, tap tempo, time signature, and an accented first beat.",
      },
      {
        id: "chords",
        label: "Chord sheet",
        note: "Ultimate Guitar: chords above the syllable they land on, transpose by semitone, capo shows shapes, hide chords to sing.",
      },
      {
        id: "devices",
        label: "Device picker",
        note: "Spotify Connect and Sonos: where it's playing now on top, volume for that device, then the list to switch.",
      },
      {
        id: "pay",
        label: "Name your price",
        note: "Bandcamp: format first, a minimum shown per format, quick amounts, and what the artist gets after fees.",
      },
      {
        id: "blend",
        label: "Shared taste blend",
        note: "Spotify Blend: two listeners, a match score, and each track marked with whose taste it came from; filter by person.",
      },
    ],
  },
  sports: {
    label: "Sports and fitness",
    variants: [
      {
        id: "live",
        label: "Live match centre",
        note: "Score and clock dominate; event feed newest first. Live state in danger red, sparingly.",
      },
      {
        id: "fixtures",
        label: "Fixtures and results",
        note: "Grouped by day; results show the score, fixtures the kick-off. Your team filter on top.",
      },
      {
        id: "table",
        label: "League table",
        note: "Position, played, GD, points, then form dots with W/D/L letters, not colour alone.",
      },
      {
        id: "player",
        label: "Player profile",
        note: "Season switcher drives every stat; per-90 figures beside totals.",
      },
      {
        id: "workout",
        label: "Workout tracker",
        note: "Rings for the day, sets ticked off in place with a rest timer.",
      },
      {
        id: "roster",
        label: "Team roster",
        note: "Position filter, number first, availability flags for injured and suspended.",
      },
      {
        id: "preview",
        label: "Match preview",
        note: "Form, head-to-head and expected line-ups. No odds.",
      },
      {
        id: "bracket",
        label: "Knockout bracket",
        note: "Pick-your-bracket, as in ESPN Tournament Challenge: a winner moves on, and changing a pick clears the rounds it fed.",
      },
      {
        id: "boxscore",
        label: "Line score and box score",
        note: "Points by period first, as Apple Sports and ESPN show, then a sortable player table per team.",
      },
      {
        id: "leaderboard",
        label: "Club leaderboard",
        note: "Strava-style club board: the period switch re-ranks, your row is tinted and the gap to the next place is spelled out.",
      },
      {
        id: "splits",
        label: "Run splits",
        note: "Per-km pace bars with the fastest in green; picking a split highlights it on the elevation profile, as Strava does.",
      },
      {
        id: "formation",
        label: "Formation picker",
        note: "Players move to the new shape when the formation changes, as in FotMob line-ups; click to set the captain.",
      },
      {
        id: "plan",
        label: "Training week",
        note: "A coached week as Runna and Garmin plans lay it out: session type by colour and word, ticked days fill the weekly km.",
      },
      {
        id: "classes",
        label: "Class booking",
        note: "Day tabs and type chips over a timetable, as ClassPass does; full classes offer a waitlist instead of a dead button.",
      },
      {
        id: "shotmap",
        label: "Shot map",
        note: "Dot size is xG and a filled dot is a goal, the FotMob convention; filter by team and read any shot.",
      },
      {
        id: "race",
        label: "Race countdown and pacer",
        note: "Countdown to the event, as Garmin Connect shows it, plus a goal-time pace calculator with checkpoint splits.",
      },
      {
        id: "tickets",
        label: "Stand picker",
        note: "Pick a stand on a schematic of the ground, sold-out stands disabled, then quantity and a running total.",
      },
      {
        id: "records",
        label: "Personal bests",
        note: "Best efforts by distance with every attempt's gap to the PB, as Strava and Nike Run Club list them.",
      },
      {
        id: "predictor",
        label: "Score predictor",
        note: "Steppers per fixture and clear scoring rules; locking in reveals results and points. A free-to-play game, no odds.",
      },
      {
        id: "zones",
        label: "Heart-rate zones",
        note: "Time in zone as one stacked bar, as WHOOP and Apple Fitness show it; edit max HR and every bpm range follows.",
      },
    ],
  },
  lms: {
    label: "Learning platform",
    variants: [
      {
        id: "catalogue",
        label: "Course catalogue",
        note: "Topic, level and length filters; card shows hours, rating and level.",
      },
      {
        id: "course",
        label: "Course detail",
        note: "Curriculum accordion with per-lesson ticks and an overall progress bar.",
      },
      {
        id: "lesson",
        label: "Lesson player",
        note: "Video, outline sidebar and timestamped notes. Next lesson always one click away.",
      },
      {
        id: "quiz",
        label: "Quiz with feedback",
        note: "One question at a time; check gives the why, not only right/wrong.",
      },
      {
        id: "student",
        label: "Student dashboard",
        note: "Continue card first, then due work sorted by date and a streak.",
      },
      {
        id: "instructor",
        label: "Instructor analytics",
        note: "Enrolments, completion funnel and the lesson where people drop off.",
      },
      {
        id: "grader",
        label: "Rubric grading",
        note: "Canvas SpeedGrader: one submission beside its rubric; click a rating per criterion and the score totals itself with the late penalty applied, then Submit moves on to the next ungraded student.",
      },
      {
        id: "flashcards",
        label: "Flashcard review",
        note: "Anki's loop: flip with Space, then rate Again to Easy with the next interval on each button; Again re-queues the card.",
      },
      {
        id: "path",
        label: "Learning path",
        note: "Duolingo's winding unit path: done, next and locked nodes; the next one opens a start card and unlocks the one after.",
      },
      {
        id: "assignment",
        label: "Assignment hand-in",
        note: "Google Classroom's layout: brief and rubric on the left, a Your work card with files, Turn in and Unsubmit on the right.",
      },
      {
        id: "gradebook",
        label: "What-if grades",
        note: "Canvas What-If scores: type a score, weighted groups recompute the final grade and letter; edits are marked and revertable.",
      },
      {
        id: "sessions",
        label: "Cohort live sessions",
        note: "Maven-style cohort schedule shown in your time zone, with day rollover; past calls offer the recording.",
      },
      {
        id: "discussion",
        label: "Course forum",
        note: "Threads tagged by lesson with votes, as Coursera and Ed Discussion do; filter to unanswered or instructor-answered.",
      },
      {
        id: "exercise",
        label: "Coding exercise",
        note: "Codecademy's split: task on the left, editor with its checks on the right; Run ticks each check, hints only for the failing ones.",
      },
      {
        id: "enroll",
        label: "Enrol box",
        note: "Udemy-style buy box: one course or all-access, coupon validated in place, struck-through price when it applies.",
      },
      {
        id: "mastery",
        label: "Skill mastery grid",
        note: "Khan Academy's mastery squares: five levels by fill, a legend under the grid, practise to move a skill up.",
      },
      {
        id: "transcript",
        label: "Searchable transcript",
        note: "Coursera's interactive transcript: search highlights matches and counts lines, click a line to jump there.",
      },
      {
        id: "planner",
        label: "Study pace planner",
        note: "Hours a week and study days in, finish date and minutes per session out, as Coursera's learning plan sets goals.",
      },
      {
        id: "league",
        label: "Weekly league",
        note: "Duolingo leagues: XP board with promotion and demotion zones marked by rule and colour, and the gap to promotion.",
      },
      {
        id: "placement",
        label: "Placement picker",
        note: "Goal, self-rated level and daily goal pick the starting unit, as Duolingo and Brilliant onboarding do, with a test as the alternative.",
      },
    ],
  },
  maps: {
    label: "Maps and navigation",
    variants: [
      {
        id: "search",
        label: "Map search",
        note: "Numbered list left, matching pins right; selection shown on both.",
      },
      {
        id: "directions",
        label: "Directions",
        note: "Mode tabs with durations, route options, steps list.",
      },
      {
        id: "turn",
        label: "Turn-by-turn",
        note: "Big next maneuver, lanes, speed limit, ETA bar. Few elements.",
      },
      {
        id: "place",
        label: "Place detail",
        note: "Photos, rating, hours, popular times; Directions is the one accent.",
      },
      {
        id: "transit",
        label: "Transit routes",
        note: "Chains of line badges; selected expands into an itinerary.",
      },
      {
        id: "locator",
        label: "Store locator",
        note: "Search, filters, x of y count, list synced to pins, empty state.",
      },
      {
        id: "explore",
        label: "Explore nearby",
        note: "Category chips over a map with a snap carousel. Browsing.",
      },
      {
        id: "trip",
        label: "Multi-stop trip",
        note: "Reorder stops; distance and time recompute.",
      },
      {
        id: "pickup",
        label: "Pickup pin",
        note: "Move the pin anywhere; the pickup snaps to the nearest legal spot and names the walk (Gojek, Uber).",
      },
      {
        id: "layers",
        label: "Map layers",
        note: "One base map (radio), any overlays (checkboxes), each with its own legend (Google Maps layers).",
      },
      {
        id: "delivery",
        label: "Order tracking",
        note: "One ETA, a five-step status rail and the courier moving on the route; the map is secondary (DoorDash, Deliveroo).",
      },
      {
        id: "share",
        label: "Share location",
        note: "Who and for how long, then a clear live state with one Stop (Google Maps, Find My).",
      },
      {
        id: "saved",
        label: "Saved lists",
        note: "Lists act as layers: each has its own pin shape and a visibility toggle (Google Maps Saved).",
      },
      {
        id: "report",
        label: "Report a hazard",
        note: "Big one-glance targets, an optional detail, and undo instead of a confirm dialog (Waze).",
      },
      {
        id: "offline",
        label: "Offline area",
        note: "Frame the area and see its size before downloading; expiry stated up front (Google Maps offline).",
      },
      {
        id: "parking",
        label: "Parking prices",
        note: "Prices on the pins recompute for the chosen stay; the cheapest is flagged in word and colour (SpotHero).",
      },
      {
        id: "geofence",
        label: "Place alert",
        note: "Radius drawn live as you drag, arrive/leave triggers and who hears about it (Life360, Find My).",
      },
      {
        id: "elevation",
        label: "Elevation profile",
        note: "Scrub the profile and the marker follows on the map, with grade at that point (Strava, Komoot).",
      },
      {
        id: "prices",
        label: "Price pills",
        note: "The price is the marker; a max-price slider thins them and opened ones turn grey (Airbnb, Zillow).",
      },
      {
        id: "clusters",
        label: "Marker clusters",
        note: "Counts merge and split with zoom; tapping a cluster zooms into it (Apple Maps, Mapbox clustering).",
      },
    ],
  },
  finance: {
    label: "Finance",
    variants: [
      {
        id: "accounts",
        label: "Balance and accounts",
        note: "Balance first, smaller cents, quick actions, accounts list. Every fintech home.",
      },
      {
        id: "transactions",
        label: "Transaction feed",
        note: "Day-grouped, monograms, category chips, search. Only credits get colour.",
      },
      {
        id: "budget",
        label: "Category budgets",
        note: "Spent vs cap per category; over-budget written out, not colour alone.",
      },
      {
        id: "cards",
        label: "Card controls",
        note: "Freeze, details, PIN, limits; frozen state shows on the card itself.",
      },
      {
        id: "send",
        label: "Transfer with fees",
        note: "Fee, rate, amount received and arrival shown before review (Wise).",
      },
      {
        id: "spending",
        label: "Spending donut",
        note: "Donut for the glance, ranked list for the numbers; row highlights slice.",
      },
      {
        id: "invoices",
        label: "Invoice table",
        note: "Outstanding/overdue/paid totals and status tabs with counts (Stripe, Mercury).",
      },
      {
        id: "insights",
        label: "Cash-flow insights",
        note: "Money in vs out by month plus notable changes. Business banking.",
      },
      {
        id: "split",
        label: "Split a bill",
        note: "Evenly, by amount or by shares on one list; the remainder is written out until it hits zero (Splitwise, Venmo).",
      },
      {
        id: "goals",
        label: "Savings goals",
        note: "Progress against a target and date, the monthly amount to get there, one-tap top-ups (Monzo Pots, Qapital).",
      },
      {
        id: "subscriptions",
        label: "Subscriptions",
        note: "Monthly total up top; cancelling shows the yearly saving and stays undoable (Rocket Money).",
      },
      {
        id: "request",
        label: "Request money",
        note: "The amount is the screen: keypad or typed digits, then who and what for, then a link to share (Cash App, Venmo).",
      },
      {
        id: "bills",
        label: "Bill calendar",
        note: "Month grid for when, list for what; autopay vs manual and the next-7-days total (Monarch, Copilot).",
      },
      {
        id: "networth",
        label: "Net worth",
        note: "One number, its change over the chosen range, then assets and liabilities that make it up (Monarch, Empower).",
      },
      {
        id: "approvals",
        label: "Spend approvals",
        note: "Policy flags beside the amount; approve the clean ones in bulk, undo from the other tabs (Ramp, Brex).",
      },
      {
        id: "receipt",
        label: "Payment detail",
        note: "One payment and everything you can do to it: recategorise, note, exclude, dispute (Monzo, Copilot).",
      },
      {
        id: "loan",
        label: "Loan calculator",
        note: "Monthly payment answers first; a term table shows what a longer loan costs in interest (NerdWallet, SoFi).",
      },
      {
        id: "portfolio",
        label: "Holdings",
        note: "Allocation bar sums the whole; one toggle swaps returns between dollars and percent (Wealthfront, Robinhood).",
      },
      {
        id: "credit",
        label: "Credit score",
        note: "Score on a banded gauge, then factors by impact, each with what to do about it (Credit Karma, Experian).",
      },
      {
        id: "paycheck",
        label: "Paycheck split",
        note: "Percentages per account with a remainder account, so the split always sums to 100 (N26 Spaces, Ally).",
      },
    ],
  },
  forex: {
    label: "Forex trading",
    variants: [
      {
        id: "chart",
        label: "Pair chart",
        note: "Candles per timeframe with 20/50 moving averages, volume and a crosshair OHLC readout (pointer or arrow keys); the last candle moves with the live price, and sell/buy sit on the bid and ask.",
      },
      {
        id: "watchlist",
        label: "Pairs watchlist",
        note: "Bid and ask set the way traders read them (big pip digits, small pipette), spread in pips, day range and change; cells flash on each tick by direction, with arrows so colour isn't the only cue.",
      },
      {
        id: "ticket",
        label: "Order ticket",
        note: "Sell or buy at the live bid/ask, lots, leverage, stop-loss and take-profit in pips with the prices and dollar amounts they mean, margin and risk against the balance; a placed order joins the open positions with live P/L.",
      },
      {
        id: "strength",
        label: "Currency strength",
        note: "A base × quote heatmap of pair moves and a ranked strength bar per currency, per period; the strongest against the weakest is the pair to look at, and every cell states its sign in text.",
      },
      {
        id: "calendar",
        label: "Economic calendar",
        note: "Releases by day with impact as bars and a word, actual against forecast and previous (beat or miss said in text), filters by impact and currency, and a countdown to the next high-impact event.",
      },
      {
        id: "converter",
        label: "Currency converter",
        note: "Amount, swap and live mid-market rate with its inverse, then what the recipient gets through a bank, a card and a transfer service once markups and fees are in; the cheapest is marked.",
      },
      {
        id: "account",
        label: "Account and margin",
        note: "Balance, live equity, floating P/L, used and free margin, and the margin level on a meter with the margin-call and stop-out lines; closing a position books its P/L into the balance (MetaTrader, cTrader).",
      },
      {
        id: "sizer",
        label: "Position size calculator",
        note: "Balance, risk per trade and stop distance give the lot size, units and pip value, with the loss at the stop said in one sentence; the stop sets the size, not the other way round (Babypips, Myfxbook).",
      },
      {
        id: "sessions",
        label: "Market sessions",
        note: "Sydney, Tokyo, London and New York on one 24-hour line in the zone you pick, the London–New York overlap marked, which are open now and what opens next; scrub the time to explore (Forex Factory).",
      },
      {
        id: "depth",
        label: "Depth of market",
        note: "A price ladder with resting size per level as bars, spread and the bid/ask totals, a cumulative switch, and a click on a level stages a limit order there (cTrader DoM).",
      },
      {
        id: "sentiment",
        label: "Client sentiment",
        note: "Share of traders long and short per pair with the weekly change, sorted by how one-sided it is, and a plain contrarian reading for crowded pairs (IG client sentiment).",
      },
      {
        id: "alerts",
        label: "Price alerts",
        note: "Pair, crosses above or below, and a price checked against the live quote; active alerts count pips left and move to Triggered when price crosses (TradingView).",
      },
      {
        id: "journal",
        label: "Trade journal",
        note: "Closed trades with net, win rate, profit factor and average win against loss, an equity curve, and pair and side filters that recompute everything (Myfxbook, Edgewonk).",
      },
      {
        id: "copy",
        label: "Copy trading",
        note: "Traders sorted by return, risk or popularity with drawdown beside every return; pick one, set an amount and a copy stop-loss, then copy or stop (eToro CopyTrader).",
      },
      {
        id: "correlation",
        label: "Pair correlation",
        note: "Pick a pair and see the others ranked from moves-together to moves-opposite as diverging bars and in words, per period, with a note when two trades are one bet (Myfxbook, OANDA).",
      },
      {
        id: "swaps",
        label: "Swap and rollover",
        note: "Overnight swap per pair for long or short, scaled to your size and nights held, with Wednesday's triple charge and the weekend counted and pairs that pay you marked (MetaTrader specs).",
      },
      {
        id: "wallet",
        label: "Multi-currency balances",
        note: "Balances per currency, the total in the one you pick, and a convert step with the fee stated, a rate lock that counts down, and a balance check before money moves (Wise, Revolut).",
      },
      {
        id: "pivots",
        label: "Pivot points",
        note: "Classic, Fibonacci, Camarilla or Woodie levels from yesterday's bar, drawn on one scale with the live price and a sentence on which levels it sits between (Investing.com).",
      },
      {
        id: "technicals",
        label: "Technical summary",
        note: "Oscillators and moving averages vote buy, neutral or sell per timeframe; a gauge shows the verdict and the table shows every vote behind it (TradingView ratings).",
      },
      {
        id: "news",
        label: "FX news wire",
        note: "Time-stamped headlines tagged by currency and impact, filtered to the currencies you trade; each opens its summary in place and read items fade (Forex Factory, FXStreet).",
      },
    ],
  },
  filters: {
    label: "CSS filters",
    variants: [
      {
        id: "playground",
        label: "Filter playground",
        note: "A slider per filter function, photo-app presets, a draggable before/after split and the shortest filter value to copy (functions at their default left out).",
      },
      {
        id: "glass",
        label: "Frosted glass",
        note: "backdrop-filter blur and saturate on a bar, a card and a sheet over a busy photo, a semi-opaque tint as fallback, and a warning when tint and blur are too low for legible text.",
      },
      {
        id: "hover",
        label: "Hover effects",
        note: "Grey until hover or focus, a spotlight that blurs and dims the other cards, and blur-up loading from a tiny placeholder; keyboard focus triggers the same, reduced motion drops the transitions.",
      },
      {
        id: "shadow",
        label: "Shadows and SVG filters",
        note: "drop-shadow follows a shape's alpha where box-shadow traces its box; duotone through an SVG colour table and a gooey merge from blur plus alpha contrast, via filter: url().",
      },
      {
        id: "reveal",
        label: "Spoilers and sensitive media",
        note: "Spoiler text and a graphic photo stay blurred until asked for, each a button that blurs back on a second press; the blur keeps the shape of what is hidden so the reader can choose (Discord, Reddit, X).",
      },
      {
        id: "display",
        label: "Display modes",
        note: "Smart invert, night shift, grayscale and dim applied to a whole screen as one filter, with the photo inverted back under smart invert so it still looks right (iOS display accommodations, Dark Reader).",
      },
      {
        id: "colorblind",
        label: "Colour-vision simulation",
        note: "A red and green uptime strip seen through protanopia, deuteranopia, tritanopia and achromatopsia matrices in an SVG feColorMatrix, then fixed by adding a shape (Chrome DevTools rendering emulation, Atlassian status pages).",
      },
      {
        id: "focus",
        label: "Focus mode",
        note: "The paragraph you are on stays sharp while the rest fades and softens with opacity and a small blur; arrow keys move it and a switch turns it off (iA Writer, Ulysses typewriter mode).",
      },
      {
        id: "ambient",
        label: "Ambient glow",
        note: "A blurred, oversaturated copy of the cover sits behind the player so the room takes its colour, with a slider for how much; the glow is decoration, hidden from screen readers (YouTube ambient mode, Apple Music).",
      },
      {
        id: "colorway",
        label: "Colourway preview",
        note: "One product render turned into every colourway with hue-rotate, swatches drawn through the same filter so they match exactly; a stand-in until the real photos load (Nike By You, Allbirds).",
      },
      {
        id: "states",
        label: "Button states by filter",
        note: "brightness() for hover and press and grayscale plus opacity for disabled: three rules that fit every colour a theme adds later, next to the CSS (GitHub Primer fallback states, Bootstrap).",
      },
      {
        id: "maptiles",
        label: "Map tile styles",
        note: "One light raster map turned dark, muted or vintage by filtering only the tile layer, so pins and their labels keep their real colours (Leaflet dark-mode recipes, Strava, Komoot).",
      },
      {
        id: "sticker",
        label: "Sticker outlines",
        note: "Four hard drop-shadows trace any cut-out's alpha into a die-cut white border, a soft fifth lifts it off the board; add stickers from a sheet, press one to peel it off (iMessage, Telegram, Notion).",
      },
      {
        id: "unavailable",
        label: "Sold out, still shown",
        note: "Sold-out items stay in the grid drained by grayscale and opacity, with a label in words and a Notify me, low stock flagged, and a switch to hide them (Zalando, Nike, Everlane).",
      },
      {
        id: "blend",
        label: "Blend modes",
        note: "An accent block and a headline over a photo through eight mix-blend-modes, from multiply tints to color hue swaps: a design tool's layer panel in CSS, with the value to copy (Figma, Spotify campaign art).",
      },
      {
        id: "strength",
        label: "Look and strength",
        note: "Pick a look, then scale it from none to full with one slider instead of nine, and hold a button (pointer or Space) to see the original (Instagram, VSCO, Lightroom).",
      },
      {
        id: "legend",
        label: "Chart series focus",
        note: "Hover or focus a legend entry to light its line while the others drain to grey, press to keep it; context stays visible where hiding series would lose it (Stripe Dashboard, Datawrapper).",
      },
      {
        id: "lens",
        label: "Lens reveal",
        note: "A sharp, true-colour circle follows the pointer over a blurred grey photo, clip-path on a second copy; arrow keys move it, a slider sizes it and an X-ray mode inverts inside (product teardown and before/after pages).",
      },
      {
        id: "svglab",
        label: "SVG filter recipes",
        note: "Posterize, emboss, wave, film grain and threshold, each a few SVG filter primitives applied through filter: url(), with an amount slider where it has one (Codrops, SVG filter collections).",
      },
      {
        id: "stale",
        label: "Stale data while refreshing",
        note: "Refresh keeps the old numbers on screen, dimmed and softened with aria-busy, until the new ones land: nothing blanks or jumps and a stale figure isn't easy to copy (Vercel, Linear, Stripe).",
      },
    ],
  },
  celebrate: {
    label: "Celebrations",
    variants: [
      {
        id: "burst",
        label: "Confetti launcher",
        note: "A burst from the button you pressed, cannons from the bottom corners or rain from the top, in theme colours on one canvas; reduced motion skips the particles and lets the message confirm.",
      },
      {
        id: "goal",
        label: "Goal reached",
        note: "Quiet notes at the halfway and three-quarter marks, confetti only at the finish, and the card turns into the next step instead of a dead end (Monarch, savings apps).",
      },
      {
        id: "streak",
        label: "Streak and badge unlock",
        note: "A week of days fills one lesson at a time; the seventh unlocks a badge in a panel with the numbers behind it, focus moved in and back out, Escape to close (Duolingo, Canva, NYT Games).",
      },
      {
        id: "inbox",
        label: "Inbox zero",
        note: "Ticking the last task turns the list into an all-done state with a small soft burst, while an Undo toast stays a few seconds in case the tick was a slip (Fresha, Things).",
      },
      {
        id: "checkout",
        label: "Payment received",
        note: "Pay turns into a short processing state, then a drawn check, the order number and where the receipt went, with one small burst from the check and the next step beside it (Stripe Checkout, Shopify).",
      },
      {
        id: "levelup",
        label: "Level up",
        note: "Each lesson fills an XP bar; crossing the line bumps the level badge, bursts from the button and lists what the new level unlocks, so the reward is concrete (Duolingo, Habitica).",
      },
      {
        id: "sale",
        label: "First sale",
        note: "The first order gets cannons and a card of its own; every order after it just joins the list, because a party for every sale stops meaning anything (Shopify, Gumroad).",
      },
      {
        id: "wrapped",
        label: "Year in review",
        note: "Story cards with progress segments, tap right or press the arrow for the next stat, building to a personality and a share; confetti waits for the last card (Spotify Wrapped, Strava Year in Sport).",
      },
      {
        id: "kudos",
        label: "Kudos and reactions",
        note: "Reactions under an activity toggle with their counts, and adding one floats a few of the emoji up from the bar; the second press takes it back (Strava kudos, Slack, LinkedIn).",
      },
      {
        id: "scratch",
        label: "Scratch card",
        note: "Scratch a canvas layer off with the pointer; past about 45% it clears itself, bursts and hands over a code to copy, and a Reveal button does it all from the keyboard (Google Pay rewards, Revolut).",
      },
      {
        id: "certificate",
        label: "Certificate",
        note: "The certificate fills in as you type your name, is checked before it's issued, then celebrates once and offers a link to share (Coursera, Canva Design School, LinkedIn Learning).",
      },
      {
        id: "launch",
        label: "Launch countdown",
        note: "A countdown from a fixed start that turns, at zero or on Skip, into the launch itself: cannons, a live dot and an upvote count that keeps climbing (Product Hunt launch day, Kickstarter).",
      },
      {
        id: "fireworks",
        label: "Fireworks",
        note: "Click the night sky for a round, one-colour burst where you clicked, or play a finale of seven; the sky is the theme's accent mixed with black so it stays dark in any theme (New Year moments in Google, X).",
      },
      {
        id: "emojirain",
        label: "Emoji rain in chat",
        note: "Send a message with congrats, happy birthday, thanks or snow and its emoji rains over the chat for a few seconds; suggestions send in one press and reduced motion keeps the message only (Microsoft Teams, iMessage, Google Chat).",
      },
      {
        id: "record",
        label: "Personal record",
        note: "Log a set and it's judged by estimated one-rep max: a PR gets a burst, a trophy and a PR tag in the history, anything else an honest gap to your best (Strong, Hevy, Strava PRs).",
      },
      {
        id: "deploy",
        label: "Deploy is live",
        note: "Deploy streams a build log line by line, then swaps it for the live site's preview, its URL to copy and cannons; Redeploy starts again (Vercel, Netlify).",
      },
      {
        id: "referral",
        label: "Referral reward",
        note: "Three slots fill with each friend who joins, the count left is in words, and the third swaps the pitch for the reward under confetti rain (Dropbox, Revolut, Notion referrals).",
      },
      {
        id: "league",
        label: "League promotion",
        note: "Each lesson adds XP and the leaderboard re-sorts with rows sliding to their new place; entering the dashed promotion zone fires once from your row (Duolingo leagues).",
      },
      {
        id: "upgrade",
        label: "Welcome to Pro",
        note: "After upgrading, the plan card turns into a thank you and what just switched on, cards fading in one by one under confetti rain, with the first thing to do next (WeTransfer, Voicenotes, Monarch).",
      },
      {
        id: "share",
        label: "Shareable result",
        note: "A solved puzzle's grid, stats and guess distribution with today's bar lit, and Share copies the result as emoji text anyone can paste, with a select-it fallback if copy is blocked (Wordle, NYT Games).",
      },
    ],
  },
  wayfinding: {
    label: "Pagination and breadcrumbs",
    variants: [
      {
        id: "numbered",
        label: "Numbered pages",
        note: "First, last and a window around the current page with gaps, a constant button count so nothing jumps, the range in words, page size that keeps your row, go-to-page; narrow screens get Page 3 of 20.",
      },
      {
        id: "loadmore",
        label: "Load more or infinite",
        note: "The same catalogue with a Load more button (says how many are left, footer stays reachable) or infinite scroll on a sentinel with a back-to-top; both end with that's everything.",
      },
      {
        id: "cursor",
        label: "Cursor (Newer / Older)",
        note: "For feeds with no stable total: Newer and Older with the cursor in the URL, and a new-events pill rather than shifting the list while you read.",
      },
      {
        id: "trail",
        label: "Breadcrumb trail",
        note: "Home first, current page as text with aria-current, the middle folded into a … menu on long paths, a single back link on narrow screens, and the matching BreadcrumbList JSON-LD.",
      },
      {
        id: "switcher",
        label: "Path switcher",
        note: "Team / project / environment where each crumb is also a filterable menu of its siblings; switching a level resets the levels below to their defaults.",
      },
      {
        id: "range",
        label: "Range and arrows",
        note: 'No page numbers at all: "51–100 of 389" and two arrows in the list toolbar, with a page size that keeps your first row; Gmail and Google Drive page this way because mail is read from the top, not by page.',
      },
      {
        id: "alpha",
        label: "A–Z index",
        note: "Every letter shown, empty letters dimmed and inert so the alphabet never reflows; jumping by first letter suits glossaries and directories where people know the name (BBC A–Z, contact lists).",
      },
      {
        id: "docnav",
        label: "Previous / next pages",
        note: "Docs footer pager as two cards naming the page and its section, plus how far you are in the guide, so the end of a page is a way on rather than a dead end (Stripe, MDN, Vercel docs).",
      },
      {
        id: "toc",
        label: "On this page",
        note: 'A table of contents that follows your reading position (scroll spy) and jumps on click inside the article; on narrow screens it folds into an "On this page" menu above the text (Stripe docs, MDN, GitHub READMEs).',
      },
      {
        id: "scrubber",
        label: "Timeline scrubber",
        note: "A slider over months with a bubble naming where you'll land before you let go; years of photos are too long to page, so you jump by date instead (Google Photos, Apple Photos).",
      },
      {
        id: "dots",
        label: "Page dots",
        note: "One dot per screen on a swipeable track: the dots follow the swipe, a tap jumps, and the last screen swaps Next for the real action (iOS page control, onboarding carousels).",
      },
      {
        id: "pathbar",
        label: "Editable path bar",
        note: "Crumbs to click, and a click on the bar's end turns it into a text field to paste or type a path; a wrong path says so in place (Windows File Explorer, macOS Go to Folder).",
      },
      {
        id: "facets",
        label: "Trail and filter chips",
        note: "Category crumbs say where you are, removable chips say how you narrowed it, and the count updates as either widens the results; the retail pattern at Zalando, REI and ASOS.",
      },
      {
        id: "recent",
        label: "History trail",
        note: "On a wiki of cross-links the path you took beats the hierarchy: back, forward and the last few pages you visited sit above the page, and following a link drops forward history like a browser (Notion).",
      },
      {
        id: "archive",
        label: "Date archive",
        note: "Years as tabs and a month grid with post counts, empty months dimmed; when readers remember a post by when it came out, browsing by date beats page 7 of 12 (blog and changelog archives).",
      },
      {
        id: "checkout",
        label: "Checkout trail",
        note: "Cart › Information › Shipping › Payment as breadcrumbs: done steps link back, steps ahead are plain text, and Continue validates before moving on, so the trail doubles as progress (Shopify checkout).",
      },
      {
        id: "minimap",
        label: "Document minimap",
        note: "The whole guide drawn to scale in a strip beside the text, with a window over what's on screen: click or drag the strip to move, and find marks every match on it, so you see where they cluster before scrolling (VS Code and Sublime Text minimaps).",
      },
      {
        id: "tree",
        label: "Docs sidebar tree",
        note: "The current page highlighted with its ancestors already open, folders that open on click, and a filter that opens whatever matches (Stripe docs, MDN).",
      },
      {
        id: "filmstrip",
        label: "Counter and filmstrip",
        note: '"3 / 12" says how far you are, a thumbnail strip shows what\'s next and keeps the current one centred, and arrow keys page when the viewer has focus (Airbnb photo tour, Google Photos).',
      },
      {
        id: "series",
        label: "Article series",
        note: '"Part 2 of 5" above the article, every part listed with the read ones ticked and a progress bar, and the next part as the obvious way on (Smashing Magazine, dev.to series).',
      },
    ],
  },
  clocks: {
    label: "Clocks and timers",
    variants: [
      {
        id: "wall",
        label: "Wall clocks",
        note: "One live time on five faces (station, numerals, roman, minimal, dots) with tick or sweep seconds and a night dial, so the styles compare like for like.",
      },
      {
        id: "world",
        label: "World clock",
        note: "Cities with local time, day shift and offset from home (half-hour zones and daylight saving from Intl); hour strips shade night, day and 9–5 to find a meeting slot, with markers on a UTC offset line.",
      },
      {
        id: "countdown",
        label: "Countdowns",
        note: "One deadline as flip tiles, unit rings or a sale banner; presets or a date you pick, leading zero units dropped, and a finished state instead of a stuck 00:00.",
      },
      {
        id: "timer",
        label: "Timer and stopwatch",
        note: "Timer with presets, ±1 min and a draining ring; stopwatch with laps naming the fastest and slowest. Both keep timestamps, not tick counts, so background tabs don't drift; Space, L and R work.",
      },
      {
        id: "pomodoro",
        label: "Pomodoro",
        note: "Focus, short and long breaks (every fourth), the page tint follows the phase, finished rounds count against the task you picked, auto-start and a fast demo mode.",
      },
      {
        id: "digital",
        label: "Digital styles",
        note: "Seven-segment LCD, flip tiles, a word clock to the nearest five minutes, a binary BCD clock and a 24-hour day dial, with a 12/24-hour switch.",
      },
      {
        id: "alarm",
        label: "Alarm list",
        note: "Alarms with switches, repeat-day chips and a header saying when the next one rings (iOS and Android Clock); rows expand to edit time, label and days in place.",
      },
      {
        id: "sleep",
        label: "Bedtime dial",
        note: "A 24-hour ring with draggable bedtime and wake handles (arrow keys too); the arc is time in bed, checked against a sleep goal, as iOS Sleep and Fitbit schedules do.",
      },
      {
        id: "chess",
        label: "Chess clock",
        note: "Two halves, tap your side to end your turn (Space works), blitz and rapid controls with increment, amber under 20 s and a flag instead of 0:00, like Chess.com's clock.",
      },
      {
        id: "interval",
        label: "Interval timer",
        note: "Work, rest, rounds and warm-up steppers turn into a strip of segments with the total; running it lights the segment with a big countdown and what's next (Seconds, Strava intervals).",
      },
      {
        id: "relative",
        label: "Relative timestamps",
        note: "One feed, three formats: relative, smart (relative today, weekday this week, date beyond, as Slack and GitHub do) and absolute; hover for the full date, new items age live.",
      },
      {
        id: "daylight",
        label: "Daylight arc",
        note: "The sun's path from sunrise to sunset with blue-hour bands and night shading, a time scrubber naming the light and the daylight left, per city (weather apps' sun card).",
      },
      {
        id: "progress",
        label: "Day and year progress",
        note: "How much of today, the week, the month and the year is gone as labelled bars; switch to work hours or a Sunday week. Glanceable time-left without date maths.",
      },
      {
        id: "multi",
        label: "Multiple timers",
        note: "Kitchen-style concurrent timers from presets or a custom length, sorted by what finishes first, each with pause, +1 min and a done state that waits to be cleared (smart speakers, Google Clock).",
      },
      {
        id: "visual",
        label: "Visual timer",
        note: "A red wedge on a 60-minute dial that shrinks as time passes, the classroom Time Timer: drag the dial or use arrow keys to set it, read what's left without numbers.",
      },
      {
        id: "picker",
        label: "Dial time picker",
        note: "Material's clock-face picker: pick the hour, it hands over to minutes, AM/PM beside; tap the readout to go back, or swap the dial for typed fields.",
      },
      {
        id: "hours",
        label: "Opening hours",
        note: "Open now · closes 18:00 as maps listings show it, 'closes soon' in the last hour, the week with today marked, a holiday exception, and a day-and-time check.",
      },
      {
        id: "agenda",
        label: "Day timeline with now line",
        note: "Calendar day with a red now line: past events fade, the current one is tinted, the header counts down to the next, and Join appears five minutes before a call (Google Calendar, Fantastical).",
      },
      {
        id: "timeout",
        label: "Session timeout",
        note: "Banking-style idle warning: a ring counts down the last minute, turns red near the end, Stay signed in restarts and running out lands on a signed-out state that kept your draft.",
      },
      {
        id: "breathe",
        label: "Breathing pacer",
        note: "A circle that grows, holds and shrinks with the step and its count inside, as Apple Breathe and Calm pace it; box, 4-7-8 and coherent patterns, cycles counted.",
      },
    ],
  },
  investing: {
    label: "Investing",
    variants: [
      {
        id: "portfolio",
        label: "Portfolio overview",
        note: "Total value, signed change, 1D–ALL switch, holdings list.",
      },
      {
        id: "holding",
        label: "Asset detail",
        note: "Chart, stats with plain-language notes, 52-week range, your position.",
      },
      {
        id: "trade",
        label: "Order ticket",
        note: "Buy/sell, market/limit, dollars vs shares, estimate, review step.",
      },
      {
        id: "watchlist",
        label: "Watchlist sparklines",
        note: "Star, sparkline coloured by direction, signed %; gainers/losers filter.",
      },
      {
        id: "allocation",
        label: "Allocation and rebalance",
        note: "Current vs target with drift and trade preview (Wealthfront).",
      },
      {
        id: "markets",
        label: "Markets and movers",
        note: "Index cards and movers grid. Discovery, not portfolio.",
      },
      {
        id: "crypto",
        label: "Crypto wallet",
        note: "Balance, send/receive/swap, tokens vs activity, scam warning near actions.",
      },
      {
        id: "goals",
        label: "Goals and projection",
        note: "Progress, projection with likely-range band, contribution slider.",
      },
      {
        id: "dividends",
        label: "Dividend income",
        note: "Twelve monthly bars you can pick to see who pays that month, the yearly total and monthly average, and a reinvest switch that changes next year's estimate (M1, Snowball, Trading 212).",
      },
      {
        id: "earnings",
        label: "Earnings calendar",
        note: "A week strip with how many companies report each day, then who, before open or after close, the EPS estimate and their beat record; one switch narrows it to what you own (Perplexity Finance, Robinhood).",
      },
      {
        id: "screener",
        label: "Stock screener",
        note: "Sector, P/E ceiling and yield floor with presets that set them, a live match count, sortable columns and an empty state that says what to loosen (Finviz, Yahoo Finance).",
      },
      {
        id: "heatmap",
        label: "Market heatmap",
        note: "Tiles sized by index weight and shaded by the move, grouped by sector with each sector's weighted change; 1D/1W, and every tile says its move in text (Finviz map).",
      },
      {
        id: "recurring",
        label: "Recurring investment",
        note: "Amount, cadence and asset with the next four buy dates, fractional shares and the yearly total spelled out, then a set-up state you can pause or edit (Robinhood, Acorns).",
      },
      {
        id: "roundups",
        label: "Round-ups",
        note: "Card purchases rounded up to the next dollar with a 1–10× multiplier, purchases you can leave out, and a progress bar to the amount that triggers an investment (Acorns).",
      },
      {
        id: "compare",
        label: "Compare performance",
        note: "Up to four tickers and the index rebased to 0% at the start so different prices compare fairly, range switch, and each return in the legend as text (Google Finance).",
      },
      {
        id: "options",
        label: "Options chain",
        note: "Expiry tabs, calls or puts, in-the-money rows shaded around a share-price divider; the picked contract restated as cost, breakeven, the move it needs and max loss (Robinhood).",
      },
      {
        id: "orders",
        label: "Order history",
        note: "Open, filled and cancelled in tabs with counts; open orders cancel in place and move tabs, and each order opens a timeline of fills (Robinhood, Schwab).",
      },
      {
        id: "lots",
        label: "Tax lots",
        note: "First in, highest cost or pick lots by hand; the sale splits into short- and long-term gain with an estimated tax, and recent buys raise a wash-sale note (Fidelity, Wealthfront).",
      },
      {
        id: "risk",
        label: "Risk profile",
        note: "Two questions suggest a risk level, a slider overrides it with a way back, and the stock/bond mix and a bad/typical/good 10-year outcome update live (Betterment, Wealthfront).",
      },
      {
        id: "analyst",
        label: "Analyst ratings",
        note: "Buy/hold/sell as one bar with counts, the price-target range with today's price and the average on it, upside in words, and how the consensus moved (TipRanks, Robinhood).",
      },
    ],
  },
  inputs: {
    label: "Inputs",
    variants: [
      {
        id: "combobox",
        label: "Searchable select",
        note: "Pick one of 10+: type to filter, arrows, Enter, Esc restores.",
      },
      {
        id: "multiselect",
        label: "Multi-select chips",
        note: "Stays open while toggling; Backspace removes last chip; Clear all.",
      },
      {
        id: "creatable",
        label: "Creatable labels",
        note: "Open vocabularies; quoted Create 'x' row only when nothing matches.",
      },
      {
        id: "datepicker",
        label: "Date range picker",
        note: "Start to end with band, hover preview, presets.",
      },
      {
        id: "async",
        label: "Async search",
        note: "Idle, loading skeleton and empty states kept distinct.",
      },
      {
        id: "tags",
        label: "Tag input",
        note: "Enter or comma adds, Backspace removes, suggestions.",
      },
      {
        id: "slider",
        label: "Range slider",
        note: "Two thumbs over a histogram of results; live count.",
      },
      {
        id: "otp-segmented",
        label: "Segmented, stepper, switches",
        note: "Instant-apply settings: segments for 2–4 options, bounded stepper.",
      },
      {
        id: "otp",
        label: "One-time code",
        note: "Six boxes that act as one field: typing advances, Backspace steps back, a pasted code fills them all and the last digit verifies by itself (Slack, Stripe sign-in).",
      },
      {
        id: "phone",
        label: "Phone number",
        note: "Country picker carrying the dial code, digits formatted to that country's pattern as you type, a pasted +code switches country, and a digits-left hint until it's complete.",
      },
      {
        id: "amount",
        label: "Money amount",
        note: "One big grouped number with the symbol fixed in front, two decimals at most, quick amounts and Max, the balance as an inline limit, and the converted value (Wise, Cash App).",
      },
      {
        id: "password",
        label: "New password",
        note: "Show/hide, a live rule checklist, a four-step meter that rewards length, a common-password warning, and a confirm field that only complains once you type (1Password, Dropbox).",
      },
      {
        id: "mention",
        label: "Mentions",
        note: "@ for people and # for channels open a filtered list from the message box; arrows, Enter or Tab insert, Esc dismisses; sent messages show mentions as tokens (Slack, GitHub).",
      },
      {
        id: "color",
        label: "Colour field",
        note: "Preset swatches, hue and lightness sliders and a forgiving hex field (3 or 6 digits, # optional), with a live label preview and its text-contrast verdict (Linear and GitHub labels).",
      },
      {
        id: "rating",
        label: "Star rating with follow-up",
        note: "Stars with a word per score and hover preview, a radio group for the keyboard; the chips that follow switch between praise and problems with the score (Uber, Airbnb reviews).",
      },
      {
        id: "duration",
        label: "Natural duration",
        note: "Type time the way you'd say it (1h 30m, 90m, 1.5h, 2:15) and read it back normalised before logging; arrows nudge by 15 min (Harvest, Linear estimates).",
      },
      {
        id: "cascader",
        label: "Cascading category",
        note: "Miller columns that open each level beside the last, a breadcrumb of the path, and a search that lists matching full paths instead (Finder columns, marketplace listing forms).",
      },
      {
        id: "query",
        label: "Filter query",
        note: "Search with key:value filters: the word being typed gets key then value suggestions, filters show as removable chips with unknown ones flagged, and results follow each keystroke (GitHub issues).",
      },
      {
        id: "card",
        label: "Card details",
        note: "Number, expiry and CVC in one composite field: brand detected from the first digits sets grouping and CVC length, Luhn check, auto-advance, expired months rejected (Stripe Elements).",
      },
      {
        id: "scrub",
        label: "Scrubbable numbers",
        note: "Design-tool inspector fields: drag the label to scrub (Shift ×10), arrows step, type maths like 240*2 or +16, Esc reverts, values clamp and the shape follows (Figma).",
      },
    ],
  },
  overlays: {
    label: "Overlays",
    variants: [
      {
        id: "command",
        label: "Command palette",
        note: "Grouped commands, keyboard-first, shortcut chips. Pair with a visible trigger.",
      },
      {
        id: "toasts",
        label: "Toast stack",
        note: "Max 3, auto-dismiss paused on hover; Undo beats a confirm step.",
      },
      {
        id: "popover",
        label: "Anchored popover",
        note: "CSS anchor positioning with flip near edges; absolute fallback.",
      },
      {
        id: "dropdown",
        label: "Dropdown menu",
        note: "Icons, shortcuts, one submenu level, checkbox items, destructive last.",
      },
      {
        id: "dialog",
        label: "Confirm dialog",
        note: "Irreversible actions only; focus on confirm, Esc closes.",
      },
      {
        id: "drawer",
        label: "Side sheet",
        note: "Row details without leaving the list.",
      },
      {
        id: "tooltip",
        label: "Icon tooltips",
        note: "600ms delay, instant between neighbours; labels icon buttons.",
      },
      {
        id: "hovercard",
        label: "User hover card",
        note: "Preview on hover with close grace; keep a real link.",
      },
      {
        id: "context",
        label: "Context menu",
        note: "Right-click, Shift+F10 or a ⋯ button open the same menu at the pointer, clamped inside the frame, as in Figma and Finder; arrow keys move, Enter runs.",
      },
      {
        id: "sheet",
        label: "Bottom sheet",
        note: "Peek, half and full snap points over a map, as in Apple Maps and Google Maps; drag the handle or press ↑↓, a tap steps to the next height.",
      },
      {
        id: "lightbox",
        label: "Photo lightbox",
        note: "Full-frame photo with a counter, arrows and a thumbnail strip, as in Airbnb's photo tour; ←→ browse, Esc returns to the grid.",
      },
      {
        id: "tour",
        label: "Coachmark tour",
        note: "Dims the page and rings one control at a time with Back, Next and Skip, like Intercom product tours; three steps at most, and it can be restarted.",
      },
      {
        id: "type-confirm",
        label: "Type to confirm",
        note: "For deletes that can't be undone, the button unlocks only once the name is typed, as GitHub, Plane and Braintrust do; lists what goes with it.",
      },
      {
        id: "mention",
        label: "@mention picker",
        note: "Typing @ opens a filtered people list above the composer, as in Slack and GitHub; ↑↓ and Enter or Tab insert the handle, which renders as a chip.",
      },
      {
        id: "inbox",
        label: "Notification centre",
        note: "Bell with an unread count opens an inbox with All and Mentions tabs, per-item read and archive, and Mark all read, as in GitHub and Linear.",
      },
      {
        id: "dial",
        label: "Speed dial",
        note: "One floating button fans out labelled actions over a scrim, Material's speed dial as in Google Drive mobile; for 3 to 6 create actions.",
      },
      {
        id: "selection",
        label: "Selection toolbar",
        note: "Selecting text raises a small toolbar over it to highlight, comment or copy, as in Medium and Notion; the toolbar keeps the selection while clicked.",
      },
      {
        id: "bulk-bar",
        label: "Bulk action bar",
        note: "Ticking rows slides up a floating bar with the count, the total and batch actions, as in Expensify and Dovetail; Esc or × clears the selection.",
      },
      {
        id: "compose",
        label: "Docked compose window",
        note: "A non-modal draft docked bottom-right that minimises to its title or goes full screen, as Gmail's compose does, so you can read the inbox while writing.",
      },
      {
        id: "shortcuts",
        label: "Shortcuts sheet",
        note: "Press ? for every shortcut grouped and searchable, with a Mac or Windows key toggle, as in Dovetail, VEED and GitHub.",
      },
    ],
  },
  effects: {
    label: "CSS effects",
    variants: [
      {
        id: "grid-bg",
        label: "Dotted grid hero",
        note: "Masked dot grid behind a hero. Safest effect: low contrast, free to render.",
      },
      {
        id: "glass",
        label: "Glass panels",
        note: "Frosted cards over colour blobs. Needs colour behind; blur is costly, keep few.",
      },
      {
        id: "gradient-border",
        label: "Gradient border plan",
        note: "Rotating conic border on the recommended plan only.",
      },
      {
        id: "spotlight",
        label: "Spotlight cards",
        note: "Border and fill light up under the pointer via CSS vars; plain on touch.",
      },
      {
        id: "tilt",
        label: "3D tilt cards",
        note: "Pointer-driven ±8° tilt with glare. Low-text cards only.",
      },
      {
        id: "aurora",
        label: "Aurora hero",
        note: "Drifting soft colour fields behind hero text. One per page.",
      },
      {
        id: "text-effects",
        label: "Gradient headline",
        note: "One gradient word, one shine sweep, outlined stats. Never on body copy.",
      },
      {
        id: "grain",
        label: "Grain gradient CTA",
        note: "SVG noise removes gradient banding. Toggle to compare.",
      },
      {
        id: "meteors",
        label: "Meteor shower",
        note: "Thin streaks fall at seeded random delays behind a launch headline, as on Vercel and Magic UI launch pages; never in step, and still under reduced motion.",
      },
      {
        id: "mesh",
        label: "Mesh gradient",
        note: "Three accent fields over the surface glide to a new layout on Shuffle, in the spirit of Stripe's hero; registered custom properties let the gradient itself transition.",
      },
      {
        id: "typewriter",
        label: "Typed keyword",
        note: "One word of the headline types and deletes itself through a list behind a blinking caret, a landing-page staple; the rest stays still, screen readers get the full list, and Pause stops it.",
      },
      {
        id: "ripple",
        label: "Ink ripple",
        note: "Material Design's ink ripple: a circle grows from the exact press point on switches and buttons, from the centre for keyboard presses.",
      },
      {
        id: "dock",
        label: "Magnifying dock",
        note: "The macOS Dock: icons grow by distance from the pointer and push neighbours aside, and an opened app bounces and gets a dot. Mouse only; touch gets plain icons.",
      },
      {
        id: "orbit",
        label: "Orbiting integrations",
        note: "Tool icons circle the product logo on two counter-rotating rings, as on integration pages such as Linear's; chips pick one and say what it does.",
      },
      {
        id: "retro-grid",
        label: "Retro grid floor",
        note: "A perspective grid scrolls toward the viewer and fades at the horizon, as on Vercel conference pages; a flat headline sits on top, and the grid can be paused.",
      },
      {
        id: "compare",
        label: "Before/after slider",
        note: "Drag or use arrow keys to wipe between the original and the graded photo, a clip-path reveal like Lightroom's and Topaz's before/after demos.",
      },
      {
        id: "odometer",
        label: "Rolling odometer",
        note: "Each digit rolls on its own 0–9 strip so only the places that change move, like Robinhood's price ticker; screen readers get the plain amount.",
      },
      {
        id: "scramble",
        label: "Text scramble",
        note: "Letters decode left to right from random glyphs on hover or focus, a technical-brand effect seen on Raycast-style sites; the accessible name never changes.",
      },
      {
        id: "wallet",
        label: "Wallet card stack",
        note: "Cards peek in a stack; tapping one lifts it to the top and slides the rest into a pile below with its recent spend, as Apple Wallet does.",
      },
      {
        id: "reveal",
        label: "Circle theme reveal",
        note: "The inverted palette spreads as a circle from the switch you pressed, the way Telegram's theme switch does; a clip-path transition over an inverted copy, tokens only.",
      },
    ],
  },
  effects2: {
    label: "CSS effects 2",
    variants: [
      {
        id: "shimmer",
        label: "Skeleton shimmer",
        note: "Skeleton matches the real layout so nothing jumps on load.",
      },
      {
        id: "scroll",
        label: "Scroll-driven article",
        note: "Progress bar and parallax on animation-timeline; no JS, static fallback.",
      },
      {
        id: "beam",
        label: "Border beam card",
        note: "A light streak circles one card. Draws the eye to a single input.",
      },
      {
        id: "marquee-3d",
        label: "3D marquee wall",
        note: "Tilted wall of proof cards. Ambient, not for reading.",
      },
      {
        id: "glow-button",
        label: "Glow magnetic buttons",
        note: "Layered glow, press state, small magnetic pull. Keep the pull small.",
      },
      {
        id: "morph",
        label: "Morphing blob image",
        note: "Border-radius morph on a photo. Warm, organic tone.",
      },
      {
        id: "anchor",
        label: "Anchor nav indicator",
        note: "CSS anchor positioning moves the pill and underline; no JS measuring.",
      },
      {
        id: "view-transition",
        label: "Expanding cards",
        note: "Card morphs into detail with a same-document view transition.",
      },
      {
        id: "entry-exit",
        label: "Entry and exit rows",
        note: "@starting-style gives new rows a start and allow-discrete lets removed ones fade before display: none, the Chrome Developers recipe for list entry and exit; instant without support.",
      },
      {
        id: "container",
        label: "Container-query card",
        note: "One booking card that goes stacked, row or wide from its own width with @container, the pattern from web.dev's container-query card demos; stacked without support.",
      },
      {
        id: "has",
        label: "Form styled by :has()",
        note: "Plan cards, a yearly price switch, an add-on count and a late email warning, all from :has() and :user-invalid, like Stripe Checkout's radio cards; plain inputs without support.",
      },
      {
        id: "text-wrap",
        label: "Balanced headlines",
        note: "Switch wrap, balance and pretty and narrow the column to see the breaks, as in Chrome Developers' text-wrap: balance and pretty posts. Unsupported browsers wrap normally and say so.",
      },
      {
        id: "field-sizing",
        label: "Auto-growing reply box",
        note: "field-sizing: content grows the textarea with its text up to eight lines, the Slack and ChatGPT composer without a scrollHeight script (Chrome 123); older browsers get a fixed box with a resize handle.",
      },
      {
        id: "color-mix",
        label: "Tint ramp from a token",
        note: "color-mix() into the background builds a ramp that follows the theme, the way Tailwind v4 derives opacity; compare oklab, oklch and srgb blends. Opacity steps without support.",
      },
      {
        id: "details",
        label: "Smooth disclosures",
        note: "Native details sharing a name (one open at a time) with interpolate-size animating to auto height; no script, and older browsers simply snap.",
      },
      {
        id: "select",
        label: "Customizable select",
        note: "appearance: base-select styles the native select's button, picker and options (dot, hint, checkmark) while keeping its keyboard and form value (Chrome 135, Open UI); plain select elsewhere.",
      },
      {
        id: "marker",
        label: "Hand-drawn highlights",
        note: "Circle, underline and marker strokes draw themselves over key phrases, the Mailchimp and Notion editorial look; one toggle draws or clears them.",
      },
      {
        id: "mask",
        label: "Scroll-aware edge fade",
        note: "A mask-image gradient fades the row where it continues and a scroll timeline sharpens each edge once reached, as in Bramus Van Damme's scroll-driven animation demos; static fade without timelines.",
      },
      {
        id: "flip",
        label: "Flip cards",
        note: "Pricing cards turn over to show what's included, like Apple Card's details; the toggle sits under the card so it never moves, and reduced motion swaps faces without rotating.",
      },
      {
        id: "scroll-state",
        label: "Stuck-aware headers",
        note: "Sticky letter headers turn solid with a shadow only while pinned, via @container scroll-state(stuck: top) from Chrome Developers (Chrome 133), like iOS Contacts; plain sticky headers elsewhere.",
      },
    ],
  },
  dashboard: {
    label: "App dashboard",
    variants: [
      {
        id: "sidebar",
        label: "Left sidebar",
        note: "16 of 25 SaaS apps: persistent light sidebar + inset content.",
      },
      {
        id: "rail",
        label: "Icon rail",
        note: "Dark or coloured rail around a light canvas; frees width for data.",
      },
      {
        id: "tabs",
        label: "Top tabs",
        note: "Few destinations (Deel, Plausible); breaks past 5–6 tabs.",
      },
      {
        id: "tv",
        label: "TV mode playlist",
        note: "Grafana playlists and TV mode: chrome hidden, big numbers, boards rotate on a timer with a visible countdown; pause, step or press arrow keys. Starts paused under reduced motion.",
      },
      {
        id: "command",
        label: "Command-first home",
        note: "Linear, Raycast and Vercel lead with ⌘K: a filterable palette with arrow keys and Enter beats hunting the nav.",
      },
      {
        id: "workspaces",
        label: "Workspace switcher",
        note: "Slack and Discord: a contrasting column of workspaces, then that workspace's channels; unread counts sit on the others.",
      },
      {
        id: "onboarding",
        label: "Setup checklist",
        note: "Attio, Wix and Expensify make the first-run home a short checklist with a progress bar; done items strike through.",
      },
      {
        id: "drill",
        label: "KPI drill-down",
        note: "Stripe's home: each KPI card is a tab that swaps the one big chart, so four numbers share one chart.",
      },
      {
        id: "range",
        label: "Period picker",
        note: "Plausible and Google Analytics: one period control at the top drives every tile and chart below it.",
      },
      {
        id: "customize",
        label: "Customizable widgets",
        note: "Shopify Home and Jira dashboards: a Customize panel shows or hides widgets, with an empty state when none are left.",
      },
      {
        id: "inbox",
        label: "Inbox list and detail",
        note: "Front and Intercom: list beside the open conversation; on phones the detail opens under the row you tapped.",
      },
      {
        id: "mobile",
        label: "Bottom tab bar",
        note: "Revolut and Monzo: four bottom tabs within thumb reach; the balance leads Home and actions sit under it.",
      },
      {
        id: "groups",
        label: "Grouped sidebar",
        note: "Linear and Supabase group the sidebar into collapsible sections with counts, so long navs stay scannable.",
      },
      {
        id: "feed",
        label: "Activity feed",
        note: "GitHub and Vercel dashboards open on a timeline of what changed, with type filters and colour-coded dots.",
      },
      {
        id: "empty",
        label: "Empty state with sample data",
        note: "Mixpanel and Amplitude: an empty home offers to connect a source or explore with sample data, clearly badged.",
      },
      {
        id: "alerts",
        label: "Alerts first",
        note: "Datadog and PagerDuty put open alerts above charts; Acknowledge updates the count, uptime tiles sit below.",
      },
      {
        id: "goals",
        label: "Goals and pace",
        note: "HubSpot and Stripe goals: bar to target with a tick for where you should be by now, so Behind shows early.",
      },
      {
        id: "panes",
        label: "Resizable panes",
        note: "Supabase and Retool: tables, rows and inspector in panes; drag the divider or use arrow keys to resize.",
      },
      {
        id: "menus",
        label: "Top menus",
        note: "The AWS console and Vercel keep the full width for content: top-level menus open a mega panel; Escape closes.",
      },
      {
        id: "settings",
        label: "Settings with save bar",
        note: "Stripe and GitHub settings: secondary nav, and a save bar that only appears once something has changed.",
      },
    ],
  },
  table: {
    label: "Data table",
    variants: [
      {
        id: "toolbar",
        label: "Views, filters, bulk bar",
        note: "Saved-view tabs, filter chips, bulk bar only on selection, sticky totals.",
      },
      {
        id: "cards",
        label: "Card fallback",
        note: "Tables suit comparison; on small screens, rows become cards.",
      },
      {
        id: "expand",
        label: "Expandable rows, bulk actions",
        note: "A chevron opens each order's line items, Expand all works on the page; the header box picks the page, then offers every result, and the bulk bar appears only with a selection, delete keeping an Undo.",
      },
      {
        id: "register",
        label: "Attendance register",
        note: "One row per person with the week at a glance; the row menu opens a modal holding a day-by-day table edited as a draft, people can be marked present in bulk, and weeks and staff both page.",
      },
      {
        id: "enrol",
        label: "Subject enrolment",
        note: "A student list whose Subjects action opens a dropdown table of Taking boxes: core subjects locked, electives capped with the reason shown, and the same panel edits a selection with mixed states left alone.",
      },
      {
        id: "sortable",
        label: "Sortable columns",
        note: "Header buttons sort, a second click flips, and aria-sort says which way. Text sorts A to Z first, numbers largest first (Stripe, Linear).",
      },
      {
        id: "columns",
        label: "Column picker",
        note: "A Columns menu shows or hides fields and keeps their order, with a count of what's showing. Let people trim a wide table to the job (Expensify, Airtable).",
      },
      {
        id: "density",
        label: "Row density",
        note: "Compact, Default and Relaxed restyle every row's padding. Scanners want more rows, readers want air; let them choose (Gmail, Jasper grids).",
      },
      {
        id: "search",
        label: "Search with highlight",
        note: "Search across account, owner and plan, with the match marked in each cell, a live count and an empty state that clears. Shows why a row matched (GitHub, Stripe).",
      },
      {
        id: "faceted",
        label: "Faceted filters",
        note: "Dashed Status and Plan buttons open checkbox lists with counts; the count badge and Reset show what's applied. Filters that preview their result (Linear, shadcn tasks).",
      },
      {
        id: "grouped",
        label: "Group by",
        note: "Pick a field to group by; each group folds and carries its count and MRR subtotal. The table becomes its own summary (Airtable, Notion).",
      },
      {
        id: "range",
        label: "Shift-click range",
        note: "Tick one row, Shift-click another to take the run between, and a status bar sums the selection. The spreadsheet habit people already have (Gmail, Google Sheets).",
      },
      {
        id: "bars",
        label: "In-cell bars",
        note: "Each row carries a bar scaled to the top value, re-ranked by the metric you pick; negative growth turns red. Read magnitude before digits (Google Analytics, Plausible).",
      },
      {
        id: "inline",
        label: "Inline editing",
        note: "Click a cell to turn it into a field; Enter saves, Escape cancels and focus returns to the cell. Fixes a typo without a form (Airtable, Notion).",
      },
      {
        id: "add",
        label: "Add row",
        note: "A form above the rows adds an account in place, checking for a name, duplicates and a seat count; the new row lights up. Data entry where the data lives (n8n tables, Airtable).",
      },
      {
        id: "reorder",
        label: "Drag to reorder",
        note: "Rows drag by their handle, or move with arrow buttons and Alt+Arrow from the keyboard; rank numbers follow. For lists where order is the data (Linear backlog, Jira).",
      },
      {
        id: "grid",
        label: "Keyboard grid",
        note: "A budget sheet with one focused cell: arrows and Home/End move, Enter edits, totals recompute. A role=grid that works like a spreadsheet (Google Sheets, Excel).",
      },
      {
        id: "detail",
        label: "Row detail panel",
        note: "A row opens a side panel with details and activity; up and down step through rows without closing it. Keeps the list in view while you inspect (Stripe, Figma CMS).",
      },
      {
        id: "tree",
        label: "Tree with roll-ups",
        note: "Accounts nest under parents that sum their children; groups fold and Expand all opens them. Hierarchy without a second table (Xero chart of accounts, Finder list).",
      },
      {
        id: "pinned",
        label: "Frozen first column",
        note: "A twelve-month sheet scrolls sideways under a pinned name column and header; pick a month to total it. Wide data that keeps its labels (Google Sheets freeze).",
      },
    ],
  },
  shop: {
    label: "Shop",
    variants: [
      {
        id: "grid",
        label: "Product grid + filters",
        note: "Category chips, price cap, in-stock toggle and sort, with a live result count. Sale price in danger, never colour alone.",
      },
      {
        id: "product",
        label: "Product detail",
        note: "Thumbnails, colour swatches, size picker with sold-out sizes, quantity stepper; add to cart bumps the bag count.",
      },
      {
        id: "colorway",
        label: "Colour and size variants",
        note: "Every view of the product recolours with the swatch (hover previews it); stock is per colour × size, so a sold-out size is struck through, a colour without your size gets a slash, and the button becomes Notify me.",
      },
      {
        id: "zoom",
        label: "Image zoom",
        note: "A side pane mirrors the area under a lens on wide screens, a loupe follows the pointer, or the photo zooms in place; click locks, arrows pan, and touch taps to zoom and drags to pan.",
      },
      {
        id: "cart",
        label: "Cart drawer",
        note: "Line items with steppers and remove, free-shipping progress, order summary with totals that update.",
      },
      {
        id: "checkout",
        label: "Checkout",
        note: "Step indicator, address, shipping speeds with dates and prices, payment summary kept in view.",
      },
      {
        id: "order",
        label: "Order tracking",
        note: "Confirmation number, progress timeline with the current step, items and delivery address.",
      },
      {
        id: "collection",
        label: "Collection hero",
        note: "Full-bleed photo with collection copy, then category tiles. The editorial entry to a catalogue.",
      },
      {
        id: "wishlist",
        label: "Wishlist",
        note: "Saved items with stock state, price-drop note, move to bag and remove.",
      },
      {
        id: "bundle",
        label: "Frequently bought together",
        note: "Amazon's bundle row: tick items in or out, the photos dim to match and the total recounts; the 10% saving only shows when all three are in, so the reason to keep them is on screen.",
      },
      {
        id: "compare",
        label: "Compare table",
        note: "Best Buy and Apple-style spec table: Only show differences hides identical rows, differing values are bold, and one column is picked as the choice. Scrolls sideways on phones instead of squeezing.",
      },
      {
        id: "quickview",
        label: "Quick view",
        note: "Zara and Uniqlo grids: Quick view opens a native modal with price, rating and sizes, so browsing never leaves the grid. Add without a size says so instead of failing silently.",
      },
      {
        id: "reviews",
        label: "Reviews with filters",
        note: "Amazon and Sephora: the star histogram doubles as a filter, With photos and sort narrow further, Helpful counts once per shopper, and Verified buyer marks trust.",
      },
      {
        id: "sizeguide",
        label: "Size finder",
        note: "ASOS Fit Assistant and Uniqlo's size help: height, chest and preferred fit give one recommended size, highlighted in the chart, which flips between cm and inches.",
      },
      {
        id: "subscribe",
        label: "Subscribe and save",
        note: "Amazon Subscribe & Save and Grove: one-time or subscription as two radio cards with the saving shown as a struck price; the frequency appears only when subscribing and the next two ship dates follow it.",
      },
      {
        id: "search",
        label: "Predictive search",
        note: "Shopify predictive search and Target: empty shows recent and trending, typing offers term completions then product rows, and arrows move through them as a combobox.",
      },
      {
        id: "returns",
        label: "Returns",
        note: "Zalando and Amazon returns: pick items, each asks its own reason, store credit shows its 10% bonus next to the card refund, and the button waits until every item has a reason.",
      },
      {
        id: "pickup",
        label: "Ship or pick up",
        note: "IKEA and Target: Ship or Pick up as a segmented control, stores listed with distance, hours and stock; an out-of-stock store disables Reserve and says what to do.",
      },
      {
        id: "giftcard",
        label: "Gift card builder",
        note: "Apple and Etsy gift cards: preset amounts or a validated custom one, design swatches, name and message, all drawn live on the card preview.",
      },
      {
        id: "buildbox",
        label: "Build your box",
        note: "Graze and Lush-style mix boxes: steppers fill the box slots and a progress bar, plus stops at the limit, and the button counts down what's left to pick.",
      },
    ],
  },
  profile: {
    label: "User profiles",
    variants: [
      {
        id: "social",
        label: "Social profile",
        note: "Cover, overlapping avatar, bio, stats and tabs. Follow is the one primary action.",
      },
      {
        id: "portfolio",
        label: "Professional profile",
        note: "Headline, availability, skills, experience timeline and selected work.",
      },
      {
        id: "account",
        label: "Account edit form",
        note: "Photo, name, handle with live availability, bio counter; save only enables on change.",
      },
      {
        id: "team",
        label: "Team member grid",
        note: "Photo cards with role, location and status; filter by team.",
      },
      {
        id: "creator",
        label: "Creator profile",
        note: "Big avatar, follow → following, supporter tiers and recent posts.",
      },
      {
        id: "hovercard",
        label: "Mini profile cards",
        note: "Hover or focus a name for a preview card; compact inline and list variants.",
      },
      {
        id: "activity",
        label: "Activity timeline",
        note: "Day-grouped actions with icons, filters by type and relative times.",
      },
      {
        id: "contrib",
        label: "Developer profile with heatmap",
        note: "GitHub-style: identity column, a year of contributions as a heatmap (switch year, click a day) and pinned work.",
      },
      {
        id: "stats",
        label: "Gamified stats profile",
        note: "Duolingo-style: streak, XP and league tiles, a week of XP against a friend, follow-back list.",
      },
      {
        id: "sidebar",
        label: "Sidebar identity, tabbed content",
        note: "Skillshare and Codecademy: who they are stays in the left column; courses and certificates switch on the right.",
      },
      {
        id: "fields",
        label: "Editable property list",
        note: "Notion and Fibery records: every value edits in place; Enter saves, Escape cancels, no separate form.",
      },
      {
        id: "settings",
        label: "Row-by-row account settings",
        note: "One Update per row with its own validation, plus signed-in devices you can sign out. Small, safe edits.",
      },
      {
        id: "employee",
        label: "Employee profile",
        note: "HR 'Me' page (Rippling, Aboard): role, local time, department and manager, time-off balances and a request.",
      },
      {
        id: "vcard",
        label: "Contact card",
        note: "Digital business card: copy any detail in one tap and add to contacts as a .vcf download.",
      },
      {
        id: "badges",
        label: "Achievements",
        note: "Reddit trophies and Duolingo badges: locked badges show the goal and progress, so they pull people forward.",
      },
      {
        id: "complete",
        label: "Profile strength meter",
        note: "LinkedIn's completeness meter: each step adds points and the level label updates as you tick them off.",
      },
      {
        id: "links",
        label: "Link in bio",
        note: "Linktree-style stacked links for a mobile audience; the owner toggles click insights and copies the page link.",
      },
      {
        id: "reviews",
        label: "Host profile with reviews",
        note: "Airbnb host page: trust stats and verifications beside guest reviews you can filter by rating.",
      },
      {
        id: "switcher",
        label: "Account switcher",
        note: "Google and Instagram: the active account on top, others one tap away with unread counts, add or sign out.",
      },
      {
        id: "privacy",
        label: "Visibility and view as",
        note: "Facebook's 'View as': set who sees each field, then preview the profile as a connection or the public.",
      },
    ],
  },
  social: {
    label: "Social media",
    variants: [
      {
        id: "post",
        label: "Post card",
        note: "Like burst, repost, share, Show more, photo lightbox (native dialog) and an expandable reply thread.",
      },
      {
        id: "follow",
        label: "Subscribe and follow",
        note: "Subscribe → bell menu (All / Personalised / None) with live count; unfollow asks first.",
      },
      {
        id: "explore",
        label: "Profile exploration",
        note: "Hover/tap profile card, followers sheet with search, Posts/Reels/Tagged grid, dismissable suggestions carousel.",
      },
      {
        id: "menus",
        label: "Drill-down menus and share sheet",
        note: "Settings panels slide left/right with height animating to fit; bottom share sheet with a contact row. Cross-fades with reduced motion.",
      },
      {
        id: "stories",
        label: "Stories",
        note: "Ring row (seen goes grey) and a viewer: progress bars, tap left/right, hold to pause, arrow keys.",
      },
      {
        id: "email",
        label: "Email and digests",
        note: "Share-by-email with address chips, a likes digest with mute and undo, newsletter signup.",
      },
      {
        id: "composer",
        label: "Post composer",
        note: "X's composer: a ring fills toward the 280 limit, turns amber with 20 left and red with the overflow count; Post stays disabled when empty or over, and Ctrl/⌘+Enter posts into the feed below.",
      },
      {
        id: "poll",
        label: "Poll",
        note: "X polls: options are buttons until you vote, then become bars with percentages, the leader in bold and your pick ticked. Results only after voting, so the count can't sway the vote.",
      },
      {
        id: "notifications",
        label: "Notifications",
        note: "Instagram activity: likes grouped as 'A and 3 others', stacked avatars, unread tint and dot, All / Mentions / Follows tabs with arrow keys, Follow back inline, Mark all as read.",
      },
      {
        id: "dm",
        label: "Direct messages",
        note: "Instagram and iMessage DMs: conversation list beside the thread, folding into a row of avatars above it on phones; sending appends a bubble, marks it Sent and updates the preview.",
      },
      {
        id: "comments",
        label: "Threaded comments",
        note: "Reddit threads: up/down votes, Top or New sort, collapse a branch to 'Show 3 replies', and inline Reply that adds to the right branch. The tree is flattened with depth, so nesting costs no recursion.",
      },
      {
        id: "reactions",
        label: "Reactions",
        note: "LinkedIn and Facebook reactions: one click likes, hover or the smile button opens the picker (arrow keys, Esc); the summary reads 'You and 182 others' and tabs list who reacted how.",
      },
      {
        id: "trending",
        label: "Trending",
        note: "X Explore: topic tabs over ranked trends with context and post counts; the ⋯ menu's Not interested removes one and offers Undo, so tuning the feed is cheap.",
      },
      {
        id: "feedtabs",
        label: "Feed tabs and new posts",
        note: "X and Threads: For you / Following tabs, and new posts wait behind a 'Show 3 new posts' pill instead of shoving the feed while you read.",
      },
      {
        id: "live",
        label: "Live stream chat",
        note: "Twitch, YouTube Live and Instagram Live: LIVE badge and viewer count on the video, a pinned host message, chat that sends on Enter, one-tap emoji and a heart counter.",
      },
      {
        id: "spaces",
        label: "Audio room",
        note: "X Spaces and Clubhouse: speakers with a pulsing ring on whoever is talking, Request to speak that the host approves, mute on stage, and Leave quietly.",
      },
      {
        id: "mentions",
        label: "@mention autocomplete",
        note: "Slack and X: typing @ opens a list filtered by name or handle; arrows choose, Enter or Tab inserts, and the people who'll be notified show as chips.",
      },
      {
        id: "collections",
        label: "Save to collection",
        note: "Instagram and Pinterest: Save keeps the post in All posts at once, then offers collections to tick and a New collection field, so filing is optional.",
      },
      {
        id: "report",
        label: "Mute, block, report",
        note: "Instagram and X safety menu: Mute with Undo, Block in one step, and Report as a short reason → detail flow that ends with 'they won't know' and an Also block option.",
      },
      {
        id: "community",
        label: "Community",
        note: "Reddit and Discord communities: Join shows the rules and waits for 'I'll follow these'; member count updates; flair chips filter posts and upvotes count once.",
      },
    ],
  },
  motion: {
    label: "Animated actions",
    variants: [
      {
        id: "social",
        label: "Like, save, follow",
        note: "Heart burst, bookmark fill and follow → following. The state changes at once; the flourish is extra.",
      },
      {
        id: "cart",
        label: "Add to cart fly",
        note: "A thumbnail flies to the bag and the badge bumps. The count is the real feedback.",
      },
      {
        id: "copy",
        label: "Copy tick",
        note: "The copy icon morphs into a tick for 1.5s and a status line says what was copied.",
      },
      {
        id: "async",
        label: "Loading → success",
        note: "Button keeps its width through spinner and tick, then resets; send flies a paper plane.",
      },
      {
        id: "toggles",
        label: "Toggle and checkbox morph",
        note: "Knob squash on the switch, check stroke drawn on the checkbox.",
      },
      {
        id: "undo",
        label: "Delete with undo",
        note: "Row collapses, a toast counts down 5s with Undo. Undo beats a confirm dialog.",
      },
      {
        id: "refresh",
        label: "Pull to refresh",
        note: "Drag the list down (or press Refresh): the arrow turns to a spinner, then new rows slide in.",
      },
      {
        id: "vote",
        label: "Upvote and downvote",
        note: "The score rolls in from the direction you voted, Reddit- and Product Hunt-style; voting again undoes it, and the arrow pops so the press registers.",
      },
      {
        id: "deck",
        label: "Swipe deck",
        note: "Tinder's card stack: the top card follows the pointer and tilts, a Save or Skip stamp fades in with distance, past the threshold it flies off and short of it springs back; arrow keys and buttons decide, and Undo brings the last card back.",
      },
      {
        id: "autosave",
        label: "Autosave status",
        note: "Google Docs and Notion: no Save button, a status beside the title goes Saving… then Saved; offline it counts edits kept on this device and syncs them when the connection returns.",
      },
      {
        id: "hold",
        label: "Hold to confirm",
        note: "A fill grows while you hold, as on Uber's and Robinhood's destructive actions; letting go early drains it and says how long to hold. Space or Enter holds too.",
      },
      {
        id: "slide",
        label: "Slide to pay",
        note: "An Apple-style slide-to-confirm: the knob follows the pointer and snaps back short of the end; arrow keys or End complete it from the keyboard.",
      },
      {
        id: "stepper",
        label: "Add to quantity stepper",
        note: "Uber Eats' Add button grows into minus/count/plus, the count rolls, and the last minus becomes a bin; the basket bar always holds its space.",
      },
      {
        id: "subscribe",
        label: "Inline subscribe",
        note: "Invalid email shakes the form and says why; a valid one shows a spinner, then the form gives way to a confirmation, as on Substack.",
      },
      {
        id: "pin",
        label: "Passcode pad",
        note: "iOS-style passcode: dots fill per digit, a wrong code shakes and clears, the right one opens the lock. Typing digits works on the focused pad.",
      },
      {
        id: "download",
        label: "Get, progress, Open",
        note: "The App Store button: Get becomes a spinner, then a progress ring you can tap to stop, then Open; one slot, so nothing shifts.",
      },
      {
        id: "reorder",
        label: "Reorder with FLIP",
        note: "Move buttons or Alt+Arrow reorder an agenda and every row glides from where it was (FLIP via the Web Animations API), as in Todoist; reduced motion skips the glide.",
      },
      {
        id: "complete",
        label: "Complete and tidy away",
        note: "Things-style completion: the strike draws, then the row collapses into a Completed group you can open and undo from.",
      },
      {
        id: "fab",
        label: "Speed-dial button",
        note: "Material's speed dial: the plus turns to a cross and actions fan up with labels; Escape or the scrim closes it and a toast confirms.",
      },
      {
        id: "bell",
        label: "Notification bell",
        note: "The bell swings once and the badge count rolls when something arrives, as in GitHub and Linear; Mark all read shrinks the badge away.",
      },
    ],
  },
  parallax: {
    label: "Parallax",
    variants: [
      {
        id: "layers",
        label: "Layered depth hero",
        note: "Background, mid and foreground layers move at different rates on a view() timeline. Static where unsupported.",
      },
      {
        id: "reveal",
        label: "Scroll reveal",
        note: "Cards fade and rise as they enter the scroller; no observer, no JS.",
      },
      {
        id: "sticky",
        label: "Sticky image, scrolling text",
        note: "The photo pins while chapters scroll over it; the image darkens as you read on.",
      },
      {
        id: "horizontal",
        label: "Horizontal gallery",
        note: "Vertical scroll drives a sideways track inside a pinned frame. Falls back to a swipeable row.",
      },
      {
        id: "tilt",
        label: "Pointer depth card",
        note: "Layers inside the card shift by depth under the pointer; flat on touch and reduced motion.",
      },
      {
        id: "zoom",
        label: "Zoom on scroll",
        note: "An inset photo grows to full width as it crosses the view, then the caption fades in.",
      },
      {
        id: "fixedbg",
        label: "Fixed background bands",
        note: "The original parallax from Squarespace-era templates: background-attachment fixed, so the page slides over still photos. Hover devices only, since iOS ignores it.",
      },
      {
        id: "words",
        label: "Words light up as you read",
        note: "Apple's product-page copy: each word brightens as it reaches the middle of the view, pacing the reader. Plain text without support.",
      },
      {
        id: "tint",
        label: "Backdrop shifts per chapter",
        note: "Apple's product pages going dark for the camera chapter: the whole band takes each chapter's colour as it reaches the middle of the view; focus or click a chapter to set it too.",
      },
      {
        id: "marquee",
        label: "Scroll-linked type rows",
        note: "Two rows of giant type slide in opposite directions with the scroll, the agency-site staple (Locomotive, Basement Studio). Clipped, never overflows.",
      },
      {
        id: "columns",
        label: "Columns at different speeds",
        note: "A photo grid whose middle column runs against the others, the lag effect from portfolio sites; depth without a single hero image.",
      },
      {
        id: "count",
        label: "Numbers that count in",
        note: "Stat bands like Stripe's and Vercel's: an @property integer counts up on a view() timeline. The real number is in the markup for readers and fallbacks.",
      },
      {
        id: "route",
        label: "Route draws as you scroll",
        note: "Strava and Komoot trip stories: the path draws itself beside the waypoints as you read; stroke-dashoffset on a scroll timeline.",
      },
      {
        id: "masktext",
        label: "Photo inside the type",
        note: "A huge word cut out of a photo (background-clip: text) whose image pans as you scroll; the travel and fashion-campaign headline.",
      },
      {
        id: "curtain",
        label: "Next panel slides over",
        note: "The first chapter pins and dims while the next one rises over it, as on Apple Newsroom features and Arc's site. Sticky does the work.",
      },
      {
        id: "story",
        label: "Scrollytelling chart",
        note: "The NYT and Pudding pattern: a pinned chart redraws as each step of the text reaches the middle; steps are also buttons for keyboard and quick jumps.",
      },
      {
        id: "ambient",
        label: "Ambient drift with pause",
        note: "Slow time-based drift (Headspace, Apple Vision Pro hero) with a Pause control as WCAG 2.2.2 asks; off from the start with reduced motion.",
      },
      {
        id: "posters",
        label: "Focus parallax posters",
        note: "tvOS and Apple TV+ posters: the focused one lifts, the photo shifts and a shine follows the pointer. Arrow keys move focus across the grid.",
      },
      {
        id: "explode",
        label: "Exploded view on scroll",
        note: "Phone launch pages (Nothing, Apple) take the device apart as you scroll; the parts settle into an isometric stack with numbered callouts.",
      },
      {
        id: "snap",
        label: "Snap pages with drifting photos",
        note: "Tesla's homepage: full-height pages snap one by one while each photo drifts inside its frame; arrow buttons and a counter page the inner scroller.",
      },
    ],
  },
  footer: {
    label: "Footer",
    variants: [
      {
        id: "columns",
        label: "Link columns",
        note: "Homepages and docs-heavy products.",
      },
      { id: "minimal", label: "Minimal", note: "Campaign pages: no exits." },
      {
        id: "big",
        label: "Oversized wordmark",
        note: "Giant clipped brand wordmark under the links: personality on the marketing site.",
      },
      {
        id: "newsletter",
        label: "Newsletter footer",
        note: "Signup row above link columns, for visitors who reach the bottom without converting.",
      },
      {
        id: "cta",
        label: "Footer with CTA band",
        note: "Final CTA band merged into the footer.",
      },
      {
        id: "mega",
        label: "Store mega footer",
        note: "Shop, help and company columns, region and currency selectors, payment badges. Retail sites with many exits.",
      },
      {
        id: "app",
        label: "App download footer",
        note: "Store badges and a QR code beside the links, for products that live on the phone.",
      },
      {
        id: "status",
        label: "Dark status footer",
        note: "Mono links, live system-status pill and locale picker. Developer tools and infrastructure.",
      },
      {
        id: "editorial",
        label: "Editorial with contact",
        note: "Large-type link groups and a contact block. Studios and premium brands.",
      },
      {
        id: "card",
        label: "CTA card footer",
        note: "The footer is mostly one raised call-to-action card; links shrink to a row beneath.",
      },
      {
        id: "social",
        label: "Social photo grid",
        note: "A strip of community photos with the handle, then signup and links. Lifestyle and retail.",
      },
      {
        id: "compact",
        label: "Compact single row",
        note: "Logo, a few links, socials and copyright on one line. Docs and app shells.",
      },
      {
        id: "locale",
        label: "Language and currency",
        note: "Language and currency pickers in the bottom bar, the selection echoed beside them. Where international visitors look for them.",
      },
      {
        id: "accordion",
        label: "Folding columns",
        note: "Link columns fold into an accordion, one open at a time. Keeps a long footer short on phones and in narrow layouts.",
      },
      {
        id: "sitemap",
        label: "Dense sitemap",
        note: "Six tight columns covering every section of a large site. A second navigation for visitors who scrolled past the menu.",
      },
      {
        id: "backtotop",
        label: "Back to top",
        note: "One-line footer with a Back to top button. For long pages; scrolls instantly when reduced motion is on.",
      },
      {
        id: "legal",
        label: "Legal and cookies",
        note: "Legal links, company registration details and a Cookie settings panel with per-category switches. Required in many regions; keep it findable.",
      },
      {
        id: "contact",
        label: "Contact and offices",
        note: "Email and phone in large type, then each office with its address and hours. For businesses people visit or call.",
      },
      {
        id: "trust",
        label: "Trust badges",
        note: "Security certifications as linked cards above the links. Enterprise buyers look for these before they ask.",
      },
      {
        id: "changelog",
        label: "Latest release",
        note: "A strip with the newest release and a subscribe switch above the links. Shows the product is alive and moving.",
      },
    ],
  },
  aichat: {
    label: "AI chat",
    variants: [
      {
        id: "sidebar",
        label: "Sidebar and thread",
        note: "History grouped by recency (Today, Yesterday, Previous 7 days) with search and pins beside one centred thread; the layout people already know from assistant apps, so nothing needs teaching.",
      },
      {
        id: "canvas",
        label: "Thread with canvas",
        note: "Chat narrows to a column while the work it produces opens as an editable canvas beside it; every reply becomes a version you can step back through, so the artifact never scrolls away.",
      },
      {
        id: "sources",
        label: "Answer with sources",
        note: "Answer-engine layout: sources first, then an answer whose numbered citations highlight their card, then related questions; showing where claims come from is what earns trust in generated answers.",
      },
      {
        id: "agent",
        label: "Agent run with approvals",
        note: "A plan checklist and a live step log with expandable tool calls; anything with side effects stops for approve, edit or deny, keeping a human in the loop where mistakes cost something.",
      },
      {
        id: "code",
        label: "Code assistant panel",
        note: "Assistant docked beside an editor with the open file as context; suggestions land as an inline diff you accept or reject, so code never changes without a look.",
      },
      {
        id: "voice",
        label: "Voice mode",
        note: "One orb with clear states (listening, thinking, speaking), live captions and interrupt-by-tapping; voice needs louder state feedback than text because there is no thread to glance at.",
      },
      {
        id: "widget",
        label: "Support widget",
        note: "Launcher on a product page opens a bot that answers from help articles, offers quick replies, and hands off to a person with the context attached rather than starting over.",
      },
      {
        id: "mobile",
        label: "Mobile chat",
        note: "Thumb-zone composer pinned to the bottom, history in a slide-over drawer and the model picker by the thumb; on a phone the thread gets the whole screen.",
      },
      {
        id: "starter",
        label: "New chat with starters",
        note: "Blank-page help: a greeting, the model picker and starter prompts by task with a shuffle; picking one sends it, so the first message costs one tap.",
      },
      {
        id: "workspace",
        label: "Project workspace",
        note: "A shared project: instructions and knowledge files feed every thread (with a context meter), teammates and the assistant in one thread, and edited messages branch instead of overwriting.",
      },
      {
        id: "compare",
        label: "Side-by-side compare",
        note: "One prompt, two models streaming at once, then a vote; comparing answers blind is how teams pick a model on their own tasks rather than on benchmarks.",
      },
      {
        id: "actions",
        label: "Reply actions and feedback",
        note: 'Copy, thumbs and regenerate under each reply; regenerating keeps every version behind a "‹ 2 / 3 ›" pager instead of overwriting, and a thumbs-down asks why with one-tap reasons (ChatGPT, Claude, Slack AI).',
      },
      {
        id: "thinking",
        label: "Visible reasoning",
        note: 'Reasoning streams in a quiet box while the model works, with Stop always in reach, then folds to "Thought for 6s" so the answer leads and the working stays one click away (Claude extended thinking, Dovetail).',
      },
      {
        id: "clarify",
        label: "Clarify first",
        note: "For a vague, long request the assistant asks two or three tappable questions before spending minutes on it, and Skip still answers on defaults (ChatGPT deep research, Claude research).",
      },
      {
        id: "memory",
        label: "Memory",
        note: '"Remember…" saves a fact with a visible "Memory updated" note, and a panel lists everything kept, each deletable, with a switch to stop using memory at all; people trust what they can see and erase (ChatGPT, Claude).',
      },
      {
        id: "inline",
        label: "Inline edit in a doc",
        note: "The assistant rewrites a paragraph in place from one-tap actions; the suggestion shows against the struck-through original and nothing changes until you Keep it (Notion AI, Superhuman Docs, Google Docs).",
      },
      {
        id: "palette",
        label: "Ask from the command bar",
        note: 'Typing in ⌘K filters commands as usual and the last row is always "Ask Atlas"; Tab answers in the same box, so a quick question never needs a new screen (Raycast AI, Linear, Notion).',
      },
      {
        id: "files",
        label: "Files in, table out",
        note: "Attach a CSV (yours, read in the browser, or the sample) and the reply reads it back as a table and chart before any prose, so you can check it understood the file (ChatGPT data analysis, Julius).",
      },
      {
        id: "slash",
        label: "Slash commands",
        note: '"/" at the start of the composer opens saved prompts, filtered as you type and picked with the arrow keys; the prompt lands in the box for you to finish (GitHub Copilot, Raycast AI commands, Slack).',
      },
      {
        id: "genui",
        label: "Answer as cards",
        note: "When the answer is a set of options, one sentence plus sortable cards and a compare table beats a paragraph listing them (Perplexity shopping, Google AI Mode, Gemini).",
      },
    ],
  },
  mail: {
    label: "Mail",
    variants: [
      {
        id: "threepane",
        label: "Three-pane client",
        note: "Folders, list and reading pane side by side as Outlook and Apple Mail lay them out; arrow keys walk the list, and on a phone the panes stack with a back button instead of squeezing.",
      },
      {
        id: "split",
        label: "Split inbox",
        note: "Important, Calendar and Other as tabs with unread counts, the split Superhuman and Spark use; each row is marked done in place and a whole tab can be cleared at once, so low-value mail never mixes with people.",
      },
      {
        id: "bulk",
        label: "Bulk select and triage",
        note: "Gmail's checkbox column with a tri-state select-all, shift-click ranges and Read, Unread or Starred presets; actions apply to the selection and every one can be undone from the toast.",
      },
      {
        id: "swipe",
        label: "Swipe actions",
        note: "Phone rows swipe right to toggle read and left to archive, as in Apple Mail and Spark; the action colour and icon appear under the row as you drag, past a threshold it commits, and arrow keys do the same.",
      },
      {
        id: "unified",
        label: "Unified inbox",
        note: "Every account in one list with a colour bar per account and filter chips with counts, like Apple Mail's All Inboxes; replies default to the address the mail was sent to, so you never answer a client from a personal account.",
      },
      {
        id: "thread",
        label: "Conversation thread",
        note: "Gmail's stacked thread: read messages collapse to one line, the middle of a long thread folds into a count, quoted text hides behind a toggle, and the newest message is open.",
      },
      {
        id: "invite",
        label: "Calendar invite",
        note: "The invite card Gmail and Outlook put in the message: RSVP in place, attendee replies, and the rest of your day beside it with the overlap flagged and a new time to propose.",
      },
      {
        id: "receipts",
        label: "Read status",
        note: "Sent mail with open tracking, as Superhuman and Front show it: a status per message and a timeline of opens by device, plus a follow-up reminder if nobody replies.",
      },
      {
        id: "digest",
        label: "Newsletter feed",
        note: "Hey's Feed: newsletters read as one scrolling page instead of separate unread mails, filtered by publication, with one-tap unsubscribe and mark-all-seen.",
      },
      {
        id: "screener",
        label: "Screener",
        note: "Hey's Screener: a first-time sender waits for a yes or no before reaching the inbox, and a yes picks where their mail goes; decisions can be changed later.",
      },
      {
        id: "compose",
        label: "Compose window",
        note: "Full compose: recipients as chips that validate, Cc and Bcc on demand, attachments, Gmail's forgotten-attachment check and a five-second undo send.",
      },
      {
        id: "reply",
        label: "Inline reply",
        note: "Reply under the last message instead of in a new window, as Gmail and Missive do; smart-reply chips start the draft, Reply, Reply all and Forward change the recipients, and the sent reply joins the thread.",
      },
      {
        id: "schedule",
        label: "Send later",
        note: "A split Send button with tomorrow-morning presets and a custom time, as Gmail and Spark offer, plus the scheduled queue to send now, reschedule or cancel.",
      },
      {
        id: "keyboard",
        label: "Keyboard-first triage",
        note: "Superhuman's model: j and k move, e archives, s stars, u toggles read and Enter opens, with a command palette on Ctrl K; the legend shows every key so they're learned by use.",
      },
      {
        id: "snooze",
        label: "Snooze",
        note: "Gmail's snooze menu with named times (later today, tomorrow, this weekend) and a Snoozed list; advance the clock and mail returns to the top of the inbox when it's due.",
      },
      {
        id: "search",
        label: "Search with operators",
        note: "Gmail and Fastmail search operators (from:, has:attachment, is:unread, label:) turn into removable chips as you type, with sender suggestions and matches highlighted.",
      },
      {
        id: "labels",
        label: "Labels and folders",
        note: "A nested folder tree with label colours and counts, as Fastmail and Outlook draw it; filter by a label, add labels to a message from a checklist, and create a new one inline.",
      },
      {
        id: "masks",
        label: "Masked addresses",
        note: "Firefox Relay and Fastmail Masked Email: a made-up address per site, generated and copied in one step, so a leak names the culprit; each mask forwards all, blocks promotions or blocks everything.",
      },
      {
        id: "signature",
        label: "Signatures",
        note: "Several signatures with a default per new mail and per reply, edited in fields rather than raw HTML and previewed inside a message, as Gmail and Outlook settings do.",
      },
      {
        id: "vacation",
        label: "Vacation responder",
        note: "The out-of-office setting from Gmail and Proton Mail: first and last day with validation, templates, contacts-only and a preview of the auto-reply, with an on banner once saved.",
      },
    ],
  },
  chat: {
    label: "Messaging",
    variants: [
      {
        id: "workspace",
        label: "Channel workspace",
        note: "Slack's two-pane shell: channels and DMs in a sidebar (unread in bold, mentions as a count), arrow keys move through it, and each channel keeps its own history and composer.",
      },
      {
        id: "thread",
        label: "Thread panel",
        note: "Slack and Teams threads: replies open in a side panel so the channel stays readable, with 'Also send to channel' for the one reply everyone should see.",
      },
      {
        id: "mentions",
        label: "Composer with @mentions",
        note: "Typing @ opens a filtered people list (arrow keys, Enter or Tab to pick), with Slack's @here and @channel warning how many people a broadcast pings.",
      },
      {
        id: "huddle",
        label: "Huddle bar",
        note: "Slack huddles and Discord voice: a call that lives in a bar above the composer, not a separate window, so people keep typing while they talk; leaving posts how long it ran.",
      },
      {
        id: "browser",
        label: "Channel browser and invite",
        note: "Slack's 'Browse channels': search, joined/not joined filters and one-click join, plus an invite field that checks each address before it becomes a chip.",
      },
      {
        id: "dm",
        label: "Direct message",
        note: "iMessage bubbles: runs from one sender sit tight with one tail, a time label only after a pause, and Delivered, then Read, then a typing indicator under your last message.",
      },
      {
        id: "mobile",
        label: "Mobile list and chat",
        note: "WhatsApp on a phone: one pane at a time, the list with unread counts and filter chips, a chat screen with a back arrow, and opening a chat clears its badge.",
      },
      {
        id: "group",
        label: "Group chat with poll",
        note: "Telegram groups: sender names tinted per person, avatar only on a run's last message, an admin badge, and an inline poll that shows results once you vote.",
      },
      {
        id: "voice",
        label: "Attachments and voice notes",
        note: "WhatsApp and Messenger: tap record to capture a voice note (timer, live level, cancel or send), play it back on a waveform, and attach a file that uploads in place.",
      },
      {
        id: "receipts",
        label: "Read receipts and typing",
        note: "Messenger seen-heads and WhatsApp's Message info: ticks move from sent to delivered to read, readers' avatars trail the last message they saw, and Info lists who read it when.",
      },
      {
        id: "actions",
        label: "Message actions",
        note: "A hover and focus toolbar per message (Slack, Discord): reply with a quote, edit in place with an '(edited)' mark, pin to a banner, forward to another chat, and delete with a confirm.",
      },
      {
        id: "reactions",
        label: "Emoji reactions",
        note: "Slack and Discord reactions: counts you can toggle with your own highlighted, who reacted on hover, a quick row of six and a full picker with arrow keys.",
      },
      {
        id: "search",
        label: "Search in conversation",
        note: "Telegram and WhatsApp in-chat search: matches highlighted in place, 'n of m' with up/down (or Enter and Shift+Enter) to step between them, and a sender filter.",
      },
      {
        id: "unread",
        label: "Unread jump and date separators",
        note: "Discord's unread model: a 'New' line where you left off, a bar with 'Jump' and 'Mark as read', day separators, and 'Jump to present' once you scroll back.",
      },
      {
        id: "presence",
        label: "Presence and status",
        note: "Slack and Discord status: set availability and a custom status that clears itself, and the member list regroups by Online, Away, Do not disturb and Offline.",
      },
      {
        id: "inbox",
        label: "Support agent inbox",
        note: "Intercom and Front's team side: open, snoozed and closed queues, assign to a teammate, and a composer that switches between a customer reply and an internal note.",
      },
      {
        id: "encrypted",
        label: "Encrypted chat details",
        note: "Signal and WhatsApp safety numbers: compare 60 digits or a code, mark the contact verified, and set disappearing messages; both changes land in the chat as system lines.",
      },
      {
        id: "posts",
        label: "Channel posts",
        note: "Microsoft Teams channels: conversations start as posts with a subject, replies stay collapsed under each post until opened, and a Files tab sits beside Posts.",
      },
      {
        id: "comments",
        label: "Issue comments",
        note: "Linear and GitHub: comments interleaved with status events on one timeline, replies nest under a comment, and resolving a thread folds it to one line.",
      },
      {
        id: "requests",
        label: "Message requests",
        note: "Instagram and Signal requests: messages from people you don't know wait in a separate folder, links stay inert, and Accept, Delete or Block decide before they can see you've read it.",
      },
    ],
  },
  helpbot: {
    label: "Website helper bots",
    variants: [
      {
        id: "launcher",
        label: "Launcher with proactive greeting",
        note: "A corner bubble with an unread badge and a proactive greeting plus reply chips (Intercom, Drift): a question already asked gets far more replies than an empty launcher. One tap dismisses it, and opening the chat clears the badge.",
      },
      {
        id: "home",
        label: "Messenger home screen",
        note: "Open the widget on a home, not a blank chat (Intercom Messenger, HubSpot): last conversation, help search and a status card answer most visits before anyone types. Home, Messages and Help tabs switch with arrow keys.",
      },
      {
        id: "answer",
        label: "AI answer with cited sources",
        note: "The bot answers from the help centre and footnotes every claim (Intercom Fin, Zendesk AI): a numbered citation opens the exact passage, so visitors can check it. A thumbs-down asks why, which is what feeds the content team.",
      },
      {
        id: "helpcenter",
        label: "Help centre with an AI answer box",
        note: "A full-page help centre where the search box answers first and lists the articles under it (Zendesk Guide, Intercom Help Center): the summary handles the quick question, the article list the long one. Topics filter the list.",
      },
      {
        id: "askai",
        label: "Docs “Ask AI” side panel",
        note: "On a docs site the assistant docks beside the page rather than covering it (Kapa.ai, Mintlify): the answer carries a copyable code block and links to the sections it read, so developers keep their place.",
      },
      {
        id: "finder",
        label: "Product finder quiz",
        note: "Three tappable questions, then two or three matches with a reason each (Shopify quiz apps, Shopify Inbox): a guided choice converts better than a search box when shoppers don't know the product names. Back keeps earlier answers.",
      },
      {
        id: "booking",
        label: "Booking bot with time slots",
        note: "Service, day, slot, details, confirmed, all inside the chat (Calendly embeds, clinic booking bots): days with no slots are disabled rather than empty, and the email is validated before the booking goes through.",
      },
      {
        id: "tracking",
        label: "Order tracking bot",
        note: "Order number and email in, a delivery timeline out, with the next sensible actions (Shopify Inbox, Gorgias): redirecting to a pickup point from the chat saves a ticket that would otherwise go to a person.",
      },
      {
        id: "lead",
        label: "Book-a-demo qualification",
        note: "Three questions route the visitor (Drift, HubSpot chatflows): small teams get a self-serve trial, larger ones a rep's calendar. Asking before booking keeps sales calendars for buyers; showing the route keeps it honest.",
      },
      {
        id: "handoff",
        label: "Handoff with queue position",
        note: "When the bot can't act, it hands over with a summary and shows the queue position and wait time counting down (Zendesk, Intercom): visible progress is what keeps people waiting instead of opening a second ticket.",
      },
      {
        id: "offline",
        label: "Offline: leave a message",
        note: "Out of hours the widget says so, shows opening hours and takes a message with an email to reply to (Crisp, Tidio): a promise of a reply time beats a bot pretending someone is there. The form validates before it sends.",
      },
      {
        id: "multilingual",
        label: "Multilingual with RTL",
        note: 'The widget follows the visitor\'s language, including right-to-left (Intercom, Zendesk): switching flips layout with dir="rtl" and logical spacing, not just the strings. The picker names each language in its own script.',
      },
      {
        id: "consent",
        label: "Consent before chatting",
        note: "A short notice before the first message: what's stored, that an AI replies first, and what not to share (GDPR-minded widgets such as Crisp and Tidio). The composer unlocks on accept; declining offers email instead of a dead end.",
      },
      {
        id: "carousel",
        label: "Quick replies and carousels",
        note: "Chips for the likely next step and a swipeable card carousel for results (Messenger-style bots, Tidio): tapping beats typing on small screens, and cards keep products in the chat instead of sending visitors away.",
      },
      {
        id: "upload",
        label: "Screenshot and file upload",
        note: "Attach or drop a screenshot with a preview, size check and progress (Intercom, Crisp): a picture of the problem replaces three rounds of “what do you see?”. Files over the limit are refused with the limit named.",
      },
      {
        id: "csat",
        label: "CSAT rating at the end",
        note: "Rate the chat with five faces, then one tap on why, then an optional comment (Intercom, Zendesk CSAT): asking inside the closed conversation gets more answers than a follow-up email, and the reason chips change with the score.",
      },
      {
        id: "inline",
        label: "Embedded inline on a page",
        note: "The chat lives in the page, not over it, on a contact-sales page (HubSpot embedded chat, Intercom inline): no launcher to find, and suggested questions sit where a form would be. Good for pages whose whole job is the conversation.",
      },
      {
        id: "mobile",
        label: "Mobile bottom sheet",
        note: "On phones the widget opens as a bottom sheet at half height, dragged or tapped up to full (Shopify Inbox, Tidio mobile): the page stays visible behind it, and the chips sit in the thumb zone.",
      },
      {
        id: "minimised",
        label: "Minimised to a pill",
        note: "A chat in progress folds to a pill that shows the latest reply and an unread count (Zendesk Web Widget, LiveChat): visitors keep browsing without losing the conversation. Close asks first, and offers minimise instead.",
      },
      {
        id: "context",
        label: "Cart-aware helper",
        note: "The helper knows the page: on checkout it lists the cart and offers questions about each item (Shopify Inbox, Gorgias): answering the doubt that's blocking the purchase, right where it's blocking, rescues the sale.",
      },
    ],
  },
  glass: {
    label: "Glassmorphism",
    variants: [
      {
        id: "header",
        label: "Header bar over scrolling content",
        note: "Clear at the top, frosted once content scrolls under it: iOS and macOS call this the scroll-edge appearance, and it keeps the bar from competing with a hero while it is still readable later.",
      },
      {
        id: "tabbar",
        label: "Floating bottom tab bar",
        note: "A pill of glass over the feed keeps the content full-bleed under the thumb while the tabs stay legible, as in iOS tab bars and the floating bars of recent Apple Music and Photos.",
      },
      {
        id: "sidebar",
        label: "Sidebar over wallpaper",
        note: "Glass on the source list only, a solid pane for the files: macOS Finder's vibrancy puts the translucency where you navigate and keeps reading surfaces opaque.",
      },
      {
        id: "sheet",
        label: "Bottom sheet with detents",
        note: "A thick material sheet at half or full height over a dimmed map, Escape to close and focus back on the opener: the iOS sheet keeps where you came from visible as context.",
      },
      {
        id: "palette",
        label: "Command palette",
        note: "Thick glass over the desktop with type-to-filter, arrow keys and Enter, like Spotlight and Raycast: the blurred desktop says you haven't left what you were doing.",
      },
      {
        id: "toasts",
        label: "Stacked toasts",
        note: "Newest in front, older ones peek behind and fan out on hover or focus (Sonner-style); only the front toast's blur is seen, so a stack costs about one layer.",
      },
      {
        id: "player",
        label: "Now playing card",
        note: "The art is blurred once with filter as the backdrop and the card is glass over it, as Apple Music and Spotify's now-playing do: colour from the music, one live blur layer.",
      },
      {
        id: "weather",
        label: "Weather tiles over sky",
        note: "Regular-material tiles over a sky photo with large type and a °C/°F switch, like iOS Weather: big numerals tolerate glass, small labels get the stronger tint.",
      },
      {
        id: "login",
        label: "Sign-in card over a photo",
        note: "Thick glass so the form reads at full contrast over a brand photo; validation on submit, then as you fix each field. Common on travel and hotel sign-ins.",
      },
      {
        id: "pricing",
        label: "Pricing cards on a mesh",
        note: "Glass cards on an accent mesh with an accent-soft tinted featured plan and a monthly/yearly switch; the tint, not a louder border, picks out the plan you want sold.",
      },
      {
        id: "kpi",
        label: "KPI tiles over a gradient mesh",
        note: "Thick tiles so numbers stay crisp over a colourful dashboard background, a 7/30/90 day switch and sparklines; the mesh brands the page, the tiles stay quiet.",
      },
      {
        id: "notifications",
        label: "Notification centre",
        note: "Grouped stacks per app that expand to read and clear, as in macOS and iOS Notification Centre; the peeking edge under a stack is a plain tint, not a second blur.",
      },
      {
        id: "dock",
        label: "Dock with magnification",
        note: "Thin glass shelf, icons that grow with their neighbours on hover or focus, running dots and arrow-key movement: the macOS Dock, with no JS for the magnification.",
      },
      {
        id: "media",
        label: "Video controls that hide",
        note: "Glass controls and captions over the picture that fade while playing and idle, and come back on pointer move or keyboard focus, like the iOS and visionOS players.",
      },
      {
        id: "map",
        label: "Map with a place panel",
        note: "A thick panel over the map that lists places and moves the pin; a side panel on desktop, a bottom card on phones, the way Apple Maps place cards sit over the map.",
      },
      {
        id: "chat",
        label: "Chat over a wallpaper",
        note: "Incoming bubbles are glass, outgoing ones solid accent, header and composer glass, over a photo wallpaper as Telegram and iMessage allow; the reply is canned.",
      },
      {
        id: "profile",
        label: "Profile card over a cover",
        note: "Glass card with initials avatar breaking its top edge, stats and a Follow toggle that updates the count; the cover stays visible as identity, the card as content.",
      },
      {
        id: "popover",
        label: "Control centre popover",
        note: "Thick glass popover from a thin menu bar with toggle tiles and sliders, Escape or a click outside to close: macOS Control Centre, where the material marks a transient layer.",
      },
      {
        id: "lightbox",
        label: "Lightbox with glass caption",
        note: "Full-bleed photo with glass close, previous/next and a caption you can collapse; arrow keys and Escape work. Photos and Google Photos keep chrome small and translucent so the image wins.",
      },
      {
        id: "depth",
        label: "Material depth stack",
        note: "Ultra thin to thick panes, closest on top, over a busy photo or a calm mesh: Apple's material scale and visionOS depth, showing that only the thicker panes can carry body text.",
      },
    ],
  },
  neumorphic: {
    label: "Neumorphism",
    variants: [
      {
        id: "home",
        label: "Smart-home panel",
        note: "Device tiles are toggle buttons that sink when on, light their icon and say On or Off; scenes switch a set at once and stay pressed while they match. The Dribbble smart-home concepts that made soft UI famous, fixed so state isn't shadow-only.",
      },
      {
        id: "thermostat",
        label: "Thermostat dial",
        note: "A raised disc in an inset ring with an accent arc for the set point, after the round wall thermostats it imitates. The dial is a real ARIA slider (arrows, PageUp/Down, Home/End, drag), with −/+ keys and a mode radio group.",
      },
      {
        id: "player",
        label: "Music player",
        note: "The soft UI music player concept, live: raised transport keys, play as a toggle whose icon swaps to pause, a native range in an inset groove, and the playing row sunk in the up-next list.",
      },
      {
        id: "calculator",
        label: "Calculator keypad",
        note: "The classic soft UI demo made to work: keys sink while held and the pending operator stays pressed with accent text, like the iOS calculator's lit operator. Keyboard input works too.",
      },
      {
        id: "switches",
        label: "Toggles and switches",
        note: 'role="switch" rows with an inset track, a raised thumb that turns accent and an On/Off word; native checkboxes and radios as soft wells that gain a check or dot. The settings-panel set soft UI kits all show.',
      },
      {
        id: "segmented",
        label: "Segmented control",
        note: "The inverse of a pressed key: the chosen segment rises out of an inset track (iOS segmented controls, fitness-app period switchers), with accent text and arrow-key tabs driving the panel below.",
      },
      {
        id: "knob",
        label: "Volume knob and EQ",
        note: "A rotary knob in the hi-fi amplifier style soft UI borrows, as an ARIA slider you can drag in a circle or step with keys, a lit dot scale and mute toggle, plus native range bands with inset grooves.",
      },
      {
        id: "login",
        label: "Sign-in card",
        note: "Inset fields carved into a raised card, the most-shot soft UI screen, with what the shots skip: visible labels, errors in words with an icon and aria-invalid, a show-password toggle and a switch for remember me.",
      },
      {
        id: "rings",
        label: "Activity rings",
        note: "Concentric progress arcs in inset grooves, after Apple Watch's Move, Exercise and Stand rings; each ring's number and goal is written beside it, and a closed ring gets a check, not just a full arc.",
      },
      {
        id: "bank",
        label: "Banking card and balance",
        note: "Alexander Plyuto's 2019 Skeuomorph Mobile Banking shot started the trend; here a raised card, a balance behind a hide toggle (the privacy eye Revolut and other banking apps offer for use in public), round quick actions with a real Freeze toggle, and recent activity in one inset well.",
      },
      {
        id: "remote",
        label: "Media remote",
        note: "A tall raised remote body (Apple TV and Chromecast remotes are near soft UI already): power toggle, a D-pad the arrow keys drive, volume and channel rockers, and a screen readout naming every press.",
      },
      {
        id: "calendar",
        label: "Day picker",
        note: "A month of soft keys where the picked day sinks and fills with the accent, today gets a ring and busy days a dot, then time slots; one tab stop with arrow-key roving, as in booking pickers like Calendly.",
      },
      {
        id: "search",
        label: "Search with filters",
        note: "The inset well is the affordance: a carved search field, filter chips that sink and gain a check, a live count and an empty state that names what to loosen. Esc clears, like most app search bars.",
      },
      {
        id: "toolbar",
        label: "Icon toolbar",
        note: 'role="toolbar" with one tab stop and arrow-key roving (the editor toolbar pattern in Google Docs and Notion): bold, italic and underline toggle, alignment is single-choice, and the preview shows the result.',
      },
      {
        id: "stepper",
        label: "Quantity steppers",
        note: "−/+ keys around an inset count go flat and grey at their limits so a dead key looks dead, with line totals, a subtotal and a free-delivery groove (the cart progress bar shops use to lift basket size).",
      },
      {
        id: "timer",
        label: "Clock and timer",
        note: "A raised analog face beside a focus timer whose ring drains in an inset groove, Pomodoro-app style; presets are a pressed group and time runs from timestamps so a background tab doesn't drift.",
      },
      {
        id: "settings",
        label: "Settings list",
        note: "iOS grouped-table structure on a soft surface: rows sit in inset wells, switches say On or Off, link rows open a detail pane, and a text-size range previews live.",
      },
      {
        id: "chart",
        label: "Chart tile",
        note: "A raised dashboard widget with an inset plot well, the soft UI analytics-card concept; range tabs swap the series and every bar is a focusable button that writes its exact value to the headline.",
      },
      {
        id: "composer",
        label: "Chat input",
        note: "An inset message well with attach and send keys; send only takes the accent and enables once there's text (as Messages and WhatsApp do), Enter sends, Shift+Enter breaks the line.",
      },
      {
        id: "night",
        label: "Dark console",
        note: "Soft UI on a near-black surface, after EV climate-panel concepts: shadows re-derived from the dark base, native ranges for each side's temperature, seat heat as bars plus a word, and toggles with a lit indicator.",
      },
    ],
  },
};

export const kinds = Object.keys(catalog) as SectionKind[];

/** Gallery grouping. Kinds not yet in the catalogue are skipped, so new ones can be listed ahead of time. */
const groupList: [string, string[]][] = [
  [
    "Marketing",
    [
      "nav",
      "hero",
      "banner",
      "logos",
      "features",
      "stats",
      "integrations",
      "process",
      "comparison",
      "pricing",
      "testimonials",
      "cases",
      "portfolio",
      "team",
      "blog",
      "faq",
      "newsletter",
      "contact",
      "cta",
      "footer",
      "filters",
      "celebrate",
    ],
  ],
  [
    "App screens",
    [
      "dashboard",
      "table",
      "auth",
      "settings",
      "onboarding",
      "profile",
      "changelog",
      "wayfinding",
    ],
  ],
  [
    "Domain apps",
    [
      "shop",
      "social",
      "mail",
      "chat",
      "pm",
      "work",
      "transport",
      "maps",
      "finance",
      "investing",
      "forex",
      "photography",
      "music",
      "sports",
      "lms",
      "analytics",
      "martech",
      "devops",
      "devtools",
      "automation",
      "files",
      "aichat",
      "helpbot",
      "clocks",
    ],
  ],
  ["Components", ["inputs", "overlays"]],
  ["Effects", ["effects", "effects2", "motion", "parallax", "glass", "neumorphic"]],
];
export const groups = groupList
  .map(([label, list]) => ({
    label,
    kinds: list.filter((k): k is SectionKind => k in catalog),
  }))
  .filter((g) => g.kinds.length);
// Anything catalogued but not grouped still shows up.
const grouped = new Set(groups.flatMap((g) => g.kinds));
const rest = kinds.filter((k) => !grouped.has(k));
if (rest.length) groups.push({ label: "Other", kinds: rest });

let nextId = 1;
export const makeSection = (
  kind: SectionKind,
  variant = catalog[kind].variants[0].id,
): Section => ({
  id: nextId++,
  kind,
  variant,
});

type Preset = { label: string; sections: [SectionKind, string][] };

export const presets: Record<string, Preset> = {
  saas: {
    label: "SaaS homepage",
    sections: [
      ["nav", "simple"],
      ["hero", "screenshot"],
      ["logos", "row"],
      ["features", "bento"],
      ["stats", "strip"],
      ["testimonials", "grid"],
      ["pricing", "three"],
      ["faq", "accordion"],
      ["cta", "banner"],
      ["footer", "columns"],
    ],
  },
  campaign: {
    label: "Campaign landing page",
    sections: [
      ["hero", "split"],
      ["logos", "row"],
      ["features", "alternating"],
      ["testimonials", "single"],
      ["cta", "split"],
      ["footer", "minimal"],
    ],
  },
  service: {
    label: "Service page",
    sections: [
      ["nav", "simple"],
      ["hero", "type"],
      ["stats", "cards"],
      ["features", "grid"],
      ["testimonials", "grid"],
      ["faq", "columns"],
      ["cta", "split"],
      ["footer", "columns"],
    ],
  },
  agency: {
    label: "Agency site",
    sections: [
      ["nav", "simple"],
      ["hero", "type"],
      ["logos", "marquee"],
      ["cases", "featured"],
      ["process", "steps"],
      ["team", "flip"],
      ["testimonials", "marquee"],
      ["blog", "minimal"],
      ["contact", "split"],
      ["cta", "banner"],
      ["footer", "big"],
    ],
  },
  clinic: {
    label: "Clinic / local service",
    sections: [
      ["nav", "announce"],
      ["hero", "split"],
      ["features", "grid"],
      ["process", "timeline"],
      ["team", "grid"],
      ["testimonials", "slider"],
      ["faq", "accordion"],
      ["contact", "booking"],
      ["cta", "banner"],
      ["footer", "columns"],
    ],
  },
  portfolio: {
    label: "Portfolio / studio",
    sections: [
      ["nav", "pill"],
      ["hero", "stagger"],
      ["portfolio", "masonry"],
      ["process", "zigzag"],
      ["testimonials", "single"],
      ["newsletter", "inline"],
      ["contact", "minimal"],
      ["footer", "big"],
    ],
  },
  switch: {
    label: "Comparison / switch page",
    sections: [
      ["banner", "strip"],
      ["nav", "simple"],
      ["hero", "split"],
      ["comparison", "table"],
      ["comparison", "migration"],
      ["testimonials", "marquee"],
      ["faq", "accordion"],
      ["cta", "banner"],
      ["footer", "columns"],
    ],
  },
  app: {
    label: "App dashboard",
    sections: [
      ["dashboard", "sidebar"],
      ["table", "toolbar"],
    ],
  },
  firstrun: {
    label: "App first run",
    sections: [
      ["auth", "split"],
      ["onboarding", "checklist"],
      ["onboarding", "templates"],
    ],
  },
  store: {
    label: "Online store",
    sections: [
      ["banner", "strip"],
      ["nav", "simple"],
      ["shop", "collection"],
      ["shop", "grid"],
      ["shop", "product"],
      ["testimonials", "grid"],
      ["newsletter", "inline"],
      ["footer", "mega"],
    ],
  },
  photographer: {
    label: "Photographer portfolio",
    sections: [
      ["nav", "pill"],
      ["hero", "split"],
      ["photography", "explore"],
      ["photography", "profile"],
      ["photography", "licence"],
      ["testimonials", "single"],
      ["cta", "banner"],
      ["footer", "big"],
    ],
  },
  analytics: {
    label: "Analytics product",
    sections: [
      ["dashboard", "sidebar"],
      ["analytics", "filterbar"],
      ["analytics", "explore"],
      ["analytics", "funnel"],
      ["analytics", "cohort"],
    ],
  },
  course: {
    label: "Online course",
    sections: [
      ["nav", "simple"],
      ["hero", "split"],
      ["lms", "catalogue"],
      ["lms", "course"],
      ["testimonials", "grid"],
      ["pricing", "three"],
      ["faq", "accordion"],
      ["cta", "banner"],
      ["footer", "columns"],
    ],
  },
  devplatform: {
    label: "Developer platform",
    sections: [
      ["devops", "health"],
      ["devops", "metrics"],
      ["devops", "pipeline"],
      ["devtools", "pr"],
      ["devtools", "flags"],
      ["devtools", "conflicts"],
    ],
  },
  ops: {
    label: "Operations workspace",
    sections: [
      ["automation", "builder"],
      ["automation", "runs"],
      ["automation", "approvals"],
      ["files", "manager"],
      ["files", "upload"],
      ["files", "share"],
    ],
  },
  pricing: {
    label: "Pricing page",
    sections: [
      ["nav", "simple"],
      ["pricing", "compare"],
      ["logos", "row"],
      ["faq", "accordion"],
      ["cta", "banner"],
      ["footer", "columns"],
    ],
  },
  assistant: {
    label: "AI assistant app",
    sections: [
      ["aichat", "starter"],
      ["aichat", "sidebar"],
      ["aichat", "canvas"],
      ["aichat", "agent"],
    ],
  },
  trading: {
    label: "Forex trading desk",
    sections: [
      ["forex", "watchlist"],
      ["forex", "chart"],
      ["forex", "ticket"],
      ["forex", "calendar"],
    ],
  },
  softui: {
    label: "Soft UI control panel",
    sections: [
      ["neumorphic", "home"],
      ["neumorphic", "thermostat"],
      ["neumorphic", "player"],
      ["neumorphic", "settings"],
    ],
  },
};

export const fromPreset = (key: string) =>
  presets[key].sections.map(([k, v]) => makeSection(k, v));

export interface Lint {
  level: "warn" | "tip";
  text: string;
  /** Learn page section that explains the rule. */
  why?: string;
}

export function pageLints(sections: Section[]): Lint[] {
  const out: Lint[] = [];
  const kindsUsed = sections.map((s) => s.kind);
  const count = (k: SectionKind) => kindsUsed.filter((x) => x === k).length;
  const first = (k: SectionKind) => kindsUsed.indexOf(k);
  const content = kindsUsed.filter((k) => k !== "nav" && k !== "footer");

  if (!sections.length)
    return [{ level: "tip", text: "Start from a preset or add a section." }];

  const appKinds: SectionKind[] = [
    "dashboard",
    "table",
    "auth",
    "settings",
    "onboarding",
    "pm",
    "work",
    "transport",
    "maps",
    "finance",
    "investing",
    "forex",
    "shop",
    "profile",
    "social",
    "photography",
    "music",
    "sports",
    "lms",
    "analytics",
    "martech",
    "devops",
    "devtools",
    "automation",
    "files",
    "aichat",
    "helpbot",
    "clocks",
    "wayfinding",
    "filters",
    "celebrate",
    "mail",
    "chat",
    "neumorphic",
  ];
  if (content.every((k) => appKinds.includes(k))) {
    if (count("dashboard") > 1)
      out.push({
        level: "warn",
        text: "Two navigation shells on one screen. Low scorers ran parallel navigation systems.",
        why: "/learn/page-anatomy#app-screens",
      });
    if (sections.some((s) => s.kind === "dashboard" && s.variant === "tabs"))
      out.push({
        level: "tip",
        text: "Top tabs only scale to 5–6 destinations; switch to a sidebar as the product grows.",
        why: "/learn/page-anatomy#app-screens",
      });
    out.push({
      level: "tip",
      text: "Keep 4–6 KPIs and spend the accent once per view: top B2B scorers kept chrome neutral.",
      why: "/learn/layout-patterns#kpi-and-dashboard-cards",
    });
    return out;
  }

  if (count("hero") === 0 && count("pricing") === 0)
    out.push({
      level: "warn",
      text: "No hero: visitors need a value proposition and one primary action at the top.",
      why: "/learn/page-anatomy#hero",
    });
  if (count("hero") > 1)
    out.push({
      level: "warn",
      text: "Several heroes compete for attention. Keep one focal point per view.",
      why: "/learn/page-anatomy#hero",
    });
  if (count("hero") && content[0] !== "hero")
    out.push({
      level: "warn",
      text: "The hero should be the first content section.",
      why: "/learn/page-anatomy#the-recommended-order",
    });

  for (const k of ["pricing", "faq", "cta", "footer", "nav"] as SectionKind[])
    if (count(k) > 1)
      out.push({
        level: "warn",
        text: `${catalog[k].label} appears ${count(k)} times.`,
        why: "/learn/page-anatomy#the-recommended-order",
      });

  const proof = Math.min(
    ...(["logos", "testimonials"] as SectionKind[])
      .map(first)
      .filter((i) => i >= 0),
  );
  if (!Number.isFinite(proof))
    out.push({
      level: "warn",
      text: "No social proof. Add a logo bar or testimonials.",
      why: "/learn/page-anatomy#social-proof",
    });
  else if (count("pricing") && first("pricing") < proof && count("hero"))
    out.push({
      level: "tip",
      text: "Show social proof before pricing (consensus order: hero → proof → features → pricing).",
      why: "/learn/page-anatomy#social-proof",
    });

  if (content.length && content[content.length - 1] !== "cta")
    out.push({
      level: "tip",
      text: "End with a final call to action before the footer.",
      why: "/learn/page-anatomy#faq-final-cta-and-footer",
    });

  if (
    count("nav") &&
    count("footer") &&
    sections.find((s) => s.kind === "footer")?.variant === "minimal"
  )
    out.push({
      level: "tip",
      text: "Minimal footer with full nav: campaign pages convert best with no top nav (91% of Unbounce's sample).",
      why: "/learn/page-anatomy#faq-final-cta-and-footer",
    });

  const hero = sections.find((s) => s.kind === "hero");
  if (hero?.variant === "type")
    out.push({
      level: "tip",
      text: "Type-led hero: no product UI. Baymard found real UI near the top draws users in.",
      why: "/learn/page-anatomy#hero",
    });

  if (sections.some((s) => s.kind === "pricing" && s.variant === "four"))
    out.push({
      level: "tip",
      text: "4 tiers: make sure one plan is highlighted and the value metric is plain.",
      why: "/learn/page-anatomy#pricing",
    });

  return out;
}
