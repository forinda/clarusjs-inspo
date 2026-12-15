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

// ---------- martech-more.tscl ----------

// journey: a post-purchase flow. Steps run top to bottom; the split sends people down yes or no.
export const flowSteps = [
  {
    id: "trigger",
    kind: "trigger",
    title: "Placed first order",
    sub: "Trigger · 1,284 entered this month",
  },
  { id: "wait1", kind: "wait", title: "Wait 2 days", sub: "Delay" },
  {
    id: "email1",
    kind: "email",
    title: "How's the coffee?",
    sub: "Email",
    sent: 1190,
    open: 0.52,
    click: 0.11,
    revenue: 2140,
  },
  {
    id: "split",
    kind: "split",
    title: "Opened the email?",
    sub: "Conditional split",
  },
];
export const flowBranches = [
  {
    id: "yes",
    label: "Yes",
    step: {
      id: "email2",
      kind: "email",
      title: "Reorder with 10% off",
      sub: "Email",
      sent: 612,
      open: 0.61,
      click: 0.19,
      revenue: 5880,
    },
  },
  {
    id: "no",
    label: "No",
    step: {
      id: "sms1",
      kind: "sms",
      title: "Beans going stale?",
      sub: "SMS",
      sent: 540,
      open: 0.94,
      click: 0.08,
      revenue: 1720,
    },
  },
];

// calendar: December 2026 starts on a Tuesday. day = date in the month.
export const calChannels = [
  { id: "email", label: "Email", dot: "bg-accent" },
  { id: "social", label: "Social", dot: "bg-accent-2" },
  { id: "ads", label: "Ads", dot: "bg-accent-3" },
  { id: "blog", label: "Blog", dot: "bg-accent-4" },
];
export const calItems = [
  { day: 1, ch: "email", title: "Giving Tuesday: 1% for farmers" },
  { day: 2, ch: "social", title: "Roastery tour reel" },
  { day: 4, ch: "blog", title: "Gift guide: under $30" },
  { day: 4, ch: "ads", title: "Gift guide retargeting" },
  { day: 8, ch: "email", title: "Gift guide" },
  { day: 10, ch: "social", title: "Barista Q&A live" },
  { day: 12, ch: "email", title: "Guji harvest launch" },
  { day: 12, ch: "social", title: "Guji launch carousel" },
  { day: 12, ch: "ads", title: "Guji launch, search" },
  { day: 15, ch: "email", title: "Last day for holiday shipping" },
  { day: 15, ch: "social", title: "Shipping cut-off story" },
  { day: 18, ch: "blog", title: "Brewing for a crowd" },
  { day: 22, ch: "ads", title: "Gift cards, last minute" },
  { day: 22, ch: "email", title: "E-gift cards still on time" },
  { day: 27, ch: "social", title: "Year in beans" },
  { day: 29, ch: "email", title: "Subscriber year in review" },
  { day: 31, ch: "social", title: "New Year hours" },
];
export const calFirstWeekday = 1; // Monday = 0, so Dec 1 2026 is a Tuesday
export const calDays = 31;

// popup: the sign-up form's options.
export const popTriggers = [
  {
    id: "exit",
    label: "Exit intent",
    rule: "when the cursor leaves the window",
  },
  {
    id: "delay",
    label: "After 8 seconds",
    rule: "8 seconds after the page loads",
  },
  { id: "scroll", label: "50% scroll", rule: "when they scroll halfway down" },
];
export const popOffers = [
  {
    id: "pct",
    label: "10% off",
    head: "Take 10% off your first bag",
    cta: "Get my code",
  },
  {
    id: "ship",
    label: "Free shipping",
    head: "Free shipping on your first order",
    cta: "Unlock free shipping",
  },
  {
    id: "guide",
    label: "Brew guide",
    head: "Get our free brewing guide",
    cta: "Send me the guide",
  },
];
export const popFreq = [
  { id: "once", label: "Once per visitor" },
  { id: "week", label: "Once a week" },
  { id: "session", label: "Every session" },
];

// inbox: messages from the made-up networks.
export const inboxMsgs = [
  {
    id: "m1",
    net: "Chirp",
    who: "Maya Lindqvist",
    handle: "@mayabrews",
    sentiment: "negative",
    text: "Ordered the Guji on Monday and it still says label created. Any update?",
    ago: "12m",
  },
  {
    id: "m2",
    net: "Snapgram",
    who: "Theo Brandt",
    handle: "@theo.pours",
    sentiment: "positive",
    text: "This decaf is the first one my partner can't tell apart. Witchcraft.",
    ago: "40m",
  },
  {
    id: "m3",
    net: "Linkfolio",
    who: "Priya Raman",
    handle: "Office manager, Kettle & Co",
    sentiment: "neutral",
    text: "Do you do office subscriptions for 30 people? Looking for a quote.",
    ago: "1h",
  },
  {
    id: "m4",
    net: "Chirp",
    who: "Jonas Weber",
    handle: "@jweber",
    sentiment: "negative",
    text: "Grinder setting on the bag is way off for espresso. Took me 6 shots.",
    ago: "2h",
  },
  {
    id: "m5",
    net: "Snapgram",
    who: "Lucia Romero",
    handle: "@lucia.r",
    sentiment: "positive",
    text: "Gift box arrived and the card was handwritten. You lot are lovely.",
    ago: "3h",
  },
];

