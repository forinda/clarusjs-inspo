// Demo data for the inputs gallery section (src/components): the copy, lists and numbers its variants show.

// ── combobox: people picker ──────────────────────────────────────────
export const people = [
  { name: "Maya Reyes", role: "Operations" },
  { name: "Jonah Park", role: "Engineering" },
  { name: "Priya Shah", role: "Design" },
  { name: "Leo Varga", role: "Sales" },
  { name: "Ada Okafor", role: "Support" },
  { name: "Sam Lindqvist", role: "Finance" },
  { name: "Noor Haddad", role: "Marketing" },
  { name: "Kai Tanaka", role: "Engineering" },
  { name: "Elena Rossi", role: "Legal" },
  { name: "Tomás Ibarra", role: "Sales" },
  { name: "Grace Mensah", role: "Design" },
  { name: "Owen Brooks", role: "Support" },
];

// ── multiselect: teams ──────────────────────────────────────────────
export const teams = [
  "Front desk",
  "Engineering",
  "Design",
  "Sales",
  "Support",
  "Finance",
  "Marketing",
  "Legal",
  "Operations",
  "Partners",
];

export const DAY = 86400000;

// ── async search: fake 400ms server ──────────────────────────────────
export const directory = [
  { name: "Northwind Clinic", meta: "Customer · 42 seats", city: "Lisbon" },
  { name: "Northgate Dental", meta: "Trial · 6 seats", city: "Leeds" },
  { name: "Globex Studio", meta: "Customer · 18 seats", city: "Austin" },
  { name: "Initech Partners", meta: "Churned · 0 seats", city: "Denver" },
  { name: "Umbrella Health", meta: "Customer · 120 seats", city: "Nairobi" },
  { name: "Hooli Labs", meta: "Lead", city: "Palo Alto" },
  { name: "Stark Interiors", meta: "Customer · 9 seats", city: "Milan" },
  { name: "Northwind Physio", meta: "Lead", city: "Porto" },
];

// ── range slider ─────────────────────────────────────────────────────
export const MAX = 10000;

export const hist = [
  3, 5, 8, 12, 18, 24, 30, 27, 22, 19, 15, 13, 10, 8, 6, 5, 4, 3, 2, 2,
];

// ── segmented + stepper + switches ───────────────────────────────────
export const freqs = ["Daily", "Weekly", "Monthly"];

export const switches = [
  { id: "sms", label: "Text message", hint: "24 hours before" },
  { id: "email", label: "Email", hint: "With calendar invite" },
  { id: "staff", label: "Notify staff", hint: "Front desk gets a copy" },
];
