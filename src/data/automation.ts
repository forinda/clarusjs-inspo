// Demo data for the automation gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

// Fake app tiles: a hue per app, so logos stay made up and theme-neutral.
export const appHue: Record<string, number> = {
  Ledgerly: 250,
  Pinecall: 150,
  Mailbarn: 30,
  Taskwell: 300,
  Formjar: 200,
  Billcove: 85,
  Sheetly: 140,
  Hirebay: 0,
  Helpnest: 330,
  Signloft: 270,
  Tidewire: 220,
  Calendo: 50,
  Paysprout: 120,
  Drivebox: 230,
  Shipcrate: 20,
  Pulsedesk: 180,
  Quotewell: 60,
  Rostery: 280,
};

export const ops = ["is over", "is under", "equals", "contains"];

export const condFields = [
  "Team size",
  "Country",
  "Email domain",
  "Plan interest",
];

export const numOps = ["is over", "is under", "equals"];

export const textOps = ["is", "is not", "contains"];

export const actionKinds: Record<
  string,
  { label: string; app: string; ph: string }
> = {
  message: { label: "Post a message in", app: "Pinecall", ph: "#channel" },
  email: { label: "Send an email to", app: "Mailbarn", ph: "person or list" },
  task: { label: "Create a task for", app: "Taskwell", ph: "assignee" },
  field: {
    label: "Set a field on the record",
    app: "Ledgerly",
    ph: "Field = value",
  },
  sheet: { label: "Add a row to", app: "Sheetly", ph: "sheet name" },
};

export const appCats = [
  "All",
  "CRM",
  "Communication",
  "Productivity",
  "Finance",
  "HR",
  "Support",
  "Operations",
];

