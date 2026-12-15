// Demo data for the faq gallery section (src/components): the copy, lists and numbers its variants show.

export const faqs = [
  {
    q: "How long does setup take?",
    a: "Most teams send their first events within five minutes using our SDK or a warehouse sync.",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. Upgrades apply immediately and downgrades at the end of your billing period.",
  },
  {
    q: "What counts as an event?",
    a: "Any tracked action, such as a page view, click or purchase. Identify calls are free.",
  },
  {
    q: "Do you offer discounts?",
    a: "Startups under two years old and non-profits get 50% off Pro for the first year.",
  },
];

// Extra questions for the grouped / searchable variants.
export const all = [
  { ...faqs[0], c: "Product" },
  { ...faqs[1], c: "Billing" },
  { ...faqs[2], c: "Data" },
  { ...faqs[3], c: "Billing" },
  {
    c: "Billing",
    q: "Which payment methods do you accept?",
    a: "All major cards on monthly plans. Annual plans can also pay by invoice.",
  },
  {
    c: "Product",
    q: "Does Acme work with mobile apps?",
    a: "Yes. We ship SDKs for iOS, Android, React Native and Flutter alongside the web SDK.",
  },
  {
    c: "Data",
    q: "Can I import historical data?",
    a: "Yes. Backfill from a CSV or your warehouse and events keep their original timestamps.",
  },
  {
    c: "Data",
    q: "Can I export my data?",
    a: "Any chart exports to CSV, and Business plans sync raw events to your warehouse daily.",
  },
  {
    c: "Teams",
    q: "How many people can join a workspace?",
    a: "As many as you like. Viewers are free on every plan; you only pay for editors.",
  },
  {
    c: "Teams",
    q: "Can I share dashboards outside my team?",
    a: "Yes. Share a read-only link, or embed a live dashboard in your own tools.",
  },
];

export const cats = ["Billing", "Product", "Data", "Teams"];

// ---- the variants in faq-more.tscl ----

// popular: the most-read questions, with how many people opened them this month
export const popular = [
  { q: all[0].q, a: all[0].a, reads: 4210 },
  { q: all[1].q, a: all[1].a, reads: 3180 },
  { q: all[6].q, a: all[6].a, reads: 2560 },
];

// plans: the same questions, answered per plan
export const planNames = ["Free", "Pro", "Business"] as const;
export const planFaqs = [
  {
    q: "How many events can I send?",
    a: {
      Free: "Up to 100k a month. Past that, new events wait until next month.",
      Pro: "2M a month, then $8 per extra million.",
      Business: "Unlimited, with volume pricing past 50M.",
    },
  },
  {
    q: "How long is data kept?",
    a: {
      Free: "One year.",
      Pro: "Three years.",
      Business: "As long as you like, plus a daily warehouse sync.",
    },
  },
  {
    q: "Do I get support?",
    a: {
      Free: "Community forum and docs.",
      Pro: "Email, answered within one business day.",
      Business: "A named contact and a 4-hour response time.",
    },
  },
  {
    q: "Can I use SSO?",
    a: {
      Free: "No; Google sign-in only.",
      Pro: "Google and Microsoft sign-in.",
      Business: "SAML SSO and SCIM provisioning.",
    },
  },
];

// glossary: terms by first letter
export const terms = [
  {
    t: "Cohort",
    d: "A group of users who share a trait or a first action in the same period.",
  },
  {
    t: "Conversion",
    d: "The share of users who finish a step after starting it.",
  },
  {
    t: "Event",
    d: "One tracked action, such as a page view, click or purchase.",
  },
  {
    t: "Funnel",
    d: "An ordered set of steps and how many users get through each.",
  },
  {
    t: "Identify",
    d: "A call that links anonymous events to a known user. Free on every plan.",
  },
  {
    t: "Property",
    d: "A detail attached to an event or user, such as plan or country.",
  },
  {
    t: "Retention",
    d: "How many users come back in the weeks after their first visit.",
  },
  {
    t: "Session",
    d: "A run of events from one user with no gap longer than 30 minutes.",
  },
  {
    t: "Workspace",
    d: "Where a team's projects, dashboards and members live.",
  },
];

// chat: suggested questions the assistant answers
export const suggested = [all[0], all[1], all[7], all[2]];

// nested: topics that open into their questions
export const topics = cats.map((c) => ({
  c,
  items: all.filter((f) => f.c === c),
}));

// ask: who answers, and how fast
export const askTeam = {
  names: ["Lena Novak", "Jonas Weber", "Priya Nair"],
  reply: "under 2 hours",
};