// sov: share of voice against made-up competitors, per period.
export const sovBrands = [
  {
    id: "fernhill",
    name: "Fernhill Coffee",
    you: true,
    bar: "bg-accent",
    w30: 0.34,
    w90: 0.29,
    pos: 0.71,
    neg: 0.08,
  },
  {
    id: "copperpot",
    name: "Copperpot Roasters",
    you: false,
    bar: "bg-accent-2",
    w30: 0.27,
    w90: 0.31,
    pos: 0.58,
    neg: 0.14,
  },
  {
    id: "bloom",
    name: "Bean & Bloom",
    you: false,
    bar: "bg-accent-3",
    w30: 0.22,
    w90: 0.24,
    pos: 0.64,
    neg: 0.11,
  },
  {
    id: "north",
    name: "Northroast",
    you: false,
    bar: "bg-accent-4",
    w30: 0.17,
    w90: 0.16,
    pos: 0.49,
    neg: 0.21,
  },
];
export const sovMentions = { w30: 8420, w90: 23900 };
export const sovTopics: Record<string, string[]> = {
  fernhill: ["handwritten card", "decaf", "Guji", "fast shipping"],
  copperpot: ["subscription", "price rise", "espresso"],
  bloom: ["packaging", "single origin", "cafés"],
  north: ["late delivery", "dark roast", "discount code"],
};

// influencer: creators to shortlist.
export const niches = ["Coffee", "Food", "Lifestyle", "Fitness"];
export const creators = [
  {
    id: "c1",
    name: "Ines Moreau",
    handle: "@ines.brews",
    niche: "Coffee",
    followers: 48200,
    er: 0.061,
    cost: 650,
  },
  {
    id: "c2",
    name: "Kofi Mensah",
    handle: "@kofikitchen",
    niche: "Food",
    followers: 212000,
    er: 0.028,
    cost: 2400,
  },
  {
    id: "c3",
    name: "Hana Sato",
    handle: "@slowmornings",
    niche: "Lifestyle",
    followers: 96500,
    er: 0.044,
    cost: 1200,
  },
  {
    id: "c4",
    name: "Ravi Kapoor",
    handle: "@ravi.roasts",
    niche: "Coffee",
    followers: 18900,
    er: 0.087,
    cost: 300,
  },
  {
    id: "c5",
    name: "Elle Foster",
    handle: "@ellelifts",
    niche: "Fitness",
    followers: 340000,
    er: 0.019,
    cost: 3800,
  },
  {
    id: "c6",
    name: "Mateo Silva",
    handle: "@mateo.espresso",
    niche: "Coffee",
    followers: 7400,
    er: 0.112,
    cost: 150,
  },
  {
    id: "c7",
    name: "Grace Liu",
    handle: "@gracebakes",
    niche: "Food",
    followers: 61000,
    er: 0.052,
    cost: 800,
  },
];
export const followerTiers = [
  { id: "all", label: "Any size", min: 0, max: Infinity },
  { id: "nano", label: "Nano (<10k)", min: 0, max: 10000 },
  { id: "micro", label: "Micro (10k–100k)", min: 10000, max: 100000 },
  { id: "macro", label: "Macro (100k+)", min: 100000, max: Infinity },
];

// leads: score = sum of signal points.
export const leads = [
  {
    id: "l1",
    name: "Amara Okafor",
    company: "Kettle & Co",
    signals: [
      ["Visited pricing 3×", 25],
      ["Opened 4 emails", 12],
      ["Company size 50–200", 20],
      ["Requested a quote", 30],
    ],
  },
  {
    id: "l2",
    name: "Daniel Novak",
    company: "Brightdesk",
    signals: [
      ["Visited pricing", 10],
      ["Opened 2 emails", 6],
      ["Company size 10–50", 10],
      ["Downloaded brew guide", 15],
    ],
  },
  {
    id: "l3",
    name: "Sofia Marin",
    company: "Harbor Studio",
    signals: [
      ["Visited pricing 2×", 18],
      ["Clicked offer email", 15],
      ["Company size 50–200", 20],
      ["Webinar attended", 12],
    ],
  },
  {
    id: "l4",
    name: "Kenji Watanabe",
    company: "Loop Labs",
    signals: [
      ["Opened 1 email", 3],
      ["Company size 1–10", 2],
      ["Personal email address", -10],
    ],
  },
  {
    id: "l5",
    name: "Grace Mutua",
    company: "Northfield Clinic",
    signals: [
      ["Visited pricing", 10],
      ["Opened 5 emails", 15],
      ["Company size 200+", 25],
      ["Unsubscribed from blog", -5],
    ],
  },
] as {
  id: string;
  name: string;
  company: string;
  signals: [string, number][];
}[];

