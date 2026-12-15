// Demo data for the comparison gallery section (src/components): the copy, lists and numbers its variants show.

// Invented competitor names only. y = yes, n = no, p = partial / paid add-on.
export const brands = ["Acme", "Tally", "Vertex"];

export const rows = [
  { label: "Online booking and sign-up forms", v: ["y", "y", "p"] },
  { label: "Automatic reminders by email and text", v: ["y", "p", "n"] },
  { label: "Shared team calendar", v: ["y", "y", "y"] },
  { label: "Payments and invoices built in", v: ["y", "n", "p"] },
  { label: "Reports you can share", v: ["y", "p", "y"] },
  { label: "Unlimited team members", v: ["y", "n", "n"] },
  { label: "Free data import", v: ["y", "n", "p"] },
  { label: "Human support, 7 days a week", v: ["y", "p", "n"] },
];

export const oldWay = [
  "Bookings scattered across email, phone and paper",
  "Reminders sent by hand, if someone remembers",
  "Payments chased at the end of the month",
  "Five tools, five logins, five bills",
  "Reports rebuilt in a spreadsheet every Friday",
];

export const newWay = [
  "Every booking lands in one shared calendar",
  "Reminders go out on their own, by email and text",
  "Deposits and invoices paid online, up front",
  "One login for the whole team",
  "Live reports you can share with a link",
];

// switcher
export const rivals = [
  {
    name: "Tally",
    blurb: "Tally is great for messaging. Acme runs the whole day around it.",
    rows: [
      ["Setup time", "1 afternoon", "2–3 weeks"],
      ["Price for 10 people", "$290 / mo", "$450 / mo"],
      ["Payments", "Built in", "Add-on"],
      ["Support", "7 days, humans", "Email only"],
    ],
  },
  {
    name: "Vertex",
    blurb: "Vertex keeps the books. Acme keeps the books and the bookings.",
    rows: [
      ["Setup time", "1 afternoon", "1 week"],
      ["Price for 10 people", "$290 / mo", "$380 / mo"],
      ["Scheduling", "Built in", "Not available"],
      ["Support", "7 days, humans", "Weekdays"],
    ],
  },
  {
    name: "Spreadsheets",
    blurb:
      "Spreadsheets are free until you count the hours spent keeping them right.",
    rows: [
      ["Setup time", "1 afternoon", "Never finished"],
      ["Hours on admin / week", "2", "9"],
      ["Reminders", "Automatic", "Manual"],
      ["Version history", "Every change", "final_v7.xlsx"],
    ],
  },
];

// cards
export const cards = [
  {
    name: "Tally",
    note: "Messaging first",
    price: "$45",
    points: [
      ["y", "Team chat"],
      ["p", "Basic booking"],
      ["n", "Payments"],
      ["n", "Free import"],
    ],
  },
  {
    name: "Acme",
    note: "Everything in one place",
    price: "$29",
    points: [
      ["y", "Bookings and calendar"],
      ["y", "Reminders and chat"],
      ["y", "Payments and invoices"],
      ["y", "Free import and setup"],
    ],
  },
  {
    name: "Vertex",
    note: "Accounting first",
    price: "$38",
    points: [
      ["y", "Invoices"],
      ["p", "Reports"],
      ["n", "Scheduling"],
      ["n", "Weekend support"],
    ],
  },
];

// scorecard: Acme vs category average, scored 0–100
export const scores = [
  { label: "Ease of setup", acme: 94, avg: 68 },
  { label: "Customer support", acme: 91, avg: 62 },
  { label: "Value for money", acme: 88, avg: 71 },
  { label: "Mobile app", acme: 86, avg: 59 },
  { label: "Reliability", acme: 97, avg: 84 },
];

// migration
export const carries = [
  "Customers, contacts and notes",
  "Upcoming bookings and recurring appointments",
  "Services, prices and staff schedules",
  "Open invoices and payment history",
  "Files and attachments",
];

export const steps = [
  {
    title: "Export from your old tool",
    text: "Download a CSV or connect your account. It takes about two minutes.",
  },
  {
    title: "We map and import it",
    text: "Our team checks every field and fixes duplicates before anything goes live.",
  },
  {
    title: "Run both side by side",
    text: "Keep your old tool for a week. Switch over when you're ready, not before.",
  },
];

