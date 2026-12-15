// Demo data for the overlays gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

// ── command palette ──────────────────────────────────────────────────
export const commands = [
  {
    group: "Suggestions",
    label: "New appointment",
    icon: "plus",
    keys: ["N"],
  },
  {
    group: "Suggestions",
    label: "Search clients",
    icon: "search",
    keys: ["/"],
  },
  {
    group: "Suggestions",
    label: "Invite a teammate",
    icon: "user-plus",
    keys: [],
  },
  { group: "Go to", label: "Calendar", icon: "calendar", keys: ["G", "C"] },
  { group: "Go to", label: "Inbox", icon: "inbox", keys: ["G", "I"] },
  { group: "Go to", label: "Reports", icon: "chart", keys: ["G", "R"] },
  { group: "Go to", label: "Settings", icon: "settings", keys: ["G", "S"] },
  {
    group: "Actions",
    label: "Toggle dark mode",
    icon: "moon",
    keys: ["⌘", "⇧", "L"],
  },
  {
    group: "Actions",
    label: "Copy page link",
    icon: "link",
    keys: ["⌘", "⇧", "C"],
  },
  { group: "Actions", label: "Export as CSV", icon: "download", keys: [] },
];

export const files = [
  "Intake form.pdf",
  "Price list 2027.xlsx",
  "Waiver template.docx",
  "Team photo.jpg",
];

export const tasks = [
  { t: "Confirm Friday bookings", done: false, who: "MR" },
  { t: "Send intake forms to new clients", done: true, who: "JP" },
  { t: "Update holiday opening hours", done: false, who: "PS" },
  { t: "Order exam-room supplies", done: true, who: "LV" },
];

// ── drawer ───────────────────────────────────────────────────────────
export const orders = [
  {
    id: "#1042",
    client: "Northwind Clinic",
    item: "Annual plan · 12 seats",
    total: "$2,880",
    status: "Paid",
    date: "Dec 8",
  },
  {
    id: "#1041",
    client: "Globex Studio",
    item: "Monthly plan · 4 seats",
    total: "$96",
    status: "Pending",
    date: "Dec 7",
  },
  {
    id: "#1040",
    client: "Stark Interiors",
    item: "Add-on · SMS reminders",
    total: "$29",
    status: "Paid",
    date: "Dec 5",
  },
  {
    id: "#1039",
    client: "Umbrella Health",
    item: "Annual plan · 40 seats",
    total: "$9,600",
    status: "Refunded",
    date: "Dec 2",
  },
];

// ── tooltip: open delay, instant when moving between neighbours ──────
export const tools = [
  { id: "bold", label: "Bold", keys: "⌘B" },
  { id: "italic", label: "Italic", keys: "⌘I" },
  { id: "link", label: "Insert link", keys: "⌘K" },
  { id: "list", label: "Bulleted list", keys: "⌘⇧8" },
  { id: "image", label: "Add image", keys: "" },
  { id: "undo", label: "Undo", keys: "⌘Z" },
];

// ── hover card: open delay + close grace so the pointer can reach it ─
export const users: Record<
  string,
  {
    name: string;
    role: string;
    org: string;
    bio: string;
    time: string;
    stats: [string, string][];
  }
> = {
  maya: {
    name: "Maya Reyes",
    role: "Operations lead",
    org: "Northwind",
    bio: "Runs scheduling for 4 clinics. Ask me about the new booking flow.",
    time: "14:20 local",
    stats: [
      ["128", "Tasks"],
      ["36", "Docs"],
      ["4", "Teams"],
    ],
  },
  jonah: {
    name: "Jonah Park",
    role: "Front desk",
    org: "Northwind",
    bio: "Mornings at the Lisbon site. Handles walk-ins and insurance questions.",
    time: "14:20 local",
    stats: [
      ["64", "Tasks"],
      ["9", "Docs"],
      ["2", "Teams"],
    ],
  },
  priya: {
    name: "Priya Shah",
    role: "Designer",
    org: "Globex Studio",
    bio: "Contractor working on signage and the patient welcome pack.",
    time: "19:50 local",
    stats: [
      ["22", "Tasks"],
      ["14", "Docs"],
      ["1", "Team"],
    ],
  },
};

export const thread = [
  {
    who: "maya",
    text: "Moved the Friday physio slots to the afternoon so the new room is free in the mornings.",
    when: "9:12",
  },
  {
    who: "jonah",
    text: "Great. I'll call the three clients who were booked before noon.",
    when: "9:20",
  },
  {
    who: "priya",
    text: "Door sign for the new room is ready, attached the print file.",
    when: "10:02",
  },
];

// ── context menu: frames on a canvas ─────────────────────────────────
export const frames = ["Hero", "Pricing", "Footer"];

// ── bottom sheet: places near the pin ────────────────────────────────
export const places = fakeList(4101, 7, (f, i) => ({
  name:
    f.company.name().split(/[ ,-]/)[0] +
    " " +
    ["Café", "Bakery", "Roasters", "Kitchen"][i % 4],
  street: f.location.street(),
  rating: (4 + f.number.int({ min: 0, max: 9 }) / 10).toFixed(1),
  mins: f.number.int({ min: 2, max: 18 }),
  open: i % 3 !== 2,
}));
export const sheetSnaps = [
  { id: "peek", label: "Peek", pct: 22 },
  { id: "half", label: "Half", pct: 55 },
  { id: "full", label: "Full", pct: 92 },
];

