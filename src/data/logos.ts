// Demo data for the logos gallery section (src/components): the copy, lists and numbers its variants show.

export const logos = [
  { name: "Northwind", style: "font-weight:800;letter-spacing:-0.03em" },
  { name: "globex", style: "font-weight:600;font-style:italic" },
  {
    name: "INITECH",
    style: "font-weight:700;letter-spacing:0.12em;font-size:15px",
  },
  { name: "Umbrella", style: "font-weight:500;font-family:Georgia,serif" },
  { name: "hooli", style: "font-weight:800" },
  { name: "Stark", style: "font-weight:300;letter-spacing:0.08em" },
];

// ---- the variants in logo-more.tscl ----

// a wider set of wordmarks, each with an industry and region
export const brands = [
  {
    name: "Northwind",
    style: "font-weight:800;letter-spacing:-0.03em",
    industry: "Retail",
    region: "Americas",
  },
  {
    name: "globex",
    style: "font-weight:600;font-style:italic",
    industry: "SaaS",
    region: "Americas",
  },
  {
    name: "INITECH",
    style: "font-weight:700;letter-spacing:0.12em;font-size:15px",
    industry: "Fintech",
    region: "EMEA",
  },
  {
    name: "Umbrella",
    style: "font-weight:500;font-family:Georgia,serif",
    industry: "Health",
    region: "EMEA",
  },
  {
    name: "hooli",
    style: "font-weight:800",
    industry: "SaaS",
    region: "Americas",
  },
  {
    name: "Stark",
    style: "font-weight:300;letter-spacing:0.08em",
    industry: "Fintech",
    region: "APAC",
  },
  {
    name: "Vandelay",
    style: "font-weight:700;font-style:italic;letter-spacing:-0.02em",
    industry: "Retail",
    region: "EMEA",
  },
  {
    name: "Soylent",
    style: "font-weight:600;letter-spacing:0.04em",
    industry: "Health",
    region: "APAC",
  },
  {
    name: "PIED PIPER",
    style: "font-weight:800;letter-spacing:0.1em;font-size:14px",
    industry: "SaaS",
    region: "APAC",
  },
  {
    name: "Wonka",
    style: "font-weight:500;font-family:Georgia,serif;font-style:italic",
    industry: "Retail",
    region: "Americas",
  },
  {
    name: "Oscorp",
    style: "font-weight:900;letter-spacing:-0.04em",
    industry: "Health",
    region: "Americas",
  },
  {
    name: "tyrell",
    style: "font-weight:300;letter-spacing:0.18em",
    industry: "Fintech",
    region: "EMEA",
  },
];
export const industries = ["All", "SaaS", "Fintech", "Retail", "Health"];
export const regions = ["Americas", "EMEA", "APAC"];

// quotes: one line per logo, shown on hover or focus
export const logoQuotes: Record<string, { text: string; who: string }> = {
  Northwind: {
    text: "Our weekly metrics meeting went from an hour to ten minutes.",
    who: "Maya Chen, Head of Product",
  },
  globex: {
    text: "We replaced three tools and a pile of spreadsheets.",
    who: "Diego Alvarez, Founder",
  },
  INITECH: {
    text: "A $40k a month checkout bug, found in an afternoon.",
    who: "Aisha Bello, Growth",
  },
  Umbrella: {
    text: "Setup took one deploy. Dashboards by lunch.",
    who: "Jonas Weber, CTO",
  },
  hooli: {
    text: "Cohorts used to be a quarterly project.",
    who: "Priya Nair, PM",
  },
  Stark: {
    text: "One source of truth for marketing and product.",
    who: "Sam Okafor, VP Marketing",
  },
};

// cases: logo, one number, a link
export const logoCases = [
  {
    name: "Northwind",
    style: "font-weight:800;letter-spacing:-0.03em",
    value: "80%",
    label: "less time on reporting",
  },
  {
    name: "INITECH",
    style: "font-weight:700;letter-spacing:0.12em;font-size:15px",
    value: "$40k",
    label: "a month recovered",
  },
  {
    name: "hooli",
    style: "font-weight:800",
    value: "2 min",
    label: "to build a cohort",
  },
];

// investors
export const investors = [
  { name: "Benchmark Five", style: "font-weight:700;letter-spacing:-0.02em" },
  {
    name: "SEQUOIA ROW",
    style: "font-weight:600;letter-spacing:0.14em;font-size:14px",
  },
  { name: "Index Hill", style: "font-weight:500;font-family:Georgia,serif" },
  { name: "first round", style: "font-weight:800" },
];
export const angels = [
  "Ada Okafor, ex-CTO at Globex",
  "Ben Hart, founder of Hooli",
  "Cleo Ruiz, VP Product at Stark",
];

// press: outlets and the headline each ran
export const press = [
  {
    name: "The Ledger",
    style: "font-family:Georgia,serif;font-weight:700",
    headline: "The analytics tool designers open first",
  },
  {
    name: "WIRED UP",
    style: "font-weight:900;letter-spacing:0.06em",
    headline: "Ten-minute metrics meetings are real",
  },
  {
    name: "Fast Product",
    style: "font-weight:600;font-style:italic",
    headline: "Most innovative companies of 2026",
  },
  {
    name: "TechDaily",
    style: "font-weight:800;letter-spacing:-0.03em",
    headline: "Acme raises $40M to make data readable",
  },
];

// partners and their tier
export const partners = [
  {
    name: "Northwind",
    style: "font-weight:800;letter-spacing:-0.03em",
    tier: "Gold",
  },
  { name: "globex", style: "font-weight:600;font-style:italic", tier: "Gold" },
  {
    name: "Stark",
    style: "font-weight:300;letter-spacing:0.08em",
    tier: "Silver",
  },
  {
    name: "Umbrella",
    style: "font-weight:500;font-family:Georgia,serif",
    tier: "Silver",
  },
  {
    name: "Vandelay",
    style: "font-weight:700;font-style:italic",
    tier: "Silver",
  },
  {
    name: "Soylent",
    style: "font-weight:600;letter-spacing:0.04em",
    tier: "Registered",
  },
];

// awards
export const awards = [
  { title: "Leader", by: "G2", year: "Winter 2026" },
  { title: "Best Value", by: "Capterra", year: "2026" },
  { title: "#1 Product of the Day", by: "Product Hunt", year: "2026" },
  { title: "Top 50 Startups", by: "TechDaily", year: "2025" },
];
