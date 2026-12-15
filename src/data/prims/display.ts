// Demo data for the prims/display gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

export const people = fakeList(
  400,
  12,
  (f) => `${f.person.firstName()} ${f.person.lastName()}`,
);

// ponytail: inspo's own accordion: clarusjs accordion-item is a <details> with no ↑ ↓ Home End between headers (https://github.com/forinda/clarusjs/issues/1243).
// ── accordion ─────────────────────────────────────────────────────────
export const faqs = [
  {
    id: "trial",
    q: "Is there a free trial?",
    a: "Yes. Every plan starts with 14 days free, no card needed. You can pick a plan any time during the trial.",
  },
  {
    id: "refund",
    q: "Can I get a refund?",
    a: "If you cancel within 30 days of a payment we refund it in full. After that, you keep access until the end of the billing period.",
  },
  {
    id: "seats",
    q: "How do seats work?",
    a: "You pay for active members only. Guests who can only view are free and don't count toward your seats.",
  },
  {
    id: "export",
    q: "Can I export my data?",
    a: "Any admin can export everything as CSV or JSON from Settings → Data. Exports are ready within a few minutes.",
  },
];

// ── collapsible ───────────────────────────────────────────────────────
export const thread = fakeList(401, 6, (f, i) => ({
  who: `${f.person.firstName()} ${f.person.lastName()}`,
  ago: `${i + 1}h`,
  text: [
    "Shipped the new onboarding checklist to 10% of accounts. First numbers look good.",
    "Nice! Are we tracking where people drop off?",
    "Yes, per step. Step 3 (invite teammates) loses the most.",
    "Could we let people skip it and nudge them later?",
    "I'll mock that up today.",
    "Let's review it in Thursday's sync.",
  ][i],
}));

export const clients = fakeList(402, 5, (f) => f.company.name());

// ── tabs ──────────────────────────────────────────────────────────────
// <cl-tabs> selects by data-value, keeps aria-selected / tabindex / hidden in step and moves with the arrow keys.
export const tabNames = ["Overview", "Activity", "Members", "Settings"];

export const billing = ["Monthly", "Quarterly", "Yearly"];

export const plans = [
  { name: "Starter", price: [12, 11, 9.6], note: "For individuals" },
  { name: "Team", price: [29, 27, 23.2], note: "Up to 25 members" },
];

export const activity = fakeList(403, 4, (f, i) => ({
  who: `${f.person.firstName()} ${f.person.lastName()}`,
  what: [
    "moved “Pricing page copy” to Review",
    "commented on “Launch checklist”",
    "uploaded hero-final.png",
    "closed “Broken link in footer”",
  ][i],
  when: ["12 min ago", "1 h ago", "3 h ago", "Yesterday"][i],
}));

export const mails = fakeList(404, 4, (f, i) => ({
  from: `${f.person.firstName()} ${f.person.lastName()}`,
  subject: [
    "Invoice #2231 is ready",
    "Re: Thursday kickoff",
    "Your export is ready",
    "Welcome to the team!",
  ][i],
  unread: i < 2,
}));

// ── navigation links ──────────────────────────────────────────────────
export const topLinks = ["Dashboard", "Projects", "Team", "Reports"];

export const docGroups = [
  {
    title: "Getting started",
    links: ["Introduction", "Installation", "Quick start"],
  },
  { title: "Guides", links: ["Theming", "Forms", "Deployment"] },
  { title: "Reference", links: ["CLI", "Configuration"] },
];

export const rowsAll = fakeList(405, 5, (f, i) => ({
  id: i,
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  email: f.internet.email().toLowerCase(),
  status: (["Active", "Invited", "Active", "Suspended", "Active"] as const)[i],
}));

// ── avatar ────────────────────────────────────────────────────────────
export const team = fakeList(406, 9, (f, i) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  role: f.person.jobTitle(),
  src: i % 3 === 2 ? "" : pic(`avatar-${i}`, 160, 160),
  status: (
    [
      "online",
      "away",
      "busy",
      "offline",
      "online",
      "online",
      "away",
      "offline",
      "online",
    ] as const
  )[i],
}));

export const servers = [
  { label: "CPU", v: 42, unit: "%" },
  { label: "Memory", v: 78, unit: "%" },
  { label: "Disk", v: 93, unit: "%" },
];

export const upStart = fakeList(407, 3, (f, i) => ({
  name: [
    `Contract – ${f.company.name()}.pdf`,
    `Floor plan, ${f.location.city()}.png`,
    `Client list ${f.date.month()}.csv`,
  ][i],
  mb: f.number.int({ min: 2, max: 40 }),
}));

export const steps = [
  "Upload file",
  "Map columns",
  "Validate rows",
  "Import contacts",
];

// ── scroll area ───────────────────────────────────────────────────────
export const chats = fakeList(408, 14, (f, i) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  text: [
    "Sounds good, see you at 3!",
    "Can you send the latest invoice?",
    "I pushed the fix, mind taking a look?",
    "Thanks for the quick reply 🙌",
    "Are we still on for Friday?",
    "Attached the signed contract.",
    "Let me check with the team.",
  ][i % 7],
  time: [
    "09:41",
    "09:12",
    "08:55",
    "Yesterday",
    "Yesterday",
    "Mon",
    "Mon",
    "Sun",
    "Sat",
    "Fri",
    "Thu",
    "Thu",
    "Wed",
    "Tue",
  ][i],
  unread: [2, 0, 1, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0][i],
}));

export const tags = [
  "All",
  "Design",
  "Engineering",
  "Marketing",
  "Sales",
  "Support",
  "Finance",
  "Legal",
  "Operations",
  "People",
  "Product",
  "Research",
  "Security",
  "Data",
  "Mobile",
  "Partnerships",
];

// ── separator ─────────────────────────────────────────────────────────
export const post = fake(409, (f) => ({
  author: `${f.person.firstName()} ${f.person.lastName()}`,
  date: f.date
    .between({ from: "2026-09-01", to: "2026-11-30" })
    .toLocaleDateString("en", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
}));

export const T = {
  ltr: {
    title: "Payment",
    name: "Name on card",
    namePh: "Layla Haddad",
    card: "Card number",
    exp: "Expiry",
    phone: "Phone",
    total: "Total",
    pay: "Pay",
    save: "Save card for next time",
    back: "Back",
    home: "Home",
    settings: "Settings",
    billing: "Billing",
    invoices: "Invoices",
    dl: "Download invoice",
    share: "Share",
    move: "Move to",
    del: "Delete",
    video: "Onboarding video",
  },
  rtl: {
    title: "الدفع",
    name: "الاسم على البطاقة",
    namePh: "ليلى حداد",
    card: "رقم البطاقة",
    exp: "تاريخ الانتهاء",
    phone: "الهاتف",
    total: "المجموع",
    pay: "ادفع",
    save: "حفظ البطاقة للمرة القادمة",
    back: "رجوع",
    home: "الرئيسية",
    settings: "الإعدادات",
    billing: "الفوترة",
    invoices: "الفواتير",
    dl: "تنزيل الفاتورة",
    share: "مشاركة",
    move: "نقل إلى",
    del: "حذف",
    video: "فيديو التعريف",
  },
};

// In the script, not the template: the Prettier plugin reads a tag inside a {{ }} string as markup
// (ponytail: inline it again when https://github.com/forinda/clarusjs/issues/1225 lands).
export const rtlKeepsLtr =
  'Card number, expiry, phone and prices (dir="ltr" / <bdi>), right-aligned in RTL';
