// Demo data for the cta gallery section (src/components): the copy, lists and numbers its variants show.

export const ticker = [
  "Start free",
  "No card needed",
  "Live in 5 minutes",
  "Cancel anytime",
];

// ---- the variants in cta-more.tscl ----

// checklist: what the trial includes
export const included = [
  "Every Pro feature for 14 days",
  "Unlimited dashboards and seats",
  "Import your last 12 months of data",
  "A setup call with an engineer",
];

// steps: how to start
export const startSteps = [
  { title: "Create a workspace", text: "Email and a name. No card." },
  { title: "Add one snippet", text: "Or connect your warehouse." },
  { title: "Read your first dashboard", text: "Usually within five minutes." },
];

// plans: the button follows the plan you pick
export const ctaPlans = [
  { id: "free", name: "Free", price: "$0", cta: "Start for free" },
  { id: "pro", name: "Pro", price: "$29/mo", cta: "Start a 14-day Pro trial" },
  { id: "business", name: "Business", price: "Custom", cta: "Talk to sales" },
];

// persona: the pitch follows who you are
export const personas = [
  {
    id: "founder",
    label: "I'm a founder",
    head: "Know which bets are paying off",
    cta: "Start free",
  },
  {
    id: "pm",
    label: "I run product",
    head: "Ship, then see what changed in a day",
    cta: "Try it on your product",
  },
  {
    id: "eng",
    label: "I'm an engineer",
    head: "One snippet. No pipeline to babysit.",
    cta: "Read the docs",
  },
  {
    id: "mkt",
    label: "I'm in marketing",
    head: "Campaigns to revenue, one report",
    cta: "See the marketing tour",
  },
];

// avatars: who already joined
export const joined = [
  "Maya Chen",
  "Tomás Rivera",
  "Aisha Bello",
  "Jonas Weber",
  "Priya Nair",
];
export const joinedCount = "12,400";

// stats: the case in three numbers
export const ctaStats = [
  { value: "5 min", label: "to the first dashboard" },
  { value: "12,400", label: "teams use it daily" },
  { value: "4.8/5", label: "average review score" },
];

// booking: demo slots for the next days
export const slots = [
  { day: "Tue 16", times: ["09:30", "11:00", "14:30"] },
  { day: "Wed 17", times: ["10:00", "13:00", "16:00"] },
  { day: "Thu 18", times: ["09:00", "15:30"] },
];

// countdown: seconds left on the offer when the page loads (a demo, so it restarts on every visit)
export const offerSeconds = 2 * 86400 + 14 * 3600 + 22 * 60 + 9;

// terminal
export const installCmd = "npx acme init";
