// Demo data for the aichat gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, initials } from "~/lib/fake.ts";
import { mockReply } from "~/lib/editor/provider.ts";
import { fakeList } from "~/lib/fake.ts";

export const accounts = fakeList(915, 14, (f) => ({
  name: f.company.name(),
  owner: f.person.firstName(),
  drop: f.number.int({ min: 31, max: 72 }),
  score: f.number.float({ min: 0.55, max: 0.97, fractionDigits: 2 }),
})).sort((a, b) => b.score - a.score);

export const from = "mara@fieldnote.example";

export const TICK = 250;

export const seedQ = "Draft a launch plan for the new pricing page as a doc";

export const presets = [
  "Write a tagline for a bike-share app",
  "Explain recursion to a ten-year-old",
  "Plan a three-day trip on a small budget",
];

export const voteBtn = "btn btn-ghost px-3 py-1";

// Phone chat: the thread gets the screen, history is a slide-over drawer, the composer sits in the thumb zone.
// The thread is <kit-composer> (its model picker lives by the thumb); suggestion chips send through [(prompt)].
export const history = [
  { id: 1, title: "Packing list for a weekend hike", when: "Today" },
  { id: 2, title: "Explain index funds simply", when: "Today" },
  { id: 3, title: "Reply to the landlord about repairs", when: "Yesterday" },
  { id: 4, title: "Five quick vegetarian dinners", when: "Yesterday" },
  { id: 5, title: "Spanish phrases for a market", when: "Previous 7 days" },
  { id: 6, title: "Plan a 5k training week", when: "Previous 7 days" },
];

export const chips = [
  "Plan my Saturday",
  "Summarise an article",
  "Help me reply to a text",
  "Quiz me on capitals",
];

export const titles = [
  "Draft a launch plan for the pricing page",
  "Summarise the Q3 customer interviews",
  "Why does the cart hook render twice?",
  "Rewrite the onboarding email in a warmer tone",
  "Compare three ways to cache API responses",
  "Plan a two-day offsite agenda",
  "Explain OKLCH colour to a designer",
  "Turn these notes into release notes",
  "Ideas for a referral programme",
  "Outline a talk on design tokens",
];

export const whens = ["Today", "Today", "Today", "Yesterday", "Yesterday"];

export const order = [
  "Pinned",
  "Today",
  "Yesterday",
  "Previous 7 days",
  "Older",
];

export const focuses = ["all", "academic", "news", "video"] as const;

export const pool = [
  "How well do heat pumps work in cold climates?",
  "Is a four-day work week good for productivity?",
  "What makes a design system last?",
  "Are standing desks worth it?",
  "How much sleep do teenagers need?",
  "Does remote work change how teams onboard?",
  "Why are cities planting micro-forests?",
];

export const voices = [
  { id: "juniper", label: "Juniper", hint: "Warm, unhurried" },
  { id: "harbor", label: "Harbor", hint: "Calm, low" },
  { id: "ember", label: "Ember", hint: "Bright, quick" },
  { id: "slate", label: "Slate", hint: "Even, precise" },
];

export const lines = [
  "What should I pack for two days of hiking in the rain",
  "Give me a quick dinner idea with chickpeas and spinach",
  "How do I explain compound interest to a teenager",
];

export const team = fakeList(951, 3, (f) => initials(f.person.fullName()));

export const articles = [
  {
    id: "ship",
    title: "When will my order arrive?",
    mins: 2,
    body: "Plants ship Monday to Wednesday so they never sit in a depot over the weekend. Most orders arrive in 2–4 working days; you get a tracking link by email the moment the box leaves us.",
  },
  {
    id: "care",
    title: "My plant arrived with yellow leaves",
    mins: 3,
    body: "A few yellow leaves after travel is normal shock. Water lightly, keep it out of direct sun for a week and trim the yellow leaves. If more than a third of the plant is affected, send us a photo and we will replace it.",
  },
  {
    id: "pause",
    title: "Pause or skip a subscription box",
    mins: 1,
    body: "Open Account → Subscription and choose Skip next box or Pause. Changes made before the 20th apply to next month's box.",
  },
];

export const quick = [
  "Where is my order?",
  "Skip next month's box",
  "My plant looks unwell",
];

export const project =
  fake(921, (f) =>
    f.helpers.arrayElement(["Juniper", "Northlake", "Fernway", "Calder"]),
  ) + " site relaunch";

export const people = fakeList(922, 4, (f) => f.person.fullName());

export const LIMIT = 32000;

export const threads = [
  "Homepage hero options",
  "Pricing FAQ rewrite",
  "Navigation audit",
];

// The edited message: three versions, each with its own reply (branches, not overwrites).
export const branches = [
  "Draft three hero headlines for the relaunch",
  "Draft three hero headlines that mention speed",
  "Draft three short hero headlines for developers",
].map((q) => ({
  q,
  a: mockReply([{ role: "user", text: q }], { tools: [] }, 31),
  // the files that answer was written with (the knowledge files switched on at the time)
  files: 3,
}));
