// Demo data for the cases gallery section (src/components): the copy, lists and numbers its variants show.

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
