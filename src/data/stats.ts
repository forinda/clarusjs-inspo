// Demo data for the stats gallery section (src/components): the copy, lists and numbers its variants show.

// counter: integer part animates via .count; the rest is static text.
export const counts = [
  { to: 4000, suffix: "+", label: "Teams" },
  { to: 38, suffix: "%", label: "Faster decisions" },
  { to: 12, suffix: "B", label: "Events / month" },
  { to: 99, suffix: ".99%", label: "Uptime" },
];

export const bars = [
  [30, 42, 48, 60, 72, 100],
  [100, 86, 80, 74, 66, 62],
  [20, 34, 46, 58, 80, 100],
  [96, 100, 98, 100, 99, 100],
];

// rings: share of a whole, drawn with a conic gradient.
export const rings = [
  { pct: 92, label: "Renewal rate" },
  { pct: 74, label: "Weekly active" },
  { pct: 61, label: "Self-serve setup" },
  { pct: 38, label: "Faster decisions" },
];

// delta: arrow shows direction, colour shows good/bad (churn down is good).
export const deltas = [
  { value: "$48.2k", label: "MRR", delta: "+12.4%", up: true, good: true },
  {
    value: "12,904",
    label: "Active users",
    delta: "+8.1%",
    up: true,
    good: true,
  },
  { value: "2.1%", label: "Churn", delta: "−0.4 pts", up: false, good: true },
  {
    value: "3m 12s",
    label: "Time to insight",
    delta: "+9s",
    up: true,
    good: false,
  },
];

// progress: values against a goal.
export const goals = [
  { label: "Teams onboarded", value: "4,000", goal: "5,000", pct: 80 },
  {
    label: "Events processed this month",
    value: "12B",
    goal: "15B",
    pct: 80,
  },
  { label: "Dashboards shared", value: "61k", goal: "100k", pct: 61 },
];

// compare: before and after.
export const pairs = [
  { label: "Weekly metrics meeting", before: "60 min", after: "10 min" },
  { label: "Building a funnel", before: "2 days", after: "5 min" },
  {
    label: "Answering an ad-hoc question",
    before: "1 ticket",
    after: "1 query",
  },
];

// ---- the variants in stats-more.tscl ----

// period: the same four numbers over three ranges
export const periods = ["7 days", "30 days", "12 months"] as const;
export const byPeriod: Record<
  string,
  { label: string; value: string; change: string }[]
> = {
  "7 days": [
    { label: "Active users", value: "18,240", change: "+4.1%" },
    { label: "Sessions", value: "92,410", change: "+2.8%" },
    { label: "Conversion", value: "3.9%", change: "+0.2 pt" },
    { label: "Revenue", value: "$61.2k", change: "+5.6%" },
  ],
  "30 days": [
    { label: "Active users", value: "64,900", change: "+11.3%" },
    { label: "Sessions", value: "381,050", change: "+9.4%" },
    { label: "Conversion", value: "3.7%", change: "+0.4 pt" },
    { label: "Revenue", value: "$248k", change: "+14.0%" },
  ],
  "12 months": [
    { label: "Active users", value: "412k", change: "+68%" },
    { label: "Sessions", value: "4.2M", change: "+54%" },
    { label: "Conversion", value: "3.4%", change: "+1.1 pt" },
    { label: "Revenue", value: "$2.6M", change: "+81%" },
  ],
};

// sparkline: twelve points a metric
export const sparks = [
  {
    label: "Signups",
    value: "2,841",
    points: [12, 14, 13, 17, 16, 19, 22, 21, 25, 27, 26, 31],
  },
  {
    label: "Activation",
    value: "62%",
    points: [48, 50, 49, 53, 55, 54, 57, 58, 60, 59, 61, 62],
  },
  {
    label: "Churn",
    value: "1.8%",
    points: [3.1, 3.0, 2.9, 2.8, 2.7, 2.6, 2.4, 2.3, 2.1, 2.0, 1.9, 1.8],
    down: true,
  },
];

// breakdown: where traffic comes from, as a share
export const sources = [
  { label: "Search", pct: 42 },
  { label: "Direct", pct: 23 },
  { label: "Referral", pct: 17 },
  { label: "Social", pct: 11 },
  { label: "Email", pct: 7 },
];

// milestones: the company in numbers, by year
export const milestones = [
  { year: "2019", value: "1", label: "founder, one spreadsheet" },
  { year: "2021", value: "100", label: "paying teams" },
  { year: "2023", value: "1B", label: "events a month" },
  { year: "2026", value: "4,000+", label: "teams in 60 countries" },
];

// live: events counted so far today, and how many arrive a second
export const liveStart = 48_213_904;
export const livePerSec = 1_394;

// table: plans ranked by growth
export const ranked = [
  { name: "Business", teams: 612, change: 18.2 },
  { name: "Pro", teams: 2_140, change: 12.7 },
  { name: "Startup", teams: 980, change: 9.1 },
  { name: "Free", teams: 14_300, change: -2.4 },
];

// icons
export const iconStats = [
  { icon: "globe", value: "60", label: "countries" },
  { icon: "users", value: "4,000+", label: "teams" },
  { icon: "zap", value: "<1 s", label: "median query" },
  { icon: "shield", value: "SOC 2", label: "Type II, yearly" },
];
