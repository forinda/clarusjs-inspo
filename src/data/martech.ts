// Demo data for the martech gallery section (src/components): the copy, lists and numbers its variants show.

export const products = [
  { name: "Guji natural", price: "$18", seed: "mt-bean-1" },
  { name: "House espresso", price: "$15", seed: "mt-bean-2" },
  { name: "Decaf Colombia", price: "$16", seed: "mt-bean-3" },
];

export const campaigns = [
  {
    name: "Guji harvest launch",
    status: "Scheduled",
    date: "Dec 12, 09:00",
    sent: 0,
    list: 48210,
    open: 0,
    click: 0,
  },
  {
    name: "Holiday gift guide",
    status: "Sending",
    date: "Today",
    sent: 31200,
    list: 52890,
    open: 0.38,
    click: 0.061,
  },
  {
    name: "November roundup",
    status: "Sent",
    date: "Nov 28",
    sent: 47810,
    list: 47810,
    open: 0.442,
    click: 0.083,
  },
  {
    name: "Black Friday: 20% off beans",
    status: "Sent",
    date: "Nov 24",
    sent: 50122,
    list: 50122,
    open: 0.517,
    click: 0.124,
  },
  {
    name: "Brew guide: pour-over",
    status: "Sent",
    date: "Nov 14",
    sent: 46980,
    list: 46980,
    open: 0.395,
    click: 0.047,
  },
  {
    name: "Win back: 90 days quiet",
    status: "Failed",
    date: "Nov 10",
    sent: 0,
    list: 6230,
    open: 0,
    click: 0,
  },
  {
    name: "Subscription price update",
    status: "Draft",
    date: "Edited 2h ago",
    sent: 0,
    list: 8120,
    open: 0,
    click: 0,
  },
  {
    name: "Cafe opening: Harbor St",
    status: "Draft",
    date: "Edited yesterday",
    sent: 0,
    list: 12450,
    open: 0,
    click: 0,
  },
];

export const statuses = [
  "All",
  "Draft",
  "Scheduled",
  "Sending",
  "Sent",
  "Failed",
];

export const networks = [
  { id: "chirp", name: "Chirp", limit: 280, handle: "@fernhill" },
  {
    id: "linkfolio",
    name: "Linkfolio",
    limit: 3000,
    handle: "Fernhill Coffee",
  },
  {
    id: "snapgram",
    name: "Snapgram",
    limit: 2200,
    handle: "fernhill.coffee",
  },
];

export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const slots = ["08:00", "09:30", "12:15", "17:45", "20:00"];

export const best = ["Tue 09:30", "Thu 12:15", "Sat 09:30"];

export const queued: Record<string, string> = {
  "Mon 12:15": "Brew tip",
  "Wed 17:45": "Cafe photo",
  "Fri 08:00": "Weekend hours",
};

export const ads = [
  {
    id: "a1",
    name: "Guji launch · search",
    channel: "Search",
    budget: 1200,
    spent: 742.3,
    impr: 48200,
    clicks: 1630,
    value: 3120,
  },
  {
    id: "a2",
    name: "Gift guide · display",
    channel: "Display",
    budget: 900,
    spent: 968.4,
    impr: 212000,
    clicks: 1410,
    value: 1490,
  },
  {
    id: "a3",
    name: "Retargeting · cart",
    channel: "Social",
    budget: 600,
    spent: 351.8,
    impr: 39800,
    clicks: 920,
    value: 2860,
  },
  {
    id: "a4",
    name: "Brand · video",
    channel: "Video",
    budget: 1500,
    spent: 806.1,
    impr: 158400,
    clicks: 610,
    value: 720,
  },
  {
    id: "a5",
    name: "Subscription · search",
    channel: "Search",
    budget: 800,
    spent: 412.9,
    impr: 21900,
    clicks: 880,
    value: 2240,
  },
];

// Day 18 of 31: the spend you'd expect if pacing evenly.
export const paceDay = 18 / 31;

// ponytail: each value carries a fixed share of contacts and rules are treated as independent. Real tools query the store.
export const base = 48210;

export const fields: Record<
  string,
  { label: string; op: string; values: [string, number][] }
> = {
  country: {
    label: "Country",
    op: "is",
    values: [
      ["United States", 0.46],
      ["Canada", 0.14],
      ["United Kingdom", 0.12],
      ["Antarctica", 0],
    ],
  },
  plan: {
    label: "Subscription",
    op: "is",
    values: [
      ["Active", 0.31],
      ["Paused", 0.07],
      ["None", 0.62],
    ],
  },
  purchase: {
    label: "Last purchase",
    op: "within",
    values: [
      ["30 days", 0.22],
      ["90 days", 0.41],
      ["1 year", 0.68],
    ],
  },
  opened: {
    label: "Opened an email",
    op: "in the last",
    values: [
      ["7 days", 0.29],
      ["30 days", 0.52],
      ["90 days", 0.7],
    ],
  },
  spend: {
    label: "Lifetime spend",
    op: "over",
    values: [
      ["$50", 0.48],
      ["$150", 0.21],
      ["$500", 0.04],
    ],
  },
};

export const metrics = [
  {
    id: "open",
    label: "Open rate",
    a: 0.412,
    b: 0.468,
    conf: 99,
    fmt: "pct",
  },
  {
    id: "click",
    label: "Click rate",
    a: 0.061,
    b: 0.067,
    conf: 82,
    fmt: "pct",
  },
  {
    id: "rev",
    label: "Revenue / recipient",
    a: 0.84,
    b: 1.12,
    conf: 96,
    fmt: "money",
  },
];

export const utmFields = [
  { k: "source", label: "Source", hint: "newsletter, chirp", req: true },
  { k: "medium", label: "Medium", hint: "email, social, cpc", req: true },
  { k: "campaign", label: "Campaign", hint: "guji_launch", req: true },
  { k: "term", label: "Term", hint: "paid keywords", req: false },
  { k: "content", label: "Content", hint: "which link", req: false },
];

export const recentLinks = [
  { c: "holiday_gifts", s: "chirp / social", clicks: 1284 },
  { c: "bf_20off", s: "newsletter / email", clicks: 6020 },
  { c: "pour_over_guide", s: "linkfolio / social", clicks: 412 },
];

export const keywords = [
  {
    kw: "ethiopian guji coffee",
    pos: 3,
    prev: 7,
    vol: 2900,
    url: "/guji",
    kd: 34,
  },
  {
    kw: "coffee subscription",
    pos: 11,
    prev: 9,
    vol: 22100,
    url: "/subscribe",
    kd: 71,
  },
  {
    kw: "pour over ratio",
    pos: 2,
    prev: 2,
    vol: 8100,
    url: "/guides/pour-over",
    kd: 22,
  },
  {
    kw: "best decaf beans",
    pos: 6,
    prev: 14,
    vol: 5400,
    url: "/decaf",
    kd: 41,
  },
  {
    kw: "light roast espresso",
    pos: 18,
    prev: 12,
    vol: 1900,
    url: "/espresso",
    kd: 38,
  },
  {
    kw: "coffee gift box",
    pos: 9,
    prev: 21,
    vol: 12100,
    url: "/gifts",
    kd: 55,
  },
  {
    kw: "fresh roasted coffee near me",
    pos: 24,
    prev: 19,
    vol: 33100,
    url: "/cafes",
    kd: 63,
  },
  {
    kw: "how to store coffee beans",
    pos: 4,
    prev: 5,
    vol: 6600,
    url: "/guides/storage",
    kd: 19,
  },
];
