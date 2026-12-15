// Demo data for the analytics gallery section (src/components): the copy, lists and numbers its variants show.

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
