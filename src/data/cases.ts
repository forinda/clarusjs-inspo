// Demo data for the cases gallery section (src/components): the copy, lists and numbers its variants show.

import { fakeList } from "~/lib/fake.ts";

export const cases = [
  {
    company: "Northwind",
    industry: "Retail",
    result: "Cut onboarding time 60%",
    summary:
      "A 40-store retailer moved staff training and scheduling into one place.",
    metrics: [
      ["60%", "faster onboarding"],
      ["3x", "more shifts filled"],
      ["12h", "saved per manager / week"],
    ],
    quote: "New hires are ready on day two instead of week two.",
    person: "Lena Novak, Ops Lead",
    challenge:
      "New staff spent their first week hunting for rotas, forms and policies across five tools.",
    solution:
      "Acme gave every store one shared workspace with checklists, schedules and docs.",
  },
  {
    company: "Umbrella Health",
    industry: "Health",
    result: "Booked 2x more appointments",
    summary:
      "A network of clinics replaced phone tag with self-serve booking and reminders.",
    metrics: [
      ["2x", "online bookings"],
      ["-45%", "no-shows"],
      ["4.9", "patient rating"],
    ],
    quote: "Our front desk finally has time to talk to patients.",
    person: "Dr. Ana Ruiz, Clinic Director",
    challenge:
      "Reception spent most of the day on the phone, and one in five slots went unused.",
    solution:
      "Online booking with automatic reminders and a shared waitlist across clinics.",
  },
  {
    company: "Globex",
    industry: "Finance",
    result: "Closed the books 5 days sooner",
    summary:
      "A finance team swapped spreadsheet hand-offs for tracked, automated approvals.",
    metrics: [
      ["5 days", "faster month-end"],
      ["0", "missed approvals"],
      ["80%", "less manual entry"],
    ],
    quote: "Month-end used to be a war room. Now it is a Tuesday.",
    person: "Tomás Rivera, Controller",
    challenge:
      "Approvals lived in inboxes, so month-end close meant chasing people for days.",
    solution:
      "Acme routed every request through one approval flow with reminders and an audit trail.",
  },
  {
    company: "Initech",
    industry: "Retail",
    result: "Lifted repeat orders 35%",
    summary:
      "An online shop used customer history to send the right follow-up at the right time.",
    metrics: [
      ["35%", "more repeat orders"],
      ["2.4x", "email revenue"],
      ["1 day", "to launch"],
    ],
    quote: "We set it up on a Friday and saw orders on Monday.",
    person: "Aisha Bello, Growth Lead",
    challenge:
      "Every customer got the same newsletter, whatever they had bought before.",
    solution:
      "Simple segments and timed follow-ups based on each customer's last order.",
  },
  {
    company: "Hooli",
    industry: "Health",
    result: "Answered patients 3x faster",
    summary:
      "A telehealth team brought messages, notes and follow-ups into one inbox.",
    metrics: [
      ["3x", "faster replies"],
      ["98%", "same-day responses"],
      ["-30%", "support load"],
    ],
    quote: "Nothing falls through the cracks anymore.",
    person: "Priya Nair, Head of Care",
    challenge:
      "Patient questions arrived by email, chat and phone, and nobody owned them.",
    solution: "One shared inbox with owners, due dates and saved replies.",
  },
  {
    company: "Stark",
    industry: "Finance",
    result: "Saved $120k a year on tooling",
    summary:
      "An advisory firm replaced four overlapping tools with a single workspace.",
    metrics: [
      ["$120k", "saved per year"],
      ["4 → 1", "tools in use"],
      ["2 weeks", "to switch"],
    ],
    quote: "The switch paid for itself before the first invoice.",
    person: "Sam Okafor, COO",
    challenge:
      "Four tools did the same job badly, and data had to be copied between them.",
    solution:
      "Acme replaced them with one workspace and imported five years of records.",
  },
];

// filter
export const industries = ["All", "Retail", "Health", "Finance"];

// directory + multi-filter: a long, dense library of stories (seeded, so server and browser agree)
export const sizes = ["1–50", "51–500", "500+"];
export const regions = ["Americas", "Europe", "Asia-Pacific", "Africa"];
const verbs = [
  "cut support load",
  "closed the books faster",
  "doubled online bookings",
  "replaced four tools",
  "shipped reports in hours",
  "lifted repeat orders",
  "halved onboarding time",
  "answered customers same day",
];
export const library = fakeList(7301, 24, (f, i) => ({
  company: f.company.name().split(/[ ,-]/)[0],
  industry: industries[1 + (i % 3)],
  size: sizes[f.number.int({ min: 0, max: 2 })],
  region: regions[f.number.int({ min: 0, max: 3 })],
  headline: f.helpers.arrayElement(verbs),
  stat: f.number.int({ min: 18, max: 72 }) + "%",
}));

// video: one recorded story with chapters (seconds)
export const video = {
  company: "Umbrella Health",
  title: "How Umbrella Health got its front desk back",
  length: 252,
  chapters: [
    { at: 0, label: "The phone problem" },
    { at: 48, label: "Trying self-serve booking" },
    { at: 121, label: "Reminders and the waitlist" },
    { at: 196, label: "What changed for patients" },
  ],
};

// calculator: averages taken from the stories above
export const calc = {
  hoursPerPersonWeek: 2.5,
  hourlyCost: 48,
  weeks: 46,
  minTeam: 5,
  maxTeam: 500,
  startTeam: 40,
};

// timeline: one rollout, step by step
export const rollout = [
  {
    when: "Week 1",
    title: "Pilot in two stores",
    text: "Checklists and rotas moved in; managers kept the old tools as a backup.",
    metric: "2 stores",
  },
  {
    when: "Week 3",
    title: "Old tools switched off",
    text: "Pilot stores stopped using the spreadsheets. Nobody asked for them back.",
    metric: "-5 tools",
  },
  {
    when: "Month 2",
    title: "All 40 stores live",
    text: "Regional leads ran the rollout from one template, a store a day.",
    metric: "40 stores",
  },
  {
    when: "Month 6",
    title: "Results in",
    text: "New hires were ready on day two, and shift gaps all but disappeared.",
    metric: "60% faster",
  },
];

// impact: before/after for one number per company; lower = better when down is true
export const impact = [
  {
    company: "Northwind",
    label: "Days to onboard",
    before: 10,
    after: 4,
    down: true,
  },
  {
    company: "Umbrella Health",
    label: "No-show rate %",
    before: 22,
    after: 12,
    down: true,
  },
  {
    company: "Globex",
    label: "Days to close",
    before: 9,
    after: 4,
    down: true,
  },
  {
    company: "Initech",
    label: "Repeat order rate %",
    before: 20,
    after: 27,
    down: false,
  },
];

// aggregate: the headline totals across every customer
export const totals = [
  { value: "48,000", label: "hours saved last year" },
  { value: "1,200", label: "teams switched" },
  { value: "4.8/5", label: "average review" },
];

// gated: the long-form report behind an email
export const report = {
  title: "The Globex month-end playbook",
  pages: 18,
  bullets: [
    "The approval flow they built, step by step",
    "How they cut manual entry by 80%",
    "The checklist their controller uses every month",
  ],
};
