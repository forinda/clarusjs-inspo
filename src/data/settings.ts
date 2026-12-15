// Demo data for the settings gallery section (src/components): the copy, lists and numbers its variants show.

// sidebar + tabs: one form, nav switches the panel, save bar shows once edited
export const panels = [
  "Profile",
  "Workspace",
  "Notifications",
  "Billing",
  "Members",
];

// toggles
export const channels = ["Email", "Push", "In-app"];

export const events = [
  { label: "Mentions", hint: "Someone @mentions you" },
  { label: "Replies", hint: "Replies to threads you follow" },
  { label: "New bookings", hint: "A customer books or reschedules" },
  { label: "Member joins", hint: "Someone accepts an invite" },
  { label: "Weekly summary", hint: "Every Monday at 9:00" },
  { label: "Billing", hint: "Invoices and failed payments" },
];

// members
export const members = [
  {
    name: "Maya Reyes",
    email: "maya@northwind.com",
    role: "Owner",
    seen: "Now",
  },
  {
    name: "Jonah Park",
    email: "jonah@northwind.com",
    role: "Admin",
    seen: "2h ago",
  },
  {
    name: "Priya Shah",
    email: "priya@northwind.com",
    role: "Member",
    seen: "Yesterday",
  },
  {
    name: "Leo Varga",
    email: "leo@northwind.com",
    role: "Member",
    seen: "3d ago",
  },
  {
    name: "Ada Okafor",
    email: "ada@northwind.com",
    role: "Viewer",
    seen: "2w ago",
  },
];

export const roles = ["Owner", "Admin", "Member", "Viewer"];

// billing
export const usage = [
  { label: "Seats", used: 6, max: 10, unit: "" },
  { label: "Storage", used: 18, max: 50, unit: " GB" },
  { label: "Projects", used: 23, max: 25, unit: "" },
];

export const invoices = [
  { date: "Dec 1, 2026", id: "INV-0412", amount: "$290.00" },
  { date: "Nov 1, 2026", id: "INV-0388", amount: "$290.00" },
  { date: "Oct 1, 2026", id: "INV-0361", amount: "$240.00" },
  { date: "Sep 1, 2026", id: "INV-0337", amount: "$240.00" },
];

// danger zone: typed confirmation
export const workspace = "northwind";

export const actions = [
  {
    id: "transfer",
    title: "Transfer ownership",
    desc: "Hand this workspace to another admin. You'll become an admin.",
    btn: "Transfer",
  },
  {
    id: "archive",
    title: "Archive workspace",
    desc: "Make everything read-only. You can restore it any time.",
    btn: "Archive",
  },
  {
    id: "delete",
    title: "Delete workspace",
    desc: "Permanently remove all projects, files and members. This can't be undone.",
    btn: "Delete workspace",
  },
];

// appearance
export const themes = ["Light", "Dark", "System"];

export const densities = [
  { id: "Compact", hint: "More rows on screen" },
  { id: "Default", hint: "Balanced spacing" },
  { id: "Comfortable", hint: "Larger hit areas" },
];

// ---- the variants in settings-more.tscl ----

// search: every setting in one filterable list
export const searchable = [
  { group: "General", label: "Language", hint: "Interface language", on: true },
  {
    group: "General",
    label: "Open links in new tab",
    hint: "External links only",
    on: false,
  },
  {
    group: "Appearance",
    label: "Dark mode",
    hint: "Follow the system or force dark",
    on: false,
  },
  {
    group: "Appearance",
    label: "Reduce motion",
    hint: "Fewer animations and transitions",
    on: true,
  },
  {
    group: "Appearance",
    label: "Compact sidebar",
    hint: "Icons only in the left rail",
    on: false,
  },
  {
    group: "Notifications",
    label: "Email digest",
    hint: "A summary every morning",
    on: true,
  },
  {
    group: "Notifications",
    label: "Desktop notifications",
    hint: "Mentions and replies",
    on: true,
  },
  {
    group: "Notifications",
    label: "Sound on new message",
    hint: "A short chime",
    on: false,
  },
  {
    group: "Privacy",
    label: "Show online status",
    hint: "Others see when you're active",
    on: true,
  },
  {
    group: "Privacy",
    label: "Read receipts",
    hint: "Let people know you've seen a message",
    on: false,
  },
  {
    group: "Editor",
    label: "Spell check",
    hint: "Underline misspelled words",
    on: true,
  },
  {
    group: "Editor",
    label: "Smart quotes",
    hint: "Turn straight quotes into curly ones",
    on: true,
  },
];

