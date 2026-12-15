// Demo data for the analytics gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

// Shared chart frame: viewBox W×H, 16px top, 24px axis at the bottom, band layout so lines and bars share x.
export const W = 640;

export const H = 220;

export const metrics = [
  { id: "signups", label: "Signups", base: 420, fmt: "n" },
  { id: "active", label: "Active users", base: 5200, fmt: "n" },
  { id: "revenue", label: "Revenue", base: 18400, fmt: "$" },
  { id: "conv", label: "Conversion rate", base: 3.4, fmt: "%" },
];

export const groupings: Record<string, { name: string; share: number }[]> = {
  None: [{ name: "All", share: 1 }],
  Plan: [
    { name: "Free", share: 0.55 },
    { name: "Pro", share: 0.3 },
    { name: "Team", share: 0.15 },
  ],
  Country: [
    { name: "US", share: 0.38 },
    { name: "UK", share: 0.22 },
    { name: "DE", share: 0.18 },
    { name: "BR", share: 0.22 },
  ],
  Device: [
    { name: "Desktop", share: 0.62 },
    { name: "Mobile", share: 0.38 },
  ],
};

export const exFilters = [
  { id: "internal", label: "Exclude internal", f: 0.96 },
  { id: "paid", label: "Paid only", f: 0.34 },
  { id: "new", label: "New users", f: 0.46 },
];

export const chartTypes = [
  { id: "line", label: "Line" },
  { id: "bar", label: "Bar" },
  { id: "area", label: "Area" },
  { id: "table", label: "Table" },
];

export const scPeriods = [
  { id: "7D", label: "7 days", mult: 0.24 },
  { id: "30D", label: "30 days", mult: 1 },
  { id: "QTD", label: "quarter to date", mult: 2.6 },
];

export const kpis = [
  {
    id: "rev",
    label: "Net revenue",
    base: 184000,
    fmt: "$",
    tgt: 1.02,
    rate: false,
    lower: false,
  },
  {
    id: "mau",
    label: "Active users",
    base: 48200,
    fmt: "n",
    tgt: 0.97,
    rate: false,
    lower: false,
  },
  {
    id: "trial",
    label: "Trial → paid",
    base: 14.2,
    fmt: "%",
    tgt: 1.04,
    rate: true,
    lower: false,
  },
  {
    id: "churn",
    label: "Logo churn",
    base: 2.6,
    fmt: "%",
    tgt: 0.95,
    rate: true,
    lower: true,
  },
  {
    id: "nps",
    label: "NPS",
    base: 41,
    fmt: "pts",
    tgt: 1.0,
    rate: true,
    lower: false,
  },
  {
    id: "aov",
    label: "Avg order value",
    base: 86,
    fmt: "$",
    tgt: 0.99,
    rate: true,
    lower: false,
  },
];

export const presets = [
  {
    id: "7d",
    label: "Last 7 days",
    short: "7d",
    n: 7,
    per: 3200,
    unit: "day",
  },
  {
    id: "30d",
    label: "Last 30 days",
    short: "30d",
    n: 30,
    per: 3200,
    unit: "day",
  },
  {
    id: "90d",
    label: "Last 90 days",
    short: "90d",
    n: 13,
    per: 22400,
    unit: "week",
  },
  {
    id: "ytd",
    label: "Year to date",
    short: "YTD",
    n: 12,
    per: 96000,
    unit: "month",
  },
];

export const segments = [
  { id: "all", label: "All users", f: 1, conv: 1 },
  { id: "new", label: "New visitors", f: 0.44, conv: 0.7 },
  { id: "ret", label: "Returning", f: 0.56, conv: 1.25 },
  { id: "ent", label: "Enterprise accounts", f: 0.06, conv: 2.4 },
];

export const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const steps = [
  "Viewed pricing",
  "Started signup",
  "Verified email",
  "Created workspace",
  "Invited a teammate",
];

export const funnelSegs = [
  { id: "All", start: 24800, rates: [0.62, 0.71, 0.48, 0.66] },
  { id: "Desktop", start: 14100, rates: [0.68, 0.76, 0.55, 0.7] },
  { id: "Mobile", start: 10700, rates: [0.54, 0.63, 0.31, 0.58] },
  { id: "Paid ads", start: 8200, rates: [0.57, 0.69, 0.41, 0.61] },
  { id: "Organic", start: 16600, rates: [0.65, 0.48, 0.52, 0.69] },
];

export const cohortWeeks = [
  "Oct 6",
  "Oct 13",
  "Oct 20",
  "Oct 27",
  "Nov 3",
  "Nov 10",
  "Nov 17",
  "Nov 24",
];

