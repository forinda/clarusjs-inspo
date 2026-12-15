// Demo data for the helpbot gallery section: website helper bots shown over made-up host sites.
// Brands: Hearthwell (homeware shop), Quanta (API docs), Northdesk (SaaS), Bramble Physio (clinic).
import { fake, fakeList, initials } from "~/lib/fake.ts";

export type Site = "shop" | "docs" | "saas" | "clinic";

/** The muted host page each widget sits on. */
export const hosts: Record<
  Site,
  {
    brand: string;
    nav: string[];
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
  }
> = {
  shop: {
    brand: "Hearthwell",
    nav: ["Kitchen", "Living", "Bedroom", "Sale"],
    eyebrow: "Autumn edit",
    title: "Slow mornings, better mugs",
    body: "Stoneware, linen and lamps made in small batches. Free delivery over $60 and 60-day returns.",
    cta: "Shop the edit",
  },
  docs: {
    brand: "Quanta API",
    nav: ["Guides", "API reference", "SDKs", "Changelog"],
    eyebrow: "Getting started",
    title: "Authenticate your first request",
    body: "Every request carries a secret key in the Authorization header. Create keys in the dashboard under Developers, and keep live keys on the server.",
    cta: "Create a key",
  },
  saas: {
    brand: "Northdesk",
    nav: ["Product", "Pricing", "Customers", "Docs"],
    eyebrow: "Help desk for small teams",
    title: "Every customer question, one calm inbox",
    body: "Email, chat and social in one place, with rules that route the right ticket to the right person.",
    cta: "Start free",
  },
  clinic: {
    brand: "Bramble Physio",
    nav: ["Treatments", "Our team", "Prices", "Find us"],
    eyebrow: "Physiotherapy · Sports injury",
    title: "Move without the twinge",
    body: "Same-week appointments with chartered physios. Most insurers accepted.",
    cta: "Book online",
  },
};

export const team = fakeList(7301, 3, (f) => initials(f.person.fullName()));
export const agents = fakeList(7302, 4, (f) => {
  const name = f.person.firstName();
  return { name, initials: name.slice(0, 2).toUpperCase() };
});

// launcher: proactive greeting, unread badge
export const greeting = {
  from: agents[0].name,
  lines: [
    "Hi there 👋 Looking for a gift?",
    "Our linen sale ends Sunday, and I can help you pick a size.",
  ],
};
export const launcherChips = [
  "Track my order",
  "Gift ideas under $50",
  "Returns",
];

// home: Messenger-style home screen
export const recent = {
  who: agents[1].name,
  preview:
    "Your replacement lid ships Monday, I've added tracking to the order.",
  when: "2h",
};
export const status = {
  ok: true,
  text: "All systems normal",
  sub: "Orders and checkout are running",
};
export const homeArticles = [
  { id: "ship", title: "When will my order arrive?", cat: "Delivery" },
  { id: "ret", title: "Start a return or exchange", cat: "Returns" },
  { id: "care", title: "Caring for stoneware", cat: "Products" },
  { id: "gift", title: "Gift cards and gift notes", cat: "Orders" },
  { id: "intl", title: "Shipping outside the US", cat: "Delivery" },
  { id: "dmg", title: "Something arrived broken", cat: "Returns" },
];
export const messages = fakeList(7303, 3, (f, i) => ({
  id: i,
  who: i === 0 ? agents[1].name : f.person.firstName(),
  text: [
    "Your replacement lid ships Monday, I've added tracking to the order.",
    "Gift note added, it'll print on the packing slip.",
    "Refund of $34.00 is on its way to your card.",
  ][i],
  when: ["2h", "3d", "2w"][i],
}));

// answer: AI answer with cited sources
export const answerQ = "Can I change my delivery address after ordering?";
export const answerParts = [
  {
    text: "Yes, if the order hasn't been packed yet. Open the order from your confirmation email and choose ",
    cite: 0,
  },
  {
    text: "Edit delivery details; changes are possible for about 2 hours after you pay.",
    cite: 0,
  },
  {
    text: " Once it's packed, the courier can redirect it to a pickup point for free.",
    cite: 1,
  },
  { text: " Addresses in a different country count as a new order.", cite: 2 },
];
export const sources = [
  {
    title: "Changing an order after checkout",
    path: "Help › Orders",
    quote:
      "You can edit the address or delivery date for about 2 hours after payment, until the order is packed.",
  },
  {
    title: "Redirecting a parcel",
    path: "Help › Delivery",
    quote:
      "Packed parcels can be redirected to any pickup point from the tracking page at no cost.",
  },
  {
    title: "International shipping",
    path: "Help › Delivery",
    quote:
      "We can't move an order between countries; cancel it and place a new one instead.",
  },
];
export const notHelpful = [
  "Didn't answer my question",
  "Too vague",
  "Out of date",
  "Wrong information",
];