// sms: pricing and audience.
export const smsAudience = 12400;
export const smsPrice = 0.0079;
export const smsDefault =
  "Fernhill: the Guji harvest is back for 10 days. Your code {first_name}10 takes 10% off: fernhill.example/guji";
export const smsTags = ["{first_name}", "{city}", "{order_link}"];

// budget: monthly budget split, with a diminishing-returns curve per channel (conversions = k * sqrt(spend)).
export const budgetTotal = 50000;
export const budgetChannels = [
  { id: "search", label: "Search", k: 2.1, spend: 20000, bar: "bg-accent" },
  { id: "social", label: "Social", k: 1.6, spend: 15000, bar: "bg-accent-2" },
  { id: "video", label: "Video", k: 0.9, spend: 10000, bar: "bg-accent-3" },
  {
    id: "email",
    label: "Email boosts",
    k: 1.2,
    spend: 5000,
    bar: "bg-accent-4",
  },
];

// reviews
export const reviewDist = [
  { stars: 5, n: 412 },
  { stars: 4, n: 128 },
  { stars: 3, n: 41 },
  { stars: 2, n: 17 },
  { stars: 1, n: 23 },
];
export const reviewList = [
  {
    id: "r1",
    who: "Hannah Becker",
    stars: 5,
    site: "Shop",
    ago: "2 days ago",
    text: "Guji natural is jammy and bright. Best bag I've had this year.",
    reply: "",
  },
  {
    id: "r2",
    who: "Omar Haddad",
    stars: 2,
    site: "Maps",
    ago: "3 days ago",
    text: "Coffee's great, but the café queue on Saturday was 25 minutes.",
    reply: "",
  },
  {
    id: "r3",
    who: "Chloe Martin",
    stars: 4,
    site: "Shop",
    ago: "1 week ago",
    text: "Lovely decaf. Wish the bags were resealable.",
    reply: "Thanks Chloe! Resealable bags arrive in January.",
  },
  {
    id: "r4",
    who: "Lukas Hoffmann",
    stars: 1,
    site: "Maps",
    ago: "1 week ago",
    text: "Subscription charged twice this month and no reply to my email.",
    reply: "",
  },
  {
    id: "r5",
    who: "Aisha Bello",
    stars: 5,
    site: "Shop",
    ago: "2 weeks ago",
    text: "Handwritten note in my gift box made my week.",
    reply: "",
  },
];

// preferences: topics a subscriber can pick, with emails per month at each frequency.
export const prefTopics = [
  {
    id: "launch",
    label: "New coffees",
    desc: "Harvest launches and limited lots",
    perMonth: 2,
  },
  { id: "offers", label: "Offers", desc: "Discounts and bundles", perMonth: 3 },
  {
    id: "brew",
    label: "Brewing tips",
    desc: "Guides from our baristas",
    perMonth: 2,
  },
  {
    id: "events",
    label: "Café events",
    desc: "Cuppings and tastings near you",
    perMonth: 1,
  },
];
export const prefFreq = [
  { id: "all", label: "Everything", mult: 1 },
  { id: "weekly", label: "Weekly digest", mult: 0 },
  { id: "monthly", label: "Monthly roundup", mult: 0 },
];
export const prefPause = ["30 days", "60 days", "90 days"];

// deliverability: last 30 days, with the mailbox-provider limits for bulk senders.
export const delivStats = [
  {
    id: "spam",
    label: "Spam complaint rate",
    v: 0.0012,
    warn: 0.001,
    bad: 0.003,
    fmt: "pct2",
  },
  {
    id: "bounce",
    label: "Hard bounce rate",
    v: 0.006,
    warn: 0.01,
    bad: 0.02,
    fmt: "pct1",
  },
  {
    id: "open",
    label: "Inbox placement",
    v: 0.943,
    warn: 0.9,
    bad: 0.8,
    fmt: "pct1",
    higher: true,
  },
];
export const dnsChecks = [
  {
    id: "spf",
    label: "SPF",
    host: "fernhill.example",
    ok: true,
    value: "v=spf1 include:_spf.brightwave.example ~all",
  },
  {
    id: "dkim",
    label: "DKIM",
    host: "bw1._domainkey.fernhill.example",
    ok: true,
    value: "k=rsa; p=MIIBIjANBgkqh…",
  },
  {
    id: "dmarc",
    label: "DMARC",
    host: "_dmarc.fernhill.example",
    ok: false,
    value: "v=DMARC1; p=none; rua=mailto:dmarc@fernhill.example",
  },
  {
    id: "unsub",
    label: "One-click unsubscribe",
    host: "List-Unsubscribe-Post header",
    ok: true,
    value: "List-Unsubscribe-Post: List-Unsubscribe=One-Click",
  },
];
