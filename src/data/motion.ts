// Demo data for the motion gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

// cart
export const items = fakeList(5301, 3, (f, i) => ({
  name: f.commerce.productAdjective() + " " + ["mug", "tote", "cap"][i],
  price: f.number.int({ min: 18, max: 64 }),
  img: pic(`motion-cart-${i}`, 400, 400),
}));

// copy
export const copyRows = [
  {
    id: "key",
    label: "API key",
    value: "sk_demo_51Hx…9fQ2",
    full: "sk_demo_51Hx7Qa2Lm3Np8Rt9fQ2",
  },
  {
    id: "link",
    label: "Share link",
    value: "acme.app/s/7Kq2xR",
    full: "https://acme.app/s/7Kq2xR",
  },
  {
    id: "cmd",
    label: "Install",
    value: "npm i @acme/sdk",
    full: "npm i @acme/sdk",
  },
];

export const switchLabels = [
  "Email digests",
  "Push notifications",
  "Weekly report",
];

// undo
export const files = [
  { name: "Q4 roadmap.pdf", size: "2.4 MB" },
  { name: "Brand guidelines.fig", size: "18 MB" },
  { name: "Interview notes.md", size: "12 KB" },
  { name: "Launch checklist.xlsx", size: "86 KB" },
];

// refresh
export const feed = fakeList(5302, 8, (f, i) => ({
  who: f.person.firstName() + " " + f.person.lastName().slice(0, 1) + ".",
  text: [
    "Shipped the new onboarding flow.",
    "Who has the slides from Friday?",
    "Coffee machine is fixed!",
    "Design review moved to 3pm.",
    "Welcome Priya to the team.",
    "Release notes are up.",
    "Lunch order closes at noon.",
    "New icons landed in the kit.",
  ][i],
}));
