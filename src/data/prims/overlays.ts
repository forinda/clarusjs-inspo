// Demo data for the prims/overlays gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

export const people = fakeList(
  310,
  4,
  (f) => `${f.person.firstName()} ${f.person.lastName()}`,
);

export const presets: [string, number, number][] = [
  ["Centre", 50, 50],
  ["Top edge", 50, 8],
  ["Bottom edge", 50, 90],
  ["Left edge", 14, 50],
  ["Right edge", 86, 50],
];

// ── PreviewCard: open after 500 ms; the part keeps it 300 ms after leaving so the pointer can reach it ──
export const site = fake(312, (f) => ({
  domain: f.internet.domainName(),
  title: f.company.catchPhrase(),
  desc: f.company.buzzPhrase(),
}));

export const links: Record<
  string,
  { url: string; title: string; desc: string; img: string }
> = {
  effect: {
    url: "effect.website",
    title: "Effect – the missing standard library for TypeScript",
    desc: "Build robust apps with typed errors, retries, concurrency and resource safety out of the box.",
    img: pic("prim-preview-effect", 560, 280),
  },
  other: {
    url: site.domain,
    title: site.title,
    desc: `Guides and examples to ${site.desc}.`,
    img: pic("prim-preview-other", 560, 280),
  },
};

export const members = fakeList(313, 3, (f) => {
  const n = `${f.person.firstName()} ${f.person.lastName()}`;
  return {
    name: n,
    handle: n.split(" ")[0].toLowerCase(),
    role: f.person.jobTitle(),
    company: f.company.name(),
    city: f.location.city(),
    text: "",
  };
});

export const lines = [
  "can you check the copy on the pricing page before Friday?",
  "the invoices look right now, thanks for the quick fix.",
  "I'll run the release checklist after lunch.",
];

// ── Tooltip: 600 ms open delay, instant when moving to a neighbour within 300 ms ──
// ponytail: remove when https://github.com/forinda/clarusjs/issues/1255 lands
// ponytail: the parts open every tooltip after the same delay; no "warm" skip-delay between neighbours (upstream gap).
export const tools = [
  { id: "bold", label: "Bold", keys: "⌘B" },
  { id: "italic", label: "Italic", keys: "⌘I" },
  { id: "link", label: "Insert link", keys: "⌘K" },
  { id: "list", label: "Bulleted list", keys: "⌘⇧8" },
  { id: "image", label: "Add image", keys: "" },
  { id: "undo", label: "Undo", keys: "⌘Z" },
];

export const rows = fakeList(331, 1, (f) =>
  f.number.int({ min: 1200, max: 9800 }),
)[0];

export const doc =
  "Launch checklist: confirm the pricing page copy, schedule the announcement email for Tuesday 09:00, and brief support on the new plan limits before the release goes out.";

// ── Dialog: edit profile ──────────────────────────────────────────────
export const me = fake(300, (f) => {
  const first = f.person.firstName(),
    last = f.person.lastName();
  return {
    name: `${first} ${last}`,
    email: f.internet.email({ firstName: first, lastName: last }).toLowerCase(),
    bio: f.person.jobTitle(),
  };
});

// ── AlertDialog: discard unsaved changes ─────────────────────────────
export const draftStart = fake(
  303,
  (f) =>
    `${f.commerce.productName()} now syncs across devices. We fixed a crash when exporting large reports, and invoices show the customer's tax ID.`,
);

// ── Drawer: order details side sheet ─────────────────────────────────
export const orders = fakeList(304, 5, (f) => ({
  id: `#${f.number.int({ min: 1000, max: 9999 })}`,
  customer: `${f.person.firstName()} ${f.person.lastName()}`,
  email: f.internet.email().toLowerCase(),
  item: f.commerce.productName(),
  total: f.commerce.price({ min: 20, max: 900, symbol: "$" }),
  status: f.helpers.arrayElement(["Paid", "Pending", "Refunded"]),
  date: f.date
    .recent({ days: 14, refDate: "2026-12-09" })
    .toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  city: f.location.city(),
}));

// ── Drawer: mobile filter bottom sheet ───────────────────────────────
export const products = fakeList(305, 6, (f, i) => ({
  name: f.commerce.productName().split(" ").slice(-2).join(" "),
  price: f.number.int({ min: 18, max: 140 }),
  size: f.helpers.arrayElement(["S", "M", "L"]),
  img: pic(`prim-shop-${i}`, 240, 240),
}));
