// Demo data for the mail gallery section (src/components/mail-*.tscl): one made-up mailbox for Mara Okafor.
import { fake, fakeList, initials } from "~/lib/fake.ts";

// ponytail: a fixed "now" (Tue 15 Dec 2026, 09:30) so the server render and the browser agree; times below are
// pre-formatted against it rather than computed from Date.now().
export const today = "Tue 15 Dec";

export const me = {
  name: "Mara Okafor",
  ini: "MO",
  email: "mara@fieldnote.example",
};

export type Tab = "important" | "calendar" | "other";
export type Mail = {
  id: number;
  from: string;
  ini: string;
  email: string;
  subject: string;
  preview: string;
  body: string[];
  time: string;
  unread: boolean;
  starred: boolean;
  tab: Tab;
  labels: string[];
  attach: string;
  account: number;
};

// Brands are made up; people come from the seeded Faker below.
const seeds: [string | null, string, string, Tab, string, string, string][] = [
  [
    null,
    "Q1 roadmap review: notes and next steps",
    "Thanks all for the time today. I've pulled the decisions into one doc so we can stop re-litigating them.",
    "important",
    "Work",
    "09:12",
    "roadmap-q1.pdf",
  ],
  [
    "Kestrel Air",
    "Your trip to Lisbon: check-in opens tomorrow",
    "Flight KA 482 leaves Thu 17 Dec at 07:40. Check in online from 07:40 tomorrow to pick your seat.",
    "other",
    "Travel",
    "08:47",
    "",
  ],
  [
    null,
    "Invitation: Design crit @ Wed 16 Dec 14:00",
    "You've been invited to Design crit. Room 3B and on video. Bring the checkout flow.",
    "calendar",
    "Work",
    "08:30",
    "invite.ics",
  ],
  [
    null,
    "Re: Contract for the Larkspur rebrand",
    "Legal signed off on clause 7. Version 3 is attached with the payment schedule moved to net 30.",
    "important",
    "Clients",
    "08:02",
    "contract-v3.docx",
  ],
  [
    "Tidewater Bank",
    "Your December statement is ready",
    "Your statement for the account ending 4417 is ready to view. No action is needed.",
    "other",
    "Finance",
    "07:15",
    "",
  ],
  [
    null,
    "Coffee next week?",
    "I'm around the studio Tuesday and Wednesday. The new place on Harbour Street does a good flat white.",
    "important",
    "Personal",
    "Yesterday",
    "",
  ],
  [
    "The Sunday Margin",
    "Issue 112: The quiet return of the RSS reader",
    "This week: why feed readers are back, three apps worth trying and a reader question about inbox zero.",
    "other",
    "Newsletters",
    "Yesterday",
    "",
  ],
  [
    "Orbitly",
    "Deploy failed on main (build #4821)",
    "The build step exited with code 1 after 3m 12s. The last passing commit was a19c4e0.",
    "important",
    "Work",
    "Yesterday",
    "",
  ],
  [
    null,
    "Photos from the offsite",
    "Here are the good ones. The sunset group shot came out better than expected, everyone has their eyes open.",
    "important",
    "Personal",
    "Yesterday",
    "offsite.zip",
  ],
  [
    "Pinecrest Grocer",
    "Your order has shipped",
    "Order #77120 is on its way and should arrive Wednesday between 10:00 and 12:00.",
    "other",
    "Shopping",
    "Mon",
    "",
  ],
  [
    null,
    "Invoice INV-2207 is overdue",
    "A friendly nudge: invoice INV-2207 for the October retainer was due on 30 Nov. The PDF is attached again.",
    "important",
    "Finance",
    "Mon",
    "INV-2207.pdf",
  ],
  [
    "Field Notes Weekly",
    "Five type pairings that never fail",
    "A serif for headings, a grotesk for body, and four more pairings we keep coming back to.",
    "other",
    "Newsletters",
    "Sun",
    "",
  ],
  [
    null,
    "Re: Hiring panel for the design lead role",
    "Can you take the portfolio review slot on Thursday? I'll send the candidate pack tonight.",
    "important",
    "Work",
    "Sun",
    "",
  ],
  [
    null,
    "Invitation: 1:1 @ Fri 18 Dec 10:00",
    "Weekly 1:1. Agenda: the hiring plan and your goals for January.",
    "calendar",
    "Work",
    "Sat",
    "invite.ics",
  ],
  [
    "Tally Forms",
    "New response to 'Beta waitlist'",
    "Someone from a 40-person agency joined the waitlist and asked about team pricing.",
    "other",
    "Updates",
    "Fri",
    "",
  ],
  [
    null,
    "Draft for the case study, take a look?",
    "First pass at the Pinecrest case study. The numbers section still needs your sign-off.",
    "important",
    "Clients",
    "Fri",
    "case-study-draft.pdf",
  ],
];

