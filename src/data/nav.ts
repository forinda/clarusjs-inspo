// Demo data for the Navigation variants (src/components/nav-*.tscl). Plain data, no clarusjs runtime.
import { fake, fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

// nav-preview
export type PreviewItem = {
  icon: string;
  name: string;
  desc: string;
  blurb: string;
};
export const previewMenus: {
  id: string;
  label: string;
  items: PreviewItem[];
}[] = [
  {
    id: "platform",
    label: "Platform",
    items: [
      {
        icon: "layout-dashboard",
        name: "Boards",
        desc: "Plan work on one canvas",
        blurb:
          "Drag cards between lanes, group by owner or due date, and share a read-only link.",
      },
      {
        icon: "calendar-range",
        name: "Timeline",
        desc: "See every deadline at once",
        blurb:
          "A Gantt view that shifts dependent tasks when one slips, so the plan stays honest.",
      },
      {
        icon: "file-text",
        name: "Docs",
        desc: "Specs next to the work",
        blurb:
          "Write briefs that link straight to the tasks they describe, with comments on any line.",
      },
      {
        icon: "bot",
        name: "Automations",
        desc: "Rules that run themselves",
        blurb:
          "When a card moves to Done, notify the client and log the hours. No code required.",
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    items: [
      {
        icon: "megaphone",
        name: "Marketing",
        desc: "Campaigns from brief to launch",
        blurb:
          "Templates for launches, content calendars and approval rounds with stakeholders.",
      },
      {
        icon: "code",
        name: "Engineering",
        desc: "Sprints without the ceremony",
        blurb:
          "Cycles, story points and a backlog that syncs with your repository.",
      },
      {
        icon: "briefcase",
        name: "Agencies",
        desc: "Client work, billed right",
        blurb:
          "Track hours against retainers and send clients a portal instead of status emails.",
      },
    ],
  },
];

// nav-store
export const storeCats: {
  name: string;
  cols: [string, string[]][];
  promo: string;
}[] = [
  {
    name: "New in",
    cols: [
      ["This week", ["Dresses", "Knitwear", "Trainers", "Bags"]],
      ["Edits", ["Workwear", "Weekend", "Linen shop", "Gifts under 50"]],
    ],
    promo: "The autumn edit",
  },
  {
    name: "Women",
    cols: [
      ["Clothing", ["Dresses", "Tops", "Jeans", "Coats", "Knitwear"]],
      ["Shoes", ["Trainers", "Boots", "Sandals", "Flats"]],
    ],
    promo: "Coats from 89",
  },
  {
    name: "Men",
    cols: [
      ["Clothing", ["Shirts", "T-shirts", "Trousers", "Jackets"]],
      ["Shoes", ["Trainers", "Boots", "Loafers"]],
    ],
    promo: "Denim, re-cut",
  },
  {
    name: "Kids",
    cols: [
      ["Girls", ["Tops", "Dresses", "School"]],
      ["Boys", ["Tops", "Shorts", "School"]],
    ],
    promo: "Back to school",
  },
  {
    name: "Home",
    cols: [
      ["Living", ["Cushions", "Throws", "Lighting"]],
      ["Kitchen", ["Tableware", "Linen", "Glassware"]],
    ],
    promo: "Table, set",
  },
  {
    name: "Beauty",
    cols: [
      ["Skin", ["Cleansers", "Serums", "SPF"]],
      ["Fragrance", ["Eau de parfum", "Candles"]],
    ],
    promo: "New: Solstice",
  },
  {
    name: "Sale",
    cols: [
      ["Up to 50% off", ["Women", "Men", "Kids", "Home"]],
      ["By price", ["Under 20", "Under 50", "Under 100"]],
    ],
    promo: "Last sizes",
  },
];
export const storeRegions = [
  "United Kingdom · GBP",
  "Kenya · KES",
  "Germany · EUR",
  "United States · USD",
];

// nav-drill
export type DrillNode = { label: string; kids?: DrillNode[] };
export const drillLeaf = (...ls: string[]): DrillNode[] =>
  ls.map((label) => ({ label }));
export const drillTree: DrillNode[] = [
  {
    label: "Shop",
    kids: [
      {
        label: "Bikes",
        kids: [
          { label: "Road", kids: drillLeaf("Endurance", "Aero", "Gravel") },
          { label: "City", kids: drillLeaf("Commuter", "Folding", "Cargo") },
          { label: "Electric", kids: drillLeaf("E-city", "E-mountain") },
        ],
      },
      {
        label: "Parts",
        kids: drillLeaf("Wheels", "Drivetrain", "Brakes", "Saddles"),
      },
      {
        label: "Clothing",
        kids: drillLeaf("Jerseys", "Bib shorts", "Jackets", "Gloves"),
      },
      { label: "Gift cards" },
    ],
  },
  {
    label: "Service",
    kids: drillLeaf("Book a repair", "Bike fit", "Warranty", "Store finder"),
  },
  { label: "Stories", kids: drillLeaf("Ride guides", "Team news", "Podcast") },
  { label: "About us" },
  { label: "Sign in" },
];

// nav-locale
export const localeLangs = [
  {
    code: "EN",
    name: "English",
    links: ["Product", "Pricing", "Customers", "Docs"],
    cta: "Start free",
    from: "Plans from",
  },
  {
    code: "ES",
    name: "Español",
    links: ["Producto", "Precios", "Clientes", "Documentos"],
    cta: "Empieza gratis",
    from: "Planes desde",
  },
  {
    code: "FR",
    name: "Français",
    links: ["Produit", "Tarifs", "Clients", "Docs"],
    cta: "Essai gratuit",
    from: "Offres dès",
  },
  {
    code: "DE",
    name: "Deutsch",
    links: ["Produkt", "Preise", "Kunden", "Doku"],
    cta: "Kostenlos starten",
    from: "Pläne ab",
  },
  {
    code: "PT",
    name: "Português",
    links: ["Produto", "Preços", "Clientes", "Docs"],
    cta: "Comece grátis",
    from: "Planos a partir de",
  },
];
// ponytail: fixed demo rates, not live FX
export const localeMoney = [
  { code: "USD", sym: "$", rate: 1 },
  { code: "EUR", sym: "€", rate: 0.92 },
  { code: "GBP", sym: "£", rate: 0.79 },
  { code: "KES", sym: "KSh ", rate: 129 },
  { code: "JPY", sym: "¥", rate: 151 },
];
export const localeBasePrice = 12;

// nav-account
export const accountLinks = ["Overview", "Projects", "Reports", "Team"];
export const accountVerbs = [
  "commented on",
  "assigned you",
  "mentioned you in",
  "approved",
  "shared",
];
export const accountAgo = ["2m", "14m", "1h", "3h", "Yesterday"];
// ponytail: times are fixed labels rather than computed from a clock, so server and browser renders match
export const accountNotifications = fakeList(4107, 5, (f, i) => ({
  who: f.person.fullName(),
  verb: accountVerbs[i],
  what: f.helpers.arrayElement([
    "Q3 launch plan",
    "Pricing page copy",
    "Onboarding audit",
    "Mobile nav spec",
    "Churn report",
  ]),
  when: accountAgo[i],
}));
export const accountMe = fake(4108, (f) => {
  const name = f.person.fullName();
  return {
    name,
    email: name.toLowerCase().replace(/\W+/g, ".") + "@acme.test",
  };
});

// nav-search
export type SearchHit = { group: string; label: string; meta: string };
export const searchEvents = fakeList(5120, 8, (f) => ({
  group: "Events",
  label: f.helpers.arrayElement(["The ", ""]) + f.music.songName(),
  meta: f.location.city(),
}));
export const searchVenues = fakeList(5121, 5, (f) => ({
  group: "Venues",
  label:
    f.location.city() +
    " " +
    f.helpers.arrayElement(["Arena", "Hall", "Stadium", "Theatre"]),
  meta: f.location.state(),
}));
export const searchCats: SearchHit[] = [
  "Concerts",
  "Comedy",
  "Football",
  "Theatre",
  "Festivals",
].map((c) => ({ group: "Categories", label: c, meta: "Browse" }));
export const searchAll: SearchHit[] = [
  ...searchCats,
  ...searchEvents,
  ...searchVenues,
];
export const searchRecent = [
  "Comedy",
  searchEvents[2].label,
  searchVenues[0].label,
];

// nav-bars
export const barsHeroImg = pic("nav-islands", 1400, 520);
export const barsNews = [
  "Funnels 2.0 is live for every plan",
  "Read the 2026 State of Product report",
  "New: export any board to PDF",
  "Join the live Q&A on Thursday",
];
export const barsGlideLinks = [
  "Product",
  "Templates",
  "Customers",
  "Pricing",
  "Docs",
];
export const barsPri = [
  "Overview",
  "Integrations",
  "Pricing",
  "Customers",
  "Changelog",
  "Docs",
  "Blog",
  "Careers",
];

// nav-subtabs
export const subtabsTabs = [
  { id: "code", label: "Code", count: 0 },
  { id: "subtabsIssues", label: "Issues", count: 24 },
  { id: "pulls", label: "Pull requests", count: 6 },
  { id: "runs", label: "Runs", count: 0 },
  { id: "insights", label: "Insights", count: 0 },
  { id: "settings", label: "Settings", count: 0 },
];
export const subtabsRows = fakeList(6201, 4, (f) => f.git.commitMessage());
export const subtabsIssues = fakeList(6202, 4, (f) =>
  f.hacker.phrase().replace(/\.$/, ""),
);

// nav-sidebar
export const sidebarMain = [
  { icon: "home", label: "Home", count: 0 },
  { icon: "inbox", label: "Inbox", count: 7 },
  { icon: "check", label: "My tasks", count: 12 },
  { icon: "chart", label: "Reports", count: 0 },
];
export const sidebarProjects = [
  { label: "Website relaunch", dot: "bg-accent" },
  { label: "Mobile app", dot: "bg-success" },
  { label: "Q3 campaign", dot: "bg-warning" },
];

// nav-tabbar
export const tabbarTabs = ["Home", "Explore", "Inbox", "Profile"];
export const tabbarPosts = fakeList(7301, 3, (f, i) => ({
  who: f.person.fullName(),
  where: f.location.city(),
  img: pic("nav-tabbar-" + i, 400, 220),
}));

export const links = ["Product", "Pricing", "Customers", "Docs"];

export const mega = [
  {
    title: "Analyze",
    items: [
      {
        icon: "layout-dashboard",
        name: "Dashboards",
        desc: "Every metric on one screen",
      },
      { icon: "filter", name: "Funnels", desc: "Find where users drop off" },
      {
        icon: "repeat",
        name: "Retention",
        desc: "See who comes back, and why",
      },
    ],
  },
  {
    title: "Act",
    items: [
      { icon: "bell", name: "Alerts", desc: "Hear about spikes first" },
      {
        icon: "split",
        name: "Experiments",
        desc: "Ship A/B tests in minutes",
      },
      { icon: "share", name: "Sharing", desc: "Send reports to your team" },
    ],
  },
] as const;

// variants drawn by <nav-bars>
export const bars = ["islands", "ticker", "glide", "priority"];

export const modes = [
  { id: "hide", label: "Hide and reveal" },
  { id: "shrink", label: "Shrink" },
  { id: "progress", label: "Reveal + progress" },
] as const;

// px of upward scroll before the bar comes back
export const TOL = 24;

export const NAV = 64;

export const sections = [
  { h: "Ship the plan, not the spreadsheet", lines: 4 },
  { h: "Every team on one timeline", lines: 5 },
  { h: "Reports that write themselves", lines: 4 },
  { h: "Priced per workspace, not per seat", lines: 3 },
  { h: "Questions people ask", lines: 6 },
];
