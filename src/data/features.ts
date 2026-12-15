// Demo data for the newer Features variants (feature-section.tscl) and their stand-in screenshots (feature-visual.tscl).
// Plain data only: state and handlers stay in the components. Fixed dates and numbers so server and browser renders match.
import { fakeList } from "~/lib/fake.ts";

export const heads: Record<string, [string, string]> = {
  steps: ["How it works", "From first event to first insight in an afternoon"],
  oldnew: ["Before and after", "Reporting used to take all of Monday"],
  roles: ["Built for every team", "See what it does for you"],
  metrics: ["By the numbers", "Features you can measure"],
  widgets: ["Try it here", "Every feature, working, right on this page"],
  shortcuts: ["Keyboard first", "Never reach for the mouse"],
  changelog: ["Shipped recently", "New this month"],
  hotspots: ["Product tour", "A dashboard that explains itself"],
  carousel: ["Features", "Six tools, one workspace"],
  categories: ["Everything in the box", "And that's not all of it"],
  search: ["Feature directory", "Can it do that?"],
};

export const index = [
  ["Live dashboards", "Charts that update as events land."],
  ["Funnels", "Find the step where people give up."],
  ["Retention cohorts", "See whether this month's users stick."],
  ["Anomaly alerts", "Pinged when a metric leaves its range."],
  ["Segments", "Slice any chart by plan, country or property."],
  ["Scheduled exports", "Views delivered where your team reads."],
  ["Session paths", "The routes people take before they convert."],
  ["Goals", "Targets drawn onto the charts they belong to."],
  ["Annotations", "Mark releases so spikes explain themselves."],
  ["Weekly digests", "Monday's numbers, written up for you."],
  ["Access roles", "Who can see, edit and share each board."],
  ["Data residency", "Keep events in the EU or the US."],
];

export const chores = [
  {
    old: "Export CSVs from four tools",
    neu: "Every source lands in one place",
  },
  {
    old: "Rebuild the same pivot table",
    neu: "Dashboards update themselves",
  },
  {
    old: "Spot the drop a week late",
    neu: "An alert fires the hour it happens",
  },
  {
    old: "Paste screenshots into a deck",
    neu: "Share a live link instead",
  },
];

export const roles = [
  {
    id: "eng",
    label: "Engineering",
    title: "Know a release worked before standup",
    points: [
      "Annotate deploys on every chart",
      "Alerts on error rate and latency",
      "Events from one SDK call",
    ],
    visual: 3,
  },
  {
    id: "product",
    label: "Product",
    title: "Find the step where people give up",
    points: [
      "Funnels with any number of steps",
      "Compare cohorts before and after a change",
      "Paths that led to upgrade",
    ],
    visual: 1,
  },
  {
    id: "growth",
    label: "Growth",
    title: "See which users come back, and why",
    points: [
      "Weekly retention by acquisition channel",
      "Segments saved and shared",
      "Goals drawn onto the chart",
    ],
    visual: 2,
  },
  {
    id: "lead",
    label: "Leadership",
    title: "Monday's numbers without asking anyone",
    points: [
      "One board for the whole company",
      "Digest by email every week",
      "Exports to the warehouse, hourly",
    ],
    visual: 0,
  },
];

export const metrics = [
  {
    value: "11 min",
    label: "median time to first dashboard",
    title: "Templates",
    body: "Start from a board built for your kind of product.",
  },
  {
    value: "−38%",
    label: "time to spot a drop",
    title: "Anomaly alerts",
    body: "Ranges learned from your own history, not fixed thresholds.",
  },
  {
    value: "4.2×",
    label: "more people reading the numbers",
    title: "Live links",
    body: "Share a view instead of a screenshot of one.",
  },
];

export const errorRate = [1.2, 2.8, 0.9, 3.4, 1.7, 4.1, 2.2];

export const days = ["M", "T", "W", "T", "F", "S", "S"];

export const planSignups: Record<string, number[]> = {
  Free: [42, 38, 51, 47, 55, 30, 28],
  Pro: [18, 22, 19, 25, 27, 12, 10],
  Team: [6, 9, 7, 8, 11, 3, 4],
};

export const planNames = ["Free", "Pro", "Team"];

export const formats = ["CSV", "JSON", "Parquet"];

