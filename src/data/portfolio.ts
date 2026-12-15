// Demo data for the portfolio gallery section (src/components): the copy, lists and numbers its variants show.

import { fakeList } from "~/lib/fake.ts";

export const projects = [
  {
    name: "Lumen",
    client: "Northwind",
    cat: "Brand",
    tags: ["Identity", "Packaging"],
    year: "2026",
    summary:
      "A warmer identity and packaging system for a family-run lighting brand going national.",
  },
  {
    name: "Harbor",
    client: "Globex",
    cat: "Product",
    tags: ["Mobile app", "UX research"],
    year: "2026",
    summary:
      "A booking app that cut the steps from search to confirmed visit from nine to four.",
  },
  {
    name: "Fieldnote",
    client: "Initech",
    cat: "Web",
    tags: ["Website", "CMS"],
    year: "2025",
    summary:
      "A content-first website the in-house team now updates daily without a developer.",
  },
  {
    name: "Orbit",
    client: "Umbrella",
    cat: "Brand",
    tags: ["Naming", "Identity"],
    year: "2025",
    summary:
      "Name, logo and voice for a new service line, launched across twelve offices.",
  },
  {
    name: "Pulse",
    client: "Hooli",
    cat: "Product",
    tags: ["Design system", "Web app"],
    year: "2024",
    summary:
      "One component library shared by four product teams and two marketing sites.",
  },
  {
    name: "Kindred",
    client: "Stark",
    cat: "Web",
    tags: ["Website", "Online booking"],
    year: "2024",
    summary:
      "A calm, accessible clinic website with online booking that patients actually finish.",
  },
];

// masonry: mixed heights (photo height for a 600px-wide tile)
export const heights = [800, 900, 500, 750, 620, 860];

// filter
export const cats = ["All", "Brand", "Web", "Product"];

// numbered: one headline number per project
export const stat: Record<string, [string, string]> = {
  Lumen: ["12", "retail partners at launch"],
  Harbor: ["9 → 4", "steps to book"],
  Fieldnote: ["0", "developer tickets a month"],
  Orbit: ["12", "offices launched"],
  Pulse: ["4", "teams on one library"],
  Kindred: ["81%", "bookings finished"],
};

// filmstrip + industry: a feeling and an industry per project
export const feeling: Record<string, string> = {
  Lumen: "Warm",
  Harbor: "Calm",
  Fieldnote: "Editorial",
  Orbit: "Confident",
  Pulse: "Systematic",
  Kindred: "Gentle",
};
export const industryOf: Record<string, string> = {
  Lumen: "Retail",
  Harbor: "Travel",
  Fieldnote: "Media",
  Orbit: "Health",
  Pulse: "Software",
  Kindred: "Health",
};
export const industryList = ["Retail", "Travel", "Media", "Health", "Software"];

// canvas: where each project sits on the pannable board (px on a 1600×1100 plane), plus two notes
export const plane = { w: 1600, h: 1100 };
export const spots = [
  { x: 560, y: 380, w: 420 },
  { x: 160, y: 140, w: 300 },
  { x: 1060, y: 120, w: 340 },
  { x: 1120, y: 560, w: 300 },
  { x: 180, y: 640, w: 320 },
  { x: 620, y: 800, w: 260 },
];
export const notes = [
  {
    x: 640,
    y: 150,
    t: "Studio Kade",
    d: "Brand and product design for teams who ship. Drag around; everything here is real work.",
  },
  {
    x: 1000,
    y: 900,
    t: "Say hello",
    d: "hello@kade.studio · booking projects from April",
  },
];

// case-study: one project told in full
export const study = {
  project: "Harbor",
  client: "Globex",
  brief:
    "Globex's booking app lost most people between search and payment. They asked for fewer steps, not a new brand.",
  approach:
    "Twelve interviews, a tap-by-tap audit, then three prototypes tested with real customers before a line of code.",
  meta: [
    ["Role", "Research, UX, UI"],
    ["Timeline", "14 weeks, 2025"],
    ["Team", "2 designers, 1 researcher"],
    ["Platform", "iOS and Android"],
  ],
  outcomes: [
    ["9 → 4", "steps from search to booked"],
    ["+38%", "completed bookings"],
    ["4.7", "app store rating, up from 3.9"],
  ],
};

// freelancer: the person behind the work
export const me = {
  name: "Noor Haddad",
  role: "Independent product designer",
  city: "Lisbon",
  available: "from March",
  email: "noor@haddad.studio",
  bio: "Ten years designing booking flows, dashboards and design systems for teams of five to five hundred.",
};

// table: the full archive, sortable
const disciplines = ["Brand", "Web", "Product", "Motion"];
export const archive = fakeList(8821, 10, (f, i) => ({
  year: 2026 - Math.floor(i / 2) - (i % 3 === 0 ? 1 : 0),
  project: f.word.noun().replace(/^./, (c) => c.toUpperCase()),
  client: f.company.name().split(/[ ,-]/)[0],
  discipline: disciplines[i % disciplines.length],
  weeks: f.number.int({ min: 3, max: 24 }),
}));

// awards
export const awards = [
  {
    year: "2026",
    award: "Site of the Day",
    body: "Webby Lane",
    project: "Fieldnote",
  },
  {
    year: "2026",
    award: "Best Identity, Gold",
    body: "Brand Craft Awards",
    project: "Lumen",
  },
  {
    year: "2025",
    award: "Honourable Mention",
    body: "Interface Annual",
    project: "Harbor",
  },
  {
    year: "2025",
    award: "Shortlist, Systems",
    body: "Type & Form",
    project: "Pulse",
  },
  {
    year: "2024",
    award: "Best Health Website",
    body: "Care Digital",
    project: "Kindred",
  },
];

// process: how a project runs, with a picture per step
export const steps = [
  {
    name: "Listen",
    weeks: "Weeks 1–2",
    text: "Interviews with the client's team and customers, and an audit of what exists today.",
  },
  {
    name: "Sketch",
    weeks: "Weeks 3–5",
    text: "Three rough directions on paper and in clickable prototypes, tested with real people.",
  },
  {
    name: "Make",
    weeks: "Weeks 6–11",
    text: "One direction, designed in full and built alongside the client's developers.",
  },
  {
    name: "Launch",
    weeks: "Week 12",
    text: "Release, measure, and a handover document the team actually uses.",
  },
];
