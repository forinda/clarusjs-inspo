// Demo data for the newsletter gallery section (src/components): the copy, lists and numbers its variants show.

export const inside = [
  "A 30-minute weekly routine that keeps your calendar full",
  "12 reminder templates that cut no-shows",
  "How to price your services with confidence",
  "A checklist for your first 100 customers",
];

export const readers = [
  "Maya Chen",
  "Tom Okafor",
  "Lena Brandt",
  "Rui Santos",
  "Ava Patel",
];

export const preview = [
  {
    title: "The 3 emails that bring customers back",
    text: "Short, friendly and sent at the right time. Templates inside.",
  },
  {
    title: "What Globex learned from 1,000 bookings",
    text: "A small team, a busy season and one change that saved 6 hours a week.",
  },
  {
    title: "Quick tip: let customers reschedule themselves",
    text: "Fewer phone calls, fewer gaps in the day.",
  },
];

// topics
export const topics = [
  "Product updates",
  "Growth tips",
  "Customer stories",
  "Events",
  "Templates",
  "Hiring",
];

// ---- the variants in newsletter-more.tscl ----

// frequency: what each cadence gets you
export const cadences = [
  {
    id: "daily",
    label: "Daily",
    what: "One tip a day, under 100 words. Weekdays only.",
  },
  {
    id: "weekly",
    label: "Weekly",
    what: "Sunday's digest: three ideas, one story, one template.",
  },
  {
    id: "monthly",
    label: "Monthly",
    what: "The month's best, plus what changed in the product.",
  },
];

// archive: past issues
export const issues = [
  {
    no: 48,
    title: "The 3 emails that bring customers back",
    date: "Dec 7",
    read: "4 min",
  },
  {
    no: 47,
    title: "Pricing your services with confidence",
    date: "Nov 30",
    read: "6 min",
  },
  {
    no: 46,
    title: "What Globex learned from 1,000 bookings",
    date: "Nov 23",
    read: "5 min",
  },
  {
    no: 45,
    title: "A checklist for your first 100 customers",
    date: "Nov 16",
    read: "3 min",
  },
  {
    no: 44,
    title: "Reminders that cut no-shows in half",
    date: "Nov 9",
    read: "4 min",
  },
];
export const subscribers = "18,400";

// referral: rewards for sharing
export const rewards = [
  { at: 1, prize: "The no-show template pack" },
  { at: 3, prize: "A 30-minute call with our team" },
  { at: 10, prize: "A year of Pro, free" },
];

// sample: one issue, readable in place
export const sample = {
  subject: "#48 · The 3 emails that bring customers back",
  body: [
    "Most customers who don't come back aren't unhappy. They just forgot.",
    "1. The thank-you, sent an hour after the visit. Two lines, no offer.",
    "2. The check-in, two weeks later: “How's it going with…?”",
    "3. The nudge, when they'd usually be due. One button: Book again.",
  ],
};

// weekday: when the digest lands
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// author note
export const author = {
  name: "Maya Chen",
  role: "Founder, writes every issue",
  seed: "nl-author",
};
