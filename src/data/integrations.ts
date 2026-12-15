// Demo data for the integrations gallery section (src/components): the copy, lists and numbers its variants show.

export const apps = [
  {
    name: "Inbox",
    mono: "In",
    cat: "Communication",
    desc: "Turn incoming emails into tasks and replies.",
  },
  {
    name: "Chat",
    mono: "Ch",
    cat: "Communication",
    desc: "Post updates to your team channels.",
  },
  {
    name: "Calendar",
    mono: "Ca",
    cat: "Communication",
    desc: "Sync bookings and reminders both ways.",
  },
  {
    name: "Relay",
    mono: "Re",
    cat: "Communication",
    desc: "Send text message alerts to customers.",
  },
  {
    name: "Pay",
    mono: "Pa",
    cat: "Finance",
    desc: "Take card payments and deposits online.",
  },
  {
    name: "Ledger",
    mono: "Le",
    cat: "Finance",
    desc: "Push invoices straight to your books.",
  },
  {
    name: "Payroll",
    mono: "Pr",
    cat: "Finance",
    desc: "Pay your team on time, every time.",
  },
  {
    name: "CRM",
    mono: "Cr",
    cat: "Finance",
    desc: "Keep every customer record in one place.",
  },
  {
    name: "Drive",
    mono: "Dr",
    cat: "Storage",
    desc: "Attach files and keep them in sync.",
  },
  {
    name: "Vault",
    mono: "Va",
    cat: "Storage",
    desc: "Archive documents with secure backups.",
  },
  {
    name: "Sheets",
    mono: "Sh",
    cat: "Storage",
    desc: "Export any list to a live spreadsheet.",
  },
  {
    name: "Forms",
    mono: "Fo",
    cat: "Storage",
    desc: "Collect sign-ups and intake details.",
  },
];

// tabs
export const cats = ["All", "Communication", "Finance", "Storage"];

// directory: who built each listing and how many workspaces run it
export const builtByAcme = ["Inbox", "Calendar", "Pay", "Drive", "Sheets"];
export const installs: Record<string, number> = {
  Inbox: 12400,
  Chat: 9800,
  Calendar: 15200,
  Relay: 2100,
  Pay: 11300,
  Ledger: 6400,
  Payroll: 1900,
  CRM: 7300,
  Drive: 8800,
  Vault: 1200,
  Sheets: 10100,
  Forms: 4600,
};

// showcase: what each app looks like once Acme posts into it
export const previews = [
  {
    name: "Chat",
    pitch:
      "Share bookings, get alerts and reply to customers without leaving your channels.",
    channel: "#front-desk",
    msg: "New booking: Priya Shah, Thu 10:30, Deep-tissue massage (60 min).",
  },
  {
    name: "Calendar",
    pitch:
      "Every booking lands on the right person's calendar, and moves when it moves.",
    channel: "Team calendar",
    msg: "Thu 10:30 to 11:30 · Priya Shah · Room 2 · added by Acme",
  },
  {
    name: "Ledger",
    pitch:
      "Paid invoices post to your books with the right tax code, overnight.",
    channel: "Ledger · Sales",
    msg: "Invoice INV-2041 for $120.00 posted to Sales (Services), tax 8%.",
  },
  {
    name: "Inbox",
    pitch:
      "Booking requests sent by email turn into draft bookings you approve in one click.",
    channel: "Inbox · Requests",
    msg: 'Draft booking created from "Can I come in Thursday morning?"',
  },
];

// featured: the flagship integration, with a slash command you can try
export const featured = {
  name: "Chat",
  title: "Create tasks and get updates without leaving Chat",
  desc: "Type /acme in any channel to file a task. Status changes come back to the thread.",
  channel: "#ops",
  seed: [
    "Restock towels in Room 2",
    "Call back about the Friday group booking",
  ],
};
export const minorIntegrations = [
  {
    title: "Connect 1,000+ tools with Hooks",
    desc: "Start a task from any app that can send a webhook.",
  },
  {
    title: "Build your own with the API",
    desc: "Read and write every record over a documented REST API.",
  },
];

// usecase: apps grouped by the team that uses them
export const useCases = [
  {
    team: "Front desk",
    blurb: "Take bookings from anywhere and keep every channel in sync.",
    apps: ["Inbox", "Chat", "Calendar", "Relay"],
  },
  {
    team: "Finance",
    blurb: "Get paid up front and close the month without retyping.",
    apps: ["Pay", "Ledger", "Payroll", "Sheets"],
  },
  {
    team: "Growth",
    blurb: "Capture leads and follow up before they cool off.",
    apps: ["Forms", "CRM", "Inbox", "Sheets"],
  },
];

