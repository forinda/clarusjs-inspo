// Demo data for the wayfinding gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

export const tree: Record<string, Record<string, string[]>> = {
  "Acme Inc": {
    "web-app": ["Production", "Preview", "Development"],
    billing: ["Production", "Staging"],
    docs: ["Production"],
  },
  "Acme Labs": {
    "edge-proxy": ["Production", "Canary"],
    "ml-jobs": ["Production"],
  },
  Personal: { blog: ["Production", "Preview"] },
};

export const icons = ["users", "folder", "server"];

// Ids for the combobox wiring; the menu only renders in the browser, so a random prefix is safe.
export const uid = "cs" + Math.random().toString(36).slice(2, 8);

// Breadcrumb trail for a deep store path. Long trails keep the first item and the last two and fold the middle
// into a "…" menu; narrow screens show only a back link to the parent. The current page is text with
// aria-current, not a link. The matching schema.org BreadcrumbList is shown for search engines.
export const trails = {
  long: [
    "Home",
    "Women",
    "Clothing",
    "Jackets & coats",
    "Outdoor",
    "Field jacket",
  ],
  short: ["Home", "Journal", "How we test rain shells"],
};

export const SIZE = 6;

export const kinds = [
  { v: "deployed", icon: "rocket" },
  { v: "merged", icon: "git-merge" },
  { v: "commented on", icon: "message-square" },
  { v: "opened", icon: "circle-dot" },
];

export const who = ["Maya", "Kai", "Rosa", "Sam", "Nina", "Leo"];

export const things = [
  "web-app#412",
  "billing#88",
  "docs#1203",
  "api#356",
  "web-app#415",
  "mobile#77",
];

export const TOTAL = 40;

export const STEP = 8;

export const names = [
  "Field jacket",
  "Canvas tote",
  "Merino crew",
  "Trail cap",
  "Linen shirt",
  "Wool scarf",
  "Chore coat",
  "Rain shell",
];

export const COUNT = 389;

export const status = ["Paid", "Paid", "Refunded", "Pending", "Paid", "Failed"];

// ---- variants added for 20 (wayfind-*.tscl) ----

// range: a mail list paged by range and arrows only
export const mailTotal = 389;
export const mail = fakeList(4417, 100, (f) => ({
  from: f.person.fullName(),
  subject: f.company.catchPhrase(),
  day: f.date
    .between({ from: "2026-09-01", to: "2026-12-14" })
    .toISOString()
    .slice(5, 10),
}));
export const perPage = [25, 50, 100];

// alpha: a glossary indexed A–Z
export const glossary = [
  {
    term: "Accessible name",
    def: "What assistive tech announces for a control.",
  },
  { term: "Affordance", def: "A cue that shows how a thing can be used." },
  {
    term: "Breadcrumb",
    def: "The path from the home page down to the current one.",
  },
  { term: "Breakpoint", def: "A width where the layout changes." },
  { term: "Card sorting", def: "Users group topics to shape the navigation." },
  {
    term: "Cursor pagination",
    def: "Pages fetched after an opaque token, not by number.",
  },
  { term: "Deep link", def: "A URL that opens a specific screen or state." },
  {
    term: "Empty state",
    def: "What a screen shows before there is any content.",
  },
  { term: "Facet", def: "One filterable property of a result set." },
  { term: "Fitts's law", def: "Bigger, closer targets are faster to hit." },
  { term: "Hick's law", def: "More choices take longer to decide between." },
  {
    term: "Information scent",
    def: "Cues that tell people a link leads where they want.",
  },
  { term: "Infinite scroll", def: "More items load as you reach the end." },
  { term: "Jump link", def: "A link to an anchor further down the same page." },
  { term: "Mega menu", def: "A wide menu that shows a whole section at once." },
  {
    term: "Mental model",
    def: "What people believe about how a system works.",
  },
  {
    term: "Navigation bar",
    def: "The persistent row of top-level destinations.",
  },
  { term: "Page control", def: "Dots that show position in a set of screens." },
  {
    term: "Progressive disclosure",
    def: "Show the basics first and the rest on request.",
  },
  {
    term: "Scroll spy",
    def: "A table of contents that follows your reading position.",
  },
  { term: "Sitemap", def: "Every page of a site in one hierarchy." },
  {
    term: "Tree test",
    def: "Users find items in a bare text version of the navigation.",
  },
  {
    term: "Wayfinding",
    def: "How people know where they are and where they can go.",
  },
  {
    term: "Zero results",
    def: "A search page with nothing found, and what to try next.",
  },
];