export const who = fakeList(
  4101,
  6,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const runFilters = ["All", "Failed", "Running", "Succeeded"];

export const ppl = fakeList(
  4202,
  8,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const monNames = [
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

export const minuteOpts = [0, 5, 10, 15, 20, 30, 45];

export const tplCats = [
  "All",
  "Sales",
  "Finance",
  "HR",
  "Support",
  "Operations",
];

export const formFields = [
  { k: "full_name", label: "Full name", sample: "Amara Okafor" },
  {
    k: "work_email",
    label: "Work email",
    sample: "amara@harborfreight.example",
  },
  { k: "company", label: "Company", sample: "Harbor Freightworks" },
  { k: "team_size", label: "Team size", sample: "51–200" },
  { k: "phone", label: "Phone", sample: "+44 20 7946 0321" },
  {
    k: "message",
    label: "What do you need?",
    sample: "Route planning for 40 vans.",
  },
];

// Derived sources: split one field so it fills two targets.
export const derivedSrc = [
  { k: "full_name:first", label: "Full name → first word" },
  { k: "full_name:rest", label: "Full name → rest" },
];

export const targets = [
  { k: "first", label: "First name", req: true, guess: "full_name:first" },
  { k: "last", label: "Last name", req: true, guess: "full_name:rest" },
  { k: "email", label: "Email", req: true, guess: "work_email" },
  { k: "company", label: "Company", req: false, guess: "company" },
  { k: "size", label: "Employees", req: false, guess: "team_size" },
  { k: "phone", label: "Phone", req: false, guess: "phone" },
  { k: "notes", label: "Notes", req: false, guess: "message" },
  { k: "source", label: "Lead source", req: false, guess: "fixed" },
];

// ---------- automation-more variants ----------

// webhook: a catch hook and the events it has received
export const hookUrl = "https://hooks.tidewire.example/c/8812/k4p2q";
export type HookEvent = {
  id: string;
  name: string;
  at: string;
  body: Record<string, unknown>;
};
export const hookEvents: HookEvent[] = [
  {
    id: "evt_93kd",
    name: "order.paid",
    at: "10:42:18",
    body: {
      order: "NL-20418",
      customer: { name: "Harbor Freightworks", email: "ap@harbor.example" },
      total: 1840.5,
      currency: "GBP",
      items: 3,
    },
  },
  {
    id: "evt_93kc",
    name: "order.created",
    at: "10:41:55",
    body: {
      order: "NL-20418",
      customer: { name: "Harbor Freightworks" },
      total: 1840.5,
      status: "pending",
    },
  },
  {
    id: "evt_93ka",
    name: "customer.updated",
    at: "09:17:02",
    body: { customer: "cus_77a1", changed: ["billing_email"], plan: "Pro" },
  },
];
// "Send test event" cycles through these
export const hookTests: Omit<HookEvent, "id" | "at">[] = [
  {
    name: "order.refunded",
    body: { order: "NL-20391", amount: 120, reason: "damaged" },
  },
  {
    name: "order.paid",
    body: { order: "NL-20422", total: 312, currency: "GBP", items: 1 },
  },
  {
    name: "customer.created",
    body: { customer: "cus_77b9", email: "ops@lindenmill.example" },
  },
];

// usage: tasks per day this cycle (day 1..18 of 30) and top workflows
export const usagePlan = 20000;
export const usageDay = 18;
export const cycleDays = 30;
export const usageCycles: Record<string, number[]> = {
  "This cycle": [
    520, 610, 580, 240, 210, 690, 720, 750, 700, 680, 260, 230, 810, 790, 820,
    860, 840, 300,
  ],
  "Last cycle": [
    410, 450, 470, 180, 160, 520, 540, 560, 590, 530, 200, 190, 610, 640, 600,
    620, 650, 230, 210, 640, 660, 700, 690, 650, 260, 240, 700, 720, 710, 690,
  ],
};
export const usageFlows = [
  { name: "Sync paid orders to Sheetly", tasks: 4120 },
  { name: "New lead → Ledgerly + Pinecall", tasks: 2890 },
  { name: "Invoice reminders", tasks: 1730 },
  { name: "Support ticket triage", tasks: 1210 },
  { name: "Everything else (11)", tasks: 940 },
];
export const overagePer1k = 7.5;

// applets: "If this, then that" cards
export const applets = [
  {
    id: "a1",
    if: "a form is submitted in Formjar",
    then: "add a row in Sheetly",
    users: "12k",
    on: true,
  },
  {
    id: "a2",
    if: "a deal is won in Ledgerly",
    then: "post to #wins in Pinecall",
    users: "8.4k",
    on: true,
  },
  {
    id: "a3",
    if: "an invoice is overdue in Billcove",
    then: "email the customer from Mailbarn",
    users: "5.1k",
    on: false,
  },
  {
    id: "a4",
    if: "a hire is marked started in Hirebay",
    then: "create onboarding tasks in Taskwell",
    users: "3.9k",
    on: false,
  },
  {
    id: "a5",
    if: "a ticket is tagged urgent in Helpnest",
    then: "page the on-call in Pinecall",
    users: "2.7k",
    on: false,
  },
  {
    id: "a6",
    if: "a contract is signed in Signloft",
    then: "move the deal to Won in Ledgerly",
    users: "2.2k",
    on: false,
  },
];

// datapicker: outputs of earlier steps you can insert
export const pickSteps = [
  {
    step: "1. Deal won",
    app: "Ledgerly",
    fields: [
      { k: "Deal name", v: "Fleet routing, 40 vans" },
      { k: "Amount", v: "£18,400" },
      { k: "Owner", v: "Priya Raman" },
      { k: "Close date", v: "14 Dec" },
    ],
  },
  {
    step: "2. Find company",
    app: "Ledgerly",
    fields: [
      { k: "Company", v: "Harbor Freightworks" },
      { k: "Plan", v: "Scale" },
      { k: "Region", v: "UK North" },
    ],
  },
];
export const pickStart =
  "🎉 {{Owner}} just closed {{Deal name}} for {{Amount}}";

// errors: failures grouped by cause
export type ErrGroup = {
  id: string;
  title: string;
  flow: string;
  step: string;
  count: number;
  first: string;
  last: string;
  spark: number[];
  hint: string;
  status: "open" | "resolved" | "muted";
};
export const errGroups: ErrGroup[] = [
  {
    id: "E1",
    title: "Ledgerly: 401 token expired",
    flow: "New lead → Ledgerly + Pinecall",
    step: "Create contact",
    count: 38,
    first: "Today 06:12",
    last: "2 min ago",
    spark: [0, 0, 1, 2, 6, 9, 11, 9],
    hint: "The Ledgerly connection expired at 06:00. Reconnect it, then replay the 38 runs.",
    status: "open",
  },
  {
    id: "E2",
    title: "Sheetly: row limit reached (10,000)",
    flow: "Sync paid orders to Sheetly",
    step: "Add row",
    count: 14,
    first: "Yesterday 22:40",
    last: "1 h ago",
    spark: [1, 2, 2, 1, 3, 2, 2, 1],
    hint: "Archive last year's rows or point the step at a new sheet.",
    status: "open",
  },
  {
    id: "E3",
    title: "Mailbarn: invalid recipient",
    flow: "Invoice reminders",
    step: "Send email",
    count: 3,
    first: "Mon 09:00",
    last: "Mon 09:02",
    spark: [0, 3, 0, 0, 0, 0, 0, 0],
    hint: "Three customers have no billing email. Add a filter so the step skips them.",
    status: "open",
  },
  {
    id: "E4",
    title: "Timeout calling webhook",
    flow: "Support ticket triage",
    step: "Call webhook",
    count: 6,
    first: "Sun 11:20",
    last: "Sun 11:48",
    spark: [0, 0, 0, 6, 0, 0, 0, 0],
    hint: "The receiving server was down for 30 minutes.",
    status: "resolved",
  },
];

// ai: drafts generated from a description, picked by keyword
export type AiStep = {
  app: string;
  title: string;
  detail: string;
  connected: boolean;
};
export const aiExamples = [
  "When an invoice is 7 days overdue, email the customer and tell finance",
  "Send new leads from the website form to the CRM and ping sales",
  "Every Monday, post last week's sales total to the team chat",
];
export const aiPlans: { key: string; name: string; steps: AiStep[] }[] = [
  {
    key: "invoice",
    name: "Overdue invoice follow-up",
    steps: [
      {
        app: "Billcove",
        title: "Invoice becomes overdue",
        detail: "7 days after due date",
        connected: true,
      },
      {
        app: "Mailbarn",
        title: "Email the customer",
        detail: "Template: Friendly reminder",
        connected: true,
      },
      {
        app: "Pinecall",
        title: "Post in #finance",
        detail: "Invoice, customer, amount",
        connected: false,
      },
    ],
  },
  {
    key: "lead",
    name: "Website lead to CRM",
    steps: [
      {
        app: "Formjar",
        title: "Form submitted",
        detail: "Form: Contact sales",
        connected: true,
      },
      {
        app: "Ledgerly",
        title: "Create or update contact",
        detail: "Match on email",
        connected: true,
      },
      {
        app: "Pinecall",
        title: "Post in #sales",
        detail: "Name, company, message",
        connected: false,
      },
    ],
  },
  {
    key: "monday",
    name: "Weekly sales recap",
    steps: [
      {
        app: "Tidewire",
        title: "Every Monday at 09:00",
        detail: "Europe/London",
        connected: true,
      },
      {
        app: "Ledgerly",
        title: "Sum deals won last week",
        detail: "Stage = Won",
        connected: true,
      },
      {
        app: "Pinecall",
        title: "Post in #team",
        detail: "Total and top 3 deals",
        connected: false,
      },
    ],
  },
];

// versions: published versions of one workflow, each a list of steps
export const versions = [
  {
    v: 7,
    by: "Priya Raman",
    at: "Today 11:02",
    msg: "Skip customers with no billing email",
    steps: [
      "Invoice overdue",
      "Filter: has billing email",
      "Send reminder email",
      "Post in #finance",
    ],
  },
  {
    v: 6,
    by: "Tomás Rivera",
    at: "Mon 16:40",
    msg: "Post to #finance instead of #ops",
    steps: ["Invoice overdue", "Send reminder email", "Post in #finance"],
  },
  {
    v: 5,
    by: "Priya Raman",
    at: "2 Dec",
    msg: "Wait 7 days, not 3",
    steps: [
      "Invoice overdue",
      "Wait 7 days",
      "Send reminder email",
      "Post in #ops",
    ],
  },
  {
    v: 4,
    by: "Aisha Bello",
    at: "28 Nov",
    msg: "First version",
    steps: ["Invoice overdue", "Wait 3 days", "Send reminder email"],
  },
];

// connections: connected app accounts
export type Conn = {
  app: string;
  account: string;
  status: "ok" | "expiring" | "broken";
  note: string;
  flows: string[];
};
export const conns: Conn[] = [
  {
    app: "Ledgerly",
    account: "ops@northloop.example",
    status: "broken",
    note: "Token expired today 06:00",
    flows: [
      "New lead → Ledgerly + Pinecall",
      "Weekly sales recap",
      "Deal won → invoice",
    ],
  },
  {
    app: "Pinecall",
    account: "Northloop workspace",
    status: "ok",
    note: "Connected 4 Sep",
    flows: ["New lead → Ledgerly + Pinecall", "Support ticket triage"],
  },
  {
    app: "Sheetly",
    account: "finance@northloop.example",
    status: "expiring",
    note: "Access ends in 3 days",
    flows: ["Sync paid orders to Sheetly"],
  },
  {
    app: "Mailbarn",
    account: "hello@northloop.example",
    status: "ok",
    note: "Connected 12 Aug",
    flows: ["Invoice reminders"],
  },
  {
    app: "Billcove",
    account: "Northloop Supply Ltd",
    status: "ok",
    note: "Connected 2 Jul",
    flows: [],
  },
];

// replay: one past run, step by step
export const replaySteps = [
  {
    app: "Formjar",
    title: "Form submitted",
    ms: 0,
    input: { form: "Contact sales" },
    output: {
      name: "Amara Okafor",
      email: "amara@harbor.example",
      team: "51–200",
    },
  },
  {
    app: "Tidewire",
    title: "Filter: team over 50",
    ms: 4,
    input: { team: "51–200" },
    output: { passed: true },
  },
  {
    app: "Ledgerly",
    title: "Create contact",
    ms: 412,
    input: { email: "amara@harbor.example", company: "Harbor Freightworks" },
    output: { id: "ct_5512", created: true },
  },
  {
    app: "Pinecall",
    title: "Post in #sales",
    ms: 230,
    input: {
      channel: "#sales",
      text: "New lead: Amara Okafor (Harbor Freightworks)",
    },
    output: { ts: "1765.0042", ok: true },
  },
  {
    app: "Taskwell",
    title: "Create follow-up task",
    ms: 1890,
    input: { assignee: "Priya Raman", due: "+1 day" },
    output: { error: "429 Too Many Requests", retried: 2 },
  },
];

// escalation: who gets paged, and when
export const escTargets = [
  "On-call engineer",
  "Team lead",
  "Engineering manager",
  "Whole team",
  "Head of operations",
];
export const escChannels = ["Push", "SMS", "Phone call", "Pinecall DM"];
export const escStart = [
  { who: "On-call engineer", via: "Push", wait: 5 },
  { who: "Team lead", via: "SMS", wait: 10 },
  { who: "Engineering manager", via: "Phone call", wait: 15 },
];

// sequence: an onboarding email sequence
export const seqStart = [
  { subject: "Welcome to Tidewire", wait: 0, open: 68 },
  { subject: "Connect your first app", wait: 2, open: 51 },
  { subject: "Three templates teams start with", wait: 3, open: 44 },
  { subject: "How Northloop saves 6 hours a week", wait: 5, open: 37 },
];

// parser: one sample email and the fields to pull out of it
export const parseEmail = [
  ["Hi", "team,", "please", "ship", "order"],
  ["#NL-20418", "to", "Harbor", "Freightworks", "by"],
  ["Friday", "19", "Dec.", "Total", "£1,840.50"],
  ["incl.", "VAT.", "Contact:", "ap@harbor.example"],
];
export const parseFields = ["Order", "Customer", "Ship by", "Total", "Email"];