// helpcenter: full page with an AI answer box
export const centreTopics = [
  { id: "start", name: "Getting started", count: 12 },
  { id: "inbox", name: "Inbox and rules", count: 18 },
  { id: "billing", name: "Billing and plans", count: 9 },
  { id: "int", name: "Integrations", count: 14 },
];
export const centreArticles = [
  { title: "Set up your first shared inbox", topic: "start", mins: 3 },
  { title: "Invite teammates and set roles", topic: "start", mins: 2 },
  { title: "Route tickets with rules", topic: "inbox", mins: 5 },
  { title: "Auto-close quiet conversations", topic: "inbox", mins: 2 },
  { title: "Change or cancel your plan", topic: "billing", mins: 2 },
  { title: "Download invoices", topic: "billing", mins: 1 },
  { title: "Connect your email domain", topic: "int", mins: 4 },
  { title: "Send tickets to your chat app", topic: "int", mins: 3 },
];
export const centreSuggest = [
  "How do I route tickets by language?",
  "Can I pause my plan?",
  "Connect a custom domain",
];
export const centreAnswers: Record<
  string,
  { text: string; steps: string[]; refs: string[] }
> = {
  route: {
    text: "Create a rule that checks the conversation's language and assigns it to a team.",
    steps: [
      "Settings › Rules › New rule",
      "When: Language is Spanish",
      "Then: Assign to the Spanish team",
    ],
    refs: ["Route tickets with rules", "Set up your first shared inbox"],
  },
  plan: {
    text: "Plans can't be paused, but you can drop to the free plan and keep every conversation.",
    steps: [
      "Settings › Billing",
      "Change plan › Free",
      "Upgrade again any time; history stays",
    ],
    refs: ["Change or cancel your plan"],
  },
  domain: {
    text: "Add a DNS record so replies come from your own address.",
    steps: [
      "Settings › Email › Domains",
      "Add the TXT and CNAME records shown",
      "Click Verify (DNS can take an hour)",
    ],
    refs: ["Connect your email domain"],
  },
};

// askai: docs side panel
export const docsNav = [
  "Introduction",
  "Authentication",
  "Errors",
  "Pagination",
  "Webhooks",
  "Rate limits",
];
export const askaiSuggest = [
  "How do I verify a webhook?",
  "What are the rate limits?",
  "Rotate an API key",
];
export const askaiAnswer = {
  q: "How do I verify a webhook?",
  intro:
    "Compute an HMAC-SHA256 of the raw body with your webhook secret and compare it to the Quanta-Signature header.",
  code: `const sig = req.headers["quanta-signature"];
const mac = hmac("sha256", secret, rawBody);
if (!safeEqual(sig, mac)) return res.status(400).end();`,
  after: "Reject events older than five minutes to stop replays.",
  refs: [
    { title: "Webhooks › Verifying signatures", path: "/docs/webhooks#verify" },
    { title: "Errors › 400 responses", path: "/docs/errors" },
  ],
};

// finder: product quiz
export const finderSteps = [
  { q: "Who is it for?", options: ["Me", "A gift", "The whole household"] },
  { q: "Which room?", options: ["Kitchen", "Living room", "Bedroom"] },
  { q: "Budget?", options: ["Under $40", "$40–$90", "Treat yourself"] },
];
export const products = [
  {
    id: "mug",
    name: "Ember stoneware mug set",
    price: 38,
    room: "Kitchen",
    tier: 0,
    tag: "Bestseller",
  },
  {
    id: "pot",
    name: "Cast iron casserole",
    price: 89,
    room: "Kitchen",
    tier: 1,
    tag: "Lifetime warranty",
  },
  {
    id: "knife",
    name: "Chef's knife and block",
    price: 140,
    room: "Kitchen",
    tier: 2,
    tag: "Hand finished",
  },
  {
    id: "throw",
    name: "Waffle-knit throw",
    price: 36,
    room: "Living room",
    tier: 0,
    tag: "8 colours",
  },
  {
    id: "lamp",
    name: "Paper globe lamp",
    price: 74,
    room: "Living room",
    tier: 1,
    tag: "Dimmable",
  },
  {
    id: "chair",
    name: "Oak reading chair",
    price: 420,
    room: "Living room",
    tier: 2,
    tag: "Made to order",
  },
  {
    id: "pill",
    name: "Linen pillowcase pair",
    price: 32,
    room: "Bedroom",
    tier: 0,
    tag: "Stonewashed",
  },
  {
    id: "duvet",
    name: "Linen duvet cover",
    price: 86,
    room: "Bedroom",
    tier: 1,
    tag: "Bestseller",
  },
  {
    id: "bed",
    name: "Wool mattress topper",
    price: 260,
    room: "Bedroom",
    tier: 2,
    tag: "100-night trial",
  },
];