export const regions = [
  {
    name: "Americas",
    countries: ["United States", "Canada", "Brazil", "Mexico"],
  },
  {
    name: "Europe",
    countries: ["United Kingdom", "Germany", "France", "Spain"],
  },
  { name: "Asia Pacific", countries: ["Japan", "Australia", "Singapore"] },
];

export const pivotCols = [
  { id: "orders", label: "Orders" },
  { id: "revenue", label: "Revenue" },
  { id: "aov", label: "Avg order" },
  { id: "margin", label: "Margin" },
];

export const latMax = 600;

export const schema = [
  {
    t: "users",
    cols: [
      ["id", "uuid"],
      ["plan", "text"],
      ["country", "text"],
      ["created_at", "timestamp"],
    ],
  },
  {
    t: "orders",
    cols: [
      ["id", "bigint"],
      ["user_id", "uuid"],
      ["amount", "numeric"],
      ["created_at", "timestamp"],
    ],
  },
  {
    t: "events",
    cols: [
      ["user_id", "uuid"],
      ["name", "text"],
      ["ts", "timestamp"],
    ],
  },
];

export const defaultSql =
  "select u.plan, u.country,\n       count(distinct u.id) as users,\n       sum(o.amount) as revenue\nfrom users u\nleft join orders o on o.user_id = u.id\ngroup by 1, 2\norder by revenue desc;";

// ---------- analytics-more.tscl ----------

// paths: where people go next from a page (counts per 1,000 sessions; the rest left).
export const pathStarts = [
  { page: "/", n: 4120 },
  { page: "/pricing", n: 1880 },
  { page: "/docs", n: 1460 },
  { page: "/blog/q4-report", n: 920 },
];
export const pathNext: Record<string, { page: string; n: number }[]> = {
  "/": [
    { page: "/pricing", n: 1380 },
    { page: "/docs", n: 940 },
    { page: "/signup", n: 610 },
    { page: "/blog", n: 330 },
  ],
  "/pricing": [
    { page: "/signup", n: 820 },
    { page: "/contact-sales", n: 310 },
    { page: "/docs", n: 240 },
  ],
  "/docs": [
    { page: "/docs/quickstart", n: 700 },
    { page: "/signup", n: 260 },
    { page: "/pricing", n: 180 },
  ],
  "/signup": [
    { page: "/onboarding", n: 1020 },
    { page: "/login", n: 140 },
  ],
  "/blog": [
    { page: "/blog/q4-report", n: 150 },
    { page: "/", n: 90 },
  ],
  "/blog/q4-report": [
    { page: "/pricing", n: 210 },
    { page: "/", n: 160 },
  ],
  "/contact-sales": [{ page: "/demo-booked", n: 140 }],
  "/docs/quickstart": [
    { page: "/signup", n: 330 },
    { page: "/docs/api", n: 210 },
  ],
  "/onboarding": [{ page: "/app", n: 860 }],
  "/login": [{ page: "/app", n: 120 }],
};

// realtime: top pages right now.
export const livePages = [
  { page: "/pricing", share: 0.31 },
  { page: "/", share: 0.24 },
  { page: "/docs/quickstart", share: 0.18 },
  { page: "/blog/q4-report", share: 0.15 },
  { page: "/signup", share: 0.12 },
];
export const liveSources = [
  "Organic search",
  "Direct",
  "Newsletter",
  "Referral",
];

// attribution: conversion paths (touchpoints in order) and how many conversions took each.
export const touchChannels = [
  "Paid search",
  "Social",
  "Email",
  "Organic",
  "Direct",
];
export const touchPaths = [
  { path: ["Social", "Organic", "Direct"], n: 320 },
  { path: ["Paid search", "Direct"], n: 280 },
  { path: ["Email"], n: 240 },
  { path: ["Social", "Email", "Paid search"], n: 190 },
  { path: ["Organic"], n: 210 },
  { path: ["Paid search", "Email", "Email", "Direct"], n: 150 },
  { path: ["Social", "Direct"], n: 130 },
];
export const attrModels = [
  { id: "last", label: "Last click", hint: "All credit to the final touch." },
  { id: "first", label: "First click", hint: "All credit to the first touch." },
  {
    id: "linear",
    label: "Linear",
    hint: "Credit split evenly across touches.",
  },
  {
    id: "decay",
    label: "Time decay",
    hint: "Later touches get more credit (half-life one step).",
  },
  {
    id: "position",
    label: "Position-based",
    hint: "40% first, 40% last, 20% shared by the middle.",
  },
];

