// Demo data for the overlays gallery section (src/components): the copy, lists and numbers its variants show.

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
