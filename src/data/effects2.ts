// Demo data for the effects2 gallery section (src/components): the copy, lists and numbers its variants show.

export const inbox = [
  {
    who: "Maya Okafor",
    co: "Northwind",
    text: "Can we move Thursday's session to 3pm?",
    time: "9:41",
  },
  {
    who: "Liam Chen",
    co: "Globex",
    text: "Invoice #1042 is paid, thanks for the quick turnaround.",
    time: "9:12",
  },
  {
    who: "Sofia Reyes",
    co: "Initech",
    text: "Sharing the brief for the spring campaign.",
    time: "Yesterday",
  },
];

// marquee-3d
export const tiles = [
  { name: "Northwind", line: "1,240 bookings this month" },
  { name: "Globex", line: "Response time down 38%" },
  { name: "Initech", line: "12 locations, one inbox" },
  { name: "Umbrella", line: "Invoices paid in 2 days" },
  { name: "Hooli", line: "No-shows cut by a third" },
  { name: "Stark", line: "Onboarded 40 staff in a week" },
];

export const rows = [0, 3, 1, 4, 2].map((k) => [
  ...tiles.slice(k),
  ...tiles.slice(0, k),
]);

// anchor
export const navItems = [
  "Product",
  "Solutions",
  "Pricing",
  "Resources",
  "Company",
];

// view-transition: the clicked card and the detail panel share one view-transition-name.
export const projects = [
  {
    seed: "fx-vt-northwind",
    client: "Northwind",
    title: "Booking flow redesign",
    body: "A three-step booking flow replaced a twelve-field form. Completed bookings rose and support tickets about scheduling all but disappeared.",
    tag: "Product",
  },
  {
    seed: "fx-vt-globex",
    client: "Globex",
    title: "Clinic network rollout",
    body: "Twelve clinics moved onto one shared calendar and inbox in six weeks, with staff trained on site.",
    tag: "Operations",
  },
  {
    seed: "fx-vt-initech",
    client: "Initech",
    title: "Brand refresh",
    body: "A calmer palette, one typeface and a component library the in-house team now maintains on their own.",
    tag: "Brand",
  },
  {
    seed: "fx-vt-umbrella",
    client: "Umbrella",
    title: "Client portal",
    body: "Clients see invoices, files and next steps in one place instead of a long email thread.",
    tag: "Web app",
  },
];

// details
export const disclosures = [
  {
    q: "Can I import my existing bookings?",
    a: "Yes. Upload a CSV or connect Google Calendar and we bring in the next twelve months.",
  },
  {
    q: "What happens when a client cancels?",
    a: "The slot opens again at once and anyone on the waitlist gets a message.",
  },
  {
    q: "Do you take a cut of payments?",
    a: "No. You pay the card processor's fee and nothing on top.",
  },
];

// marker: a paragraph whose key phrases get drawn highlights
export const markerParts = [
  { t: "Most studios lose ", mark: "" },
  { t: "one booking in six", mark: "circle" },
  { t: " to no-shows. Automatic reminders ", mark: "" },
  { t: "cut that by a third", mark: "highlight" },
  { t: " within a quarter, and ", mark: "" },
  { t: "nobody had to pick up the phone.", mark: "underline" },
];

// flip
export const flipPlans = [
  {
    name: "Solo",
    price: 12,
    line: "One calendar, unlimited bookings.",
    perks: ["1 staff calendar", "Email reminders", "Online payments"],
  },
  {
    name: "Studio",
    price: 39,
    line: "For teams that share rooms and clients.",
    perks: ["Up to 10 staff", "SMS reminders", "Waitlists", "Packages"],
  },
  {
    name: "Network",
    price: 99,
    line: "Many locations, one inbox.",
    perks: ["Unlimited staff", "Per-site reports", "SSO", "Priority support"],
  },
];

// entry-exit: people already invited; Add and Remove animate rows in and out
export const invitees = ["maya@northwind.co", "liam@globex.io"];

// container: one booking card that lays itself out by its own width
export const cqCard = {
  seed: "fx-cq-studio",
  title: "Morning flow, studio B",
  meta: "Tue 9:00 · 60 min · Maya Okafor",
  body: "Slow vinyasa for all levels. Mats and blocks provided.",
  stats: [
    { k: "Booked", v: "14/18" },
    { k: "Waitlist", v: "3" },
    { k: "Price", v: "$22" },
  ],
};
export const cqWidth = { min: 220, max: 760, start: 460 };

// has: plan cards, billing switch and add-ons styled only by :has()
export const hasPlans = [
  { name: "Solo", month: 12, year: 120 },
  { name: "Studio", month: 39, year: 390 },
  { name: "Network", month: 99, year: 990 },
];
export const hasAddons = ["SMS reminders", "Waitlists", "Gift cards"];

// text-wrap: one headline and one paragraph under each wrap mode
export const wrapModes = ["wrap", "balance", "pretty"];
export const wrapHeadline =
  "Bookings, reminders and invoices for studios that would rather teach";
export const wrapBody =
  "Clients pick a slot from your live calendar, get a reminder two hours before, and pay when they book, so the only thing left for you is the class itself.";

// field-sizing: the thread a reply lands in
export const replyThread = [
  { who: "Maya Okafor", text: "Can we move Thursday's session to 3pm?" },
];

// color-mix: the tokens a ramp can start from and the spaces it can mix in
export const mixBases = ["accent", "success", "warning", "danger"];
export const mixSpaces = ["oklab", "oklch", "srgb"];
export const mixSteps = [10, 20, 35, 50, 65, 80, 100];

// mask: a row of classes that scrolls sideways
export const maskClasses = [
  "Morning flow",
  "Power hour",
  "Pilates mat",
  "Barre basics",
  "Yin & breath",
  "HIIT 30",
  "Prenatal",
  "Stretch & roll",
  "Spin 45",
  "Sound bath",
];

// scroll-state: clients grouped by letter under sticky headers
export const contactGroups = [
  { letter: "A", names: ["Ada Brennan", "Aiko Tanaka", "Amir Haddad"] },
  { letter: "B", names: ["Bea Lindqvist", "Bruno Costa"] },
  { letter: "C", names: ["Chloe Martin", "Cyrus Nadeem", "Clara Voss"] },
  { letter: "D", names: ["Dara Quinn", "Diego Santos"] },
  { letter: "E", names: ["Elif Kaya", "Ezra Cole", "Esme Hart"] },
];

// select: a status picker whose options carry a dot and a hint
export const statuses = [
  { label: "Available", hint: "Clients can book you", dot: "bg-success" },
  { label: "Busy", hint: "Bookings need approval", dot: "bg-warning" },
  { label: "Off today", hint: "Your calendar is closed", dot: "bg-danger" },
  { label: "Away", hint: "Back tomorrow at 9:00", dot: "bg-muted" },
];