// geo: a tile map of Europe (col, row on a 9×7 grid), users and revenue per country.
export const geoTiles = [
  { code: "IS", name: "Iceland", c: 0, r: 0, users: 380, rev: 9 },
  { code: "NO", name: "Norway", c: 4, r: 0, users: 2100, rev: 61 },
  { code: "SE", name: "Sweden", c: 5, r: 0, users: 3400, rev: 88 },
  { code: "FI", name: "Finland", c: 6, r: 0, users: 1500, rev: 37 },
  { code: "IE", name: "Ireland", c: 1, r: 1, users: 2600, rev: 74 },
  { code: "GB", name: "United Kingdom", c: 2, r: 1, users: 14200, rev: 402 },
  { code: "DK", name: "Denmark", c: 4, r: 1, users: 1900, rev: 58 },
  { code: "EE", name: "Estonia", c: 6, r: 1, users: 620, rev: 14 },
  { code: "NL", name: "Netherlands", c: 3, r: 2, users: 6900, rev: 196 },
  { code: "DE", name: "Germany", c: 4, r: 2, users: 12800, rev: 341 },
  { code: "PL", name: "Poland", c: 5, r: 2, users: 4100, rev: 82 },
  { code: "LT", name: "Lithuania", c: 6, r: 2, users: 540, rev: 11 },
  { code: "BE", name: "Belgium", c: 3, r: 3, users: 3100, rev: 79 },
  { code: "CZ", name: "Czechia", c: 4, r: 3, users: 2300, rev: 47 },
  { code: "SK", name: "Slovakia", c: 5, r: 3, users: 800, rev: 15 },
  { code: "UA", name: "Ukraine", c: 6, r: 3, users: 1700, rev: 21 },
  { code: "FR", name: "France", c: 2, r: 4, users: 9800, rev: 251 },
  { code: "CH", name: "Switzerland", c: 3, r: 4, users: 2700, rev: 104 },
  { code: "AT", name: "Austria", c: 4, r: 4, users: 2000, rev: 55 },
  { code: "HU", name: "Hungary", c: 5, r: 4, users: 1200, rev: 22 },
  { code: "RO", name: "Romania", c: 6, r: 4, users: 1600, rev: 26 },
  { code: "PT", name: "Portugal", c: 1, r: 5, users: 2400, rev: 41 },
  { code: "ES", name: "Spain", c: 2, r: 5, users: 7200, rev: 158 },
  { code: "IT", name: "Italy", c: 4, r: 5, users: 6400, rev: 149 },
  { code: "HR", name: "Croatia", c: 5, r: 5, users: 700, rev: 13 },
  { code: "BG", name: "Bulgaria", c: 6, r: 5, users: 650, rev: 10 },
  { code: "GR", name: "Greece", c: 6, r: 6, users: 1300, rev: 24 },
];

// notebook: a written analysis with charts between paragraphs.
export const nbCells = [
  {
    id: "c1",
    kind: "text",
    body: "Trial-to-paid dipped in the second half of November. This notebook checks whether the drop is real or a tracking change.",
  },
  {
    id: "c2",
    kind: "chart",
    body: "Trial → paid, weekly",
    series: [14.1, 14.4, 13.9, 14.6, 12.2, 11.8, 12.0, 12.4],
  },
  {
    id: "c3",
    kind: "text",
    body: "The drop starts the week the new checkout shipped. Event volume is flat, so tracking is not the cause.",
  },
  {
    id: "c4",
    kind: "number",
    body: "Lost paid conversions since Nov 18",
    value: "−212",
  },
  {
    id: "c5",
    kind: "text",
    body: "Next: split by payment method. The card form is the likeliest suspect.",
  },
];

// dashgrid: tiles of an editable dashboard; w is columns out of 3.
export const dashTiles = [
  { id: "t1", title: "Weekly active users", kind: "big", value: "48.2k", w: 1 },
  { id: "t2", title: "Revenue by month", kind: "bars", value: "$1.9M", w: 2 },
  { id: "t3", title: "Signups", kind: "line", value: "3,410", w: 2 },
  { id: "t4", title: "Churn", kind: "big", value: "2.1%", w: 1 },
  { id: "t5", title: "Top plans", kind: "list", value: "", w: 1 },
  { id: "t6", title: "Trial → paid", kind: "line", value: "12.4%", w: 2 },
];
export const topPlans = [
  { name: "Team", v: "41%" },
  { name: "Pro", v: "37%" },
  { name: "Free", v: "22%" },
];

