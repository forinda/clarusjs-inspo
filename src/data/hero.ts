// Demo data for the hero variants. Plain values only; state and handlers live in hero-section.tscl.
import { fake, fakeList, initials } from "~/lib/fake.ts";

// prompt
export const ideas = [
  "A booking page for a yoga studio",
  "A pricing page with three plans",
  "A changelog with dark mode",
];
export const draft = [
  "Hero with one headline and a single call to action",
  "Three-step how-it-works strip",
  "Pricing table with the middle plan highlighted",
  "Short FAQ and a footer with contact details",
];

// search
export const templates = [
  { t: "Client invoice", c: "Finance" },
  { t: "Weekly team update", c: "Docs" },
  { t: "Product roadmap", c: "Planning" },
  { t: "Hiring scorecard", c: "People" },
  { t: "Content calendar", c: "Marketing" },
  { t: "Bug triage board", c: "Engineering" },
  { t: "Expense report", c: "Finance" },
  { t: "Onboarding checklist", c: "People" },
  { t: "Launch plan", c: "Marketing" },
  { t: "Sprint retro", c: "Engineering" },
  { t: "Meeting notes", c: "Docs" },
  { t: "Quarterly OKRs", c: "Planning" },
];
export const popular = ["Finance", "Roadmap", "Onboarding"];

// install
export const managers = [
  { id: "npm", cmd: "npm install tidewire" },
  { id: "pnpm", cmd: "pnpm add tidewire" },
  { id: "yarn", cmd: "yarn add tidewire" },
  { id: "bun", cmd: "bun add tidewire" },
];

// app
export const appTabs = [
  { id: "today", label: "Today" },
  { id: "plan", label: "Plan" },
  { id: "stats", label: "Stats" },
];
export const habits = ["Morning walk", "Read 20 pages", "No phone after 10"];
export const habitsDone = [true, false, false];
export const week = [3, 5, 4, 6, 2, 5, 6];
/** 21x21 QR-like grid: three finder squares in the corners, seeded noise elsewhere. Decorative, not scannable. */
export const qr = fake(9101, (f) =>
  Array.from({ length: 21 * 21 }, (_, i) => {
    const x = i % 21;
    const y = (i - x) / 21;
    const finder = (a: number, b: number) =>
      a < 7 &&
      b < 7 &&
      (a % 6 === 0 || b % 6 === 0 || (a > 1 && a < 5 && b > 1 && b < 5));
    const inCorner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    if (inCorner) return finder(x > 13 ? x - 14 : x, y > 13 ? y - 14 : y);
    return f.datatype.boolean();
  }),
);

// waitlist
export const crowd = fakeList(9102, 5, (f) =>
  initials(f.person.firstName() + " " + f.person.lastName()),
);
export const waitlistStart = 2480;

// quote
export const quotes = fakeList(9103, 3, (f, i) => ({
  name: f.person.firstName() + " " + f.person.lastName(),
  role: f.person.jobTitle(),
  text: [
    "We closed the books four days faster in the first month. Nobody chases receipts any more.",
    "Our auditors asked what changed. Every number now links back to the bill it came from.",
    "Approvals used to sit in inboxes for a week. Now they take an afternoon.",
  ][i],
  stat: ["4 days", "100%", "5x"][i],
  statLabel: [
    "faster month-end close",
    "of entries traced to a source",
    "faster approvals",
  ][i],
}));

// converter: fixed USD rates, so server and browser render the same numbers.
export const rates: Record<string, number> = {
  EUR: 0.9213,
  GBP: 0.7871,
  JPY: 149.62,
  CAD: 1.3584,
};
export const currencies = Object.keys(rates);

// demo: fixed week, Mon 9 to Fri 13 March 2026.
export const days = [
  { d: "Mon", n: 9 },
  { d: "Tue", n: 10 },
  { d: "Wed", n: 11 },
  { d: "Thu", n: 12 },
  { d: "Fri", n: 13 },
];
export const times = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];
export const taken = fake(9104, (f) =>
  days.map(() => times.map(() => f.number.int(9) < 3)),
);

// collage
export const tiles = [
  { s: "hero-col-1", pos: "top-[8%] left-[3%] w-36 rotate-[-6deg]", k: 30 },
  { s: "hero-col-2", pos: "top-[52%] left-[7%] w-28 rotate-[4deg]", k: -20 },
  { s: "hero-col-3", pos: "bottom-[4%] left-[22%] w-24 rotate-[-3deg]", k: 14 },
  { s: "hero-col-4", pos: "top-[6%] right-[5%] w-32 rotate-[5deg]", k: -26 },
  { s: "hero-col-5", pos: "top-[48%] right-[3%] w-36 rotate-[-4deg]", k: 22 },
  {
    s: "hero-col-6",
    pos: "bottom-[6%] right-[24%] w-24 rotate-[3deg]",
    k: -12,
  },
];

// Rotating word is user-driven (chips), never auto-advanced.
export const words = ["product teams", "founders", "marketers"];
