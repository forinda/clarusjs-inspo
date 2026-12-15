// Demo data for the finance gallery section (src/components): the copy, lists and numbers its variants show.

import { fakeList } from "~/lib/fake.ts";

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

// ---- finance-more.tscl ----

// split: one bill, three ways to divide it (Splitwise, Venmo)
export const bill = { what: "Dinner at Lantern Noodle Bar", total: 186.4 };
export const splitPeople = [
  "You",
  ...fakeList(5301, 3, (f) => f.person.firstName()),
];
export const splitModes = ["Evenly", "Amounts", "Shares"];

// goals: pots with a target and a date (Monzo Pots, Qapital)
export const goals = [
  {
    id: "g1",
    name: "Emergency fund",
    saved: 6200,
    target: 10000,
    by: "Jun 2027",
    months: 6,
  },
  {
    id: "g2",
    name: "Lisbon trip",
    saved: 1350,
    target: 2400,
    by: "Apr 2027",
    months: 4,
  },
  {
    id: "g3",
    name: "New laptop",
    saved: 880,
    target: 1800,
    by: "Mar 2027",
    months: 3,
  },
];
export const topUps = [25, 50, 100];

// subscriptions: recurring charges (Rocket Money)
export const subs = [
  {
    name: "Streamly",
    plan: "Premium",
    amt: 17.99,
    yearly: false,
    next: "Dec 18",
  },
  {
    name: "Cloudbox",
    plan: "2 TB storage",
    amt: 9.99,
    yearly: false,
    next: "Dec 21",
  },
  {
    name: "Tunewave",
    plan: "Family",
    amt: 16.99,
    yearly: false,
    next: "Dec 27",
  },
  { name: "NewsDaily", plan: "Digital", amt: 12, yearly: false, next: "Jan 2" },
  { name: "FitPulse", plan: "Annual", amt: 119, yearly: true, next: "Jan 4" },
  { name: "Pixelforge", plan: "Pro", amt: 22.99, yearly: false, next: "Jan 9" },
];

