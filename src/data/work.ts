// Demo data for the work gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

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

// ---- variants in work-more.tscl ----

export const moreTitles: Record<string, string> = {
  profile: "Priya Shah",
  pipeline: "Hiring",
  review: "Self review",
  kudos: "Kudos",
  pulse: "Engagement",
  expenses: "Expense report",
  clock: "Time clock",
  comp: "Compensation",
  oneonone: "1:1",
  benefits: "Benefits",
  skills: "Skills",
};

// profile: one employee record, in tabs
export const profileTabs = ["Personal", "Job", "Time off", "Documents"];

export const personal = [
  { k: "Preferred name", v: "Priya" },
  { k: "Pronouns", v: "she/her" },
  { k: "Work email", v: "priya@acme.example" },
  { k: "Phone", v: "+44 20 7946 0321" },
  { k: "Home city", v: "London" },
  { k: "Birthday", v: "March 14" },
];

export const job = [
  { k: "Title", v: "Product Designer" },
  { k: "Department", v: "Product" },
  { k: "Reports to", v: "Jonah Park" },
  { k: "Employment", v: "Full-time, permanent" },
  { k: "Start date", v: "Apr 3, 2023" },
  { k: "Work pattern", v: "Hybrid · Tue to Thu in office" },
];

export const jobHistory = [
  { when: "Apr 2025", what: "Promoted to Product Designer" },
  { when: "Apr 2023", what: "Joined as Junior Product Designer" },
];

export const leave = [
  { kind: "Vacation", used: 14, total: 25 },
  { kind: "Sick", used: 2, total: 10 },
  { kind: "Personal", used: 1, total: 3 },
];

export const docs = [
  { name: "Employment contract.pdf", when: "Apr 3, 2023", signed: true },
  { name: "Promotion letter.pdf", when: "Apr 1, 2025", signed: true },
  { name: "Hybrid work policy 2027.pdf", when: "Dec 8", signed: false },
];

// pipeline: candidates for one role, by stage
export const stages = ["Applied", "Screen", "Interview", "Offer", "Hired"];

export const sources = ["Referral", "Careers page", "Job board", "Sourced"];

export const candidates = fakeList(4401, 9, (f, i) => ({
  name: f.person.firstName() + " " + f.person.lastName(),
  stage: [
    "Applied",
    "Applied",
    "Applied",
    "Screen",
    "Screen",
    "Interview",
    "Interview",
    "Offer",
    "Applied",
  ][i],
  source: sources[i % sources.length],
  days: f.number.int({ min: 1, max: 12 }),
  score: f.number.int({ min: 2, max: 4 }),
}));

// review: self review against the role's competencies
export const competencies = [
  { name: "Craft", hint: "Quality of the work you ship" },
  { name: "Collaboration", hint: "How you work with product and engineering" },
  { name: "Ownership", hint: "Seeing things through without being chased" },
  { name: "Communication", hint: "Clear writing, clear crits" },
];

export const scale = [
  "Not yet",
  "Developing",
  "Meets the bar",
  "Above the bar",
  "Role model",
];

// kudos: recognition with a monthly allowance
export const values = [
  "Customer first",
  "Own it",
  "Keep it simple",
  "Help out",
];

export const allowance = 100;

export const amounts = [5, 10, 25];

export const praise = [
  {
    from: "Jonah Park",
    to: "Priya Shah",
    pts: 25,
    value: "Customer first",
    text: "Sat in on six support calls to get the consent step wording right. It shows.",
    when: "2h",
    cheers: 4,
  },
  {
    from: "Maya Reyes",
    to: "Leo Varga",
    pts: 10,
    value: "Help out",
    text: "Moved the whole office network on a Saturday so nobody lost a day.",
    when: "Yesterday",
    cheers: 7,
  },
];

// pulse: engagement survey results; fav / neutral / unfav in %
export const pulseDepts = ["All", "Operations", "Product", "Sales"];

export const enps: Record<string, number> = {
  All: 24,
  Operations: 12,
  Product: 41,
  Sales: 9,
};

export const responses: Record<string, number> = {
  All: 86,
  Operations: 91,
  Product: 88,
  Sales: 74,
};

