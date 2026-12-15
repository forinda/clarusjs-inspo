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

// ── variants added for the 20-variant pass ──────────────────────────────

// otp: the code the demo accepts
export const otpCode = "482913";

// phone: dial codes and a digit pattern per country (# = digit)
export const countries = [
  {
    id: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    dial: "+44",
    mask: "#### ######",
  },
  {
    id: "US",
    name: "United States",
    flag: "🇺🇸",
    dial: "+1",
    mask: "(###) ###-####",
  },
  { id: "KE", name: "Kenya", flag: "🇰🇪", dial: "+254", mask: "### ######" },
  { id: "DE", name: "Germany", flag: "🇩🇪", dial: "+49", mask: "#### #######" },
  { id: "IN", name: "India", flag: "🇮🇳", dial: "+91", mask: "##### #####" },
  {
    id: "BR",
    name: "Brazil",
    flag: "🇧🇷",
    dial: "+55",
    mask: "(##) #####-####",
  },
];

// amount: wallet balances and a fixed rate table to show the converted line
export const wallets = [
  { code: "GBP", symbol: "£", balance: 1240.5, perGbp: 1 },
  { code: "EUR", symbol: "€", balance: 312.08, perGbp: 1.17 },
  { code: "USD", symbol: "$", balance: 86.4, perGbp: 1.27 },
];
export const quickAmounts = [10, 25, 50, 100];

// password: rules checked live
export const pwRules = [
  { id: "len", label: "At least 12 characters" },
  { id: "case", label: "Upper and lower case" },
  { id: "num", label: "A number" },
  { id: "sym", label: "A symbol" },
];
export const commonPasswords = [
  "password",
  "123456",
  "qwerty",
  "letmein",
  "welcome",
];

// mention: people and channels to @ and #
export const mentionPeople = [
  { handle: "maya", name: "Maya Reyes" },
  { handle: "jonah", name: "Jonah Park" },
  { handle: "priya", name: "Priya Shah" },
  { handle: "leo", name: "Leo Varga" },
  { handle: "ada", name: "Ada Okafor" },
  { handle: "kai", name: "Kai Tanaka" },
];
export const mentionChannels = [
  "design",
  "eng-frontend",
  "launch",
  "support",
  "random",
];

// color: a label palette (hex)
export const swatches = [
  "#e5484d",
  "#f76b15",
  "#ffc53d",
  "#46a758",
  "#12a594",
  "#0090ff",
  "#3e63dd",
  "#8e4ec6",
  "#d6409f",
  "#8d8d8d",
];

// rating: labels per star and what-went-well chips
export const starWords = ["Terrible", "Poor", "Okay", "Good", "Great"];
export const praise = [
  "Friendly",
  "On time",
  "Clean car",
  "Smooth driving",
  "Good music",
  "Knew the way",
];
export const gripes = [
  "Late",
  "Rude",
  "Unsafe driving",
  "Dirty car",
  "Wrong route",
];

// duration: examples the parser understands
export const durationExamples = ["1h 30m", "90m", "1.5h", "2:15", "45"];

// cascader: a category tree three levels deep
export const categories = [
  {
    name: "Electronics",
    kids: [
      { name: "Audio", kids: ["Headphones", "Speakers", "Turntables"] },
      { name: "Cameras", kids: ["Mirrorless", "Film", "Action cams"] },
      { name: "Computers", kids: ["Laptops", "Monitors", "Keyboards"] },
    ],
  },
  {
    name: "Home",
    kids: [
      { name: "Kitchen", kids: ["Cookware", "Knives", "Coffee"] },
      { name: "Furniture", kids: ["Chairs", "Desks", "Shelving"] },
      { name: "Lighting", kids: ["Lamps", "Ceiling", "Outdoor"] },
    ],
  },
  {
    name: "Outdoors",
    kids: [
      { name: "Camping", kids: ["Tents", "Sleeping bags", "Stoves"] },
      { name: "Cycling", kids: ["Bikes", "Helmets", "Lights"] },
    ],
  },
];

// query: filter keys, their values, and the issues they filter
export const qKeys = [
  { key: "is", values: ["open", "closed"] },
  { key: "author", values: ["maya", "jonah", "priya", "leo"] },
  { key: "label", values: ["bug", "design", "docs", "perf"] },
  { key: "sort", values: ["newest", "oldest"] },
];
export const issues = [
  {
    n: 512,
    title: "Dark mode tokens drift on Safari",
    is: "open",
    author: "priya",
    label: "design",
    age: 1,
  },
  {
    n: 509,
    title: "Checkout button double-submits",
    is: "open",
    author: "jonah",
    label: "bug",
    age: 2,
  },
  {
    n: 503,
    title: "Docs: theming guide examples",
    is: "closed",
    author: "maya",
    label: "docs",
    age: 4,
  },
  {
    n: 498,
    title: "Table virtualisation stutters",
    is: "open",
    author: "leo",
    label: "perf",
    age: 6,
  },
  {
    n: 490,
    title: "Date picker skips DST day",
    is: "closed",
    author: "jonah",
    label: "bug",
    age: 9,
  },
  {
    n: 482,
    title: "Icon sizes inconsistent in menus",
    is: "open",
    author: "priya",
    label: "design",
    age: 12,
  },
  {
    n: 477,
    title: "Search index rebuild too slow",
    is: "closed",
    author: "leo",
    label: "perf",
    age: 15,
  },
];

// card: brand prefixes, lengths and the test numbers the demo suggests
export const cardBrands = [
  {
    id: "visa",
    label: "Visa",
    test: /^4/,
    len: 16,
    cvc: 3,
    groups: [4, 4, 4, 4],
  },
  {
    id: "amex",
    label: "Amex",
    test: /^3[47]/,
    len: 15,
    cvc: 4,
    groups: [4, 6, 5],
  },
  {
    id: "mc",
    label: "Mastercard",
    test: /^(5[1-5]|2[2-7])/,
    len: 16,
    cvc: 3,
    groups: [4, 4, 4, 4],
  },
];
export const testCards = ["4242 4242 4242 4242", "3782 822463 10005"];

// scrub: a layer's properties for the number fields
export const layerProps = [
  { id: "x", label: "X", value: 120, min: -2000, max: 2000, unit: "" },
  { id: "y", label: "Y", value: 48, min: -2000, max: 2000, unit: "" },
  { id: "w", label: "W", value: 240, min: 1, max: 2000, unit: "" },
  { id: "h", label: "H", value: 160, min: 1, max: 2000, unit: "" },
  { id: "r", label: "Radius", value: 12, min: 0, max: 200, unit: "" },
  { id: "o", label: "Opacity", value: 100, min: 0, max: 100, unit: "%" },
];