const closings = [
  "Let me know what you think.",
  "No rush on this one.",
  "Happy to jump on a call if that's easier.",
  "Thanks again.",
];

export const mails: Mail[] = fake(5101, (f) =>
  seeds.map(([brand, subject, preview, tab, label, time, attach], i) => {
    const first = f.person.firstName();
    const last = f.person.lastName();
    const from = brand ?? `${first} ${last}`;
    const email = brand
      ? `hello@${brand.toLowerCase().replace(/[^a-z]+/g, "")}.example`
      : `${first.toLowerCase()}@${f.helpers.arrayElement(["larkspur", "pinecrest", "fieldnote", "harbour"])}.example`;
    return {
      id: i + 1,
      from,
      ini: initials(from),
      email,
      subject,
      preview,
      body: [preview, closings[i % closings.length], brand ? "" : first],
      time,
      unread: i < 5 || i === 7 || i === 10,
      starred: i === 3 || i === 10,
      tab,
      labels: [label],
      attach,
      account:
        label === "Personal" || label === "Shopping" ? 1 : i % 5 === 4 ? 2 : 0,
    };
  }),
);

export const accounts = [
  { name: "Work", email: "mara@fieldnote.example", dot: "bg-accent" },
  { name: "Personal", email: "mara.okafor@inbox.example", dot: "bg-success" },
  { name: "Larkspur", email: "hello@larkspur.example", dot: "bg-warning" },
];

export const labelTone: Record<string, string> = {
  Work: "bg-accent",
  Clients: "bg-success",
  Finance: "bg-warning",
  Personal: "bg-danger",
  Travel: "bg-accent-2",
  Newsletters: "bg-accent-3",
  Shopping: "bg-accent-4",
  Updates: "bg-muted",
};

export const folders = [
  { id: "inbox", label: "Inbox" },
  { id: "starred", label: "Starred" },
  { id: "archive", label: "Archive" },
  { id: "trash", label: "Trash" },
] as const;

export const tabs: { id: Tab; label: string }[] = [
  { id: "important", label: "Important" },
  { id: "calendar", label: "Calendar" },
  { id: "other", label: "Other" },
];

export const selectBy = ["all", "none", "read", "unread", "starred"];

// keyboard: Superhuman-style single-key commands
export const commands = [
  { key: "j", label: "Next conversation", short: "next" },
  { key: "k", label: "Previous conversation", short: "previous" },
  { key: "e", label: "Archive", short: "archive" },
  { key: "s", label: "Star or unstar", short: "star" },
  { key: "u", label: "Mark read or unread", short: "read" },
  { key: "enter", label: "Open conversation", short: "open" },
];
export const kbd =
  "border-border bg-surface rounded border px-1.5 font-mono text-[11px] leading-5";

