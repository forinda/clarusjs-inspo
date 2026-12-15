// Demo data for the finance gallery section (src/components): the copy, lists and numbers its variants show.

// Gain/loss: the theme has no semantic green/red token, so these two are the only literal colours.
// Theme status tokens (--success / --danger). Use only for money direction/state.
export const GAIN = "color: var(--success)";

export const LOSS = "color: var(--danger)";

// accounts
export const accounts = [
  {
    name: "Everyday checking",
    mask: "4821",
    bal: 12480.32,
    kind: "Checking",
  },
  {
    name: "Rainy day savings",
    mask: "0937",
    bal: 28150.0,
    kind: "4.10% APY",
  },
  {
    name: "Northwind Studio LLC",
    mask: "7710",
    bal: 64912.07,
    kind: "Business",
  },
  {
    name: "Travel card",
    mask: "2256",
    bal: -1284.55,
    kind: "Credit · due Dec 18",
  },
];

export const trend = [
  96, 97, 96.4, 98, 99.1, 98.6, 100.2, 101, 100.4, 102.3, 101.8, 103.6, 104.1,
  103.2, 105, 104.4, 106.2, 106.9, 106.1, 107.8,
];

// transactions
export const txns = [
  {
    day: "Today",
    who: "Harbour Coffee",
    cat: "Dining",
    amt: -6.4,
    meta: "Card •• 4821 · 08:12",
    pending: true,
  },
  {
    day: "Today",
    who: "Globex Payroll",
    cat: "Income",
    amt: 4250.0,
    meta: "Direct deposit",
    pending: false,
  },
  {
    day: "Today",
    who: "City Transit",
    cat: "Transport",
    amt: -2.9,
    meta: "Card •• 4821 · 07:41",
    pending: false,
  },
  {
    day: "Yesterday",
    who: "Fresh Market",
    cat: "Groceries",
    amt: -84.17,
    meta: "Card •• 4821 · 18:30",
    pending: false,
  },
  {
    day: "Yesterday",
    who: "Umbrella Energy",
    cat: "Bills",
    amt: -112.0,
    meta: "Direct debit",
    pending: false,
  },
  {
    day: "Yesterday",
    who: "Maya Reyes",
    cat: "Income",
    amt: 36.5,
    meta: "Split · dinner",
    pending: false,
  },
  {
    day: "Mon, Dec 7",
    who: "Initech Cloud",
    cat: "Bills",
    amt: -24.0,
    meta: "Subscription",
    pending: false,
  },
  {
    day: "Mon, Dec 7",
    who: "Ride Co",
    cat: "Transport",
    amt: -18.6,
    meta: "Card •• 4821 · 23:04",
    pending: false,
  },
  {
    day: "Mon, Dec 7",
    who: "Noodle Bar",
    cat: "Dining",
    amt: -27.35,
    meta: "Card •• 4821 · 19:52",
    pending: false,
  },
];

export const cats = [
  "All",
  "Groceries",
  "Dining",
  "Transport",
  "Bills",
  "Income",
];

// budget
export const months = ["October 2026", "November 2026", "December 2026"];

export const budgets = [
  { name: "Groceries", cap: 600, spent: [540, 612, 418] },
  { name: "Dining out", cap: 250, spent: [210, 198, 292] },
  { name: "Transport", cap: 180, spent: [150, 176, 96] },
  { name: "Shopping", cap: 300, spent: [120, 344, 268] },
  { name: "Bills & utilities", cap: 420, spent: [418, 401, 386] },
  { name: "Entertainment", cap: 120, spent: [64, 90, 41] },
];

// cards
export const cards = [
  {
    id: "virtual",
    label: "Virtual",
    mask: "4821",
    full: "4821 7730 1956 4821",
    exp: "09/29",
    cvc: "318",
    limit: 3000,
    used: 1240,
  },
  {
    id: "physical",
    label: "Physical",
    mask: "0937",
    full: "5213 0441 8820 0937",
    exp: "04/30",
    cvc: "702",
    limit: 5000,
    used: 3920,
  },
];

// send
export const recipients = [
  { name: "Leo Varga", where: "EUR · •• 3391", cur: "EUR", rate: 0.9234 },
  { name: "Priya Shah", where: "GBP · •• 6620", cur: "GBP", rate: 0.7861 },
  { name: "Hooli GmbH", where: "EUR · •• 0458", cur: "EUR", rate: 0.9234 },
];

export const keys = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  ".",
  "0",
  "⌫",
];

// spending
export const spendMonths = ["Oct", "Nov", "Dec"];

// invoices
export const invoices = [
  {
    no: "INV-1042",
    who: "Northwind",
    issued: "Dec 4",
    due: "Jan 3",
    status: "Open",
    amt: 4800,
  },
  {
    no: "INV-1041",
    who: "Globex",
    issued: "Dec 1",
    due: "Dec 31",
    status: "Open",
    amt: 2150,
  },
  {
    no: "INV-1040",
    who: "Initech",
    issued: "Nov 12",
    due: "Nov 27",
    status: "Overdue",
    amt: 3200,
    late: 12,
  },
  {
    no: "INV-1039",
    who: "Umbrella",
    issued: "Nov 9",
    due: "Nov 24",
    status: "Overdue",
    amt: 1700,
    late: 15,
  },
  {
    no: "INV-1038",
    who: "Hooli",
    issued: "Nov 2",
    due: "Dec 2",
    status: "Paid",
    amt: 9600,
  },
  {
    no: "INV-1037",
    who: "Stark",
    issued: "Oct 28",
    due: "Nov 27",
    status: "Paid",
    amt: 12400,
  },
  {
    no: "INV-1043",
    who: "Globex",
    issued: "—",
    due: "—",
    status: "Draft",
    amt: 880,
  },
];

export const statuses = ["All", "Draft", "Open", "Overdue", "Paid"];

// insights
export const flow = [
  { m: "Jul", inn: 12.4, out: 9.8 },
  { m: "Aug", inn: 13.1, out: 10.6 },
  { m: "Sep", inn: 14.6, out: 11.2 },
  { m: "Oct", inn: 13.9, out: 10.4 },
  { m: "Nov", inn: 15.2, out: 9.9 },
  { m: "Dec", inn: 15.0, out: 10.0 },
];

export const flowMax = 16;

export const changes = [
  {
    title: "Software spend",
    note: "3 new subscriptions this month",
    d: 18,
    bad: true,
  },
  {
    title: "Customer payments",
    note: "Northwind paid 2 invoices early",
    d: 12,
    bad: false,
  },
  {
    title: "Travel",
    note: "No trips booked since October",
    d: -64,
    bad: false,
  },
  {
    title: "Card fees",
    note: "FX fees on 4 purchases abroad",
    d: 9,
    bad: true,
  },
];
