// Demo data for the banner gallery section (src/components): the copy, lists and numbers its variants show.

// promo: copy the code, show "Copied" for 2 s
export const code = "ACME20";

// ticker
export const news = [
  "Acme Live is back on January 21",
  "New: shared workspaces for every plan",
  "Northwind joins as our 10,000th customer",
  "Office hours every Thursday at 16:00",
  "Our 2026 report is out: read it free",
  "Now available in Spanish and German",
];

// split: webinar speakers
export const speakers = [
  { name: "Maya Chen", role: "Head of Product, Northwind" },
  { name: "Tomás Rivera", role: "Design Lead, Globex" },
  { name: "Aisha Bello", role: "Operations, Initech" },
];

// ---- the variants in banner-more.tscl ----

// status: the three states a status banner shows
export const statuses = [
  {
    id: "ok",
    label: "Operational",
    text: "All systems operational.",
    tone: "success",
  },
  {
    id: "degraded",
    label: "Degraded",
    text: "Dashboards are loading slowly. We're on it.",
    tone: "warning",
  },
  {
    id: "outage",
    label: "Outage",
    text: "Event ingestion is down since 14:02 UTC. No data is lost.",
    tone: "danger",
  },
];

// rotating announcements
export const announcements = [
  {
    text: "Shared workspaces are here for every plan.",
    link: "See what's new",
  },
  {
    text: "Acme Live is back on January 21. Seats are free.",
    link: "Save a seat",
  },
  { text: "Our 2026 benchmark report is out.", link: "Read it free" },
];

// shipping
export const freeShipAt = 60;
export const cartStart = 38;
export const addOn = { name: "Canvas tote", price: 14 };

// trial
export const trial = { daysLeft: 4, days: 14 };

// maintenance
export const maintenance = {
  when: "Sunday, Dec 20, 02:00–03:00 UTC",
  what: "Dashboards will be read-only for up to an hour.",
};

// stacked notices
export const notices = [
  { id: 1, text: "Your card expires next month.", action: "Update card" },
  {
    id: 2,
    text: "2 teammates haven't accepted their invites.",
    action: "Resend",
  },
  { id: 3, text: "New: alerts can now go to Slack.", action: "Set up" },
];