// docnav: an ordered guide, one page at a time
export const guide = [
  {
    section: "Get started",
    title: "Introduction",
    lede: "What the Fernway API does and how the pieces fit.",
  },
  {
    section: "Get started",
    title: "Quickstart",
    lede: "Make your first authenticated request in five minutes.",
  },
  {
    section: "Get started",
    title: "Authentication",
    lede: "Keys, scopes and how to rotate them safely.",
  },
  {
    section: "Core concepts",
    title: "Pagination",
    lede: "Walk long lists with cursors instead of page numbers.",
  },
  {
    section: "Core concepts",
    title: "Errors",
    lede: "Status codes, error types and which ones to retry.",
  },
  {
    section: "Core concepts",
    title: "Idempotency",
    lede: "Retry a request without doing the work twice.",
  },
  {
    section: "Webhooks",
    title: "Receiving events",
    lede: "Set up an endpoint and answer within ten seconds.",
  },
  {
    section: "Webhooks",
    title: "Verifying signatures",
    lede: "Prove an event came from us before acting on it.",
  },
  {
    section: "Webhooks",
    title: "Going live",
    lede: "The checklist before you switch to live keys.",
  },
];

// toc: an article with a scroll-spy table of contents
export const article = [
  {
    id: "overview",
    h: "Overview",
    p: "Requests are limited per key over a sliding window. Every response carries headers that say how much of the window is left, so a client can slow down before it is refused rather than after.",
  },
  {
    id: "limits",
    h: "Rate limits",
    p: "Read endpoints allow 100 requests a second and write endpoints 25. Bursts above that are queued for up to a second, then refused with a 429. Limits are per key, so a staging key never eats into production.",
  },
  {
    id: "headers",
    h: "Response headers",
    p: "X-RateLimit-Limit is the window size, X-RateLimit-Remaining what is left in it, and X-RateLimit-Reset the seconds until it refills. Log all three on refused calls; they make support tickets one message shorter.",
  },
  {
    id: "retries",
    h: "Retrying",
    p: "Back off exponentially with jitter, starting at half a second and doubling to a cap of thirty. Honour Retry-After when it is present. Only retry idempotent calls, or send an idempotency key with the rest.",
  },
  {
    id: "raising",
    h: "Raising your limit",
    p: "Limits rise automatically with sustained volume. For a launch or a migration, ask support two weeks ahead with the expected peak and the endpoints involved, and we will raise the key for the window you need.",
  },
];

// scrubber: a photo library by month, newest first
export const months = [
  { label: "December 2026", n: 48 },
  { label: "November 2026", n: 112 },
  { label: "October 2026", n: 76 },
  { label: "September 2026", n: 203 },
  { label: "August 2026", n: 341 },
  { label: "July 2026", n: 158 },
  { label: "June 2026", n: 92 },
  { label: "May 2026", n: 64 },
  { label: "April 2026", n: 131 },
  { label: "March 2026", n: 27 },
  { label: "February 2026", n: 19 },
  { label: "January 2026", n: 85 },
];

// dots: onboarding screens paged with dots
export const slides = [
  {
    title: "Plan the week",
    body: "Drag tasks onto days; the week fills from the top.",
  },
  {
    title: "Share a list",
    body: "Invite anyone with a link, no account needed to view.",
  },
  {
    title: "Stay in sync",
    body: "Edits land on every device within a second.",
  },
  {
    title: "Work offline",
    body: "Changes queue up and sync when you are back.",
  },
  { title: "Get going", body: "Start with a template or a blank board." },
];

