// Demo data for the motion gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";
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

// vote
export const posts = fakeList(5303, 3, (f, i) => ({
  title: [
    "Show us your desk setup for 2027",
    "We cut our build times in half with one cache flag",
    "What's the smallest feature that made users happiest?",
  ][i],
  by: f.internet.username().toLowerCase(),
  score: [412, 128, 57][i],
}));

// reactions: the emoji set is drawn as icons
export const reactionSet = [
  { id: "thumbs-up", label: "Thumbs up" },
  { id: "heart", label: "Heart" },
  { id: "laugh", label: "Laugh" },
  { id: "party-popper", label: "Celebrate" },
  { id: "eye", label: "Looking" },
  { id: "flame", label: "Fire" },
];
export const reactionMsg = fake(5304, (f) => ({
  who: f.person.firstName() + " " + f.person.lastName(),
  text: "The new onboarding flow is live for everyone. Thanks all for the late nights!",
  start: { "thumbs-up": 4, heart: 2 } as Record<string, number>,
}));

// rating
export const ratingLabels = ["Awful", "Poor", "Okay", "Good", "Great"];

// stepper
export const menu = [
  { name: "Spicy miso ramen", price: 14.5 },
  { name: "Crispy chicken bao", price: 9 },
  { name: "Matcha soft serve", price: 5.5 },
].map((m, i) => ({ ...m, img: pic(`motion-menu-${i}`, 200, 200) }));

// pin: the demo code is shown on screen
export const pinCode = "2580";
export const pinKeys = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "",
  "0",
  "del",
];

// download
export const app = {
  name: "Tidewater",
  line: "Tide tables and swell alerts",
  size: "48 MB",
};

// reorder
export const agenda = [
  "Welcome and goals",
  "Design review",
  "Roadmap Q1",
  "Hiring update",
  "Open questions",
];

// complete
export const tasks = [
  "Reply to Globex about the contract",
  "Book the venue for the offsite",
  "Review Priya's onboarding doc",
  "Renew the domain",
];

// fab
export const fabActions = [
  { id: "note", label: "Note" },
  { id: "task", label: "Task" },
  { id: "event", label: "Event" },
  { id: "photo", label: "Photo" },
];

// bell: notifications that arrive, in turn
export const incoming = fakeList(5306, 4, (f, i) => ({
  who: f.person.firstName(),
  what: [
    "commented on Spring campaign brief",
    "assigned you Invoice follow-ups",
    "mentioned you in #design",
    "approved your time off",
  ][i],
}));
