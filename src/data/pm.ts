// Demo data for the pm gallery section (src/components): the copy, lists and numbers its variants show.

export const people: Record<string, string> = {
  MR: "Maya Reyes",
  JP: "Jonah Park",
  PS: "Priya Shah",
  LV: "Leo Varga",
  AO: "Ada Okafor",
};

// pri: 0 none, 1 urgent, 2 high, 3 medium, 4 low. d = day in December (0 = no date)
export const issues = [
  {
    id: "ACM-101",
    title: "Draft launch announcement",
    status: "In progress",
    pri: 2,
    who: "MR",
    label: "Content",
    d: 12,
    pts: 3,
  },
  {
    id: "ACM-102",
    title: "Redesign booking confirmation email",
    status: "In review",
    pri: 3,
    who: "PS",
    label: "Design",
    d: 10,
    pts: 2,
  },
  {
    id: "ACM-103",
    title: "Fix rounding on invoice totals",
    status: "Todo",
    pri: 1,
    who: "JP",
    label: "Bug",
    d: 8,
    pts: 1,
  },
  {
    id: "ACM-104",
    title: "Move client files to the shared drive",
    status: "Todo",
    pri: 3,
    who: "LV",
    label: "Ops",
    d: 16,
    pts: 2,
  },
  {
    id: "ACM-105",
    title: "Kickoff call script for Globex",
    status: "Backlog",
    pri: 4,
    who: "AO",
    label: "Sales",
    d: 0,
    pts: 1,
  },
  {
    id: "ACM-106",
    title: "Update privacy policy page",
    status: "Done",
    pri: 3,
    who: "MR",
    label: "Legal",
    d: 3,
    pts: 1,
  },
  {
    id: "ACM-107",
    title: "Intake form: add consent step",
    status: "In progress",
    pri: 2,
    who: "PS",
    label: "Design",
    d: 14,
    pts: 5,
  },
  {
    id: "ACM-108",
    title: "Quarterly review deck for Northwind",
    status: "Todo",
    pri: 2,
    who: "JP",
    label: "Sales",
    d: 18,
    pts: 3,
  },
  {
    id: "ACM-109",
    title: "Set up holiday auto-replies",
    status: "Backlog",
    pri: 0,
    who: "LV",
    label: "Ops",
    d: 0,
    pts: 1,
  },
  {
    id: "ACM-110",
    title: "Speed up the pricing page",
    status: "Done",
    pri: 3,
    who: "JP",
    label: "Bug",
    d: 5,
    pts: 2,
  },
  {
    id: "ACM-111",
    title: "Shot list for the team photo day",
    status: "In review",
    pri: 4,
    who: "AO",
    label: "Content",
    d: 11,
    pts: 1,
  },
  {
    id: "ACM-112",
    title: "Accessibility pass on all forms",
    status: "Todo",
    pri: 3,
    who: "PS",
    label: "Design",
    d: 21,
    pts: 3,
  },
];

export const today = 9;

export const order = ["Backlog", "Todo", "In progress", "In review", "Done"];

export const views = ["All issues", "Active", "Backlog"];

export const listOrder = [
  "In progress",
  "In review",
  "Todo",
  "Backlog",
  "Done",
];

export const boardCols = ["Todo", "In progress", "In review", "Done"];

export const weeks = [
  "Nov 23",
  "Nov 30",
  "Dec 7",
  "Dec 14",
  "Dec 21",
  "Dec 28",
  "Jan 4",
  "Jan 11",
];

export const bars = [
  { name: "Website refresh", who: "MR", s: 0, n: 4, done: 70, after: "" },
  { name: "Client portal beta", who: "JP", s: 1, n: 4, done: 45, after: "" },
  {
    name: "Intake form v2",
    who: "PS",
    s: 4,
    n: 3,
    done: 0,
    after: "Client portal beta",
  },
  { name: "Holiday campaign", who: "AO", s: 2, n: 3, done: 30, after: "" },
  {
    name: "Northwind rollout",
    who: "LV",
    s: 5,
    n: 3,
    done: 0,
    after: "Website refresh",
  },
];