export const preview: Record<string, string> = {
  CSV: "day,signups\n2026-12-14,412\n2026-12-13,388",
  JSON: '[{"day":"2026-12-14","signups":412},\n {"day":"2026-12-13","signups":388}]',
  Parquet: "binary · 3 columns · 7 rows · 2.1 KB",
};

export const windows = ["1 day", "7 days", "30 days"];

export const conv: Record<string, number[]> = {
  "1 day": [100, 41, 22, 6],
  "7 days": [100, 64, 41, 18],
  "30 days": [100, 71, 52, 27],
};

export const stepNames = ["Visited", "Signed up", "Activated", "Paid"];

export const shortcuts = [
  { key: "k", label: "Search everything" },
  { key: "d", label: "Jump to a dashboard" },
  { key: "a", label: "Create an alert" },
  { key: "f", label: "Filter this view" },
  { key: "s", label: "Copy a share link" },
];

const authors = fakeList(4101, 6, (f) => f.person.fullName());

// ponytail: fixed dates; a real feed would come from the CMS.
export const log = [
  {
    date: "Dec 11, 2026",
    tag: "New",
    title: "Alert digests",
    body: "Quiet alerts roll up into one message a day instead of six.",
  },
  {
    date: "Dec 8, 2026",
    tag: "Improved",
    title: "Funnels load 3× faster",
    body: "Workspaces over 1B events now open funnels in under a second.",
  },
  {
    date: "Dec 4, 2026",
    tag: "New",
    title: "Shared segments",
    body: "Save a segment once and every board can filter by it.",
  },
  {
    date: "Dec 2, 2026",
    tag: "Fixed",
    title: "Weekly cohorts across time zones",
    body: "Cohorts now start on the workspace's Monday, not UTC's.",
  },
  {
    date: "Nov 27, 2026",
    tag: "New",
    title: "Hourly warehouse export",
    body: "Raw events land in your warehouse every hour, schema included.",
  },
  {
    date: "Nov 24, 2026",
    tag: "Improved",
    title: "Shortcuts everywhere",
    body: "Every action has a key. Press ? to see them.",
  },
].map((e, i) => ({ ...e, author: authors[i] }));

export const tags = ["All", "New", "Improved", "Fixed"];

export const spots = [
  {
    x: 18,
    y: 30,
    title: "Revenue, live",
    body: "Updates as payments land; no refresh button anywhere.",
  },
  {
    x: 82,
    y: 30,
    title: "Churn with context",
    body: "Hover any number to see the cohort behind it.",
  },
  {
    x: 15,
    y: 78,
    title: "Annotated releases",
    body: "Deploys are marked on the chart, so dips explain themselves.",
  },
  {
    x: 90,
    y: 66,
    title: "Goal line",
    body: "Draw this month's target and watch the bars close in.",
  },
];

export const groupsOf = [
  {
    name: "Analyze",
    icon: "chart-column" as const,
    items: [
      "Live dashboards",
      "Funnels",
      "Retention cohorts",
      "Session paths",
      "Formulas",
      "Breakdowns by any property",
      "Compare periods",
      "Sampling off by default",
    ],
  },
  {
    name: "Act",
    icon: "bell" as const,
    items: [
      "Anomaly alerts",
      "Goals on charts",
      "Weekly digests",
      "Annotations",
      "Experiment readouts",
      "Webhooks",
      "Saved segments",
    ],
  },
  {
    name: "Govern",
    icon: "settings" as const,
    items: [
      "SSO and SCIM",
      "Access roles",
      "Audit log",
      "EU or US residency",
      "Data deletion requests",
      "IP allow-list",
      "Field-level masking",
      "99.9% uptime SLA",
      "Private cloud",
    ],
  },
];

