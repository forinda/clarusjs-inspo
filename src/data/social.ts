// Demo data for the social gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

export const people = fakeList(5401, 12, (f, i) => {
  const first = f.person.firstName();
  const last = f.person.lastName();
  return {
    name: first + " " + last,
    handle: "@" + (first + last.slice(0, 2)).toLowerCase(),
    role: f.person.jobTitle(),
    followers: f.number.int({ min: 300, max: 90000 }),
    seed: `so-${i}`,
  };
});

export const shots = [0, 1, 2].map((i) => ({
  src: pic(`so-post-${i}`, 1200, 900),
  thumb: pic(`so-post-${i}`, 600, 450),
  alt: [
    "Harbour at first light",
    "Fish market stalls",
    "Ferry crossing in fog",
  ][i],
}));

export const comments = [
  {
    p: people[1],
    text: "That second photo is unreal. What time did you get there?",
    likes: 42,
    ago: "2h",
    replies: 4,
  },
  {
    p: people[2],
    text: "Saving this for my trip in March.",
    likes: 9,
    ago: "1h",
    replies: 0,
  },
];

export const replyList = [
  { p: people[0], text: "Just after six. The boats come in around seven." },
  { p: people[3], text: "Six?! Respect." },
  { p: people[4], text: "Go on a weekday, the weekend crowd is wild." },
  { p: people[1], text: "Noted, thank you both." },
];

export const bells = [
  { id: "all", label: "All", note: "Every upload and live" },
  {
    id: "personal",
    label: "Personalised",
    note: "Highlights we think you'll like",
  },
  { id: "none", label: "None", note: "No notifications" },
] as const;

export const subs = 248310;

export const panelTitle: Record<string, string> = {
  root: "Settings",
  account: "Account",
  privacy: "Privacy",
  blocked: "Blocked accounts",
  notifs: "Notifications",
  language: "Language",
};

export const langs = ["English", "Español", "Français", "Deutsch", "Português"];
