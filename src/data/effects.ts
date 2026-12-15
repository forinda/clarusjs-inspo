// Demo data for the effects gallery section (src/components): the copy, lists and numbers its variants show.

export const features = [
  {
    icon: "layout-dashboard" as const,
    title: "One workspace",
    body: "Bookings, projects and reports in a single place your whole team can open.",
  },
  {
    icon: "users" as const,
    title: "Built for teams",
    body: "Invite colleagues, assign owners and see who changed what, when.",
  },
  {
    icon: "bell" as const,
    title: "Smart reminders",
    body: "Clients get the right nudge at the right time, by email or text.",
  },
  {
    icon: "chart-column" as const,
    title: "Clear reporting",
    body: "Weekly summaries that answer the questions you actually ask.",
  },
  {
    icon: "repeat" as const,
    title: "Automations",
    body: "Repeat the busywork once, then let Acme run it every time.",
  },
  {
    icon: "credit-card" as const,
    title: "Payments built in",
    body: "Send invoices and take deposits without leaving the app.",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "$0",
    note: "For trying Acme out",
    items: ["1 workspace", "Up to 3 people", "Email support"],
    hot: false,
  },
  {
    name: "Team",
    price: "$24",
    note: "/ person / mo",
    items: ["Unlimited workspaces", "Automations", "Priority support"],
    hot: true,
  },
  {
    name: "Business",
    price: "$49",
    note: "/ person / mo",
    items: ["SSO and audit log", "Custom roles", "Dedicated manager"],
    hot: false,
  },
];

export const shots = [
  {
    seed: "fx-tilt-studio",
    tag: "Case study",
    title: "Northwind cut no-shows by a third",
  },
  {
    seed: "fx-tilt-clinic",
    tag: "Story",
    title: "How Globex runs 12 clinics from one inbox",
  },
  {
    seed: "fx-tilt-agency",
    tag: "Guide",
    title: "A weekly review your team will keep doing",
  },
];