// thread: one conversation, oldest first
export const thread = {
  subject: "Larkspur rebrand: logo round two",
  messages: [
    {
      from: "Inès Laurent",
      ini: "IL",
      time: "Thu 10 Dec, 16:04",
      to: "me, Theo",
      body: [
        "Hi both, round two of the logo is in the shared folder. We pushed the wordmark tighter and tried the bird in one weight.",
        "Could you get feedback to us by Monday?",
      ],
      quoted: "",
    },
    {
      from: "Theo Brandt",
      ini: "TB",
      time: "Thu 10 Dec, 17:22",
      to: "Inès, me",
      body: [
        "The single-weight bird is the one. It reads at favicon size now.",
      ],
      quoted: "Hi both, round two of the logo is in the shared folder.",
    },
    {
      from: "Mara Okafor",
      ini: "MO",
      time: "Fri 11 Dec, 09:10",
      to: "Inès, Theo",
      body: [
        "Agree with Theo. One ask: can we see the wordmark on the dark navy too?",
      ],
      quoted: "The single-weight bird is the one.",
    },
    {
      from: "Inès Laurent",
      ini: "IL",
      time: "Fri 11 Dec, 15:48",
      to: "me, Theo",
      body: ["Navy version added as page 4. It holds up."],
      quoted: "Can we see the wordmark on the dark navy too?",
    },
    {
      from: "Theo Brandt",
      ini: "TB",
      time: "Mon 14 Dec, 11:30",
      to: "Inès, me",
      body: [
        "Client call went well. They want to lock the bird and wordmark this week and move on to the type system.",
        "Mara, can you send the final files and the invoice for phase one?",
      ],
      quoted: "Navy version added as page 4. It holds up.",
    },
  ],
};

export const quickReplies = [
  "Sounds good, thanks!",
  "I'll send them today.",
  "Can we talk tomorrow?",
];

// invite
export const invite = {
  title: "Design crit",
  day: "Wed",
  date: "16",
  month: "Dec",
  time: "14:00 – 15:00",
  where: "Room 3B · video link in invite",
  organizer: "Priya Nair",
  attendees: [
    { name: "Priya Nair", ini: "PN", status: "yes" },
    { name: "Theo Brandt", ini: "TB", status: "yes" },
    { name: "Jonas Weber", ini: "JW", status: "maybe" },
    { name: "Aisha Bello", ini: "AB", status: "" },
  ],
  // the rest of Mara's Wednesday; the 13:30 slot overlaps the invite
  agenda: [
    { time: "10:00", end: "10:30", title: "Standup" },
    { time: "13:30", end: "14:30", title: "Lunch with Inès" },
    { time: "16:00", end: "17:00", title: "Hiring sync" },
  ],
  proposals: ["15:00 – 16:00", "Thu 17 Dec 10:00", "Thu 17 Dec 14:00"],
};

export const answers = [
  { id: "yes", label: "Yes" },
  { id: "maybe", label: "Maybe" },
  { id: "no", label: "No" },
];

// receipts: sent mail with open tracking
export const sent = [
  {
    id: 1,
    to: "Theo Brandt",
    ini: "TB",
    subject: "Final logo files and phase one invoice",
    time: "09:05",
    opens: [
      { when: "09:21", device: "Mac · Lisbon" },
      { when: "09:24", device: "iPhone · Lisbon" },
      { when: "09:28", device: "iPhone · Lisbon" },
    ],
  },
  {
    id: 2,
    to: "Pinecrest Grocer",
    ini: "PG",
    subject: "Case study numbers for sign-off",
    time: "Yesterday",
    opens: [{ when: "Yesterday 17:40", device: "Windows · Leeds" }],
  },
  {
    id: 3,
    to: "Jonas Weber",
    ini: "JW",
    subject: "Portfolio review slot on Thursday",
    time: "Yesterday",
    opens: [],
  },
  {
    id: 4,
    to: "Aisha Bello",
    ini: "AB",
    subject: "Re: Hiring panel for the design lead role",
    time: "Mon",
    opens: [{ when: "Mon 18:02", device: "Android · Lagos" }],
  },
];

