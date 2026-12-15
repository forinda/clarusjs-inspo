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

// text-reveal
export const revealLine =
  "Every booking, reminder and invoice in one calm place";

// typewriter: the word that rotates in the headline
export const typedWords = ["studios", "clinics", "salons", "tutors", "gyms"];

// odometer: the starting total and the sales a click adds, in turn
export const odoStart = 48210;
export const odoSales = [129, 2400, 86, 640, 15, 7300];

// compare
export const compareSeed = "fx-compare-room";

// stack: cards that pin and stack as the inner page scrolls
export const stackCards = [
  {
    icon: "calendar",
    title: "Book",
    body: "Clients pick a slot from your live calendar. No back-and-forth emails.",
  },
  {
    icon: "bell",
    title: "Remind",
    body: "Reminders go out two days and two hours before, with a reschedule link.",
  },
  {
    icon: "receipt",
    title: "Bill",
    body: "Invoices send themselves after each session and chase late payers politely.",
  },
  {
    icon: "bar-chart-3",
    title: "Review",
    body: "A Monday summary: who came, who didn't, and what you earned.",
  },
];

// dock
export const dockApps = [
  { name: "Mail", icon: "mail" },
  { name: "Calendar", icon: "calendar" },
  { name: "Notes", icon: "notebook-pen" },
  { name: "Photos", icon: "image" },
  { name: "Music", icon: "music" },
  { name: "Maps", icon: "map" },
  { name: "Settings", icon: "settings" },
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

// popover
export const shareActions = [
  { icon: "link", label: "Copy link" },
  { icon: "mail", label: "Email" },
  { icon: "code", label: "Embed" },
  { icon: "download", label: "Download PDF" },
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

// ripple
export const rippleCols = 16;
export const rippleRows = 8;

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

// shine: the steps an assistant run reports
export const shineSteps = [
  "Reading 12 files",
  "Finding unpaid invoices",
  "Drafting three reminders",
  "Checking tone",
];
