// Demo data for the contact gallery section (src/components): the copy, lists and numbers its variants show.

export const topics = [
  "General question",
  "Sales",
  "Support",
  "Partnerships",
  "Press",
];

export const label = "grid gap-1.5 t-small font-medium";

export const details = [
  { icon: "mail", label: "Email", value: "hello@acme.com" },
  { icon: "phone", label: "Phone", value: "+1 (555) 014-2290" },
  {
    icon: "map-pin",
    label: "Office",
    value: "120 Market Street, Suite 400, San Francisco",
  },
];

export const channels = [
  {
    title: "Sales",
    text: "Talk to us about plans, pricing or a custom quote for your team.",
    action: "Book a call",
  },
  {
    title: "Support",
    text: "Stuck on something? Our team replies within one business day.",
    action: "Open a ticket",
  },
  {
    title: "Press",
    text: "Media requests, brand assets and interview enquiries.",
    action: "Email press",
  },
];

// booking
export const days = [
  { short: "Mon", date: 14, open: ["09:00", "10:30", "14:30"] },
  { short: "Tue", date: 15, open: ["09:00", "10:30", "13:00", "16:00"] },
  { short: "Wed", date: 16, open: ["13:00", "14:30"] },
  {
    short: "Thu",
    date: 17,
    open: ["09:00", "10:30", "13:00", "14:30", "16:00"],
  },
  { short: "Fri", date: 18, open: ["10:30"] },
];

export const slots = ["09:00", "10:30", "13:00", "14:30", "16:00"];

// locations
export const offices = [
  {
    city: "San Francisco",
    address: "120 Market Street, Suite 400",
    hours: "Mon–Fri, 9:00–18:00",
    phone: "+1 (555) 014-2290",
  },
  {
    city: "London",
    address: "18 Clerkenwell Road, EC1M 5RN",
    hours: "Mon–Fri, 9:00–17:30",
    phone: "+44 20 7946 0321",
  },
  {
    city: "Lisbon",
    address: "Rua Augusta 45, 1100-048",
    hours: "Mon–Fri, 9:00–18:00",
    phone: "+351 21 000 4412",
  },
];

// ---- the variants in contact-more.tscl ----

// router: what you need, and where it goes
export const needs = [
  {
    id: "buy",
    label: "I want to buy",
    to: "Sales",
    text: "A person on the sales team replies within two hours on weekdays.",
    action: "Book a call",
    time: "~2 h",
  },
  {
    id: "help",
    label: "Something's broken",
    to: "Support",
    text: "Open a ticket and include what you clicked; we reply within one business day.",
    action: "Open a ticket",
    time: "<1 day",
  },
  {
    id: "bill",
    label: "A billing question",
    to: "Billing",
    text: "Invoices, refunds and plan changes. Have your workspace name ready.",
    action: "Email billing",
    time: "<1 day",
  },
  {
    id: "other",
    label: "Something else",
    to: "Hello inbox",
    text: "Partnerships, press or anything that doesn't fit. It all gets read.",
    action: "Write to us",
    time: "2–3 days",
  },
];

// deflect: help articles suggested while you type
export const articles = [
  {
    title: "Reset your password",
    keys: ["password", "login", "sign in", "reset"],
  },
  {
    title: "Change or cancel your plan",
    keys: ["cancel", "plan", "downgrade", "upgrade", "billing"],
  },
  {
    title: "Download an invoice",
    keys: ["invoice", "receipt", "billing", "vat"],
  },
  { title: "Invite teammates", keys: ["invite", "team", "seat", "member"] },
  { title: "Export your data", keys: ["export", "csv", "download", "data"] },
];

// response: channels and how fast each answers
export const responseTimes = [
  {
    channel: "Live chat",
    when: "Mon–Fri, 9–18 CET",
    time: "~3 min",
    icon: "chat",
  },
  { channel: "Email", when: "Every day", time: "<4 h", icon: "mail" },
  { channel: "Phone", when: "Business plan", time: "Instant", icon: "phone" },
  { channel: "Community", when: "Any time", time: "~1 h", icon: "users" },
];

// community
export const community = [
  {
    name: "Forum",
    text: "4,200 members answer each other's questions.",
    icon: "messages",
  },
  {
    name: "Discord",
    text: "Chat with the team and other builders.",
    icon: "chat",
  },
  {
    name: "GitHub",
    text: "Report a bug in the SDKs or send a fix.",
    icon: "code",
  },
  {
    name: "Office hours",
    text: "A live Q&A with engineers every Thursday.",
    icon: "video",
  },
];

// sales: team size decides the questions
export const sizes = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];

// callback times
export const callWindows = [
  "Morning (9–12)",
  "Afternoon (12–17)",
  "Evening (17–19)",
];

// feedback faces
export const moods = [
  { id: 1, label: "Bad", icon: "frown" },
  { id: 2, label: "Okay", icon: "meh" },
  { id: 3, label: "Good", icon: "smile" },
  { id: 4, label: "Great", icon: "laugh" },
];
