// Demo data for the prims/forms gallery section (src/components): the copy, lists and numbers its variants show.
import { fake } from "~/lib/fake.ts";
import { fakeList } from "~/lib/fake.ts";

export const projects = fakeList(110, 6, (f) => ({
  name: f.commerce.productName(),
  owner: `${f.person.firstName()} ${f.person.lastName()}`,
  status: f.helpers.arrayElement(["To do", "In progress", "Done"]),
}));

// ── button ───────────────────────────────────────────────────────────
export const project = fake(100, (f) =>
  `${f.word.adjective()}-${f.word.noun()}`.toLowerCase(),
);

export const mail = fake(101, (f) => ({
  from: `${f.person.firstName()} ${f.person.lastName()}`,
  subject: f.company.catchPhrase(),
}));

// ── input ────────────────────────────────────────────────────────────
export const contacts = fakeList(102, 8, (f) => {
  const n = `${f.person.firstName()} ${f.person.lastName()}`;
  return {
    name: n,
    email: f.internet
      .email({ firstName: n.split(" ")[0], lastName: n.split(" ")[1] })
      .toLowerCase(),
  };
});

export const taken = ["admin", "support", "acme"];

// ── fieldset ─────────────────────────────────────────────────────────
export const billing = fake(104, (f) => ({
  street: f.location.streetAddress(),
  city: f.location.city(),
  zip: f.location.zipCode("#####"),
}));

export const prefs = [
  {
    id: "security",
    label: "Security alerts",
    hint: "New sign-ins and password changes. Required.",
    locked: true,
  },
  {
    id: "product",
    label: "Product updates",
    hint: "Monthly, what's new in Acme.",
  },
  {
    id: "tips",
    label: "Tips and tutorials",
    hint: "Short guides, about twice a month.",
  },
  {
    id: "research",
    label: "Research invitations",
    hint: "Paid interviews about upcoming features.",
  },
];

export const rows = fakeList(106, 5, (f) => ({
  id: f.string.alphanumeric(6),
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  company: f.company.name(),
  amount: f.number.int({ min: 120, max: 9800 }),
}));

// ── checkbox-group ───────────────────────────────────────────────────
export const perms = [
  {
    group: "Billing",
    items: ["View invoices", "Update payment method", "Download receipts"],
  },
  {
    group: "Projects",
    items: ["Create projects", "Archive projects", "Manage members"],
  },
];

export const cats = fake(107, (f) =>
  ["Electronics", "Home", "Garden", "Sports", "Books"].map((c) => ({
    c,
    n: f.number.int({ min: 8, max: 140 }),
  })),
);

// ── radio-group ──────────────────────────────────────────────────────
export const speeds = [
  { id: "standard", label: "Standard", eta: "4–6 business days", price: 0 },
  { id: "express", label: "Express", eta: "2 business days", price: 9 },
  {
    id: "overnight",
    label: "Overnight",
    eta: "Not available for this address",
    price: 24,
    off: true,
  },
];

export const subtotal = 86;

// ── switch ───────────────────────────────────────────────────────────
export const channels = [
  {
    id: "push",
    label: "Push notifications",
    hint: "On your phone and desktop",
  },
  { id: "email", label: "Email digest", hint: "A summary every morning" },
  { id: "sms", label: "Text message", hint: "Only for urgent incidents" },
];

export const envs = [
  { id: "dev", label: "Development" },
  { id: "staging", label: "Staging" },
  { id: "prod", label: "Production", locked: true },
];

// ── toggle ───────────────────────────────────────────────────────────
export const notes = fakeList(108, 4, (f, i) => ({
  id: i,
  title: [
    "Q3 launch checklist",
    "Door code for the studio",
    "Vendor contacts",
    "Retro notes",
  ][i],
  by: `${f.person.firstName()} ${f.person.lastName()}`,
  when: f.date
    .recent({ days: 20, refDate: "2026-12-01" })
    .toLocaleDateString("en-US", { month: "short", day: "numeric" }),
}));

export const person = fake(109, (f) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  job: f.person.jobTitle(),
  city: f.location.city(),
  followers: f.number.int({ min: 200, max: 4000 }),
}));

export const usd = { style: "currency", currency: "USD" } as const;

export const item = fake(111, (f) => ({
  name: f.commerce.productName(),
  price: +f.commerce.price({ min: 12, max: 90 }),
}));

// ── otp-field ────────────────────────────────────────────────────────
export const codes = fake(112, (f) => [
  f.string.numeric(6),
  f.string.numeric(6),
]);

export const email = fake(113, (f) =>
  f.internet.email({ provider: "northwind.io" }).toLowerCase(),
);
