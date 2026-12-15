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
