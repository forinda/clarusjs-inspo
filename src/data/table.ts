// Demo data for the table gallery section (src/components): the copy, lists and numbers its variants show.
import { type Subject } from "~/lib/tables.ts";
import { fakeList } from "~/lib/fake.ts";

export const rows = [
  {
    name: "Northwind",
    plan: "Business",
    status: "Active",
    mrr: 2370,
    seen: "2m ago",
    picked: true,
  },
  {
    name: "Globex",
    plan: "Pro",
    status: "Active",
    mrr: 870,
    seen: "1h ago",
    picked: true,
  },
  {
    name: "Initech",
    plan: "Pro",
    status: "Trial",
    mrr: 0,
    seen: "3h ago",
    picked: false,
  },
  {
    name: "Umbrella",
    plan: "Business",
    status: "Active",
    mrr: 1580,
    seen: "1d ago",
    picked: false,
  },
  {
    name: "Hooli",
    plan: "Pro",
    status: "Past due",
    mrr: 580,
    seen: "4d ago",
    picked: false,
  },
  {
    name: "Stark",
    plan: "Enterprise",
    status: "Active",
    mrr: 6400,
    seen: "5d ago",
    picked: false,
  },
];

export const views = ["All customers", "Active", "At risk"];

export const filters = ["Plan: Pro, Business", "Country: US"];

export const CAP = 3;

export const subjects: Subject[] = [
  { id: "en", name: "English", core: true },
  { id: "ma", name: "Mathematics", core: true },
  { id: "bi", name: "Biology", core: false },
  { id: "ch", name: "Chemistry", core: false },
  { id: "ph", name: "Physics", core: false },
  { id: "hi", name: "History", core: false },
  { id: "ge", name: "Geography", core: false },
  { id: "ar", name: "Art", core: false },
];

export const FORMS = [
  "Form 3 East",
  "Form 3 West",
  "Form 4 East",
  "Form 4 West",
];

export const students = fakeList(93, 42, (f, i) => ({
  id: "s" + i,
  name: f.person.fullName(),
  form: FORMS[i % FORMS.length],
}));

export const ITEMS = [
  "Field jacket",
  "Canvas tote",
  "Merino crew",
  "Trail cap",
  "Linen shirt",
  "Wool scarf",
  "Rain shell",
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export const DEPTS = ["Support", "Sales", "Engineering", "Finance", "People"];

export const people = fakeList(77, 34, (f, i) => ({
  id: "e" + i,
  name: f.person.fullName(),
  dept: DEPTS[i % DEPTS.length],
}));

// Accounts for the more-table variants (table-tools, table-edit): one dataset, many ways to work it.
export const PLANS = ["Starter", "Pro", "Business", "Enterprise"] as const;
export const STATUSES = ["Active", "Trial", "Past due", "Churned"] as const;
export const REGIONS = ["Americas", "EMEA", "APAC"] as const;
export type Account = {
  id: string;
  name: string;
  owner: string;
  plan: (typeof PLANS)[number];
  status: (typeof STATUSES)[number];
  region: (typeof REGIONS)[number];
  mrr: number;
  seats: number;
  growth: number;
};
const COMPANIES = [
  "Northwind",
  "Globex",
  "Initech",
  "Umbrella",
  "Hooli",
  "Stark",
  "Wayne",
  "Tyrell",
  "Soylent",
  "Vandelay",
  "Pied Piper",
  "Cyberdyne",
];
export const accounts: Account[] = fakeList(311, COMPANIES.length, (f, i) => ({
  id: "a" + i,
  name: COMPANIES[i],
  owner: f.person.fullName(),
  plan: PLANS[(i * 3) % PLANS.length],
  status: STATUSES[[0, 0, 1, 0, 2, 0, 1, 0, 3, 0, 2, 0][i]],
  region: REGIONS[i % REGIONS.length],
  mrr: [2370, 870, 0, 1580, 580, 6400, 3120, 940, 0, 1210, 450, 4800][i],
  seats: [48, 12, 5, 30, 9, 120, 64, 15, 3, 22, 7, 90][i],
  growth: [12, -4, 0, 8, -15, 21, 5, 2, -30, 9, -2, 14][i],
}));

// columns the column-picker and density variants can show
export const accountCols = [
  { key: "owner", label: "Owner" },
  { key: "plan", label: "Plan" },
  { key: "status", label: "Status" },
  { key: "region", label: "Region" },
  { key: "seats", label: "Seats" },
  { key: "mrr", label: "MRR" },
] as const;

export const densities = [
  { id: "compact", label: "Compact", pad: "py-1" },
  { id: "default", label: "Default", pad: "py-2.5" },
  { id: "relaxed", label: "Relaxed", pad: "py-4" },
];

// tree: a chart of accounts, parents before children
export const ledger = [
  { id: "4000", name: "Revenue", parent: "", amount: 0 },
  { id: "4100", name: "Subscriptions", parent: "4000", amount: 0 },
  { id: "4110", name: "Monthly plans", parent: "4100", amount: 48200 },
  { id: "4120", name: "Annual plans", parent: "4100", amount: 91350 },
  { id: "4200", name: "Services", parent: "4000", amount: 12400 },
  { id: "6000", name: "Expenses", parent: "", amount: 0 },
  { id: "6100", name: "Payroll", parent: "6000", amount: 84000 },
  { id: "6200", name: "Software", parent: "6000", amount: 0 },
  { id: "6210", name: "Hosting", parent: "6200", amount: 9600 },
  { id: "6220", name: "Tools", parent: "6200", amount: 3150 },
  { id: "6300", name: "Travel", parent: "6000", amount: 4720 },
];

// pinned: a wide monthly sheet, first column frozen
export const MONTHS = [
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
export const monthly = COMPANIES.slice(0, 8).map((name, i) => ({
  name,
  cells: MONTHS.map((_, m) => 400 + ((i * 397 + m * 151) % 2600)),
}));

// reorder: a prioritised backlog
export const backlog = [
  "Bulk export to CSV",
  "SAML single sign-on",
  "Audit log retention",
  "Usage-based billing",
  "Dark mode for reports",
  "Slack alerts",
];

// grid: a small editable budget sheet
export const budgetCols = ["Q1", "Q2", "Q3", "Q4"];
export const budget = [
  { line: "Marketing", q: [12000, 14000, 15500, 18000] },
  { line: "Engineering", q: [64000, 64000, 70000, 72000] },
  { line: "Support", q: [9000, 9500, 9500, 11000] },
  { line: "Travel", q: [2500, 1800, 3200, 4000] },
];

// detail: activity shown in the side panel, by account id
export const activity = [
  "Upgraded plan",
  "Added 4 seats",
  "Paid invoice",
  "Opened a ticket",
  "Exported a report",
];