// pathbar: a folder tree browsed through an editable path
export const files: Record<string, string[]> = {
  "/": ["projects/", "notes/", "todo.md"],
  "/projects": ["atlas/", "harbor/", "README.md"],
  "/projects/atlas": ["docs/", "src/", "package.json"],
  "/projects/atlas/docs": ["intro.md", "api.md", "faq.md"],
  "/projects/atlas/src": ["index.ts", "router.ts"],
  "/projects/harbor": ["main.go", "go.mod"],
  "/notes": ["2026-12-14.md", "ideas.md"],
};

// facets: a category trail plus applied filters
export const catTrail = [
  { name: "All products", n: 4820 },
  { name: "Women", n: 1930 },
  { name: "Jackets & coats", n: 214 },
  { name: "Rain jackets", n: 63 },
];
export const appliedFilters = [
  { id: "size", label: "Size: M", keep: 0.62 },
  { id: "water", label: "Waterproof", keep: 0.8 },
  { id: "colour", label: "Colour: Olive", keep: 0.35 },
  { id: "price", label: "Under $150", keep: 0.7 },
];

// recent: wiki pages that link to each other, browsed with back and forward
export const wiki: Record<string, { links: string[]; body: string }> = {
  Home: {
    links: ["Q3 roadmap", "Team directory"],
    body: "Start here for plans, people and how we work.",
  },
  "Q3 roadmap": {
    links: ["Search revamp", "Billing v2"],
    body: "Three bets for the quarter, owners and dates.",
  },
  "Search revamp": {
    links: ["Ranking notes", "Q3 roadmap"],
    body: "Why search is first and what ships in each milestone.",
  },
  "Ranking notes": {
    links: ["Search revamp"],
    body: "Signals we weigh, and the ones we tried and dropped.",
  },
  "Billing v2": {
    links: ["Team directory"],
    body: "Usage-based plans, migration path and the FAQ for support.",
  },
  "Team directory": {
    links: ["Home", "Billing v2"],
    body: "Who owns what, and the best channel to reach them.",
  },
};

// archive: posts by year and month
export const archive: Record<string, Record<string, string[]>> = {
  "2026": {
    Jan: ["What we learned shipping offline mode"],
    Mar: ["A smaller bundle in 30 days", "Hiring our first designer"],
    Apr: ["Notes from the spring meetup"],
    Jul: [
      "Search, rebuilt",
      "Why we dropped the mega menu",
      "Summer release notes",
    ],
    Oct: ["Pricing that scales down"],
    Nov: ["Year in numbers"],
  },
  "2025": {
    Feb: ["Hello, world"],
    May: ["The case for cursor pagination", "Our design principles"],
    Aug: ["Dark mode, done properly"],
    Dec: ["Twelve months in"],
  },
  "2024": {
    Sep: ["A prototype and a hunch"],
    Nov: ["Talking to forty customers"],
  },
};
export const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// checkout: steps trail
export const checkoutSteps = ["Cart", "Information", "Shipping", "Payment"];
export const shipOptions = [
  { id: "std", label: "Standard", note: "3–5 business days", price: "Free" },
  { id: "exp", label: "Express", note: "1–2 business days", price: "$12.00" },
];