// inline: read-only rows that open one at a time
export const inlineRows = [
  { key: "name", label: "Display name", value: "Maya Reyes" },
  { key: "email", label: "Email", value: "maya@northwind.com" },
  { key: "phone", label: "Phone", value: "+44 20 7946 0018" },
  { key: "title", label: "Job title", value: "Operations lead" },
];

// preview: display settings with a live sample post
export const textSizes = [13, 14, 15, 17, 19];
export const backgrounds = ["Default", "Dim", "Contrast"];
export const samplePost = {
  name: "Northwind",
  handle: "@northwind",
  body: "At the heart of Northwind are short updates like this one. They can carry links, photos and mentions like @acme.",
};

// sessions: signed-in devices
export const sessions = [
  {
    id: "s1",
    device: "MacBook Pro · Arc",
    where: "London, UK",
    seen: "Active now",
    icon: "laptop",
    current: true,
  },
  {
    id: "s2",
    device: "iPhone 15 · App",
    where: "London, UK",
    seen: "2 hours ago",
    icon: "smartphone",
    current: false,
  },
  {
    id: "s3",
    device: "Windows · Edge",
    where: "Manchester, UK",
    seen: "Yesterday",
    icon: "monitor",
    current: false,
  },
  {
    id: "s4",
    device: "iPad · Safari",
    where: "Lisbon, PT",
    seen: "12 days ago",
    icon: "tablet",
    current: false,
  },
];

// keys: existing keys, and the ones "Create" hands out in turn
export const apiKeys = [
  {
    name: "Production server",
    tail: "4f2a",
    created: "Oct 2, 2026",
    used: "3 min ago",
  },
  {
    name: "Zapier sync",
    tail: "9c71",
    created: "Aug 18, 2026",
    used: "Yesterday",
  },
];
// ponytail: fixed demo secrets so server and browser match; a real app gets the secret from its API once
export const freshKeys = [
  "nw_live_8Hq2LmZ4vT9sKx1Pd7Rb3c",
  "nw_live_Yt5WnB2kQ8jVr6Lc0Hs4e1",
  "nw_live_Pz3Fd9Gk1Xm7Cw2Qa5Ns8u",
];

// integrations
export const integrationCats = ["All", "Communication", "Files", "Developer"];
export const integrations = [
  {
    id: "chat",
    mono: "Ch",
    name: "Chatter",
    cat: "Communication",
    body: "Post updates to channels",
    on: true,
  },
  {
    id: "mail",
    mono: "Ma",
    name: "Mailroom",
    cat: "Communication",
    body: "Turn emails into tasks",
    on: false,
  },
  {
    id: "drive",
    mono: "Dr",
    name: "Driveway",
    cat: "Files",
    body: "Attach files from your drive",
    on: true,
  },
  {
    id: "box",
    mono: "Bx",
    name: "Boxwell",
    cat: "Files",
    body: "Sync folders both ways",
    on: false,
  },
  {
    id: "git",
    mono: "Gt",
    name: "Gitbay",
    cat: "Developer",
    body: "Link pull requests to tasks",
    on: false,
  },
  {
    id: "hook",
    mono: "Wh",
    name: "Webhooks",
    cat: "Developer",
    body: "Send events to your own URL",
    on: false,
  },
];

