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