export const cells = [
  { n: 30, out: true },
  ...Array.from({ length: 31 }, (_, i) => ({ n: i + 1, out: false })),
  { n: 1, out: true },
  { n: 2, out: true },
  { n: 3, out: true },
];

// burn-up over 14 days; scope grows, completed is known up to today (day 9)
export const scopeLine = [
  28, 28, 28, 30, 30, 31, 31, 34, 34, 34, 34, 34, 34, 34,
];

export const doneLine = [0, 2, 3, 5, 8, 9, 12, 14, 17, 19];

export const breakdowns = ["Assignees", "Labels", "Priority"];

export const subtasks = [
  { t: "Write consent copy with Legal", done: true },
  { t: "Add checkbox + link to policy", done: true },
  { t: "Store consent timestamp", done: false },
  { t: "Test on mobile and screen reader", done: false },
];

export const activity = [
  { who: "MR", what: "created the issue", when: "Dec 2", text: "" },
  {
    who: "PS",
    what: "moved from Todo to In progress",
    when: "Dec 4",
    text: "",
  },
  {
    who: "JP",
    what: "commented",
    when: "Dec 7",
    text: "Can we reuse the checkbox from the booking flow? Same wording works for both.",
  },
];

export const quarters = ["Q4 2026", "Q1 2027", "Q2 2027", "Q3 2027"];

export const initiatives = [
  {
    name: "Self-serve booking",
    team: "Product",
    health: "On track",
    s: 0,
    n: 2,
    pct: 60,
  },
  {
    name: "New brand rollout",
    team: "Marketing",
    health: "At risk",
    s: 0,
    n: 3,
    pct: 35,
  },
  {
    name: "Client portal",
    team: "Product",
    health: "On track",
    s: 1,
    n: 2,
    pct: 10,
  },
  {
    name: "Second location",
    team: "Operations",
    health: "Off track",
    s: 1,
    n: 3,
    pct: 5,
  },
  {
    name: "Referral program",
    team: "Marketing",
    health: "On track",
    s: 2,
    n: 2,
    pct: 0,
  },
  {
    name: "Billing migration",
    team: "Operations",
    health: "On track",
    s: 0,
    n: 1,
    pct: 85,
  },
];

export const teams = ["All", "Product", "Marketing", "Operations"];

export const titles: Record<string, string> = {
  list: "Issues",
  board: "Board",
  table: "Tasks",
  timeline: "Timeline",
  calendar: "Calendar",
  sprint: "Cycle 24",
  detail: "ACM-107",
  roadmap: "Roadmap",
};

// ---- variants in pm-more.tscl ----

export const moreTitles: Record<string, string> = {
  inbox: "Inbox",
  workload: "Workload",
  backlog: "Cycle planning",
  triage: "Triage",
  create: "New issue",
  mywork: "My work",
  updates: "Project updates",
  swimlanes: "Board by person",
  goals: "Goals",
  hill: "Hill chart",
  retro: "Retro",
  poker: "Estimation",
};

// inbox: notifications about issues you follow
export const notes = [
  {
    id: 1,
    who: "JP",
    what: "assigned you",
    issue: "ACM-103",
    title: "Fix rounding on invoice totals",
    when: "12m",
    text: "Totals are off by a cent on three-line invoices. Customer flagged it twice.",
    unread: true,
  },
  {
    id: 2,
    who: "PS",
    what: "mentioned you",
    issue: "ACM-107",
    title: "Intake form: add consent step",
    when: "1h",
    text: "@Maya can you sign off the consent copy today? Legal is happy with it.",
    unread: true,
  },
  {
    id: 3,
    who: "AO",
    what: "moved to In review",
    issue: "ACM-111",
    title: "Shot list for the team photo day",
    when: "3h",
    text: "Ready for a look. I kept it to twelve shots so we finish before lunch.",
    unread: true,
  },
  {
    id: 4,
    who: "LV",
    what: "commented",
    issue: "ACM-104",
    title: "Move client files to the shared drive",
    when: "Yesterday",
    text: "Drive is set up. Moving the files tonight so nobody is mid-edit.",
    unread: false,
  },
  {
    id: 5,
    who: "PS",
    what: "changed the due date to Dec 10",
    issue: "ACM-102",
    title: "Redesign booking confirmation email",
    when: "Dec 7",
    text: "Pulled it in a day so it ships with the new templates.",
    unread: false,
  },
];