// ── lightbox ─────────────────────────────────────────────────────────
export const photos = fakeList(4102, 6, (f, i) => ({
  seed: `ov-lightbox-${i}`,
  caption: `${f.location.city()}, ${f.location.country()}`,
}));

// ── tour: coachmarks ─────────────────────────────────────────────────
export const tourSteps = [
  {
    at: "new",
    title: "Create a booking",
    body: "Start here. New bookings land on today's board.",
  },
  {
    at: "search",
    title: "Find anything",
    body: "Search clients, bookings and invoices from one box.",
  },
  {
    at: "filter",
    title: "Save a view",
    body: "Filter the board, then save it so your team sees the same thing.",
  },
];

// ── type to confirm ──────────────────────────────────────────────────
export const repo = {
  name: "northwind-web",
  loses: [
    "128 issues and 41 pull requests",
    "3 webhooks and 2 deploy keys",
    "Every release and its assets",
  ],
};

// ── mention ──────────────────────────────────────────────────────────
export const mentionPeople = fakeList(4103, 8, (f) => {
  const first = f.person.firstName();
  const last = f.person.lastName();
  return {
    name: `${first} ${last}`,
    handle: (first + last[0]).toLowerCase(),
    role: f.person.jobTitle(),
  };
});
export const mentionSeed =
  "Can you double-check the deposit before we send it? cc @";

// ── notification centre ──────────────────────────────────────────────
export const notices = fakeList(4104, 7, (f, i) => ({
  id: i,
  who: `${f.person.firstName()} ${f.person.lastName()}`,
  text: [
    "mentioned you in Q4 opening hours",
    "assigned you Refund for order #4821",
    "replied to your comment",
    "mentioned you in Weekly review",
    "shared Clinic rota with you",
    "approved your time off",
    "commented on Welcome email",
  ][i],
  mention: i === 0 || i === 3,
  when: ["2m", "18m", "1h", "3h", "Yesterday", "Mon", "Sep 12"][i],
  unread: i < 3,
}));

// ── speed dial ───────────────────────────────────────────────────────
export const driveFiles = fakeList(4105, 5, (f, i) => ({
  name: f.system.commonFileName(["pdf", "xlsx", "docx", "png", "pdf"][i]),
  when: `Edited ${f.number.int({ min: 1, max: 28 })} Nov`,
}));

// ── selection toolbar ────────────────────────────────────────────────
export const essay = {
  title: "Why we stopped shipping on Fridays",
  seeded: "the deploy itself was never the problem",
  paras: [
    "For two years we deployed whenever a change was ready, Fridays included. Looking back at the incident log, the deploy itself was never the problem; the problem was who was around when it went wrong.",
    "Now anything risky goes out before Thursday noon. Small fixes still ship any day, but they ship with the author watching the dashboards for an hour afterwards.",
  ],
};

// ── bulk action bar ──────────────────────────────────────────────────
export const invoices = fakeList(4106, 6, (f, i) => ({
  id: `INV-${2040 + i}`,
  client: f.company.name(),
  amount: f.number.int({ min: 120, max: 4800 }),
  status: i % 3 === 0 ? "Paid" : "Due",
}));

// ── compose window ───────────────────────────────────────────────────
export const draft = {
  to: "hello@northwind.example",
  subject: "Moving Thursday's session",
  body: "Hi both,\n\nCould we move Thursday's session to 3pm? The room is booked until 2.\n\nThanks,\nMara",
};

// ── keyboard shortcuts sheet ─────────────────────────────────────────
export const shortcutGroups = [
  {
    group: "General",
    items: [
      { label: "Open command menu", keys: ["Mod", "K"] },
      { label: "Show shortcuts", keys: ["?"] },
      { label: "Toggle sidebar", keys: ["Mod", "\\"] },
    ],
  },
  {
    group: "Navigation",
    items: [
      { label: "Go to inbox", keys: ["G", "I"] },
      { label: "Go to calendar", keys: ["G", "C"] },
      { label: "Next item", keys: ["J"] },
      { label: "Previous item", keys: ["K"] },
    ],
  },
  {
    group: "Bookings",
    items: [
      { label: "New booking", keys: ["N"] },
      { label: "Archive", keys: ["E"] },
      { label: "Mark as paid", keys: ["Mod", "Shift", "P"] },
      { label: "Duplicate", keys: ["Mod", "D"] },
    ],
  },
  {
    group: "Editing",
    items: [
      { label: "Bold", keys: ["Mod", "B"] },
      { label: "Insert link", keys: ["Mod", "Shift", "U"] },
      { label: "Undo", keys: ["Mod", "Z"] },
    ],
  },
];

export const dialActions = [
  { label: "Upload", makes: "Site photos.zip" },
  { label: "Scan", makes: "Scanned receipt.pdf" },
  { label: "New folder", makes: "Untitled folder" },
  { label: "New doc", makes: "Untitled document" },
];

export const mailList = fakeList(4107, 6, (f, i) => ({
  from: `${f.person.firstName()} ${f.person.lastName()}`,
  subject: f.company.catchPhrase(),
  when: ["9:41", "8:12", "Yesterday", "Mon", "Sun", "Dec 10"][i],
}));