// minimap: one long guide, as blocks the overview strip draws to scale
export type MapBlock = { k: "h" | "p" | "code"; t: string };
export const mapTitle = "Webhooks guide";
export const mapDoc: MapBlock[] = [
  { k: "h", t: "Receiving events" },
  {
    k: "p",
    t: "Every event is a POST to your endpoint with a JSON body and a signature header. Answer with any 2xx within ten seconds; anything else counts as a failure and the delivery is retried.",
  },
  {
    k: "p",
    t: "Keep the handler small: verify the signature, store the event, answer 200, then do the real work from a queue. Slow handlers are the usual cause of retries that look like duplicates.",
  },
  { k: "h", t: "Verifying signatures" },
  {
    k: "p",
    t: "The signature header holds a timestamp and an HMAC of the timestamp joined to the raw body. Compute the same HMAC with your endpoint secret and compare in constant time before trusting the payload.",
  },
  {
    k: "code",
    t: "const sig = req.headers['forge-signature'];\nconst ok = verify(rawBody, sig, process.env.WEBHOOK_SECRET);\nif (!ok) return res.status(400).end();",
  },
  {
    k: "p",
    t: "Reject events whose timestamp is more than five minutes old. A replayed request carries a valid signature, so the timestamp is what stops it.",
  },
  { k: "h", t: "Retries and ordering" },
  {
    k: "p",
    t: "Failed deliveries are retried with exponential backoff for three days: after a minute, five minutes, half an hour, then every few hours. The dashboard shows each attempt and its response.",
  },
  {
    k: "p",
    t: "Events can arrive out of order and more than once. Use the event id to drop duplicates, and the object's updated time rather than arrival order to decide which state wins.",
  },
  { k: "h", t: "Event types" },
  {
    k: "p",
    t: "Subscribe only to the types you handle. payment.succeeded and payment.failed cover most checkouts; payout.paid and payout.failed matter once you move money out; dispute.created needs a human within days.",
  },
  {
    k: "code",
    t: "switch (event.type) {\n  case 'payment.succeeded': return fulfil(event.data);\n  case 'dispute.created': return alertTeam(event.data);\n  default: return; // ignore the rest\n}",
  },
  { k: "h", t: "Testing locally" },
  {
    k: "p",
    t: "The CLI forwards live test events to localhost and prints a temporary secret for that session. Trigger any event type from the CLI to see how your handler answers before you deploy.",
  },
  {
    k: "p",
    t: "Replay a failed delivery from the dashboard once the fix is out. Replays use the original event id, so a handler that drops duplicates stays safe.",
  },
  { k: "h", t: "Going live" },
  {
    k: "p",
    t: "Live and test endpoints have separate secrets. Rotate a secret by adding the new one, deploying, then expiring the old one; for a day both signatures are sent so nothing fails in between.",
  },
  {
    k: "p",
    t: "Watch the failure rate for the first week. An endpoint that fails for three days straight is disabled, and the account owner gets an email naming it.",
  },
];

// tree: a docs sidebar
export type Node = { name: string; kids?: Node[] };
export const docsTree: Node[] = [
  {
    name: "Get started",
    kids: [
      { name: "Introduction" },
      { name: "Quickstart" },
      { name: "Install the CLI" },
    ],
  },
  {
    name: "Payments",
    kids: [
      { name: "Accept a payment" },
      { name: "Refunds" },
      {
        name: "Disputes",
        kids: [{ name: "Responding" }, { name: "Prevention" }],
      },
    ],
  },
  {
    name: "Webhooks",
    kids: [
      { name: "Receiving events" },
      { name: "Verify signatures" },
      { name: "Retries" },
    ],
  },
  {
    name: "Reference",
    kids: [{ name: "Errors" }, { name: "Pagination" }, { name: "Versioning" }],
  },
];
export const currentDoc = "Prevention";

// filmstrip: a listing's photo tour
export const photos = [
  "Living room",
  "Kitchen",
  "Main bedroom",
  "Second bedroom",
  "Bathroom",
  "Balcony",
  "Garden",
  "Street view",
  "Workspace",
  "Dining area",
  "Hallway",
  "Neighbourhood",
];

// series: a multi-part article series
export const series = {
  name: "Building a design system",
  parts: [
    { title: "Tokens before components", mins: 7 },
    { title: "A type scale you can explain", mins: 9 },
    { title: "Spacing on a rhythm", mins: 6 },
    { title: "Components with escape hatches", mins: 11 },
    { title: "Shipping it to other teams", mins: 8 },
  ],
};
