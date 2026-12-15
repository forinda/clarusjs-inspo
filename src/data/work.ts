// Demo data for the work gallery section (src/components): the copy, lists and numbers its variants show.

export const staff = [
  {
    name: "Maya Reyes",
    role: "Head of Operations",
    dept: "Operations",
    loc: "London",
    status: "Active",
    mgr: "",
  },
  {
    name: "Jonah Park",
    role: "Engineering Lead",
    dept: "Product",
    loc: "Remote",
    status: "Active",
    mgr: "",
  },
  {
    name: "Priya Shah",
    role: "Product Designer",
    dept: "Product",
    loc: "London",
    status: "Active",
    mgr: "Jonah Park",
  },
  {
    name: "Leo Varga",
    role: "Office Coordinator",
    dept: "Operations",
    loc: "Nairobi",
    status: "On leave",
    mgr: "Maya Reyes",
  },
  {
    name: "Ada Okafor",
    role: "Designer",
    dept: "Product",
    loc: "Nairobi",
    status: "Onboarding",
    mgr: "Jonah Park",
  },
  {
    name: "Sam Ito",
    role: "Account Manager",
    dept: "Sales",
    loc: "New York",
    status: "Active",
    mgr: "Nina Holt",
  },
  {
    name: "Nina Holt",
    role: "Head of Sales",
    dept: "Sales",
    loc: "New York",
    status: "Active",
    mgr: "",
  },
  {
    name: "Kai Moreau",
    role: "Support Specialist",
    dept: "Operations",
    loc: "Remote",
    status: "Active",
    mgr: "Maya Reyes",
  },
  {
    name: "Rosa Lind",
    role: "Developer",
    dept: "Product",
    loc: "Remote",
    status: "Active",
    mgr: "Jonah Park",
  },
  {
    name: "Omar Diallo",
    role: "Sales Rep",
    dept: "Sales",
    loc: "London",
    status: "On leave",
    mgr: "Nina Holt",
  },
];

export const depts = ["All", "Operations", "Product", "Sales"];

export const balances = [
  { type: "Vacation", left: 12.5, total: 25, note: "Resets Jan 1" },
  { type: "Sick leave", left: 8, total: 10, note: "No carry-over" },
  { type: "Personal", left: 2, total: 3, note: "Half days allowed" },
];

export const away = [
  { name: "Leo Varga", s: 0, n: 5, kind: "Vacation" },
  { name: "Omar Diallo", s: 2, n: 3, kind: "Sick" },
  { name: "Priya Shah", s: 8, n: 6, kind: "Vacation" },
  { name: "Sam Ito", s: 10, n: 2, kind: "Personal" },
];

export const tsDays = [
  "Mon 7",
  "Tue 8",
  "Wed 9",
  "Thu 10",
  "Fri 11",
  "Sat 12",
  "Sun 13",
];

export const projects = [
  "Northwind · Website refresh",
  "Globex · Client portal",
  "Internal · Hiring",
  "Internal · Admin",
];

export const kinds = ["All", "Time off", "Expenses", "Timesheets"];

export const inbox = [
  {
    id: 1,
    who: "Leo Varga",
    kind: "Time off",
    what: "Vacation · Jan 18 – Jan 22",
    meta: "5 days · 12.5 left",
    when: "2h",
  },
  {
    id: 2,
    who: "Sam Ito",
    kind: "Expenses",
    what: "Client dinner, Northwind",
    meta: "$184.20 · receipt attached",
    when: "5h",
  },
  {
    id: 3,
    who: "Rosa Lind",
    kind: "Timesheets",
    what: "Week of Dec 7",
    meta: "41.5 h · 1.5 h overtime",
    when: "1d",
  },
  {
    id: 4,
    who: "Kai Moreau",
    kind: "Time off",
    what: "Personal · Dec 23",
    meta: "1 day · 2 left",
    when: "1d",
  },
  {
    id: 5,
    who: "Priya Shah",
    kind: "Expenses",
    what: "Conference ticket",
    meta: "$420.00 · over policy limit",
    when: "2d",
  },
  {
    id: 6,
    who: "Omar Diallo",
    kind: "Timesheets",
    what: "Week of Dec 7",
    meta: "32 h · 8 h sick leave",
    when: "2d",
  },
];

export const steps = ["Hours", "Time off", "Review", "Submit"];

export const pay = [
  { name: "Maya Reyes", type: "Salary", gross: 5200, ded: 1414 },
  { name: "Jonah Park", type: "Salary", gross: 6100, ded: 1708 },
  { name: "Priya Shah", type: "Salary", gross: 4300, ded: 1118 },
  { name: "Kai Moreau", type: "Hourly · 86 h", gross: 2150, ded: 473 },
  { name: "Rosa Lind", type: "Hourly · 81.5 h", gross: 3260, ded: 782 },
  { name: "Sam Ito", type: "Salary + commission", gross: 4950, ded: 1336 },
];

export const phases = ["Before day 1", "Week 1", "Week 2", "Month 1"];

export const titles: Record<string, string> = {
  directory: "People",
  timeoff: "Time off",
  timesheet: "Timesheet",
  approvals: "Approvals",
  shifts: "Schedule",
  calendar: "Calendar",
  payroll: "Payroll",
  orgchart: "Org chart",
  onboarding: "Onboarding",
};

export const days = [
  "Mon 14",
  "Tue 15",
  "Wed 16",
  "Thu 17",
  "Fri 18",
  "Sat 19",
  "Sun 20",
];

export const START = 7;

export const END = 20;

export const HOUR = 48;

export const SNAP = 15;

export const people = [
  "Maya Reyes",
  "Kai Moreau",
  "Rosa Lind",
  "Sam Ito",
  "Nina Holt",
  "Leo Varga",
];

// The demo's "now": Wed 16, 11:20.
export const NOW = { day: 2, m: 11 * 60 + 20 };

export const MAX_H = 40;

export const MIN_REST = 10;
