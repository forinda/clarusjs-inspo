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

// ---- variants added for 20 (aichat-<id>.tscl) ----

// actions: one reply, regenerated into versions, with copy and feedback
export const actQ = "Give me a one-line pitch for a bike-share app";
export const actVersions = [
  "Pedal is the city's spare bike: unlock one in ten seconds, ride across town, leave it at any dock.",
  "Skip the bus, skip the parking: grab a Pedal bike on the corner and pay only for the minutes you ride.",
  "Every street has a Pedal bike waiting; tap your phone, ride, and drop it wherever you're going.",
];
export const actReasons = [
  "Not accurate",
  "Too long",
  "Wrong tone",
  "Didn't follow instructions",
  "Something else",
];

// thinking: a question, the visible reasoning steps, then the answer
export const thinkQ =
  "Is it cheaper to rent or buy a bike if I ride 3 times a week?";
export const thinkSteps = [
  "Three rides a week is about 150 rides a year.",
  "Bike-share runs about $3.50 a ride, so roughly $525 a year.",
  "A decent commuter bike costs $600, plus about $120 a year for a lock, tune-ups and tyres.",
  "Buying breaks even a little after the first year and wins every year after.",
  "Theft and storage are the real risk; mention them.",
];
export const thinkAnswer =
  "Buy, if you'll keep riding past a year. At three rides a week, bike-share costs about $525 a year; a $600 bike plus about $120 a year in upkeep pays for itself early in year two. Rent if you have nowhere safe to keep a bike or you're not sure the habit will stick.";

// clarify: questions asked before a long answer
export const clarQ = "Plan a team offsite for us";
export const clarQuestions = [
  { id: "size", q: "How many people?", options: ["Under 10", "10–25", "25+"] },
  {
    id: "length",
    q: "How long?",
    options: ["One day", "Two days", "Three days"],
  },
  {
    id: "vibe",
    q: "What's the focus?",
    options: ["Strategy", "Team bonding", "Hack days"],
  },
];

// memory: what the assistant remembers between chats
export const memories = [
  "Works as a product designer at a 40-person startup",
  "Prefers short answers with bullet points",
  "Writes in British English",
  "Is training for a half marathon in April",
  "Has a dog called Biscuit",
];

// inline: a paragraph in a doc and what each quick action turns it into
export const inlineDoc =
  "We are really excited to let you know that starting from next month we will basically be moving all of our team meetings over to Thursdays, which we think will be a lot better for pretty much everyone involved.";
export const inlineActions = [
  {
    id: "shorter",
    label: "Make shorter",
    out: "From next month, team meetings move to Thursdays.",
  },
  {
    id: "friendly",
    label: "Friendlier",
    out: "Good news: from next month our team meetings move to Thursdays, which should suit almost everyone better.",
  },
  {
    id: "formal",
    label: "More formal",
    out: "Please note that, effective next month, all team meetings will take place on Thursdays.",
  },
  {
    id: "bullets",
    label: "As bullets",
    out: "• What: team meetings\n• Change: moving to Thursdays\n• When: from next month",
  },
];

// palette: commands in a ⌘K bar, with "ask" as the fallback row
export const paletteCmds = [
  { label: "Create invoice", hint: "Billing" },
  { label: "Invite teammate", hint: "Workspace" },
  { label: "Open settings", hint: "Navigation" },
  { label: "Export invoices as CSV", hint: "Billing" },
  { label: "Switch theme", hint: "Preferences" },
  { label: "New project", hint: "Projects" },
];
export const paletteAnswer = (q: string) =>
  `Here's what I found for “${q}”: invoices live under Billing › Invoices. You can create one from any client page, and overdue ones are flagged in red on the dashboard.`;

// files: a sample CSV for the attach-and-analyse demo
export const sampleCsv = `month,signups,churned
Jan,412,38
Feb,455,41
Mar,530,36
Apr,498,52
May,610,44
Jun,702,47`;

// slash: saved prompts behind "/"
export const slashPrompts = [
  {
    cmd: "summarise",
    label: "Summarise",
    text: "Summarise this in 3 bullet points for a busy reader: ",
  },
  {
    cmd: "reply",
    label: "Draft a reply",
    text: "Draft a polite, short reply to this message: ",
  },
  {
    cmd: "explain",
    label: "Explain simply",
    text: "Explain this like I'm new to the topic: ",
  },
  {
    cmd: "translate",
    label: "Translate",
    text: "Translate this into Spanish, keeping the tone: ",
  },
  {
    cmd: "critique",
    label: "Critique",
    text: "List the three weakest points in this, most important first: ",
  },
];

// genui: an answer rendered as cards you can sort and compare
export const genQ = "Find a quiet hotel in Lisbon under €180 a night";
export const hotels = [
  {
    name: "Casa Alfama",
    area: "Alfama",
    price: 164,
    rating: 4.7,
    note: "Courtyard rooms, no street noise",
  },
  {
    name: "Hotel Estrela Verde",
    area: "Estrela",
    price: 138,
    rating: 4.5,
    note: "Residential street by the park",
  },
  {
    name: "Lapa Garden House",
    area: "Lapa",
    price: 176,
    rating: 4.8,
    note: "Garden suites, embassy quarter",
  },
  {
    name: "Rua Nova Rooms",
    area: "Príncipe Real",
    price: 121,
    rating: 4.3,
    note: "Top-floor rooms face the back",
  },
];
