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
