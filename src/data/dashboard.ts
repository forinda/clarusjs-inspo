// Demo data for the dashboard gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

export const nav = [
  { label: "Overview", icon: "layout-dashboard" as const },
  { label: "Reports", icon: "chart-column" as const },
  { label: "Customers", icon: "users" as const },
  { label: "Billing", icon: "credit-card" as const },
  { label: "Settings", icon: "settings" as const },
];

export const kpis = [
  { label: "Revenue", value: "$48.2k", delta: "+12.4%" },
  { label: "Active users", value: "12,904", delta: "+3.1%" },
  { label: "Churn", value: "2.1%", delta: "−0.4%" },
  { label: "NPS", value: "61", delta: "+5" },
];

export const bars = [42, 55, 48, 63, 59, 71, 68, 79, 74, 86, 81, 94];

export const bars2 = [20, 24, 22, 30, 28, 33, 35, 38, 36, 41, 44, 47];

export const activity = [
  { who: "Northwind", what: "upgraded to Business", when: "2m" },
  { who: "Globex", what: "invited 4 teammates", when: "18m" },
  { who: "Initech", what: "connected Snowflake", when: "1h" },
  { who: "Umbrella", what: "started a trial", when: "3h" },
];

// ---- variants in dashboard-more.tscl ----

// workspaces: a Slack/Discord-style switcher column, each with its own channel list
export const workspaces = [
  {
    id: "acme",
    name: "Acme",
    channels: ["general", "launch-q1", "design", "support"],
    unread: 0,
  },
  {
    id: "globex",
    name: "Globex",
    channels: ["announcements", "sales", "renewals"],
    unread: 3,
  },
  {
    id: "initech",
    name: "Initech",
    channels: ["eng", "incidents", "oncall", "random"],
    unread: 12,
  },
];

// onboarding: a setup checklist as the first-run home (Attio, Wix, Expensify)
export const setupTasks = [
  { id: "invite", label: "Invite your team", hint: "Work is faster with two." },
  { id: "import", label: "Import customers", hint: "CSV or connect Stripe." },
  {
    id: "domain",
    label: "Verify your domain",
    hint: "So email lands in inboxes.",
  },
  {
    id: "report",
    label: "Build your first report",
    hint: "Start from a template.",
  },
  {
    id: "billing",
    label: "Add a payment method",
    hint: "Keeps your trial going.",
  },
];
export const setupDone = ["invite"];

// drill: each KPI card owns a 12-point series; clicking one swaps the chart (Stripe home)
export const drill = [
  {
    id: "gross",
    label: "Gross volume",
    value: "$214.8k",
    delta: "+9.2%",
    series: [38, 44, 41, 52, 49, 58, 61, 57, 66, 72, 70, 81],
  },
  {
    id: "net",
    label: "Net volume",
    value: "$198.3k",
    delta: "+8.7%",
    series: [35, 40, 38, 47, 45, 53, 56, 52, 60, 66, 65, 74],
  },
  {
    id: "new",
    label: "New customers",
    value: "1,284",
    delta: "+14%",
    series: [22, 28, 35, 31, 40, 38, 47, 52, 49, 58, 63, 70],
  },
  {
    id: "failed",
    label: "Failed payments",
    value: "37",
    delta: "−21%",
    series: [60, 55, 58, 49, 47, 42, 44, 38, 33, 30, 28, 24],
  },
];

// range: one period picker drives every number (Plausible, Google Analytics)
export const ranges = {
  "24h": {
    visitors: "1,920",
    views: "5,412",
    bounce: "41%",
    time: "2m 04s",
    series: [12, 8, 5, 4, 6, 14, 30, 48, 62, 70, 66, 58],
  },
  "7d": {
    visitors: "14,306",
    views: "39,870",
    bounce: "44%",
    time: "1m 51s",
    series: [52, 61, 58, 66, 70, 41, 38],
  },
  "30d": {
    visitors: "58,112",
    views: "161,004",
    bounce: "46%",
    time: "1m 47s",
    series: [40, 44, 51, 48, 55, 60, 57, 62, 66, 64, 71, 75],
  },
  "12mo": {
    visitors: "612,880",
    views: "1.7M",
    bounce: "48%",
    time: "1m 39s",
    series: [30, 34, 38, 41, 46, 50, 49, 57, 61, 66, 72, 80],
  },
};
export type RangeId = keyof typeof ranges;
export const rangeIds = Object.keys(ranges) as RangeId[];
export const topPages = [
  { path: "/", share: 100 },
  { path: "/pricing", share: 46 },
  { path: "/blog/launch-week", share: 31 },
  { path: "/docs", share: 24 },
];