// workload: points per person this cycle against their capacity
export const capacity: Record<string, number> = {
  MR: 8,
  JP: 8,
  PS: 6,
  LV: 8,
  AO: 5,
};

export const load = [
  { id: "ACM-101", title: "Launch announcement", pts: 3, who: "MR" },
  { id: "ACM-106", title: "Privacy policy page", pts: 1, who: "MR" },
  { id: "ACM-103", title: "Invoice rounding", pts: 1, who: "JP" },
  { id: "ACM-108", title: "Northwind review deck", pts: 3, who: "JP" },
  { id: "ACM-110", title: "Pricing page speed", pts: 2, who: "JP" },
  { id: "ACM-102", title: "Confirmation email", pts: 2, who: "PS" },
  { id: "ACM-107", title: "Consent step", pts: 5, who: "PS" },
  { id: "ACM-112", title: "Forms accessibility", pts: 3, who: "PS" },
  { id: "ACM-104", title: "Shared drive move", pts: 2, who: "LV" },
  { id: "ACM-111", title: "Photo day shot list", pts: 1, who: "AO" },
];

// backlog: plan the next cycle against the team's velocity
export const velocity = 14;

export const planned = [
  {
    id: "ACM-113",
    title: "Reminder emails for unpaid invoices",
    pts: 3,
    pri: 2,
    sprint: true,
  },
  {
    id: "ACM-114",
    title: "Export bookings as CSV",
    pts: 2,
    pri: 3,
    sprint: true,
  },
  { id: "ACM-115", title: "Staff calendar sync", pts: 5, pri: 2, sprint: true },
  {
    id: "ACM-116",
    title: "Holiday opening hours banner",
    pts: 1,
    pri: 4,
    sprint: false,
  },
  {
    id: "ACM-117",
    title: "Two-step sign in for admins",
    pts: 5,
    pri: 1,
    sprint: false,
  },
  {
    id: "ACM-118",
    title: "Tidy up the help centre",
    pts: 2,
    pri: 4,
    sprint: false,
  },
  {
    id: "ACM-119",
    title: "Waitlist when a slot is full",
    pts: 3,
    pri: 3,
    sprint: false,
  },
];

// triage: incoming requests from outside the team
export const incoming = [
  {
    title: "Booking page shows the wrong time zone",
    from: "Support · Ines from Northwind",
    text: "Customers in Lisbon see slots an hour early since the clocks changed.",
    when: "8m",
  },
  {
    title: "Add Apple Pay at checkout",
    from: "Sales · deal note",
    text: "Two prospects asked this week. Not a blocker, nice to have before spring.",
    when: "40m",
  },
  {
    title: "Invoice totals off by a cent",
    from: "Email · billing@",
    text: "Looks like the rounding bug we already track as ACM-103.",
    when: "2h",
  },
  {
    title: "Dark mode for the client portal",
    from: "Feedback form",
    text: "Would love a dark mode, the portal is very bright at night.",
    when: "5h",
  },
];

// create: what the quick-create box understands
export const createHelp = [
  { k: "#bug", v: "label" },
  { k: "@jonah", v: "assignee" },
  { k: "p1", v: "priority" },
  { k: "fri", v: "due date" },
];

export const labelNames = ["Content", "Design", "Bug", "Ops", "Sales", "Legal"];

// weekday -> December day, counted from today (Wed Dec 9)
export const dueWords: Record<string, number> = {
  today: 9,
  tomorrow: 10,
  thu: 10,
  fri: 11,
  mon: 14,
  tue: 15,
  wed: 16,
};

// my work: one person's tasks in time buckets
export const buckets = ["Today", "This week", "Later"];

