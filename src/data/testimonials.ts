// Demo data for the testimonials gallery section (src/components): the copy, lists and numbers its variants show.

export const quotes = [
  {
    text: "We cut our weekly metrics meeting from an hour to ten minutes.",
    name: "Maya Chen",
    role: "Head of Product, Northwind",
    source: "via G2",
  },
  {
    text: "The first analytics tool our designers open without being asked.",
    name: "Tomás Rivera",
    role: "Design Lead, Globex",
    source: "via X",
  },
  {
    text: "Funnels showed us a checkout bug worth $40k a month in a single afternoon.",
    name: "Aisha Bello",
    role: "Growth, Initech",
    source: "via G2",
  },
  {
    text: "Setup took one deploy. By lunch the whole team had dashboards.",
    name: "Jonas Weber",
    role: "CTO, Umbrella",
    source: "via LinkedIn",
  },
  {
    text: "Retention cohorts used to be a quarterly project for our data team. Now anyone on the product side builds one in a couple of minutes, and we actually look at them every week.",
    name: "Priya Nair",
    role: "PM, Hooli",
    source: "via Capterra",
  },
  {
    text: "Finally, one source of truth for marketing and product.",
    name: "Sam Okafor",
    role: "VP Marketing, Stark",
    source: "via X",
  },
  {
    text: "Support answered in minutes, every time. Rare for a tool this size.",
    name: "Lena Novak",
    role: "Ops Lead, Northwind",
    source: "via G2",
  },
  {
    text: "We replaced three tools and a pile of spreadsheets. Our board deck now builds itself from saved reports.",
    name: "Diego Alvarez",
    role: "Founder, Globex",
    source: "via LinkedIn",
  },
];

// ---- the variants in testimonial-more.tscl ----

// video: customer stories as short videos (poster, length, the line they say)
export const videos = [
  {
    id: "v1",
    name: "Maya Chen",
    role: "Head of Product, Northwind",
    length: "1:42",
    seed: "story-office",
    quote: "We cut our weekly metrics meeting from an hour to ten minutes.",
    caption:
      "Every Monday we used to rebuild the same charts. Now the dashboard is open before the meeting starts.",
  },
  {
    id: "v2",
    name: "Jonas Weber",
    role: "CTO, Umbrella",
    length: "2:05",
    seed: "story-desk",
    quote: "Setup took one deploy.",
    caption:
      "One snippet, one deploy, and by lunch every team had its own dashboards.",
  },
  {
    id: "v3",
    name: "Aisha Bello",
    role: "Growth, Initech",
    length: "0:58",
    seed: "story-team",
    quote: "A $40k a month checkout bug, found in an afternoon.",
    caption:
      "The funnel dropped at the address step for one browser. We'd never have looked there.",
  },
];

// wall: posts from where people said it
export const sources = ["All", "X", "LinkedIn", "G2", "Email"] as const;
export const posts = [
  {
    id: 1,
    src: "X",
    who: "Tomás Rivera",
    handle: "@tomasdraws",
    date: "Nov 28",
    text: "The first analytics tool our designers open without being asked. That's the review.",
  },
  {
    id: 2,
    src: "LinkedIn",
    who: "Diego Alvarez",
    handle: "Founder, Globex",
    date: "Nov 21",
    text: "We replaced three tools and a pile of spreadsheets. The board deck now builds itself from saved reports.",
  },
  {
    id: 3,
    src: "G2",
    who: "Lena Novak",
    handle: "Ops Lead, Northwind",
    date: "Nov 19",
    text: "Support answered in minutes, every time. Rare for a tool this size.",
  },
  {
    id: 4,
    src: "Email",
    who: "Priya Nair",
    handle: "PM, Hooli",
    date: "Nov 14",
    text: "Just wanted to say: the cohort builder saved my quarter. Thank you.",
  },
  {
    id: 5,
    src: "X",
    who: "Sam Okafor",
    handle: "@samokafor",
    date: "Nov 9",
    text: "Marketing and product finally argue about the same numbers. Progress.",
  },
  {
    id: 6,
    src: "G2",
    who: "Maya Chen",
    handle: "Head of Product, Northwind",
    date: "Nov 2",
    text: "Ten-minute metrics meetings. I didn't think that was possible.",
  },
  {
    id: 7,
    src: "LinkedIn",
    who: "Jonas Weber",
    handle: "CTO, Umbrella",
    date: "Oct 30",
    text: "One deploy. Dashboards by lunch. Engineering never got a ticket about it.",
  },
  {
    id: 8,
    src: "Email",
    who: "Aisha Bello",
    handle: "Growth, Initech",
    date: "Oct 24",
    text: "Found a checkout bug worth $40k a month in a single afternoon. Sending the team cake.",
  },
];

