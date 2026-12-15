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
