// Demo data for the onboarding gallery section (src/components): the copy, lists and numbers its variants show.

// checklist
export const tasks = [
  { title: "Create your workspace", hint: "Name it and pick a URL" },
  { title: "Complete your profile", hint: "Add a photo and your role" },
  { title: "Invite your team", hint: "Work goes faster together" },
  { title: "Connect your calendar", hint: "Keep bookings in one place" },
  {
    title: "Set up your first project",
    hint: "Start from a template or blank",
  },
];

// tour
export const stops = [
  {
    title: "Find anything",
    body: "Search people, projects and files from one box. Press / to jump here.",
    pos: "left:16%;top:56px",
  },
  {
    title: "Create in one click",
    body: "Start a project, task or booking from wherever you are.",
    pos: "right:16px;top:56px",
  },
  {
    title: "Your inbox",
    body: "Mentions, approvals and requests land here, sorted by priority.",
    pos: "left:196px;top:112px",
  },
  {
    title: "Share progress",
    body: "Send a live link to clients or teammates, no account needed.",
    pos: "left:36%;top:220px",
  },
];

// welcome
export const reasons = [
  {
    icon: "briefcase",
    title: "Run my team",
    body: "Plan work and track progress together",
  },
  {
    icon: "users",
    title: "Serve clients",
    body: "Bookings, requests and client updates",
  },
  { icon: "user", title: "Just me", body: "Keep my own projects organised" },
];

// templates
export const templates = [
  {
    name: "Project plan",
    body: "Milestones, owners and dates",
    bars: [80, 55, 70],
  },
  {
    name: "Client onboarding",
    body: "Welcome steps and checklists",
    bars: [60, 85, 40],
  },
  {
    name: "Content calendar",
    body: "Plan posts by week",
    bars: [45, 65, 90],
  },
  {
    name: "Appointments",
    body: "Bookings with reminders",
    bars: [90, 50, 60],
  },
  {
    name: "Team meetings",
    body: "Agendas and action items",
    bars: [70, 40, 75],
  },
];

// progress
export const steps = [
  "Your profile",
  "Workspace",
  "Invite team",
  "Connect apps",
  "All set",
];

// import
export const apps = [
  { mono: "Dr", name: "Drive" },
  { mono: "Le", name: "Ledger" },
  { mono: "CR", name: "CRM" },
  { mono: "In", name: "Inbox" },
  { mono: "Ca", name: "Calendar" },
  { mono: "Pa", name: "Pay" },
];