// rating: a reviews summary you can filter by stars and sort
export const reviews = [
  {
    id: 1,
    stars: 5,
    title: "Dashboards the whole team reads",
    body: "We moved every weekly report here. Setup took a morning.",
    who: "Maya C.",
    role: "Product",
    date: "Dec 12",
    day: 346,
    helpful: 41,
  },
  {
    id: 2,
    stars: 4,
    title: "Great funnels, exports could be faster",
    body: "Funnels and cohorts are excellent. Large CSV exports take a minute.",
    who: "Jonas W.",
    role: "Engineering",
    date: "Dec 8",
    day: 342,
    helpful: 18,
  },
  {
    id: 3,
    stars: 5,
    title: "Paid for itself in a week",
    body: "Found a checkout drop we'd missed for months.",
    who: "Aisha B.",
    role: "Growth",
    date: "Nov 30",
    day: 334,
    helpful: 63,
  },
  {
    id: 4,
    stars: 3,
    title: "Powerful, takes learning",
    body: "The query builder does everything, but new teammates need a tour.",
    who: "Lena N.",
    role: "Operations",
    date: "Nov 22",
    day: 326,
    helpful: 9,
  },
  {
    id: 5,
    stars: 5,
    title: "Support is the best part",
    body: "Answers in minutes, from people who know the product.",
    who: "Sam O.",
    role: "Marketing",
    date: "Nov 15",
    day: 319,
    helpful: 27,
  },
  {
    id: 6,
    stars: 4,
    title: "Replaced our BI tool",
    body: "Missing a few chart types, otherwise a clear upgrade.",
    who: "Diego A.",
    role: "Founder",
    date: "Nov 3",
    day: 307,
    helpful: 12,
  },
];
// share of all reviews at each star count, 5 down to 1
export const starShare = [78, 15, 4, 2, 1];
export const reviewCount = 2184;

// logos: one story per customer, picked by its wordmark
export const stories = [
  {
    id: "northwind",
    name: "Northwind",
    mark: "font-weight:800;letter-spacing:-0.03em",
    value: "80%",
    label: "less time on weekly reporting",
    quote: "We cut our weekly metrics meeting from an hour to ten minutes.",
    who: "Maya Chen",
    role: "Head of Product",
    seed: "case-northwind",
  },
  {
    id: "globex",
    name: "globex",
    mark: "font-weight:600;font-style:italic",
    value: "3 → 1",
    label: "analytics tools",
    quote: "We replaced three tools and a pile of spreadsheets.",
    who: "Diego Alvarez",
    role: "Founder",
    seed: "case-globex",
  },
  {
    id: "initech",
    name: "INITECH",
    mark: "font-weight:700;letter-spacing:0.12em;font-size:15px",
    value: "$40k",
    label: "a month recovered at checkout",
    quote: "Funnels showed us a checkout bug in a single afternoon.",
    who: "Aisha Bello",
    role: "Growth",
    seed: "case-initech",
  },
  {
    id: "hooli",
    name: "hooli",
    mark: "font-weight:800",
    value: "2 min",
    label: "to build a retention cohort",
    quote: "Cohorts used to be a quarterly project. Now anyone builds one.",
    who: "Priya Nair",
    role: "PM",
    seed: "case-hooli",
  },
];

// metrics: the result first, then who said it
export const results = [
  {
    before: "60 min",
    after: "10 min",
    what: "weekly metrics meeting",
    quote: "The dashboard is open before the meeting starts.",
    who: "Maya Chen",
    role: "Northwind",
  },
  {
    before: "3 tools",
    after: "1",
    what: "for product and marketing data",
    quote: "One source of truth, finally.",
    who: "Sam Okafor",
    role: "Stark",
  },
  {
    before: "2 weeks",
    after: "1 deploy",
    what: "to roll out analytics",
    quote: "Dashboards by lunch on day one.",
    who: "Jonas Weber",
    role: "Umbrella",
  },
];

// social: posts as they looked where they were posted
export const social = [
  {
    id: 1,
    who: "Tomás Rivera",
    handle: "@tomasdraws",
    date: "Nov 28",
    text: "The first analytics tool our designers open without being asked. That's the whole review.",
    likes: 214,
  },
  {
    id: 2,
    who: "Sam Okafor",
    handle: "@samokafor",
    date: "Nov 9",
    text: "Marketing and product finally argue about the same numbers. Growth.",
    likes: 96,
  },
  {
    id: 3,
    who: "Priya Nair",
    handle: "@priyabuilds",
    date: "Oct 31",
    text: "Built a retention cohort in two minutes during the standup it was asked for. Unreal.",
    likes: 158,
  },
];

// roles: quotes by who's speaking
export const roleTabs = [
  "Engineering",
  "Product",
  "Marketing",
  "Founders",
] as const;
export const byRole: Record<
  string,
  { text: string; who: string; role: string }[]