// digest: newsletters read as one feed
export const issues = [
  {
    id: 1,
    pub: "The Sunday Margin",
    title: "The quiet return of the RSS reader",
    time: "Yesterday",
    img: "mail-feed-rss",
    text: [
      "Feed readers never really left; they just stopped being cool. This year three of them shipped redesigns and two added newsletter inboxes.",
      "The pitch is the same as 2005: you pick the sources, nothing is ranked, and the unread count is honest. What changed is that newsletters now arrive there too.",
    ],
  },
  {
    id: 2,
    pub: "Field Notes Weekly",
    title: "Five type pairings that never fail",
    time: "Sun",
    img: "mail-feed-type",
    text: [
      "A serif for headings and a grotesk for body is the safe default, and it's safe because it works.",
      "Our other four: a slab with a humanist sans, two weights of one family, a mono for numbers, and a display face used exactly once per page.",
    ],
  },
  {
    id: 3,
    pub: "Commute Notes",
    title: "The bike-share map that finally got it right",
    time: "Sat",
    img: "mail-feed-bike",
    text: [
      "Show the docks with space, not just the docks with bikes. It sounds obvious until you've circled a full station at 08:55.",
    ],
  },
  {
    id: 4,
    pub: "The Sunday Margin",
    title: "Reader mailbag: is inbox zero worth it?",
    time: "Fri",
    img: "mail-feed-zero",
    text: [
      "Short answer: zero is a by-product, not a goal. Archive what's done, snooze what isn't yours yet, and let the rest sit.",
    ],
  },
];

// screener: first-time senders waiting for a yes or no
export const strangers = fakeList(5102, 5, (f, i) => {
  const name =
    i === 2
      ? "Brightpath Webinars"
      : `${f.person.firstName()} ${f.person.lastName()}`;
  return {
    id: i + 1,
    name,
    ini: initials(name),
    email:
      i === 2
        ? "events@brightpath.example"
        : `${name.split(" ")[0].toLowerCase()}@${f.helpers.arrayElement(["gmail", "studio", "agency"])}.example`,
    subject: [
      "Loved your talk on design tokens",
      "Quick question about the Larkspur project",
      "Last chance: 5 growth hacks webinar",
      "Intro from Priya",
      "Freelance illustrator, portfolio attached",
    ][i],
  };
});
export const destinations = ["Imbox", "The Feed", "Paper Trail"];

// compose / reply
export const contacts = [
  { name: "Theo Brandt", email: "theo@larkspur.example" },
  { name: "Inès Laurent", email: "ines@larkspur.example" },
  { name: "Priya Nair", email: "priya@fieldnote.example" },
  { name: "Jonas Weber", email: "jonas@fieldnote.example" },
  { name: "Aisha Bello", email: "aisha@harbour.example" },
];
export const modes = [
  { id: "reply", label: "Reply", to: "Theo Brandt" },
  { id: "all", label: "Reply all", to: "Theo Brandt, Inès Laurent" },
  { id: "forward", label: "Forward", to: "" },
];
export const UNDO_SECONDS = 5;

// schedule: presets resolved against the fixed now above
export const sendPresets = [
  { label: "Tomorrow morning", when: "Wed 16 Dec, 08:00" },
  { label: "Tomorrow afternoon", when: "Wed 16 Dec, 13:00" },
  { label: "Monday morning", when: "Mon 21 Dec, 08:00" },
];
export const scheduled = [
  {
    id: 1,
    to: "Pinecrest Grocer",
    subject: "Monthly report: November",
    when: "Wed 16 Dec, 08:00",
  },
  {
    id: 2,
    to: "Inès Laurent",
    subject: "Happy new year, and the phase two plan",
    when: "Mon 4 Jan, 09:00",
  },
];

// snooze
export const snoozeOptions = [
  { label: "Later today", when: "Today, 13:00", at: 1 },
  { label: "Tomorrow", when: "Wed, 08:00", at: 2 },
  { label: "This weekend", when: "Sat, 09:00", at: 3 },
  { label: "Next week", when: "Mon, 08:00", at: 4 },
];
export const clockSteps = [
  "Tue 09:30",
  "Tue 13:00",
  "Wed 08:00",
  "Sat 09:00",
  "Mon 08:00",
];

// search
export const operators = [
  { op: "from:", hint: "Sender name or address" },
  { op: "has:attachment", hint: "Only mail with files" },
  { op: "is:unread", hint: "Not opened yet" },
  { op: "is:starred", hint: "Starred by you" },
  { op: "label:", hint: "One label" },
];
export const quick = [
  { op: "has:attachment", label: "Has attachment" },
  { op: "is:unread", label: "Unread" },
  { op: "is:starred", label: "Starred" },
];
export const recentSearches = [
  "from:theo has:attachment",
  "invoice",
  "label:travel",
];

