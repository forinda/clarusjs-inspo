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