// ---- the variants in comparison-more.tscl ----

// cost: price a seat each month, plus what each charges extra
export const seatPrice = { Acme: 29, Tally: 45, Vertex: 38 } as Record<
  string,
  number
>;
// null: not available at any price
export const extras: {
  item: string;
  cost: Record<string, number | null>;
  note: string;
}[] = [
  {
    item: "Scheduling add-on",
    cost: { Acme: 0, Tally: 0, Vertex: 19 },
    note: "Vertex booking forms need it.",
  },
  {
    item: "Payments add-on",
    cost: { Acme: 0, Tally: null, Vertex: 49 },
    note: "Tally has no payments at all.",
  },
  {
    item: "Text reminders",
    cost: { Acme: 0, Tally: 25, Vertex: null },
    note: "Vertex can't send texts.",
  },
  {
    item: "Data import",
    cost: { Acme: 0, Tally: 300, Vertex: 150 },
    note: "One-off.",
  },
  {
    item: "Priority support",
    cost: { Acme: 0, Tally: 99, Vertex: 59 } as Record<string, number>,
    note: "Monthly.",
  },
];

// grouped: the table rows in categories
export const groups = [
  { name: "Scheduling", rows: [0, 1, 2] },
  { name: "Money", rows: [3, 6] },
  { name: "Teams and support", rows: [4, 5, 7] },
];

// myths: what's said, and the fact
export const myths = [
  {
    myth: "Switching takes weeks.",
    fact: "Most teams switch in one afternoon. We import your data for free and check it with you.",
  },
  {
    myth: "All-in-one means worse at each thing.",
    fact: "Bookings, reminders and payments share one calendar, so nothing has to sync and nothing double-books.",
  },
  {
    myth: "It's built for big companies.",
    fact: "Most of our customers have fewer than ten people. Plans start at one seat.",
  },
];

// setup: days from sign-up to first live booking
export const setupDays = [
  { name: "Acme", days: 0.5, label: "Half a day" },
  { name: "Vertex", days: 7, label: "About a week" },
  { name: "Tally", days: 18, label: "2–3 weeks" },
];

// footnotes on the table cells, keyed "row:brand"
export const notes: Record<string, string> = {
  "0:2": "Vertex booking forms need the Scheduling add-on, $19/mo.",
  "1:1": "Tally sends email reminders only; texts need a third-party app.",
  "3:2": "Vertex invoices, but card payments need its Payments add-on.",
  "7:1": "Tally offers weekend support on its Enterprise plan.",
};

// verdict: who each tool is honestly for
export const verdicts = [
  {
    name: "Acme",
    fit: "You run appointments and want bookings, reminders and payments in one place.",
  },
  { name: "Tally", fit: "Your team mostly needs chat, and bookings are rare." },
  {
    name: "Vertex",
    fit: "Accounting is the main job and you already schedule elsewhere.",
  },
];

// bars: G2-style ratings out of 10 per criterion
export const ratings = [
  { label: "Ease of use", v: [9.4, 8.1, 7.2] },
  { label: "Quality of support", v: [9.3, 7.0, 7.6] },
  { label: "Ease of setup", v: [9.1, 7.4, 6.8] },
  { label: "Value for money", v: [8.9, 7.1, 7.9] },
];

// quiz: three needs decide the fit
export const questions = [
  { q: "Do customers book time with you?", yes: "Acme", no: "Vertex" },
  { q: "Do you take payments up front?", yes: "Acme", no: "Tally" },
  { q: "Is team chat the main thing you need?", yes: "Tally", no: "Acme" },
];

// switchers: quotes from people who moved, by where from
export const switchers = [
  {
    from: "Tally",
    text: "We kept Tally for chat for a month, then realised we didn't need it.",
    who: "Lena N., clinic manager",
  },
  {
    from: "Tally",
    text: "Reminders alone cut our no-shows by a third.",
    who: "Rui S., salon owner",
  },
  {
    from: "Vertex",
    text: "Our accountant still gets the exports she wants, and we stopped double entry.",
    who: "Ava P., studio owner",
  },
  {
    from: "Spreadsheets",
    text: "Friday reports used to take two hours. Now nobody makes them.",
    who: "Tom O., agency lead",
  },
];
