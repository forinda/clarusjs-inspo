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

// ---- profile-more.tscl ----

// contrib: a year of daily contribution counts (53 weeks x 7 days), seeded per year
export const years = [2026, 2025, 2024];
export const contribs = (year: number) =>
  fake(5300 + year, (f) =>
    Array.from({ length: 53 * 7 }, (_, i) =>
      f.number.float() < (i % 7 === 0 || i % 7 === 6 ? 0.55 : 0.2)
        ? 0
        : f.number.int({ min: 1, max: year === 2026 ? 14 : 9 }),
    ),
  );
export const pinned = [
  {
    name: "tokens-kit",
    about: "Design tokens to CSS, Swift and Kotlin.",
    lang: "TypeScript",
    stars: 1240,
  },
  {
    name: "grid-lab",
    about: "Container-query layouts you can paste.",
    lang: "CSS",
    stars: 386,
  },
  {
    name: "type-scale",
    about: "Fluid type ramps from one ratio.",
    lang: "TypeScript",
    stars: 912,
  },
  {
    name: "icon-sprite",
    about: "SVG sprites with tree-shaking.",
    lang: "JavaScript",
    stars: 158,
  },
];

// stats (learning app): streak, XP and a week of XP
export const learner = { streak: 412, xp: 86420, league: "Sapphire", top3: 18 };
export const weekXp = [
  { d: "Mon", you: 120, friend: 90 },
  { d: "Tue", you: 80, friend: 140 },
  { d: "Wed", you: 210, friend: 60 },
  { d: "Thu", you: 40, friend: 120 },
  { d: "Fri", you: 160, friend: 150 },
  { d: "Sat", you: 260, friend: 30 },
  { d: "Sun", you: 90, friend: 110 },
];
export const friends = fakeList(5310, 6, (f, i) => ({
  name: f.person.firstName() + " " + f.person.lastName(),
  xp: f.number.int({ min: 4000, max: 140000 }),
  following: i % 2 === 0,
}));

// sidebar (course platform)
export const courses = [
  { kind: "Skill path", title: "Design tokens in practice", pct: 72 },
  { kind: "Course", title: "Typography for interfaces", pct: 100 },
  { kind: "Career path", title: "Frontend for designers", pct: 18 },
];
export const certs = [
  { title: "Typography for interfaces", date: "Oct 2026" },
  { title: "Accessible colour", date: "Jun 2026" },
];

// fields: record-style profile properties
export const fields = [
  { key: "Role", value: "Design lead", icon: "lucide:briefcase" },
  { key: "Team", value: "Platform", icon: "lucide:users" },
  { key: "Email", value: "mara@northwind.test", icon: "lucide:at-sign" },
  { key: "Timezone", value: "Europe/Lisbon", icon: "lucide:globe" },
  { key: "Started", value: "Mar 3, 2023", icon: "lucide:calendar" },
];

// settings: account rows and signed-in devices
export const devices = [
  {
    name: "Firefox on Linux",
    where: "Lisbon, PT",
    when: "Active now",
    current: true,
  },
  {
    name: "Safari on iPhone",
    where: "Porto, PT",
    when: "2 hours ago",
    current: false,
  },
  {
    name: "Chrome on Windows",
    where: "Madrid, ES",
    when: "Dec 9",
    current: false,
  },
];