// metric tree: the north-star metric decomposed into the inputs teams can move. parent "" is the root.
export const treeNodes = [
  {
    id: "orders",
    parent: "",
    label: "Weekly orders",
    op: "",
    value: 18420,
    prev: 17610,
    fmt: "n",
  },
  {
    id: "buyers",
    parent: "orders",
    label: "Active buyers",
    op: "×",
    value: 9210,
    prev: 9010,
    fmt: "n",
  },
  {
    id: "freq",
    parent: "orders",
    label: "Orders per buyer",
    op: "×",
    value: 2.0,
    prev: 1.95,
    fmt: "x",
  },
  {
    id: "newb",
    parent: "buyers",
    label: "New buyers",
    op: "+",
    value: 1840,
    prev: 1520,
    fmt: "n",
  },
  {
    id: "retb",
    parent: "buyers",
    label: "Returning buyers",
    op: "+",
    value: 7370,
    prev: 7490,
    fmt: "n",
  },
  {
    id: "visits",
    parent: "newb",
    label: "Store visits",
    op: "×",
    value: 61300,
    prev: 58800,
    fmt: "n",
  },
  {
    id: "conv",
    parent: "newb",
    label: "First-order conversion",
    op: "×",
    value: 3.0,
    prev: 2.59,
    fmt: "%",
  },
  {
    id: "ret",
    parent: "retb",
    label: "Week-4 retention",
    op: "×",
    value: 41.2,
    prev: 43.0,
    fmt: "%",
  },
  {
    id: "basket",
    parent: "freq",
    label: "Repeat within 7 days",
    op: "×",
    value: 22.6,
    prev: 21.9,
    fmt: "%",
  },
];

// forecast: 16 weeks of actuals (weekly revenue, $k) and the quarter target.
export const fcActual = [
  212, 218, 225, 221, 234, 240, 238, 249, 255, 251, 262, 270, 268, 279, 284,
  291,
];
export const fcTarget = 340;
export const fcHorizons = [4, 8, 12];

// ask: canned answers for a natural-language box, matched by keyword.
export const askAnswers = [
  {
    keys: ["revenue", "plan"],
    q: "Revenue by plan last month",
    chips: ["Revenue", "by Plan", "Nov 1 – Nov 30"],
    rows: [
      { k: "Team", v: 812000 },
      { k: "Pro", v: 604000 },
      { k: "Enterprise", v: 488000 },
      { k: "Free", v: 0 },
    ],
    fmt: "$",
    sql: "select plan, sum(amount) as revenue\nfrom payments\nwhere paid_at >= '2026-11-01' and paid_at < '2026-12-01'\ngroup by plan\norder by revenue desc",
  },
  {
    keys: ["signup", "country", "signups"],
    q: "Signups by country this week",
    chips: ["Signups", "by Country", "Dec 8 – Dec 14"],
    rows: [
      { k: "United States", v: 1240 },
      { k: "United Kingdom", v: 610 },
      { k: "Germany", v: 540 },
      { k: "Brazil", v: 480 },
      { k: "India", v: 430 },
    ],
    fmt: "n",
    sql: "select country, count(*) as signups\nfrom users\nwhere created_at >= '2026-12-08'\ngroup by country\norder by signups desc\nlimit 5",
  },
  {
    keys: ["churn", "churned", "cancel"],
    q: "Churned accounts by reason",
    chips: ["Churned accounts", "by Reason", "Last 90 days"],
    rows: [
      { k: "Too expensive", v: 96 },
      { k: "Missing feature", v: 71 },
      { k: "Switched tool", v: 44 },
      { k: "No longer needed", v: 38 },
    ],
    fmt: "n",
    sql: "select cancel_reason, count(*) as accounts\nfrom subscriptions\nwhere canceled_at >= now() - interval '90 days'\ngroup by cancel_reason\norder by accounts desc",
  },
];

