// Demo data for the prims/pickers gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList, initials } from "~/lib/fake.ts";
import { fake } from "~/lib/fake.ts";

// ── site search ──
export const queries = [
  "reset password",
  "pricing plans",
  "export to CSV",
  "cancel subscription",
  "invoice history",
  "two-factor authentication",
  "API rate limits",
  "change billing email",
  "invite teammates",
  "delete account",
];

// ── shipping city ──
export const cities = fake(220, (f) =>
  [...new Set(Array.from({ length: 40 }, () => f.location.city()))].sort(),
);

// ── email ──
export const domains = [
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "icloud.com",
  "hotmail.com",
  "proton.me",
  "fastmail.com",
];

// ── appointment ──
export const doctor = fake(
  230,
  (f) => `Dr. ${f.person.firstName()} ${f.person.lastName()}`,
);

export const allSlots = [
  "09:00",
  "09:30",
  "10:15",
  "11:00",
  "13:30",
  "14:15",
  "15:00",
  "16:30",
];

export const team = fakeList(210, 16, (f) => {
  const first = f.person.firstName();
  const last = f.person.lastName();
  return {
    value: `${first} ${last}`,
    label: `${first} ${last}`,
    hint: f.person.jobArea(),
    lead: initials(`${first} ${last}`),
  };
});

export const zones = [
  ["Pacific/Honolulu", "UTC−10"],
  ["America/Los_Angeles", "UTC−8"],
  ["America/Denver", "UTC−7"],
  ["America/Chicago", "UTC−6"],
  ["America/New_York", "UTC−5"],
  ["America/Sao_Paulo", "UTC−3"],
  ["Europe/London", "UTC+0"],
  ["Europe/Lisbon", "UTC+0"],
  ["Europe/Berlin", "UTC+1"],
  ["Europe/Paris", "UTC+1"],
  ["Africa/Lagos", "UTC+1"],
  ["Africa/Nairobi", "UTC+3"],
  ["Asia/Dubai", "UTC+4"],
  ["Asia/Kolkata", "UTC+5:30"],
  ["Asia/Singapore", "UTC+8"],
  ["Asia/Tokyo", "UTC+9"],
  ["Australia/Sydney", "UTC+11"],
  ["Pacific/Auckland", "UTC+13"],
].map(([z, off]) => ({
  value: z,
  label: z.split("/")[1].replace(/_/g, " ") + " · " + z.split("/")[0],
  hint: off,
}));

export const names = ["Month", "Day", "Year"];

export const holders = ["mm", "dd", "yyyy"];

export const ranges: [number, number][] = [
  [1, 12],
  [1, 31],
  [1900, 2100],
];

// ── schedule a post ──
export const author = fake(250, (f) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  product: f.commerce.productName(),
}));

export const times = ["08:00", "09:00", "12:30", "17:00", "19:30"].map((t) => ({
  value: t,
  label: t,
}));

export const LIMIT = 10 * 1024 * 1024;

export const columns = ["email", "first_name", "last_name", "company", "plan"];

// ── inbox ──
export const mail = fakeList(280, 9, (f, i) => {
  const name = `${f.person.firstName()} ${f.person.lastName()}`;
  return {
    id: i,
    name,
    subject:
      f.helpers.arrayElement([
        "Invoice",
        "Quick question about",
        "Re: Proposal for",
        "Meeting notes:",
        "Welcome to",
        "Feedback on",
      ]) +
      " " +
      f.commerce.productName(),
    body: f.lorem.sentences(3),
    time: f.helpers.arrayElement([
      "09:14",
      "08:52",
      "Yesterday",
      "Mon",
      "Sun",
      "Dec 2",
    ]),
    unread: i < 3,
  };
});

// ── hotel ──
export const hotel = fake(240, (f) => ({
  name: `${f.location.city()} ${f.helpers.arrayElement(["Garden Hotel", "Harbour Inn", "House"])}`,
  rate: f.number.int({ min: 89, max: 210 }),
}));

// ── deploy region ──
export const regions = [
  { value: "us-east-1", label: "us-east-1", hint: "N. Virginia · 92 ms" },
  { value: "us-west-2", label: "us-west-2", hint: "Oregon · 141 ms" },
  { value: "eu-west-1", label: "eu-west-1", hint: "Ireland · 24 ms" },
  { value: "eu-central-1", label: "eu-central-1", hint: "Frankfurt · 31 ms" },
  {
    value: "ap-east-1",
    label: "ap-east-1",
    hint: "At capacity",
    disabled: true,
  },
  {
    value: "ap-southeast-2",
    label: "ap-southeast-2",
    hint: "Sydney · 288 ms",
  },
  { value: "sa-east-1", label: "sa-east-1", hint: "São Paulo · 196 ms" },
];

// ── rows per page ──
export const sizes = ["10", "25", "50", "100"].map((v) => ({
  value: v,
  label: v,
}));

export const TOTAL = 312;

export const customers = fakeList(200, 4, (f) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  company: f.company.name(),
  spend: f.number.int({ min: 120, max: 9800 }),
}));

// ── required ──
export const priorities = [
  { value: "urgent", label: "Urgent", hint: "Blocks customers" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

// ── price filter ──
export const prices = fakeList(260, 120, (f) =>
  f.number.int({ min: 20, max: 480 }),
);

export const MAX = 500;

export const marks = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