// employee (HR "me" page)
export const employee = {
  role: "Senior product designer",
  dept: "Design",
  manager: "Ines Duarte",
  office: "Lisbon HQ",
  address: "Rua das Flores 12, Lisbon",
  start: "Mar 3, 2023",
  tz: "WET (UTC+0)",
  // ponytail: fixed local time so server and browser renders match; a live clock needs a timer
  local: "10:42",
};
export const deptMates = fakeList(
  5320,
  5,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
export const timeOff = [
  { kind: "Vacation", left: 14, total: 25 },
  { kind: "Sick leave", left: 9, total: 10 },
  { kind: "Learning days", left: 2, total: 5 },
];

// vcard
export const contact = [
  { label: "Email", value: "mara@northwind.test", icon: "lucide:mail" },
  { label: "Phone", value: "+351 912 345 678", icon: "lucide:phone" },
  { label: "Website", value: "mara.design", icon: "lucide:link" },
  {
    label: "Office",
    value: "Rua das Flores 12, Lisbon",
    icon: "lucide:map-pin",
  },
];

// badges: achievements, locked until earned
export const badges = [
  {
    name: "First post",
    icon: "lucide:pen-line",
    got: "Jan 2024",
    need: "",
    pct: 100,
  },
  {
    name: "Helpful",
    icon: "lucide:heart-handshake",
    got: "Apr 2024",
    need: "",
    pct: 100,
  },
  {
    name: "Streak 100",
    icon: "lucide:flame",
    got: "Aug 2025",
    need: "",
    pct: 100,
  },
  {
    name: "Curator",
    icon: "lucide:bookmark",
    got: "Oct 2025",
    need: "",
    pct: 100,
  },
  {
    name: "Mentor",
    icon: "lucide:graduation-cap",
    got: "",
    need: "Answer 50 questions (32 so far)",
    pct: 64,
  },
  {
    name: "Night owl",
    icon: "lucide:moon",
    got: "",
    need: "Post 10 times after midnight (7 so far)",
    pct: 70,
  },
  {
    name: "Globetrotter",
    icon: "lucide:plane",
    got: "",
    need: "Join 5 regional groups (1 so far)",
    pct: 20,
  },
  {
    name: "Legend",
    icon: "lucide:crown",
    got: "",
    need: "Reach 10,000 karma (4,180 so far)",
    pct: 42,
  },
];

// complete: profile completeness checklist
export const steps = [
  { t: "Add a profile photo", pts: 20, done: true },
  { t: "Write a headline", pts: 15, done: true },
  { t: "Add your current role", pts: 20, done: false },
  { t: "List three skills", pts: 15, done: false },
  { t: "Add your location", pts: 10, done: true },
  { t: "Link a portfolio", pts: 20, done: false },
];

// links: link-in-bio
export const links = [
  {
    t: "Latest essay: Tokens that scale",
    icon: "lucide:file-text",
    clicks: 1204,
  },
  { t: "Type workshop, Jan 14", icon: "lucide:calendar", clicks: 486 },
  { t: "Shop prints", icon: "lucide:shopping-bag", clicks: 932 },
  { t: "Newsletter", icon: "lucide:mail", clicks: 2211 },
];

// reviews: marketplace host profile
export const host = {
  reviews: 214,
  rating: 4.92,
  years: 6,
  rate: "100%",
  reply: "within an hour",
};
export const reviews = fakeList(5330, 6, (f, i) => ({
  name: f.person.firstName(),
  from: f.location.city(),
  stars: [5, 5, 4, 5, 3, 5][i],
  when: [
    "November 2026",
    "October 2026",
    "October 2026",
    "September 2026",
    "August 2026",
    "July 2026",
  ][i],
  text: [
    "Spotless flat and Mara left a hand-drawn map of the neighbourhood. Would stay again.",
    "Quick replies, easy check-in, great coffee nearby.",
    "Lovely place. The street gets loud on Friday nights.",
    "Exactly like the photos. The balcony at sunset is the best part.",
    "Good location but the stairs are steep with luggage.",
    "Thoughtful host. Every detail was considered.",
  ][i],
}));

// switcher: accounts on this device
export const accounts = [
  { name: "Mara Lopes", mail: "mara@northwind.test", kind: "Work", unread: 3 },
  {
    name: "Mara Lopes",
    mail: "mara.lopes@inbox.test",
    kind: "Personal",
    unread: 0,
  },
  {
    name: "Studio Lopes",
    mail: "hello@studiolopes.test",
    kind: "Business",
    unread: 12,
  },
];

// privacy: fields with who can see them
export const audiences = ["Everyone", "Connections", "Only me"];
export const privFields = [
  { key: "Email", value: "mara@northwind.test", who: "Only me" },
  { key: "Phone", value: "+351 912 345 678", who: "Only me" },
  { key: "Location", value: "Lisbon, Portugal", who: "Everyone" },
  { key: "Birthday", value: "April 12", who: "Connections" },
  { key: "Employer", value: "Northwind Health", who: "Everyone" },
];
