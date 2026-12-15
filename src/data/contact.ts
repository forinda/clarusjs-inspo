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
