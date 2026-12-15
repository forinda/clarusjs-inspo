// Demo data for the dashboard gallery section (src/components): the copy, lists and numbers its variants show.

export const nav = [
  { label: "Overview", icon: "layout-dashboard" as const },
  { label: "Reports", icon: "chart-column" as const },
  { label: "Customers", icon: "users" as const },
  { label: "Billing", icon: "credit-card" as const },
  { label: "Settings", icon: "settings" as const },
];

export const kpis = [
  { label: "Revenue", value: "$48.2k", delta: "+12.4%" },
  { label: "Active users", value: "12,904", delta: "+3.1%" },
  { label: "Churn", value: "2.1%", delta: "−0.4%" },
  { label: "NPS", value: "61", delta: "+5" },
];

export const bars = [42, 55, 48, 63, 59, 71, 68, 79, 74, 86, 81, 94];

export const bars2 = [20, 24, 22, 30, 28, 33, 35, 38, 36, 41, 44, 47];

export const activity = [
  { who: "Northwind", what: "upgraded to Business", when: "2m" },
  { who: "Globex", what: "invited 4 teammates", when: "18m" },
  { who: "Initech", what: "connected Snowflake", when: "1h" },
  { who: "Umbrella", what: "started a trial", when: "3h" },
];
