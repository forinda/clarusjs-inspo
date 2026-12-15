// Demo data for the profile gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

export const me = fake(5201, (f) => ({
  first: f.person.firstName("female"),
  last: f.person.lastName(),
  city: f.location.city(),
}));

export const handle = "@" + (me.first + me.last.slice(0, 1)).toLowerCase();

// social
export const tabs = ["Posts", "Replies", "Media", "Likes"];

export const followers = 12840;

export const posts = fakeList(5202, 6, (f, i) => ({
  img: pic(`profile-post-${i}`, 500, 500),
  likes: f.number.int({ min: 40, max: 2400 }),
}));

// portfolio
export const skills = [
  "Product design",
  "Design systems",
  "Prototyping",
  "User research",
  "Workshops",
  "Accessibility",
];

export const jobs = [
  {
    role: "Lead product designer",
    co: "Northwind Health",
    when: "2023 – now",
    note: "Patient booking and records; grew the design team from 2 to 7.",
  },
  {
    role: "Senior designer",
    co: "Globex Freight",
    when: "2020 – 2023",
    note: "Shipper dashboard and a 60-component design system.",
  },
  {
    role: "Designer",
    co: "Initech Studio",
    when: "2017 – 2020",
    note: "Marketing sites and onboarding for early-stage clients.",
  },
];

export const work = [0, 1, 2].map((i) => ({
  img: pic(`profile-work-${i}`, 640, 420),
  title: ["Clinic booking app", "Freight dashboard", "Design system docs"][i],
}));

export const taken = ["admin", "acme", "support", "design"];

// team
export const teamNames = ["All", "Design", "Engineering", "Sales"];

export const tiers = [
  { name: "Reader", price: 3, perks: "Early posts, monthly notes" },
  { name: "Studio", price: 8, perks: "Process videos, source files" },
  { name: "Patron", price: 20, perks: "Quarterly print, 1:1 critique" },
];

export const cPosts = [0, 1, 2].map((i) => ({
  img: pic(`creator-${i}`, 600, 400),
  title: [
    "Rooftops of the old quarter",
    "Ink study: tram depot",
    "Night market in five lines",
  ][i],
  locked: i === 1,
  ago: `${i * 3 + 2}d`,
}));

// activity
export const kinds = ["All", "Comments", "Commits", "Reviews"];

export const acts = fakeList(5206, 9, (f, i) => {
  const k = kinds[1 + (i % 3)];
  return {
    day: i < 3 ? "Today" : i < 6 ? "Yesterday" : "Mon, Dec 7",
    kind: k,
    what:
      k === "Comments"
        ? "commented on"
        : k === "Commits"
          ? "pushed 3 commits to"
          : f.helpers.arrayElement(["approved", "requested changes on"]),
    target: f.helpers.arrayElement([
      "Checkout redesign",
      "Design tokens v2",
      "Onboarding emails",
      "Search filters",
      "Billing settings",
    ]),
    detail:
      k === "Comments"
        ? f.helpers.arrayElement([
            "Can we keep the summary visible while the form scrolls?",
            "Love the empty state. Maybe one line shorter?",
            "This fixes the jump on mobile, nice.",
            "Should sale prices also show the percentage?",
          ])
        : "",
    time:
      i < 3
        ? `${(i + 1) * 17}m ago`
        : i < 6
          ? `${10 + i}:${10 + i * 7}`
          : `${9 + i}:0${i}`,
  };
});