// request: amount first, then who (Cash App, Venmo)
export const requestFrom = fakeList(
  5302,
  4,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
export const payLink = "pay.acme.money/r/7XK2Q";

// bills: December 2026 starts on a Tuesday; today is fixed at the 15th
export const billMonth = {
  label: "December 2026",
  firstDow: 2,
  days: 31,
  today: 15,
};
export const bills = [
  { day: 1, name: "Rent", amt: 1850, auto: true },
  { day: 5, name: "Phone", amt: 45, auto: true },
  { day: 15, name: "Internet", amt: 60, auto: true },
  { day: 18, name: "Streamly", amt: 17.99, auto: true },
  { day: 20, name: "Car insurance", amt: 112.4, auto: false },
  { day: 20, name: "Water", amt: 38.2, auto: false },
  { day: 22, name: "Electricity", amt: 94.75, auto: true },
  { day: 28, name: "Credit card", amt: 1240, auto: false },
  { day: 31, name: "Gym", amt: 39, auto: true },
];
export const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

// net worth: one number, the change over a range, what it is made of (Monarch, Empower)
export const worthRanges = ["1M", "6M", "1Y", "All"];
export const worthSeries: Record<string, number[]> = {
  "1M": [286100, 285400, 287900, 288300, 287200, 289100, 289620],
  "6M": [271400, 274900, 273100, 279800, 283600, 286100, 289620],
  "1Y": [248300, 252100, 259700, 256400, 264900, 271400, 289620],
  All: [96200, 131800, 158400, 197300, 221600, 248300, 289620],
};
export const assets = [
  { name: "Cash", v: 40630 },
  { name: "Investments", v: 128410 },
  { name: "Home", v: 412000 },
  { name: "Vehicles", v: 18500 },
];
export const debts = [
  { name: "Mortgage", v: 298200 },
  { name: "Car loan", v: 9410 },
  { name: "Credit cards", v: 2310 },
];

// approvals: spend requests with policy flags (Ramp, Brex)
export const spendRequests = fakeList(5303, 5, (f, i) => ({
  id: "r" + i,
  who: f.person.firstName() + " " + f.person.lastName(),
  team: ["Design", "Sales", "Engineering", "Marketing", "Ops"][i],
  merchant: [
    "Pixelforge",
    "Skyline Air",
    "Cloudbox",
    "Printhaus",
    "Harbor Roasters",
  ][i],
  memo: [
    "Annual seat",
    "Client visit, Berlin",
    "Team storage",
    "Trade show banners",
    "Team offsite coffee",
  ][i],
  amt: [228, 742.6, 119.88, 1260, 86.4][i],
  flag: ["", "Over the $500 travel limit", "", "Missing receipt", ""][i],
}));

// receipt: one payment and everything you can do to it (Monzo, Copilot)
export const receipt = {
  merchant: "Harbor Roasters",
  amt: 14.6,
  when: "Tue 15 Dec 2026, 08:42",
  card: "Visa •• 4821",
  addr: "5 Pier Rd, Old Town",
};
export const receiptCats = [
  { name: "Eating out", spent: 212.4 },
  { name: "Groceries", spent: 418.1 },
  { name: "Transport", spent: 96 },
  { name: "Shopping", spent: 268.3 },
];
export const disputeReasons = [
  "I don't recognise it",
  "I was charged twice",
  "The amount is wrong",
];

// loan: monthly payment answers first (NerdWallet, SoFi)
export const loanTerms = [24, 36, 60, 84];

// portfolio: allocation bar, returns in $ or % (Wealthfront, Robinhood)
export const holdings = [
  {
    sym: "NWX",
    name: "Northwind Total Market",
    cls: "Stocks",
    shares: 182,
    price: 241.3,
    cost: 198.4,
  },
  {
    sym: "GLBX",
    name: "Globex Intl Index",
    cls: "Stocks",
    shares: 240,
    price: 61.8,
    cost: 64.2,
  },
  {
    sym: "IBND",
    name: "Initech Bond Fund",
    cls: "Bonds",
    shares: 310,
    price: 48.15,
    cost: 50.1,
  },
  {
    sym: "HREIT",
    name: "Hooli Real Estate",
    cls: "Real estate",
    shares: 95,
    price: 88.4,
    cost: 71.9,
  },
  {
    sym: "CASH",
    name: "Cash sweep",
    cls: "Cash",
    shares: 1,
    price: 6420,
    cost: 6420,
  },
];
export const assetClasses = ["Stocks", "Bonds", "Real estate", "Cash"];

// credit: score on a banded gauge, factors by impact (Credit Karma, Experian)
export const creditScore = 712;
export const scoreBands = [
  { label: "Poor", from: 300, to: 579 },
  { label: "Fair", from: 580, to: 669 },
  { label: "Good", from: 670, to: 739 },
  { label: "Very good", from: 740, to: 799 },
  { label: "Excellent", from: 800, to: 850 },
];
export const creditFactors = [
  {
    name: "Payment history",
    impact: "High",
    value: "100% on time",
    ok: true,
    tip: "48 of 48 payments on time. Autopay on every card keeps it that way.",
  },
  {
    name: "Card utilisation",
    impact: "High",
    value: "34%",
    ok: false,
    tip: "$3,920 of $11,500 limits used. Under 30% usually helps; paying $470 before the statement date gets you there.",
  },
  {
    name: "Age of credit",
    impact: "Medium",
    value: "6 yrs 2 mos",
    ok: true,
    tip: "Average age of open accounts. Keep your oldest card open, even if you rarely use it.",
  },
  {
    name: "Hard inquiries",
    impact: "Low",
    value: "2",
    ok: true,
    tip: "Two applications in the last 2 years. Each drops off after 24 months.",
  },
  {
    name: "Total accounts",
    impact: "Low",
    value: "7",
    ok: true,
    tip: "A mix of cards and loans. No need to open new accounts for this.",
  },
];

// paycheck: split by percent, remainder to one account (N26 Spaces rules, Ally)
export const paycheck = {
  amt: 4200,
  from: "Northwind Studio LLC",
  next: "Dec 31",
};
export const allocations = [
  { name: "Rainy day savings", pct: 15 },
  { name: "Brokerage", pct: 10 },
  { name: "Travel pot", pct: 5 },
];
export const remainderTo = "Everyday checking";