export const questions = [
  {
    q: "I know what's expected of me at work",
    r: {
      All: [78, 14, 8],
      Operations: [82, 12, 6],
      Product: [80, 12, 8],
      Sales: [70, 18, 12],
    },
    change: 4,
  },
  {
    q: "I would recommend Acme as a great place to work",
    r: {
      All: [64, 22, 14],
      Operations: [58, 26, 16],
      Product: [76, 16, 8],
      Sales: [55, 25, 20],
    },
    change: -3,
  },
  {
    q: "My manager gives me useful feedback",
    r: {
      All: [71, 17, 12],
      Operations: [64, 20, 16],
      Product: [83, 11, 6],
      Sales: [66, 20, 14],
    },
    change: 6,
  },
  {
    q: "I have the tools I need to do my job well",
    r: {
      All: [52, 23, 25],
      Operations: [41, 27, 32],
      Product: [66, 20, 14],
      Sales: [49, 22, 29],
    },
    change: -8,
  },
];

// expenses: one report; meals over the limit need a reason
export const expenseCats = ["Travel", "Meals", "Lodging", "Software"];

export const mealLimit = 75;

export const expenseItems = [
  {
    id: 1,
    merchant: "Northline Rail",
    cat: "Travel",
    amt: 84.5,
    receipt: true,
  },
  { id: 2, merchant: "Harbour Hotel", cat: "Lodging", amt: 189, receipt: true },
  { id: 3, merchant: "Osteria Nove", cat: "Meals", amt: 96.4, receipt: false },
  { id: 4, merchant: "Cab Co.", cat: "Travel", amt: 23.8, receipt: false },
];

// clock: punches today; minutes after midnight
export const shiftStart = 9 * 60;

export const punches = [{ what: "Clocked in", at: 8 * 60 + 56 }];

// comp: proposed raises inside the role's band, against a budget
export const raiseBudget = 9000;

export const compRows = [
  {
    name: "Priya Shah",
    role: "Product Designer",
    pay: 62000,
    min: 55000,
    max: 75000,
    rating: "Above the bar",
    raise: 0,
  },
  {
    name: "Sam Ito",
    role: "Support Specialist",
    pay: 38000,
    min: 34000,
    max: 44000,
    rating: "Meets the bar",
    raise: 0,
  },
  {
    name: "Nina Holt",
    role: "Account Executive",
    pay: 58000,
    min: 50000,
    max: 68000,
    rating: "Role model",
    raise: 0,
  },
  {
    name: "Kai Moreau",
    role: "Engineer",
    pay: 74000,
    min: 62000,
    max: 88000,
    rating: "Meets the bar",
    raise: 0,
  },
];

// one-on-one: shared agenda for the next meeting
export const nextOneOnOne = "Thu Dec 10 · 30 min · Jonah Park and Priya Shah";

export const agenda = [
  { id: 1, t: "Consent step: ready to ship?", who: "Priya Shah", done: false },
  {
    id: 2,
    t: "Feedback on the design crit format",
    who: "Jonah Park",
    done: false,
  },
  { id: 3, t: "Conference budget for spring", who: "Priya Shah", done: false },
];

export const actions = [
  { t: "Share the crit notes template", who: "Jonah Park", done: true },
  { t: "Draft the Q1 growth goal", who: "Priya Shah", done: false },
];

// benefits: monthly premiums; the employer pays a share
export const plans = [
  {
    name: "Essential",
    deductible: 2500,
    premium: 210,
    note: "Lowest cost, higher out-of-pocket",
  },
  {
    name: "Plus",
    deductible: 1000,
    premium: 340,
    note: "Most people pick this",
  },
  {
    name: "Complete",
    deductible: 250,
    premium: 520,
    note: "Predictable costs, wider network",
  },
];

export const tiers = [
  { name: "Just me", x: 1 },
  { name: "Me + partner", x: 2 },
  { name: "Me + children", x: 1.8 },
  { name: "Family", x: 2.8 },
];

export const employerShare = 0.75;

// skills: 0 none, 1 learning, 2 can do, 3 can teach
export const skills = [
  "Billing",
  "Booking flow",
  "Payroll",
  "Support desk",
  "Data export",
];

export const skillPeople = [
  "Maya Reyes",
  "Jonah Park",
  "Priya Shah",
  "Leo Varga",
  "Sam Ito",
];

export const skillGrid = [
  [3, 1, 3, 2, 0],
  [3, 3, 0, 1, 3],
  [1, 3, 0, 1, 1],
  [0, 1, 2, 2, 0],
  [2, 2, 0, 3, 1],
];

export const levelNames = ["None", "Learning", "Can do", "Can teach"];