// catalog: governed metric definitions.
export const catMetrics = [
  {
    id: "mrr",
    name: "Monthly recurring revenue",
    short: "MRR",
    domain: "Finance",
    certified: true,
    owner: "Dana Okafor",
    formula: "sum(active_subscriptions.monthly_amount)",
    def: "Recurring subscription revenue normalised to one month. Excludes one-off fees and tax.",
    source: "billing.subscriptions",
    used: 14,
    updated: "2h ago",
  },
  {
    id: "wau",
    name: "Weekly active users",
    short: "WAU",
    domain: "Product",
    certified: true,
    owner: "Leo Martins",
    formula: "count(distinct user_id) where event in core_events, last 7 days",
    def: "People who did at least one core action (create, edit, share) in the last seven days. Logins alone don't count.",
    source: "events.core",
    used: 22,
    updated: "15m ago",
  },
  {
    id: "nrr",
    name: "Net revenue retention",
    short: "NRR",
    domain: "Finance",
    certified: true,
    owner: "Dana Okafor",
    formula: "mrr(cohort, now) / mrr(cohort, 12 months ago)",
    def: "Revenue today from customers who were paying a year ago, over what they paid then. Includes expansion and churn.",
    source: "billing.subscriptions",
    used: 6,
    updated: "1d ago",
  },
  {
    id: "ttv",
    name: "Time to first value",
    short: "TTV",
    domain: "Product",
    certified: false,
    owner: "Sana Iqbal",
    formula: "median(first_share_at - signup_at)",
    def: "Median time from signup to first shared document. Draft: still checking how invites are counted.",
    source: "events.core",
    used: 2,
    updated: "3d ago",
  },
  {
    id: "cac",
    name: "Customer acquisition cost",
    short: "CAC",
    domain: "Marketing",
    certified: true,
    owner: "Ruth Achebe",
    formula: "sum(marketing_spend) / count(new_paid_customers)",
    def: "Paid and organic marketing spend over new paying customers in the same month. Sales salaries excluded.",
    source: "finance.spend",
    used: 9,
    updated: "6h ago",
  },
  {
    id: "mql",
    name: "Marketing-qualified leads",
    short: "MQL",
    domain: "Marketing",
    certified: false,
    owner: "Ruth Achebe",
    formula: "count(leads) where score >= 60",
    def: "Leads at or above score 60. The threshold is under review this quarter.",
    source: "crm.leads",
    used: 4,
    updated: "5d ago",
  },
];

// heatmap: click hot spots on the pricing page (x, y in % of the page; weight 1–3) and scroll reach per band.
export const heatClicks = [
  { x: 72, y: 8, w: 2 },
  { x: 50, y: 22, w: 3 },
  { x: 46, y: 24, w: 2 },
  { x: 22, y: 46, w: 2 },
  { x: 50, y: 46, w: 3 },
  { x: 78, y: 46, w: 1 },
  { x: 52, y: 48, w: 2 },
  { x: 24, y: 60, w: 1 },
  { x: 50, y: 61, w: 3 },
  { x: 77, y: 61, w: 2 },
  { x: 30, y: 78, w: 1 },
  { x: 64, y: 80, w: 1 },
  { x: 50, y: 92, w: 1 },
];
export const heatRage = [
  { x: 78, y: 46, n: 41, label: "“Enterprise” card isn't a link" },
];
export const heatReach = [100, 92, 74, 58, 41, 27, 18];

// sessions: recorded sessions and the events on each one's timeline (t in seconds).
export const sessionList = fakeList(4407, 5, (f, i) => ({
  id: "s" + i,
  name: f.person.fullName(),
  city: f.location.city(),
  dur: [94, 61, 140, 38, 77][i],
  pages: [4, 2, 6, 1, 3][i],
  rage: i === 0 || i === 2,
}));
export const sessionEvents = [
  { t: 0, label: "Landed on /pricing", kind: "page", x: 50, y: 15 },
  { t: 9, label: "Toggled annual billing", kind: "click", x: 50, y: 28 },
  { t: 21, label: "Clicked Enterprise card ×5", kind: "rage", x: 78, y: 52 },
  { t: 34, label: "Opened /contact-sales", kind: "page", x: 50, y: 20 },
  { t: 52, label: "Form error: work email", kind: "error", x: 40, y: 62 },
  { t: 70, label: "Submitted form", kind: "click", x: 40, y: 78 },
  { t: 94, label: "Left the site", kind: "page", x: 50, y: 50 },
];

export const heatModes = [
  {
    id: "clicks",
    label: "Clicks",
    total: "12,480 clicks · 3,920 sessions",
    notes: [
      "The monthly/annual toggle gets more clicks than any price.",
      "Pro's button draws 41% of card clicks.",
    ],
  },
  {
    id: "scroll",
    label: "Scroll depth",
    total: "Average fold at 28%",
    notes: [
      "Only 41% reach the FAQ.",
      "Fewer than 1 in 5 see the footer links.",
    ],
  },
  {
    id: "rage",
    label: "Rage clicks",
    total: "41 rage clicks · 1 hot spot",
    notes: [
      "People click the Enterprise card body expecting a link.",
      "Make the whole card clickable or add a button.",
    ],
  },
];