// recipes: trigger and action pickers
export const triggers = [
  { app: "Forms", event: "a form is submitted" },
  { app: "Pay", event: "a payment succeeds" },
  { app: "Calendar", event: "a booking is cancelled" },
  { app: "Inbox", event: "an email is starred" },
];
export const actions = [
  { app: "Chat", verb: "post a message to #front-desk" },
  { app: "Sheets", verb: "add a row to a spreadsheet" },
  { app: "Relay", verb: "text the customer" },
  { app: "CRM", verb: "update the customer record" },
];

// flow: data in, data out
export const sources = ["Forms", "Pay", "Inbox", "Calendar"];
export const destinations = ["Ledger", "Sheets", "CRM", "Chat"];

// api: one request in three languages
export const snippets = [
  {
    lang: "cURL",
    code: `curl https://api.acme.dev/v1/bookings \\
  -H "Authorization: Bearer $ACME_KEY" \\
  -d customer=cus_81 -d start=2026-12-17T10:30`,
  },
  {
    lang: "JavaScript",
    code: `const acme = new Acme(process.env.ACME_KEY);
await acme.bookings.create({
  customer: "cus_81",
  start: "2026-12-17T10:30",
});`,
  },
  {
    lang: "Python",
    code: `acme = Acme(os.environ["ACME_KEY"])
acme.bookings.create(
    customer="cus_81",
    start="2026-12-17T10:30",
)`,
  },
];

// stack: rough setup time per app, in minutes
export const setupMins: Record<string, number> = {
  Inbox: 3,
  Chat: 2,
  Calendar: 2,
  Relay: 5,
  Pay: 8,
  Ledger: 10,
  Payroll: 12,
  CRM: 6,
  Drive: 2,
  Vault: 4,
  Sheets: 2,
  Forms: 3,
};

// status: the in-app connections list
export const connections = [
  {
    name: "Calendar",
    on: true,
    synced: "Synced 2 min ago",
    account: "frontdesk@acme.test",
  },
  {
    name: "Pay",
    on: true,
    synced: "Synced 14 min ago",
    account: "Acme Studio (live)",
  },
  {
    name: "Ledger",
    on: false,
    synced: "Paused since Dec 9",
    account: "Books 2026",
  },
  { name: "Chat", on: true, synced: "Synced just now", account: "#front-desk" },
  { name: "Drive", on: false, synced: "Not set up", account: "" },
];

// matrix: what each integration can do
export const caps = [
  "Two-way sync",
  "Real-time",
  "Custom fields",
  "Bulk import",
];
export const capRows = [
  { name: "Calendar", caps: [true, true, false, true] },
  { name: "CRM", caps: [true, false, true, true] },
  { name: "Sheets", caps: [true, false, true, true] },
  { name: "Chat", caps: [false, true, false, false] },
  { name: "Ledger", caps: [false, false, true, true] },
  { name: "Forms", caps: [false, true, true, false] },
];

// wizard: what Acme asks for when you connect
export const scopes = [
  "Read your calendars and events",
  "Create and move events Acme booked",
  "See your name and email address",
];

// bento: the facts on the side tiles
export const webhookUrl = "https://hooks.acme.dev/in/7f3c9a";
export const badges = ["SOC 2 Type II", "GDPR", "SSO / SAML", "Audit log"];

// spotlight: one integration at a time
export const spots = [
  {
    name: "Pay",
    headline: "Deposits at booking, refunds in one click",
    how: [
      "Customer pays a deposit when they book",
      "The balance is charged after the visit",
      "Refunds go back to the original card",
    ],
    quote: "No-shows dropped by half the month we turned deposits on.",
    who: "Owner, Linden Physio",
  },
  {
    name: "Calendar",
    headline: "One calendar per person, always in sync",
    how: [
      "Bookings appear on the right person's calendar",
      "Personal events block booking slots",
      "Moves and cancels sync both ways",
    ],
    quote: "We stopped double-booking rooms the day we connected it.",
    who: "Studio manager, Kiln & Co",
  },
  {
    name: "Ledger",
    headline: "Your books close themselves",
    how: [
      "Paid invoices post every night",
      "Tax codes map from your services",
      "Payouts reconcile against bank feeds",
    ],
    quote: "Month-end went from two days to twenty minutes.",
    who: "Bookkeeper, Harbor Dental",
  },
];