// booking: clinic slots
export const services = [
  { id: "new", name: "First assessment", mins: 45, price: 75 },
  { id: "fu", name: "Follow-up", mins: 30, price: 55 },
  { id: "sport", name: "Sports massage", mins: 60, price: 65 },
];
export const days = [
  { id: "mon", label: "Mon 14", slots: ["09:00", "11:30", "16:15"] },
  { id: "tue", label: "Tue 15", slots: ["08:30", "10:00", "13:45", "17:30"] },
  { id: "wed", label: "Wed 16", slots: [] },
  { id: "thu", label: "Thu 17", slots: ["12:00", "18:00"] },
  { id: "fri", label: "Fri 18", slots: ["09:15", "10:45", "14:00"] },
];
export const physio = fake(7304, (f) => f.person.firstName());

// tracking: order lookup
export const orders = {
  "HW-48213": {
    item: "Linen duvet cover, oat",
    eta: "Thursday 17 Dec",
    steps: [
      { label: "Order placed", when: "Sat 12 Dec, 10:04", done: true },
      { label: "Packed", when: "Sun 13 Dec, 15:20", done: true },
      { label: "With courier", when: "Mon 14 Dec, 07:41", done: true },
      { label: "Out for delivery", when: "Expected Thu", done: false },
      { label: "Delivered", when: "", done: false },
    ],
  },
} as Record<
  string,
  {
    item: string;
    eta: string;
    steps: { label: string; when: string; done: boolean }[];
  }
>;
export const sampleOrder = "HW-48213";
export const pickups = [
  "Corner Store, 12 Elm St (0.3 mi)",
  "Post office, Market Sq (0.8 mi)",
  "Locker, Station Rd (1.1 mi)",
];

// lead: book-a-demo qualification
export const leadQs = [
  {
    id: "size",
    q: "How many people answer customer questions?",
    options: ["Just me", "2–10", "11–50", "50+"],
  },
  {
    id: "tool",
    q: "What do you use today?",
    options: [
      "Shared email",
      "Another help desk",
      "Spreadsheets",
      "Nothing yet",
    ],
  },
  {
    id: "when",
    q: "When do you want to switch?",
    options: ["This month", "This quarter", "Just looking"],
  },
];
export const rep = fake(7305, (f) => {
  const name = f.person.fullName();
  return {
    name,
    initials: initials(name),
    slots: ["Tue 10:00", "Tue 14:30", "Wed 11:00"],
  };
});

// handoff: queue
export const handoffLog = [
  { me: true, text: "I was charged twice for my October invoice" },
  {
    me: false,
    text: "Sorry about that. I can see two payments of $49 on 2 Oct. Refunds for duplicate charges need a person. Shall I pass you to the billing team with this summary?",
  },
];
export const handoffSummary = [
  "Duplicate charge, $49 × 2 on 2 Oct",
  "Card ending 4417",
  "Plan: Team, monthly",
];
export const queueStart = 4;

// offline
export const hours = [
  { d: "Mon–Fri", h: "8:00–18:00" },
  { d: "Sat", h: "10:00–14:00" },
  { d: "Sun", h: "Closed" },
];
export const offlineTopics = [
  "Order",
  "Returns",
  "Product question",
  "Something else",
];

// multilingual
export const langs = [
  {
    id: "en",
    name: "English",
    dir: "ltr",
    hi: "Hi! How can we help?",
    ask: "Where is my order?",
    reply: "Share your order number and I'll look it up.",
    ph: "Type a message…",
    send: "Send",
    chips: ["Track order", "Returns", "Sizes"],
  },
  {
    id: "es",
    name: "Español",
    dir: "ltr",
    hi: "¡Hola! ¿En qué podemos ayudarte?",
    ask: "¿Dónde está mi pedido?",
    reply: "Dime el número de pedido y lo busco.",
    ph: "Escribe un mensaje…",
    send: "Enviar",
    chips: ["Seguir pedido", "Devoluciones", "Tallas"],
  },
  {
    id: "de",
    name: "Deutsch",
    dir: "ltr",
    hi: "Hallo! Wie können wir helfen?",
    ask: "Wo ist meine Bestellung?",
    reply: "Nenne mir die Bestellnummer, dann schaue ich nach.",
    ph: "Nachricht schreiben…",
    send: "Senden",
    chips: ["Bestellung", "Rücksendung", "Größen"],
  },
  {
    id: "ar",
    name: "العربية",
    dir: "rtl",
    hi: "مرحبًا! كيف يمكننا المساعدة؟",
    ask: "أين طلبي؟",
    reply: "أرسل رقم الطلب وسأبحث عنه.",
    ph: "اكتب رسالة…",
    send: "إرسال",
    chips: ["تتبع الطلب", "الإرجاع", "المقاسات"],
  },
];