> = {
  Engineering: [
    {
      text: "One snippet, one deploy. Nobody filed a ticket about analytics again.",
      who: "Jonas Weber",
      role: "CTO, Umbrella",
    },
    {
      text: "The event schema checks caught a typo before it hit a dashboard.",
      who: "Ravi Menon",
      role: "Staff Engineer, Hooli",
    },
  ],
  Product: [
    {
      text: "Cohorts used to be a quarterly project. Now we look every week.",
      who: "Priya Nair",
      role: "PM, Hooli",
    },
    {
      text: "Ten-minute metrics meetings. I didn't think that was possible.",
      who: "Maya Chen",
      role: "Head of Product, Northwind",
    },
  ],
  Marketing: [
    {
      text: "Campaign to revenue in one report, with no export in between.",
      who: "Sam Okafor",
      role: "VP Marketing, Stark",
    },
    {
      text: "Attribution our finance team actually believes.",
      who: "Nina Park",
      role: "Growth Marketing, Globex",
    },
  ],
  Founders: [
    {
      text: "The board deck builds itself from saved reports now.",
      who: "Diego Alvarez",
      role: "Founder, Globex",
    },
    {
      text: "Cheaper than the three tools it replaced, and the team uses it.",
      who: "Elena Rossi",
      role: "CEO, Initech",
    },
  ],
};

// journey: one customer, from the first week to the first year
export const journey = [
  {
    when: "Week 1",
    title: "Live on day one",
    text: "One deploy, and the team had dashboards by lunch.",
  },
  {
    when: "Month 1",
    title: "The first find",
    text: "A funnel showed a checkout drop for one browser: $40k a month.",
  },
  {
    when: "Month 6",
    title: "Everyone in",
    text: "Marketing moved its reports over; three tools went away.",
  },
  {
    when: "Year 1",
    title: "How we work",
    text: "Every decision meeting starts from a saved report.",
  },
];

// switch: why people moved, by what they moved from
export const switches = [
  {
    from: "Spreadsheets",
    weeks: "1 week",
    reasons: [
      "Numbers stay current",
      "No copy-paste between tabs",
      "Anyone can ask a question",
    ],
    quote:
      "Our Monday spreadsheet took a day to build. It doesn't exist anymore.",
    who: "Lena Novak",
    role: "Ops Lead, Northwind",
  },
  {
    from: "Legacy BI",
    weeks: "3 weeks",
    reasons: [
      "No SQL needed for most questions",
      "Half the cost",
      "Answers in seconds, not hours",
    ],
    quote: "Our BI tool needed an analyst for every question. This doesn't.",
    who: "Diego Alvarez",
    role: "Founder, Globex",
  },
  {
    from: "A homegrown stack",
    weeks: "2 weeks",
    reasons: [
      "No pipeline to keep alive",
      "Funnels and cohorts built in",
      "Engineers back on the product",
    ],
    quote: "We retired four cron jobs and a dashboard nobody trusted.",
    who: "Jonas Weber",
    role: "CTO, Umbrella",
  },
];

// badges: review-site standings, each filtering the quotes from that site
export const badges = [
  { site: "G2", title: "Leader", sub: "Winter 2026", score: "4.8" },
  { site: "Capterra", title: "Best value", sub: "2026", score: "4.7" },
  {
    site: "Product Hunt",
    title: "#1 Product of the Day",
    sub: "March 2026",
    score: "",
  },
  { site: "TrustRadius", title: "Top rated", sub: "2026", score: "9.1" },
];
export const badgeQuotes = [
  {
    site: "G2",
    text: "Dashboards the whole team reads.",
    who: "Maya C., Product",
  },
  { site: "G2", text: "Paid for itself in a week.", who: "Aisha B., Growth" },
  {
    site: "Capterra",
    text: "Replaced our BI tool at half the cost.",
    who: "Diego A., Founder",
  },
  {
    site: "Product Hunt",
    text: "Built a cohort in two minutes. Unreal.",
    who: "Priya N., PM",
  },
  {
    site: "TrustRadius",
    text: "Support answers in minutes, every time.",
    who: "Sam O., Marketing",
  },
  {
    site: "Capterra",
    text: "Setup took a morning.",
    who: "Jonas W., Engineering",
  },
];

// community: a wall of initials; each opens its owner's line
export const members = [
  "Ada Okafor",
  "Ben Hart",
  "Cleo Ruiz",
  "Dev Patel",
  "Eli Moss",
  "Fay Lund",
  "Gus Ortiz",
  "Hana Ito",
  "Ivo Brandt",
  "Jade Kim",
  "Kai Ngata",
  "Lia Costa",
  "Max Duval",
  "Noor Aziz",
  "Oli Grant",
  "Pia Holm",
  "Quinn Lee",
  "Rui Alves",
  "Sia Novak",
  "Tao Chen",
  "Uma Rao",
  "Vik Sood",
  "Wren Fox",
  "Xia Lin",
];
export const memberLines = [
  "Our standup starts from a saved report now.",
  "Found our best channel in a week.",
  "The cohort view changed our roadmap.",
  "Finally, numbers the whole team trusts.",
  "Setup took one deploy.",
  "Support answered on a Sunday.",
];
export const memberCount = "12,400";

// highlight: one long story, with its key phrase marked
export const longStory = {
  lead: "Before, our weekly metrics meeting took an hour of rebuilding charts.",
  mark: "Now it takes ten minutes",
  rest: ", because the dashboard is open before anyone joins.",
  more: "We started with one team and a single funnel. Within a month marketing had moved its reports over, and by the end of the quarter three tools were gone. The surprise wasn't the time saved; it was that people started asking questions they'd never bothered to ask.",
  who: "Maya Chen",
  role: "Head of Product, Northwind",
};