export const directory = [
  ["Live dashboards", "Analyze", "All plans", "realtime charts board"],
  ["Funnels", "Analyze", "All plans", "conversion drop steps"],
  ["Retention cohorts", "Analyze", "All plans", "churn return weekly"],
  ["Session paths", "Analyze", "Pro", "journey flow route"],
  ["Formulas", "Analyze", "Pro", "math ratio custom metric"],
  ["Anomaly alerts", "Act", "All plans", "notify alarm threshold"],
  ["Goals", "Act", "All plans", "target okr"],
  ["Weekly digests", "Act", "All plans", "email summary report"],
  ["Webhooks", "Act", "Pro", "api trigger automation"],
  ["Experiment readouts", "Act", "Pro", "a/b test ab significance"],
  ["CSV export", "Share", "All plans", "download spreadsheet excel"],
  ["Warehouse export", "Share", "Pro", "sql data tables"],
  ["Live share links", "Share", "All plans", "public embed url"],
  ["Embedded charts", "Share", "Pro", "iframe embed website"],
  ["SSO and SCIM", "Govern", "Enterprise", "saml login provisioning"],
  ["Access roles", "Govern", "Pro", "permissions rbac viewer editor"],
  ["Audit log", "Govern", "Enterprise", "history compliance who"],
  ["EU data residency", "Govern", "Enterprise", "gdpr region europe"],
].map(([name, cat, plan, kw]) => ({ name, cat, plan, kw }));

export const dirCats = ["All", "Analyze", "Act", "Share", "Govern"];

// feature-visual.tscl
export const dashKpis = [
  { label: "Revenue", value: "$48.2k" },
  { label: "Active users", value: "12,904" },
];

export const dashBars = [38, 52, 44, 61, 58, 72, 66, 80, 74, 88, 83, 95];

export const visualTitles = [
  "Dashboard",
  "Signup funnel",
  "Weekly retention",
  "Alerts",
  "Segments",
  "Exports",
];

export const funnel = [
  { label: "Visited", pct: 100 },
  { label: "Signed up", pct: 64 },
  { label: "Activated", pct: 41 },
  { label: "Paid", pct: 18 },
];

export const cohorts = Array.from({ length: 5 }, (_, r) =>
  Array.from({ length: 6 }, (_, c) =>
    c > 5 - r ? -1 : Math.round(100 * 0.8 ** c * (1 - r * 0.04)),
  ),
);

export const alerts = [
  { name: "Error rate", rule: "> 2% for 10 min", firing: true },
  { name: "Signups", rule: "< 40 per hour", firing: false },
  { name: "Checkout p95", rule: "> 800 ms", firing: false },
];

export const segments = [
  { name: "Pro plan", n: 72 },
  { name: "EU", n: 54 },
  { name: "Mobile", n: 38 },
  { name: "Invited", n: 21 },
];

export const exportsTo = [
  { name: "Team chat", when: "Every Monday 9:00" },
  { name: "CSV by email", when: "On demand" },
  { name: "Warehouse", when: "Hourly" },
];

export const features = [
  {
    icon: "layout-dashboard" as const,
    title: "Live dashboards",
    body: "Every chart updates as events land. No refresh, no stale numbers.",
  },
  {
    icon: "filter" as const,
    title: "Funnels",
    body: "See exactly where users drop off, step by step.",
  },
  {
    icon: "repeat" as const,
    title: "Retention",
    body: "Cohort curves that show whether users come back.",
  },
  {
    icon: "bell" as const,
    title: "Alerts",
    body: "Get pinged when a metric moves outside its normal range.",
  },
  {
    icon: "split" as const,
    title: "Segments",
    body: "Slice any chart by plan, country or custom property.",
  },
  {
    icon: "share" as const,
    title: "Exports",
    body: "Send any view to Slack, CSV or your warehouse.",
  },
];

export const steps = [
  {
    title: "Add the snippet",
    body: "One script tag or SDK call. Events start flowing in under a minute.",
  },
  {
    title: "Name your events",
    body: "Pick the actions that matter: signed up, invited, upgraded.",
  },
  {
    title: "Build a dashboard",
    body: "Start from a template or drag charts onto a blank board.",
  },
  {
    title: "Share and get alerts",
    body: "Send views to Slack and get pinged when a metric moves.",
  },
];

export const checklist = [
  "Unlimited dashboards",
  "Funnels with any number of steps",
  "Cohort retention curves",
  "Anomaly alerts",
  "Custom properties",
  "Saved segments",
  "Slack and email digests",
  "CSV and warehouse export",
  "SSO and SCIM",
  "Role-based access",
  "EU or US data residency",
  "99.9% uptime SLA",
];

export const ownHead = ["sticky", "checklist", "accordion", "index"];
