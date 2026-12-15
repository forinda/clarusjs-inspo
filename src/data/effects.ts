// Demo data for the effects gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

export const features = [
  {
    icon: "layout-dashboard" as const,
    title: "One workspace",
    body: "Bookings, projects and reports in a single place your whole team can open.",
  },
  {
    icon: "users" as const,
    title: "Built for teams",
    body: "Invite colleagues, assign owners and see who changed what, when.",
  },
  {
    icon: "bell" as const,
    title: "Smart reminders",
    body: "Clients get the right nudge at the right time, by email or text.",
  },
  {
    icon: "chart-column" as const,
    title: "Clear reporting",
    body: "Weekly summaries that answer the questions you actually ask.",
  },
  {
    icon: "repeat" as const,
    title: "Automations",
    body: "Repeat the busywork once, then let Acme run it every time.",
  },
  {
    icon: "credit-card" as const,
    title: "Payments built in",
    body: "Send invoices and take deposits without leaving the app.",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "$0",
    note: "For trying Acme out",
    items: ["1 workspace", "Up to 3 people", "Email support"],
    hot: false,
  },
  {
    name: "Team",
    price: "$24",
    note: "/ person / mo",
    items: ["Unlimited workspaces", "Automations", "Priority support"],
    hot: true,
  },
  {
    name: "Business",
    price: "$49",
    note: "/ person / mo",
    items: ["SSO and audit log", "Custom roles", "Dedicated manager"],
    hot: false,
  },
];

export const shots = [
  {
    seed: "fx-tilt-studio",
    tag: "Case study",
    title: "Northwind cut no-shows by a third",
  },
  {
    seed: "fx-tilt-clinic",
    tag: "Story",
    title: "How Globex runs 12 clinics from one inbox",
  },
  {
    seed: "fx-tilt-agency",
    tag: "Guide",
    title: "A weekly review your team will keep doing",
  },
];

// ── meteors: seeded streaks (left %, delay s, duration s) ─────────────
export const meteors = fakeList(5101, 30, (f) => ({
  left: f.number.int({ min: -10, max: 85 }),
  delay: f.number.float({ min: 0, max: 4, fractionDigits: 2 }),
  dur: f.number.float({ min: 2.5, max: 6, fractionDigits: 2 }),
}));

// ── mesh gradient: blob positions per shuffle (x%, y%) ────────────────
export const meshes = [
  [20, 20, 80, 30, 50, 90],
  [85, 15, 15, 70, 60, 50],
  [40, 90, 90, 80, 10, 10],
  [60, 10, 30, 50, 90, 95],
];

// ── typewriter ───────────────────────────────────────────────────────
export const typedWords = ["clinics", "studios", "salons", "gyms", "tutors"];

// ── ripple: a settings list ──────────────────────────────────────────
export const rippleRows = [
  { title: "Booking reminders", sub: "24 hours before" },
  { title: "Deposit required", sub: "20% at checkout" },
  { title: "Waitlist", sub: "Offer freed slots automatically" },
];

// ── dock ─────────────────────────────────────────────────────────────
export const dockApps = [
  "Calendar",
  "Mail",
  "Messages",
  "Files",
  "Music",
  "Settings",
];

// ── orbit: integrations around the logo ──────────────────────────────
export const orbitApps = [
  {
    id: "calendar",
    name: "Calendar",
    blurb: "Two-way sync with your team calendars.",
    ring: 0,
  },
  {
    id: "mail",
    name: "Mail",
    blurb: "Confirmations and reminders from your own address.",
    ring: 0,
  },
  {
    id: "chat",
    name: "Chat",
    blurb: "New bookings post to the team channel.",
    ring: 0,
  },
  {
    id: "pay",
    name: "Payments",
    blurb: "Deposits and invoices settle on their own.",
    ring: 1,
  },
  {
    id: "video",
    name: "Video",
    blurb: "Online sessions get a meeting link.",
    ring: 1,
  },
  {
    id: "docs",
    name: "Docs",
    blurb: "Intake forms land in the client file.",
    ring: 1,
  },
  {
    id: "cloud",
    name: "Storage",
    blurb: "Attachments back up nightly.",
    ring: 1,
  },
];

// ── before / after ───────────────────────────────────────────────────
export const compare = {
  seed: "fx-compare-loft",
  before: "Original",
  after: "Graded",
};

// ── odometer ─────────────────────────────────────────────────────────
export const revenueStart = 48210;
export const sales = [1240, 380, 2975, 615, 90, 1810];

// ── scramble ─────────────────────────────────────────────────────────
export const scrambleHead = "Ship the boring parts";
export const scrambleLinks = ["Product", "Changelog", "Pricing", "Docs"];

// ── wallet ───────────────────────────────────────────────────────────
export const walletCards = fakeList(5102, 4, (f, i) => ({
  name: ["Everyday", "Travel", "Business", "Savings"][i],
  last4: f.finance.accountNumber(4),
  balance: f.number.int({ min: 200, max: 9000 }),
  spend: Array.from({ length: 3 }, () => ({
    shop: f.company.name(),
    amount: f.number.int({ min: 4, max: 240 }),
  })),
}));

// ── circle reveal ────────────────────────────────────────────────────
export const revealCopy = {
  title: "Same page, the other way round",
  body: "The inverted palette spreads as a circle from the switch you pressed, then settles over the whole card.",
};