// drill: an iOS-style list that opens one screen at a time
export const drillRoot = [
  { id: "account", icon: "user", label: "Account", value: "Maya Reyes" },
  { id: "notifications", icon: "bell", label: "Notifications", value: "On" },
  { id: "privacy", icon: "lock", label: "Privacy", value: "" },
  { id: "storage", icon: "hard-drive", label: "Storage", value: "18 GB" },
];
export const drillDetail: Record<string, { label: string; on: boolean }[]> = {
  account: [
    { label: "Use passkey to sign in", on: true },
    { label: "Remember this device", on: true },
  ],
  notifications: [
    { label: "Allow notifications", on: true },
    { label: "Show previews", on: false },
    { label: "Badge app icon", on: true },
  ],
  privacy: [
    { label: "Share usage data", on: false },
    { label: "Personalised tips", on: true },
  ],
  storage: [
    { label: "Offload unused files", on: false },
    { label: "Keep originals", on: true },
  ],
};

// shortcuts: rebindable commands
export const shortcuts = [
  { id: "search", label: "Search", keys: "Ctrl+K" },
  { id: "new", label: "New task", keys: "C" },
  { id: "inbox", label: "Go to inbox", keys: "G I" },
  { id: "assign", label: "Assign to me", keys: "I" },
  { id: "toggle", label: "Toggle sidebar", keys: "Ctrl+B" },
];

// export: choose what to download
export const exportParts = [
  { id: "projects", label: "Projects & tasks", mb: 240 },
  { id: "files", label: "Files and attachments", mb: 1830 },
  { id: "messages", label: "Messages", mb: 96 },
  { id: "members", label: "Members & roles", mb: 2 },
  { id: "audit", label: "Audit log", mb: 14 },
];
export const exportFormats = ["JSON", "CSV"];

// locale: options and how a fixed moment reads in each
export const languages = [
  "English (UK)",
  "English (US)",
  "Español",
  "Deutsch",
  "Français",
];
export const timeZones = [
  "UTC+00:00 London",
  "UTC−05:00 New York",
  "UTC+01:00 Berlin",
  "UTC+03:00 Nairobi",
];
export const tzOffset: Record<string, number> = {
  "UTC+00:00 London": 0,
  "UTC−05:00 New York": -5,
  "UTC+01:00 Berlin": 1,
  "UTC+03:00 Nairobi": 3,
};
// ponytail: a fixed "now" (15 Dec 2026, 13:05 UTC) so server and browser render the same sample
export const sampleNow = { y: 2026, m: 12, d: 15, h: 13, min: 5 };
export const dateFormats = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"];
export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// plans: change plan with a prorated total
export const planTiers = [
  { id: "starter", name: "Starter", monthly: 12, seats: "Up to 5 seats" },
  { id: "team", name: "Team", monthly: 29, seats: "Up to 25 seats" },
  { id: "business", name: "Business", monthly: 59, seats: "Unlimited seats" },
];
export const currentPlan = "team";
// days left in the billing period, for the prorated line
export const daysLeft = 16;
export const periodDays = 31;

// profile: handles already taken
export const takenHandles = ["maya", "admin", "northwind", "support"];
export const bioMax = 160;
export const avatarTints = [
  "bg-accent-soft text-accent",
  "bg-accent-2/22 text-accent-2",
  "bg-accent-3/22 text-accent-3",
  "bg-accent-4/22 text-accent-4",
];

// cards: one card per setting, each with its own Save
export const cardSettings = [
  {
    id: "name",
    title: "Project name",
    body: "Shown on the dashboard and in emails.",
    foot: "Use 32 characters at most.",
    value: "northwind-web",
    max: 32,
  },
  {
    id: "domain",
    title: "Root directory",
    body: "The folder your build runs from.",
    foot: "Leave empty to use the repository root.",
    value: "apps/web",
    max: 64,
  },
  {
    id: "cmd",
    title: "Build command",
    body: "Runs before every deploy.",
    foot: "Overrides the command found in package.json.",
    value: "pnpm build",
    max: 64,
  },
];