// customize: show/hide widgets from a panel (Shopify Home, Jira dashboards)
export const widgets = [
  { id: "sales", label: "Total sales" },
  { id: "orders", label: "Orders to fulfil" },
  { id: "sessions", label: "Online sessions" },
  { id: "top", label: "Top products" },
  { id: "tasks", label: "Your tasks" },
];
export const topProducts = [
  "Linen tote",
  "Ceramic mug set",
  "Wool throw",
  "Desk lamp",
];

// inbox: list and detail in one view (Front, Intercom)
export const tickets = fakeList(4101, 6, (f, i) => ({
  id: "t" + i,
  from: f.person.fullName(),
  company: ["Northwind", "Globex", "Initech", "Umbrella", "Hooli", "Vandelay"][
    i
  ],
  subject: [
    "Invoice shows the wrong VAT number",
    "Can we add SSO for our team?",
    "Export to CSV times out",
    "Downgrade at the end of the month",
    "Webhook retries look doubled",
    "Thanks for the quick fix!",
  ][i],
  body: f.lorem.sentences(3),
  when: ["2m", "14m", "1h", "3h", "Yesterday", "Mon"][i],
  open: i !== 5,
}));

// mobile: bottom tab bar app home (Revolut, Monzo)
export const mobileTabs = [
  { id: "home", label: "Home" },
  { id: "cards", label: "Cards" },
  { id: "pay", label: "Payments" },
  { id: "me", label: "Profile" },
];
export const txns = [
  { who: "Brightline Coffee", amt: "−$4.80", when: "Today" },
  { who: "Salary · Acme", amt: "+$4,200.00", when: "Mon" },
  { who: "Northline Transit", amt: "−$2.75", when: "Mon" },
  { who: "Fernhill Market", amt: "−$38.12", when: "Sun" },
];

// groups: sidebar with collapsible sections and counts (Vercel, Supabase, Linear)
export const navGroups = [
  {
    label: "Workspace",
    items: [
      { label: "Inbox", count: 4 },
      { label: "My issues", count: 12 },
      { label: "Views", count: 0 },
    ],
  },
  {
    label: "Projects",
    items: [
      { label: "Mobile app", count: 7 },
      { label: "Billing v2", count: 3 },
      { label: "Docs site", count: 0 },
    ],
  },
  {
    label: "Teams",
    items: [
      { label: "Platform", count: 21 },
      { label: "Growth", count: 9 },
    ],
  },
];
export const issues = [
  {
    key: "ACM-212",
    title: "Retry failed webhooks with backoff",
    state: "In progress",
  },
  { key: "ACM-208", title: "Usage chart misses the last day", state: "Todo" },
  {
    key: "ACM-201",
    title: "Dark mode for the invoice PDF",
    state: "In review",
  },
  { key: "ACM-197", title: "SAML login for Business plan", state: "Todo" },
];

// feed: activity stream home with type filters (GitHub, Vercel)
export const feedKinds = ["All", "Deploys", "Comments", "Issues"] as const;
export const feed = fakeList(4102, 8, (f, i) => ({
  who: f.person.fullName(),
  kind: (
    [
      "Deploys",
      "Comments",
      "Issues",
      "Deploys",
      "Comments",
      "Issues",
      "Deploys",
      "Comments",
    ] as const
  )[i],
  text: [
    "deployed web to production",
    "commented on “Pricing page copy”",
    "opened ACM-214 Slow search on large orgs",
    "deployed api to staging",
    "replied in “Q1 launch plan”",
    "closed ACM-190 Broken avatar upload",
    "rolled back worker to v1.8.2",
    "mentioned you in “Onboarding emails”",
  ][i],
  when: ["4m", "11m", "26m", "48m", "1h", "2h", "3h", "5h"][i],
}));

