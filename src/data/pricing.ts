// Demo data for the pricing variants. Plain data only: state and logic stay in pricing-section.tscl.

/** Section subtitle per variant; others fall back to the per-seat line. */
export const subs: Record<string, string> = {
  slider: "Pay for the events you track. Seats are always free.",
  single: "One plan, everything included. No add-ons, no surprises.",
  seats: "Pick your team size; every plan prices itself.",
  builder: "Add up sites and editors to see your bill before you sign up.",
  blocks:
    "Buy sending in blocks of 25,000 emails. The more blocks, the lower the rate.",
  credits: "Run low? Top up any time. Credits roll over for 12 months.",
  quiz: "Answer three questions and we'll point you at a plan.",
  addons: "Start with the base plan, then add only what you'll use.",
  paywall: "Try everything free for 7 days.",
  currency: "Prices set for your region, in your currency.",
  pwyw: "Name your price. The more you pay, the more you get.",
  discount: "Startups, nonprofits and schools pay less.",
  carousel:
    "Swipe through the plans. Every plan includes unlimited dashboards.",
  overage:
    "Each plan includes credits. Past that, pay per credit, capped where you say.",
  enterprise:
    "Start on your own today, or talk to us about a company-wide rollout.",
};
export const defaultSub =
  "Priced per seat. Every plan includes unlimited dashboards.";

// ponytail: fixed "now" so the server and browser render the same dates; use Date.now() if this goes real
export const NOW = Date.UTC(2026, 11, 15);

export const freemail = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "proton.me",
];

export const seatTiers = [
  {
    name: "Starter",
    per: 12,
    max: 10,
    blurb: "Small teams finding their feet.",
    points: ["25k tokens per seat", "Shared library", "Email support"],
  },
  {
    name: "Growth",
    per: 24,
    max: 200,
    blurb: "Teams shipping every week.",
    points: [
      "60k tokens per seat",
      "Private workspaces",
      "Custom styles",
      "Priority queue",
    ],
  },
];

export const sitePlans = [
  { name: "Premium", per: 65, note: "Custom domain, AI search, analytics" },
  { name: "Ultimate", per: 249, note: "SSO, audit log, adaptive content" },
];
export const EDITOR_PRICE = 12;

export const BLOCK = 25000;
export const DEDICATED_IP = 29.95;
export const blockTiers = [
  { from: 1, to: 20, rate: 20 },
  { from: 21, to: 40, rate: 18 },
  { from: 41, to: 80, rate: 16 },
  { from: 81, to: 120, rate: 14 },
  { from: 121, to: 160, rate: 12 },
  { from: 161, to: 1e9, rate: 10 },
];

export const packs = [
  { credits: 20000, price: 45 },
  { credits: 40000, price: 85 },
  { credits: 60000, price: 119 },
];
export const creditCosts = [
  { what: "Image", credits: 4 },
  { what: "Upscale", credits: 10 },
  { what: "5s video", credits: 120 },
];
export const START_BALANCE = 3420;

export const questions = [
  {
    n: 0,
    q: "Who will use it?",
    opts: ["Just me", "2–10 people", "11–50", "50+"],
  },
  { n: 1, q: "Need SSO or audit logs?", opts: ["No", "Yes"] },
  { n: 2, q: "Events per month?", opts: ["Under 10k", "Up to 1M", "Over 1M"] },
];
export const quizStart = [1, 0, 1];

export const BASE_SEAT = 15;
export const addOns = [
  {
    id: "ai",
    name: "AI assistant",
    price: 10,
    flat: false,
    blurb: "Summaries, drafts and answers over your workspace.",
  },
  {
    id: "notes",
    name: "Meeting notetaker",
    price: 12,
    flat: false,
    blurb: "Records calls and files the action items.",
  },
  {
    id: "storage",
    name: "Extra storage",
    price: 5,
    flat: true,
    blurb: "Another 100 GB for the whole workspace.",
  },
  {
    id: "support",
    name: "Priority support",
    price: 49,
    flat: true,
    blurb: "Four-hour replies and a shared channel.",
  },
];

export const offers = [
  {
    id: "annual",
    name: "Annual",
    price: "$39.99",
    sub: "$3.33 / month, billed yearly",
    badge: "Best value",
  },
  {
    id: "monthly",
    name: "Monthly",
    price: "$9.99",
    sub: "Billed every month",
    badge: "",
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "$199",
    sub: "One payment, yours forever",
    badge: "",
  },
];

