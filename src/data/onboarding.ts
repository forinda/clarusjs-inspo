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

// ---- the variants in onboarding-more.tscl ----

// persona: role first, then goals; the spaces we'd create follow the picks
export const roles = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "Operations",
  "Founder",
];
export const goals = [
  { id: "plan", label: "Plan sprints", space: "Sprints" },
  { id: "docs", label: "Write docs", space: "Docs" },
  { id: "bugs", label: "Track bugs", space: "Triage" },
  { id: "roadmap", label: "Share a roadmap", space: "Roadmap" },
  { id: "meet", label: "Run meetings", space: "Meeting notes" },
  { id: "okr", label: "Set goals", space: "Goals" },
];

// invite: domain and link for the invite step
export const inviteLink = "https://northwind.acme.app/join/k7Qp2x";
export const inviteSeed = ["jonah@northwind.com"];

// carousel: first-run slides
export const slides = [
  {
    icon: "inbox",
    title: "One inbox for everything",
    body: "Mentions, approvals and requests land in one place, sorted for you.",
  },
  {
    icon: "zap",
    title: "Automate the busywork",
    body: "Rules move tasks, notify owners and close loops while you sleep.",
  },
  {
    icon: "users",
    title: "Bring your team",
    body: "Share a project in a click. Guests see only what you invite them to.",
  },
  {
    icon: "rocket",
    title: "You're ready",
    body: "Start with a template or a blank project. You can change anything later.",
  },
];

// hotspots: beacons over a mock screen, explored in any order
export const spots = [
  {
    id: "search",
    title: "Search",
    body: "Find people, projects and files. Press / from anywhere.",
    pos: "left:24%;top:22px",
  },
  {
    id: "new",
    title: "Create",
    body: "New task, doc or project in one click.",
    pos: "right:22px;top:22px",
  },
  {
    id: "nav",
    title: "Spaces",
    body: "Each team gets a space with its own projects.",
    pos: "left:22px;top:120px",
  },
  {
    id: "board",
    title: "Board",
    body: "Drag cards between columns to change their status.",
    pos: "left:55%;top:160px",
  },
];

// sample: a dashboard filled with sample numbers
export const sampleStats = [
  { label: "Revenue", value: "$48.2k", delta: "+12%" },
  { label: "Orders", value: "1,284", delta: "+4%" },
  { label: "Customers", value: "932", delta: "+9%" },
];
export const sampleBars = [42, 58, 51, 66, 72, 61, 84];

// workspace: names already in use
export const takenSlugs = ["acme", "northwind", "globex", "app"];

// connect: install snippet per platform
export const installTabs = [
  {
    id: "web",
    label: "Web",
    code: '<script src="https://cdn.acme.app/t.js" data-key="pk_7Qp2x"></script>',
  },
  {
    id: "node",
    label: "Node",
    code: 'npm i @acme/track\nimport { init } from "@acme/track"\ninit("pk_7Qp2x")',
  },
  {
    id: "python",
    label: "Python",
    code: 'pip install acme-track\nimport acme\nacme.init("pk_7Qp2x")',
  },
];

// profile: roles and time zones for "About you"
export const titles = [
  "Engineer",
  "Designer",
  "Product manager",
  "Marketer",
  "Founder",
];
export const zones = [
  "London (GMT)",
  "New York (EST)",
  "Nairobi (EAT)",
  "Singapore (SGT)",
];

// goals: daily pace
export const paces = [
  { id: "casual", label: "Casual", mins: 5 },
  { id: "regular", label: "Regular", mins: 10 },
  { id: "serious", label: "Serious", mins: 15 },
  { id: "intense", label: "Intense", mins: 20 },
];
export const reminderTimes = ["08:00", "12:30", "18:00", "21:00"];

// launcher: the floating checklist's tasks
export const launchTasks = [
  "Create a project",
  "Invite a teammate",
  "Add your first task",
  "Connect your calendar",
  "Try a shortcut",
];

// quickstart: numbered steps, code per language
export const quickLangs = ["JavaScript", "Python", "cURL"];
export const quickSteps = [
  {
    title: "Install the SDK",
    code: {
      JavaScript: "npm install @acme/sdk",
      Python: "pip install acme",
      cURL: "# nothing to install",
    } as Record<string, string>,
  },
  {
    title: "Create a client",
    code: {
      JavaScript: 'const acme = new Acme("sk_test_4eC39")',
      Python: 'client = acme.Client("sk_test_4eC39")',
      cURL: 'export ACME_KEY="sk_test_4eC39"',
    } as Record<string, string>,
  },
  {
    title: "Send your first request",
    code: {
      JavaScript: 'await acme.tasks.create({ title: "Hello" })',
      Python: 'client.tasks.create(title="Hello")',
      cURL: "curl https://api.acme.app/v1/tasks -u $ACME_KEY: -d title=Hello",
    } as Record<string, string>,
  },
];

// permissions: what notifications are for
export const notifyReasons = [
  { icon: "at-sign", text: "When someone mentions you" },
  { icon: "calendar-clock", text: "Ten minutes before a meeting" },
  { icon: "circle-check", text: "When work you're waiting on is done" },
];

// success: what got set up, and where to go next
export const recap = [
  "Workspace “Northwind” created",
  "3 teammates invited",
  "Calendar connected",
];
export const nextUp = [
  {
    id: "inbox",
    icon: "inbox",
    title: "Check your inbox",
    body: "See what needs you today",
    cta: "Open inbox",
  },
  {
    id: "project",
    icon: "folder-kanban",
    title: "Plan a project",
    body: "Start from a template",
    cta: "Open projects",
  },
  {
    id: "docs",
    icon: "file-text",
    title: "Write a doc",
    body: "Notes, specs and wikis",
    cta: "Open docs",
  },
];