// tv: boards a wall display rotates through (Grafana playlists, TV mode)
export const tvSecs = 12;
// ponytail: fixed figures and clock; a real wall polls each board's queries on its own refresh
export const tvClock = "09:41";
export const tvBoards = [
  {
    name: "Revenue",
    chart: "MRR, last 12 weeks",
    bars: [52, 55, 54, 60, 63, 61, 66, 70, 72, 75, 79, 84],
    tiles: [
      {
        label: "MRR",
        value: "$412k",
        note: "+3.2% this month",
        tone: "success",
      },
      {
        label: "Trials today",
        value: "184",
        note: "+21 vs last Tue",
        tone: "success",
      },
      {
        label: "Churned today",
        value: "6",
        note: "2 above usual",
        tone: "warning",
      },
    ],
  },
  {
    name: "Support",
    chart: "Tickets opened per hour",
    bars: [30, 42, 65, 80, 72, 58, 61, 77, 90, 68, 50, 38],
    tiles: [
      {
        label: "Open tickets",
        value: "23",
        note: "4 waiting > 1h",
        tone: "warning",
      },
      {
        label: "First reply",
        value: "14m",
        note: "Target 30m",
        tone: "success",
      },
      { label: "CSAT", value: "94%", note: "Last 7 days", tone: "success" },
    ],
  },
  {
    name: "Platform",
    chart: "Requests per minute (k)",
    bars: [61, 64, 70, 68, 73, 81, 88, 86, 92, 95, 91, 97],
    tiles: [
      { label: "Uptime", value: "99.98%", note: "30 days", tone: "success" },
      {
        label: "p95 latency",
        value: "812ms",
        note: "Over 800ms budget",
        tone: "danger",
      },
      {
        label: "Deploys today",
        value: "9",
        note: "0 rolled back",
        tone: "success",
      },
    ],
  },
];

// alerts: ops home where open incidents outrank charts (Datadog, PagerDuty)
export const alerts = [
  {
    id: "a1",
    sev: "critical",
    service: "payments-api",
    text: "p95 latency 2.4s (threshold 800ms)",
    since: "6 min",
  },
  {
    id: "a2",
    sev: "warning",
    service: "search",
    text: "Error rate 1.8% (threshold 1%)",
    since: "22 min",
  },
  {
    id: "a3",
    sev: "warning",
    service: "worker-eu",
    text: "Queue depth 12k and rising",
    since: "41 min",
  },
];
export const services = [
  { name: "web", up: "99.99%" },
  { name: "payments-api", up: "99.62%" },
  { name: "search", up: "99.91%" },
  { name: "worker-eu", up: "99.95%" },
  { name: "auth", up: "100%" },
  { name: "cdn", up: "100%" },
];

// goals: progress toward targets, per quarter (Stripe, HubSpot goals)
export const quarters = ["Q1", "Q2", "Q3", "Q4"] as const;
export const goals = [
  {
    label: "New MRR",
    unit: "$",
    target: 60000,
    actual: { Q1: 61200, Q2: 48800, Q3: 39500, Q4: 12100 },
  },
  {
    label: "Activated teams",
    unit: "",
    target: 400,
    actual: { Q1: 371, Q2: 412, Q3: 288, Q4: 96 },
  },
  {
    label: "Gross churn",
    unit: "%",
    target: 3,
    actual: { Q1: 2.6, Q2: 3.4, Q3: 2.9, Q4: 1.1 },
    lowerIsBetter: true,
  },
];
export const quarterElapsed = { Q1: 100, Q2: 100, Q3: 100, Q4: 34 };

// panes: three resizable panels (Supabase, Retool, VS Code)
export const tables = ["customers", "invoices", "plans", "events", "webhooks"];
export const rows = fakeList(4103, 6, (f, i) => ({
  id: 1040 + i,
  name: f.company.name(),
  plan: ["Free", "Pro", "Business", "Pro", "Free", "Business"][i],
  mrr: [0, 49, 399, 49, 0, 399][i],
}));

// menus: top bar with mega-menu dropdowns instead of a sidebar (AWS console, Shopify Partners)
export const menus = [
  {
    id: "build",
    label: "Build",
    items: ["Projects", "Environments", "Deployments", "Logs"],
  },
  {
    id: "data",
    label: "Data",
    items: ["Tables", "Storage", "Backups", "Replicas"],
  },
  {
    id: "team",
    label: "Team",
    items: ["Members", "Roles", "Audit log", "SSO"],
  },
];
export const recent = [
  { name: "web-storefront", env: "Production", when: "12m" },
  { name: "billing-worker", env: "Staging", when: "1h" },
  { name: "docs", env: "Production", when: "Yesterday" },
];

// settings: secondary nav plus a save bar that appears only when something changed (Stripe, GitHub)
export const settingsNav = [
  "General",
  "Members",
  "Billing",
  "Notifications",
  "API keys",
];
export const workspaceName = "Acme Inc.";

// command: a home led by a command palette (Linear, Raycast, Vercel)
export const commands = [
  { label: "Create issue", group: "Actions", keys: "C" },
  { label: "Invite teammate", group: "Actions", keys: "I" },
  { label: "Go to Reports", group: "Navigate", keys: "G R" },
  { label: "Go to Customers", group: "Navigate", keys: "G C" },
  { label: "Go to Billing", group: "Navigate", keys: "G B" },
  { label: "Switch theme", group: "Preferences", keys: "" },
  { label: "Copy workspace ID", group: "Preferences", keys: "" },
];
