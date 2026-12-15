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