// labels: a nested folder tree as Fastmail and Outlook draw it
export const tree = [
  { id: "Work", parent: "" },
  { id: "Clients", parent: "Work" },
  { id: "Finance", parent: "Work" },
  { id: "Personal", parent: "" },
  { id: "Travel", parent: "Personal" },
  { id: "Shopping", parent: "Personal" },
  { id: "Newsletters", parent: "" },
  { id: "Updates", parent: "" },
];
export const swatches = [
  "bg-accent",
  "bg-success",
  "bg-warning",
  "bg-danger",
  "bg-accent-2",
];

// masks: one made-up address per site, forwarding to me.email (Firefox Relay / Fastmail Masked Email)
export type MaskMode = "all" | "promos" | "none";
export const maskModes: { id: MaskMode; label: string }[] = [
  { id: "all", label: "Forward all" },
  { id: "promos", label: "Block promos" },
  { id: "none", label: "Block all" },
];
export const maskDomain = "relay.example";
export const maskWords = fake(2207, (f) => ({
  adj: Array.from({ length: 12 }, () =>
    f.word.adjective({ length: { min: 4, max: 7 } }),
  ),
  noun: Array.from({ length: 12 }, () => f.animal.type().replace(/\W/g, "")),
}));
export type Mask = {
  id: number;
  site: string;
  address: string;
  mode: MaskMode;
  forwarded: number;
  blocked: number;
  used: string;
  leak: string;
};
// leak: a hint that the address reached senders the site never named, the reason masks exist
export const masks: Mask[] = [
  ["Kestrel Air", "all", 18, 0, "8 Dec", ""],
  [
    "Paperleaf Books",
    "promos",
    6,
    41,
    "2 Dec",
    "41 promos from 9 senders you never gave this address to",
  ],
  ["Northwind Gym", "all", 4, 0, "28 Nov", ""],
  ["Orbit Rewards", "none", 0, 112, "14 Oct", ""],
  ["Halcyon Rentals", "all", 11, 2, "11 Dec", ""],
].map(([site, mode, forwarded, blocked, used, leak], i) => ({
  id: i + 1,
  site: site as string,
  address:
    `${maskWords.adj[i]}.${maskWords.noun[i]}${17 + i * 13}@${maskDomain}`.toLowerCase(),
  mode: mode as MaskMode,
  forwarded: forwarded as number,
  blocked: blocked as number,
  used: used as string,
  leak: leak as string,
}));

// signature
export const signatures = [
  {
    id: 1,
    name: "Work",
    full: "Mara Okafor",
    role: "Design Director, Fieldnote",
    phone: "+44 20 7946 0123",
    link: "fieldnote.example",
  },
  {
    id: 2,
    name: "Personal",
    full: "Mara",
    role: "",
    phone: "",
    link: "",
  },
];

export const sigFields: {
  key: "full" | "role" | "phone" | "link";
  label: string;
}[] = [
  { key: "full", label: "Name" },
  { key: "role", label: "Title" },
  { key: "phone", label: "Phone" },
  { key: "link", label: "Website" },
];

// vacation
export const oooTemplates = [
  {
    label: "Holiday",
    subject: "Out of office until 4 January",
    text: "Thanks for your email. I'm away until Monday 4 January with no access to email. For anything urgent, contact Priya at priya@fieldnote.example.",
  },
  {
    label: "Conference",
    subject: "At a conference this week",
    text: "I'm at a conference until Friday and checking email once a day. Expect a slower reply than usual.",
  },
  {
    label: "Parental leave",
    subject: "On parental leave",
    text: "I'm on parental leave until March. Theo (theo@larkspur.example) is covering my clients in the meantime.",
  },
];

export const avatar =
  "bg-accent-soft text-fg grid size-9 flex-none place-items-center rounded-full text-[11px] font-semibold";
export const iconBtn =
  "text-muted hover:text-fg hover:bg-surface-2 grid size-8 flex-none place-items-center rounded-full";
// grid-cols-[minmax(0,1fr)]: single-column grids built on it can't grow past the preview
export const frame =
  "rounded-theme border-border bg-surface grid-cols-[minmax(0,1fr)] overflow-hidden border";