// ponytail: fixed FX rates for the "≈ USD" hint; fetch rates if this goes real
export const regions = [
  {
    code: "USD",
    locale: "en-US",
    fx: 1,
    prices: [0, 29, 79],
    tax: "Sales tax added at checkout where it applies.",
  },
  {
    code: "EUR",
    locale: "de-DE",
    fx: 0.92,
    prices: [0, 27, 72],
    tax: "VAT included.",
  },
  {
    code: "GBP",
    locale: "en-GB",
    fx: 0.79,
    prices: [0, 23, 63],
    tax: "VAT included.",
  },
  {
    code: "INR",
    locale: "en-IN",
    fx: 83,
    prices: [0, 999, 2899],
    tax: "GST included. Pay by UPI or card.",
  },
  {
    code: "BRL",
    locale: "pt-BR",
    fx: 5,
    prices: [0, 79, 219],
    tax: "Taxes included. Pay by Pix or card.",
  },
];

export const PWYW_MIN = 3;
export const PWYW_SHARE = 0.9;
export const suggested = [5, 10, 25];
export const unlocks = [
  { at: 3, what: "Regular and Bold, desktop licence" },
  { at: 10, what: "All 8 weights with italics" },
  { at: 25, what: "Variable font and a commercial web licence" },
];

export const programs = [
  { id: "standard", label: "Standard", off: 0, rule: "" },
  {
    id: "startup",
    label: "Startup",
    off: 50,
    rule: "50% off the first year. Under 2 years old and under $5M raised.",
  },
  {
    id: "nonprofit",
    label: "Nonprofit",
    off: 30,
    rule: "30% off for as long as you're a registered nonprofit.",
  },
  {
    id: "education",
    label: "Education",
    off: 100,
    rule: "Free for students and teachers. Use your school email.",
  },
];

/** The carousel's extra tier, slotted between Free and Pro. */
export const starterPlan = {
  name: "Starter",
  price: "$12",
  unit: "per seat / month",
  blurb: "For small teams.",
  cta: "Start trial",
  points: ["5 projects", "250k events / month", "90-day history"],
};
export const CAR_START = 2;

export const ovPlans = [
  { name: "Pro", base: 20, inc: 5000, rate: 0.044 },
  { name: "Power", base: 50, inc: 15000, rate: 0.038 },
  { name: "Team", base: 150, inc: 50000, rate: 0.03 },
];
export const ovStart = { plan: 0, use: 12000, cap: "100" };

export const teamSizes = ["50–200", "201–1,000", "1,001–5,000", "5,000+"];

export const plans = [
  {
    name: "Free",
    price: "$0",
    unit: "forever",
    blurb: "For side projects.",
    cta: "Start free",
    points: ["1 project", "10k events / month", "7-day history"],
  },
  {
    name: "Pro",
    price: "$29",
    unit: "per seat / month",
    blurb: "For growing teams.",
    cta: "Start trial",
    points: [
      "Unlimited projects",
      "1M events / month",
      "Funnels & retention",
      "Alerts",
    ],
  },
  {
    name: "Business",
    price: "$79",
    unit: "per seat / month",
    blurb: "For teams at scale.",
    cta: "Start trial",
    points: [
      "Everything in Pro",
      "10M events / month",
      "SSO",
      "Warehouse export",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    unit: "annual contract",
    blurb: "For complex orgs.",
    cta: "Contact sales",
    points: [
      "Everything in Business",
      "Unlimited events",
      "Dedicated support",
      "Custom contract",
    ],
  },
];

export const groups = [
  {
    name: "Usage",
    rows: [
      ["Projects", "1", "Unlimited", "Unlimited", "Unlimited"],
      ["Events / month", "10k", "1M", "10M", "Unlimited"],
      ["History", "7 days", "1 year", "3 years", "Custom"],
    ],
  },
  {
    name: "Analysis",
    rows: [
      ["Dashboards", "✓", "✓", "✓", "✓"],
      ["Funnels & retention", "—", "✓", "✓", "✓"],
      ["Alerts", "—", "✓", "✓", "✓"],
    ],
  },
  {
    name: "Admin",
    rows: [
      ["SSO", "—", "—", "✓", "✓"],
      ["Warehouse export", "—", "—", "✓", "✓"],
      ["Dedicated support", "—", "—", "—", "✓"],
    ],
  },
];

export const monthly: Record<string, number> = {
  Free: 0,
  Pro: 29,
  Business: 79,
};

// Slider: usage-based, the value metric is tracked events per month.
export const steps = [
  { events: "10k", price: 0 },
  { events: "100k", price: 19 },
  { events: "250k", price: 29 },
  { events: "500k", price: 49 },
  { events: "1M", price: 79 },
  { events: "2.5M", price: 149 },
  { events: "5M", price: 249 },
  { events: "10M", price: 399 },
  { events: "25M+", price: -1 },
];

export const included = [
  "Unlimited projects & dashboards",
  "Funnels, retention & paths",
  "Alerts to Slack and email",
  "3-year history",
  "Warehouse export",
  "SSO and roles",
  "Unlimited seats",
  "Priority support",
];

// Carousel: native scroll-snap; buttons and dots scroll the track, scrolling moves the dots.
export const carPlans = [plans[0], starterPlan, plans[1], plans[2], plans[3]];