// consent
export const consentPoints = [
  "Chats are stored for 12 months to improve answers.",
  "An AI assistant replies first; a person can join.",
  "Don't share card numbers or passwords here.",
];

// carousel: quick replies and cards
export const carouselChips = ["New arrivals", "Under $40", "Best sellers"];
export const cards: Record<
  string,
  { name: string; price: number; img: string }[]
> = {
  "New arrivals": [
    { name: "Speckled serving bowl", price: 44, img: "hw-bowl" },
    { name: "Rattan pendant", price: 120, img: "hw-pendant" },
    { name: "Linen apron", price: 28, img: "hw-apron" },
    { name: "Glass carafe", price: 34, img: "hw-carafe" },
  ],
  "Under $40": [
    { name: "Ember mug set", price: 38, img: "hw-mugs" },
    { name: "Beeswax candle", price: 18, img: "hw-candle" },
    { name: "Tea towel trio", price: 22, img: "hw-towel" },
    { name: "Olive-wood spoon", price: 14, img: "hw-spoon" },
  ],
  "Best sellers": [
    { name: "Linen duvet cover", price: 86, img: "hw-duvet" },
    { name: "Cast iron casserole", price: 89, img: "hw-pot" },
    { name: "Waffle-knit throw", price: 36, img: "hw-throw" },
    { name: "Paper globe lamp", price: 74, img: "hw-lamp" },
  ],
};

// upload: screenshot
export const uploadIntro =
  "Something look wrong? Send a screenshot and I'll take a look.";
export const maxMb = 10;

// csat
export const csatFaces = ["Terrible", "Bad", "OK", "Good", "Great"];
export const csatReasons = {
  low: ["Slow reply", "Didn't solve it", "Had to repeat myself"],
  high: ["Quick", "Friendly", "Solved it"],
};
export const csatLog = [
  { me: true, text: "Can I swap the size of the throw I ordered?" },
  {
    me: false,
    text: "Done! The large throw replaces the medium, no extra charge. A return label is in your inbox.",
  },
  { me: true, text: "Perfect, thanks" },
];

// inline: embedded on a contact page
export const inlineIntro = {
  title: "Talk to sales",
  body: "Ask anything about plans, security or migrating. Our assistant answers now; a person follows up within a working day.",
  facts: ["SOC 2 Type II", "Migrate in a day", "Cancel any time"],
};
export const inlineQA: Record<string, string> = {
  "Do you offer a nonprofit discount?":
    "Yes: 50% off any plan for registered nonprofits. Send your registration number and we'll apply it.",
  "Can you import from our current help desk?":
    "We import tickets, contacts and macros from the common help desks, usually in under a day.",
  "Is there an annual discount?":
    "Annual billing saves two months on every paid plan.",
};

// mobile sheet
export const mobileChips = [
  "Where's my order?",
  "Return an item",
  "Talk to someone",
];
export const mobileReplies: Record<string, string> = {
  "Where's my order?":
    "Order HW-48213 is with the courier and should arrive Thursday.",
  "Return an item":
    "You have 60 days. Pick the item and I'll make a free label.",
  "Talk to someone": "Connecting you to the team. Typical reply: 3 minutes.",
};

// minimised: a chat in progress folded down
export const minLog = [
  { me: true, text: "Is the casserole oven-safe with the lid on?" },
  {
    me: false,
    text: "Yes, lid and all up to 260 °C. The knob is stainless steel.",
  },
];
export const minIncoming =
  "One more tip: preheat it empty for 5 minutes and it browns more evenly.";

// context: knows the cart
export const cart = [
  { id: "duvet", name: "Linen duvet cover", detail: "King · Oat", price: 86 },
  { id: "pot", name: "Cast iron casserole", detail: "24 cm · Sage", price: 89 },
];
export const cartQs: Record<string, { q: string; a: string }[]> = {
  duvet: [
    {
      q: "Will the king fit a super king?",
      a: "No, it's 230 × 220 cm. The super king is 260 × 220 cm and $8 more.",
    },
    {
      q: "Does linen shrink?",
      a: "It's pre-washed, so under 2% after the first wash at 40 °C.",
    },
  ],
  pot: [
    {
      q: "Does it work on induction?",
      a: "Yes, on every hob including induction.",
    },
    {
      q: "Is 24 cm big enough for four?",
      a: "It holds 3.8 L: a stew for four with leftovers.",
    },
  ],
};
export const freeShip = 60;