export const mine = [
  {
    id: "ACM-101",
    title: "Draft launch announcement",
    when: "Today",
    d: 12,
    done: false,
  },
  {
    id: "ACM-120",
    title: "Reply to Globex about the kickoff",
    when: "Today",
    d: 9,
    done: false,
  },
  {
    id: "ACM-106",
    title: "Check privacy page went live",
    when: "Today",
    d: 9,
    done: true,
  },
  {
    id: "ACM-121",
    title: "Review Priya's consent copy",
    when: "This week",
    d: 10,
    done: false,
  },
  {
    id: "ACM-122",
    title: "Book the photo day studio",
    when: "This week",
    d: 11,
    done: false,
  },
  { id: "ACM-123", title: "Plan Q1 hiring", when: "Later", d: 0, done: false },
];

// updates: project health posts
export const projects = [
  { name: "Website refresh", lead: "MR", health: "On track", pct: 70 },
  { name: "Client portal beta", lead: "JP", health: "At risk", pct: 45 },
  { name: "Holiday campaign", lead: "AO", health: "On track", pct: 30 },
];

export const healths = ["On track", "At risk", "Off track"];

export const posts = [
  {
    project: "Client portal beta",
    who: "JP",
    health: "At risk",
    when: "Dec 7",
    text: "Login is done, file sharing slipped a week: the storage vendor changed their API. Cutting comments from beta to hold the date.",
  },
  {
    project: "Website refresh",
    who: "MR",
    health: "On track",
    when: "Dec 4",
    text: "Home, pricing and about are live. Blog templates next, then redirects.",
  },
];

// goals: objectives with measurable key results
export const goals = [
  {
    name: "Make booking effortless",
    team: "Product",
    krs: [
      {
        name: "Bookings finished without help",
        unit: "%",
        start: 62,
        now: 71,
        target: 85,
        step: 1,
      },
      {
        name: "Median time to book",
        unit: " min",
        start: 6,
        now: 4,
        target: 2,
        step: 1,
      },
    ],
  },
  {
    name: "Grow repeat clients",
    team: "Marketing",
    krs: [
      {
        name: "Clients who book again in 90 days",
        unit: "%",
        start: 28,
        now: 31,
        target: 40,
        step: 1,
      },
      {
        name: "Referral sign-ups per month",
        unit: "",
        start: 10,
        now: 22,
        target: 50,
        step: 2,
      },
      {
        name: "Newsletter open rate",
        unit: "%",
        start: 30,
        now: 41,
        target: 45,
        step: 1,
      },
    ],
  },
];

// hill: 0-50 figuring it out, 50-100 making it happen (Shape Up)
export const scopes = [
  { name: "Consent copy", pos: 82 },
  { name: "Checkbox + policy link", pos: 64 },
  { name: "Store consent timestamp", pos: 35 },
  { name: "Mobile and screen reader test", pos: 12 },
];

// retro
export const retroCols = ["Went well", "To improve", "Actions"];

export const retroCards = [
  {
    id: 1,
    col: "Went well",
    text: "Shipped the pricing page a day early",
    votes: 2,
  },
  {
    id: 2,
    col: "Went well",
    text: "Design reviews on Tuesdays kept us unblocked",
    votes: 1,
  },
  {
    id: 3,
    col: "To improve",
    text: "Too many tickets without a clear owner",
    votes: 3,
  },
  {
    id: 4,
    col: "To improve",
    text: "Release notes written the night before",
    votes: 0,
  },
  {
    id: 5,
    col: "Actions",
    text: "Owner set in triage, not at standup",
    votes: 1,
  },
];

export const myVotes = 3;

// poker
export const deck = ["1", "2", "3", "5", "8", "13", "?"];

export const toEstimate = [
  { id: "ACM-117", title: "Two-step sign in for admins" },
  { id: "ACM-119", title: "Waitlist when a slot is full" },
  { id: "ACM-118", title: "Tidy up the help centre" },
];

// the other voters' cards per issue, hidden until reveal
export const votes = [
  { JP: "5", PS: "8", LV: "5", AO: "5" },
  { JP: "3", PS: "3", LV: "5", AO: "2" },
  { JP: "2", PS: "1", LV: "2", AO: "?" },
];
