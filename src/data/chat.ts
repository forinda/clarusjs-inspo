// Demo data for the chat gallery section (src/components/chat-*.tscl): people, channels, threads and copy for a
// made-up team messenger ("Relay") and its personal and support siblings. Names come from seeded Faker.
import { fakeList } from "~/lib/fake.ts";

export type Presence = "active" | "away" | "dnd" | "offline";
export interface Person {
  name: string;
  first: string;
  role: string;
  presence: Presence;
  tint: number;
}
const presences: Presence[] = [
  "active",
  "active",
  "away",
  "active",
  "dnd",
  "offline",
  "active",
  "offline",
  "away",
  "active",
];
export const people: Person[] = fakeList(4101, 10, (f, i) => {
  const first = f.person.firstName();
  return {
    first,
    name: `${first} ${f.person.lastName()}`,
    role: f.person.jobTitle(),
    presence: presences[i],
    tint: i % 4,
  };
});
export const me = "You";

// Avatar tints, by person.tint.
export const tints = [
  "bg-accent-soft text-accent",
  "bg-accent-2/20 text-accent-2",
  "bg-accent-3/20 text-accent-3",
  "bg-accent-4/20 text-accent-4",
];
export const nameTints = [
  "text-accent",
  "text-accent-2",
  "text-accent-3",
  "text-accent-4",
];
export const presenceDot: Record<Presence, string> = {
  active: "bg-success",
  away: "bg-warning",
  dnd: "bg-danger",
  offline: "bg-muted",
};
export const presenceLabel: Record<Presence, string> = {
  active: "Active",
  away: "Away",
  dnd: "Do not disturb",
  offline: "Offline",
};

export interface Msg {
  id: number;
  who: number; // index into people; -1 is you
  text: string;
  at: string;
}
const p = (i: number) => people[i].first;

// workspace: Slack-style channels and DMs
export interface Room {
  id: string;
  name: string;
  kind: "channel" | "dm";
  unread: number;
  mention: boolean;
  topic: string;
  person?: number;
}
export const rooms: Room[] = [
  {
    id: "general",
    name: "general",
    kind: "channel",
    unread: 0,
    mention: false,
    topic: "Company-wide news and questions",
  },
  {
    id: "design",
    name: "design",
    kind: "channel",
    unread: 4,
    mention: true,
    topic: "Crits, files and the Friday review",
  },
  {
    id: "launch",
    name: "launch-q3",
    kind: "channel",
    unread: 2,
    mention: false,
    topic: "Everything for the September launch",
  },
  {
    id: "random",
    name: "random",
    kind: "channel",
    unread: 0,
    mention: false,
    topic: "Lunch photos and the office plant",
  },
  {
    id: "dm0",
    name: people[0].name,
    kind: "dm",
    unread: 1,
    mention: true,
    topic: people[0].role,
    person: 0,
  },
  {
    id: "dm2",
    name: people[2].name,
    kind: "dm",
    unread: 0,
    mention: false,
    topic: people[2].role,
    person: 2,
  },
  {
    id: "dm4",
    name: people[4].name,
    kind: "dm",
    unread: 0,
    mention: false,
    topic: people[4].role,
    person: 4,
  },
];
export const roomMsgs: Record<string, Msg[]> = {
  general: [
    {
      id: 1,
      who: 3,
      text: "Office is closed Monday for the bank holiday.",
      at: "9:02",
    },
    {
      id: 2,
      who: 6,
      text: "Reminder: all-hands moves to 3pm this week.",
      at: "9:30",
    },
  ],
  design: [
    {
      id: 1,
      who: 1,
      text: "New onboarding flows are up in the Q3 file.",
      at: "10:12",
    },
    {
      id: 2,
      who: 0,
      text: "Love the empty states. Can we try the darker header?",
      at: "10:15",
    },
    { id: 3, who: 1, text: "Sure, pushing a variant in 10.", at: "10:16" },
    {
      id: 4,
      who: 3,
      text: `@${p(9)} can you sanity-check contrast on the badges?`,
      at: "10:31",
    },
  ],
  launch: [
    {
      id: 1,
      who: 2,
      text: "Press kit is final. Embargo lifts Tuesday 9am CET.",
      at: "11:00",
    },
    {
      id: 2,
      who: 8,
      text: "Landing page copy approved by legal.",
      at: "11:24",
    },
  ],
  random: [
    {
      id: 1,
      who: 7,
      text: "The plant has a new leaf. Morale is up.",
      at: "Mon",
    },
  ],
  dm0: [{ id: 1, who: 0, text: "Got 5 minutes before the crit?", at: "10:40" }],
  dm2: [
    { id: 1, who: -1, text: "Sent the invoice over, thanks!", at: "Yesterday" },
  ],
  dm4: [
    { id: 1, who: 4, text: "Heads down until 2, ping me after.", at: "8:55" },
  ],
};
export const autoReplies = [
  "Makes sense, thanks!",
  "On it.",
  "Can we pick this up after lunch?",
  "Nice, ship it.",
  "Let me check and get back to you.",
];

// thread: channel messages with replies
export interface Reply {
  who: number;
  text: string;
  at: string;
}
export interface Post extends Msg {
  replies: Reply[];
  echo?: boolean; // a thread reply also sent to the channel
}
export const threadPosts: Post[] = [
  {
    id: 1,
    who: 2,
    text: "Draft of the pricing page is ready for review. Comments in thread please.",
    at: "9:14",
    replies: [
      {
        who: 0,
        text: "The comparison table reads well. Can we drop the 4th tier?",
        at: "9:20",
      },
      { who: 5, text: "Agree, three is plenty.", at: "9:26" },
      { who: 2, text: "Done. Updated link in the doc.", at: "9:41" },
    ],
  },
  {
    id: 2,
    who: 6,
    text: "Who owns the status page copy for the outage last week?",
    at: "10:02",
    replies: [
      { who: 3, text: "Me. I'll post the postmortem by EOD.", at: "10:05" },
    ],
  },
  {
    id: 3,
    who: 1,
    text: "Standup notes are pinned in the channel.",
    at: "10:30",
    replies: [],
  },
];

// mentions: who can be @mentioned and the broadcast handles
export const broadcast = [
  { handle: "here", hint: "Notify everyone online in #design", count: 12 },
  { handle: "channel", hint: "Notify all 48 members of #design", count: 48 },
];
export const mentionSeed: Msg[] = [
  {
    id: 1,
    who: 1,
    text: `Friday crit agenda is in the doc, @${p(0)} you're up first.`,
    at: "9:10",
  },
];

// huddle
export const huddleMsgs: Msg[] = [
  { id: 1, who: 0, text: "Quick huddle on the launch checklist?", at: "14:01" },
  { id: 2, who: 6, text: "Joining in 2.", at: "14:02" },
];
export const huddleJoiners = [0, 6, 3];

// channel browser
export interface Channel {
  id: string;
  name: string;
  about: string;
  members: number;
  joined: boolean;
  private: boolean;
}
export const channels: Channel[] = [
  {
    id: "c1",
    name: "design",
    about: "Crits, files and the Friday review",
    members: 48,
    joined: true,
    private: false,
  },
  {
    id: "c2",
    name: "eng-frontend",
    about: "Web app, design system and build tooling",
    members: 31,
    joined: false,
    private: false,
  },
  {
    id: "c3",
    name: "launch-q3",
    about: "Everything for the September launch",
    members: 22,
    joined: true,
    private: false,
  },
  {
    id: "c4",
    name: "customer-voice",
    about: "Quotes and calls worth sharing",
    members: 64,
    joined: false,
    private: false,
  },
  {
    id: "c5",
    name: "leadership",
    about: "Planning and hiring",
    members: 7,
    joined: false,
    private: true,
  },
  {
    id: "c6",
    name: "random",
    about: "Lunch photos and the office plant",
    members: 112,
    joined: true,
    private: false,
  },
  {
    id: "c7",
    name: "incidents",
    about: "Live incidents only, no chatter",
    members: 40,
    joined: false,
    private: false,
  },
  {
    id: "c8",
    name: "book-club",
    about: "One book a month, no spoilers",
    members: 15,
    joined: false,
    private: false,
  },
];

// dm (iMessage-style)
export interface Bubble {
  id: number;
  mine: boolean;
  text: string;
  gap?: string; // a time label shown above when the conversation paused
}
export const dmFriend = people[3];
export const dmSeed: Bubble[] = [
  {
    id: 1,
    mine: false,
    text: "Are we still on for Saturday?",
    gap: "Yesterday 18:20",
  },
  { id: 2, mine: false, text: "I can bring the tent" },
  { id: 3, mine: true, text: "Yes! Leaving at 8" },
  { id: 4, mine: true, text: "I'll grab coffee on the way" },
  {
    id: 5,
    mine: false,
    text: "Perfect. Forecast says sun all weekend",
    gap: "Today 9:12",
  },
];
export const dmReplies = [
  "Ha, deal",
  "See you then!",
  "Bringing snacks too",
  "Love that",
];

// mobile list (WhatsApp-style)
export interface Convo {
  id: number;
  name: string;
  last: string;
  at: string;
  unread: number;
  group: boolean;
  muted: boolean;
  msgs: Bubble[];
}
export const convos: Convo[] = [
  {
    id: 1,
    name: "Climbing crew",
    last: `${p(5)}: Wall is open till 10 tonight`,
    at: "9:41",
    unread: 3,
    group: true,
    muted: false,
    msgs: [
      { id: 1, mine: false, text: "Anyone up for bouldering?" },
      { id: 2, mine: true, text: "After 7 I'm free" },
      { id: 3, mine: false, text: "Wall is open till 10 tonight" },
    ],
  },
  {
    id: 2,
    name: people[3].name,
    last: "Perfect. Forecast says sun",
    at: "9:12",
    unread: 1,
    group: false,
    muted: false,
    msgs: [{ id: 1, mine: false, text: "Perfect. Forecast says sun" }],
  },
  {
    id: 3,
    name: "Flat 4B",
    last: "You: Bins go out tomorrow",
    at: "Yesterday",
    unread: 0,
    group: true,
    muted: true,
    msgs: [{ id: 1, mine: true, text: "Bins go out tomorrow" }],
  },
  {
    id: 4,
    name: people[7].name,
    last: "Voice message (0:14)",
    at: "Yesterday",
    unread: 0,
    group: false,
    muted: false,
    msgs: [{ id: 1, mine: false, text: "Call me when you land" }],
  },
  {
    id: 5,
    name: "Mum",
    last: "Photo",
    at: "Sun",
    unread: 0,
    group: false,
    muted: false,
    msgs: [{ id: 1, mine: false, text: "Look who learned to sit!" }],
  },
];

// group chat with a poll (Telegram-style)
export const groupName = "Trail runners";
export const groupMembers = 23;
export const groupSeed: Msg[] = [
  {
    id: 1,
    who: 4,
    text: "Morning all! Route for Sunday is up on the map.",
    at: "8:02",
  },
  { id: 2, who: 4, text: "It's 14 km with one big climb.", at: "8:02" },
  { id: 3, who: 1, text: "Count me in", at: "8:10" },
  {
    id: 4,
    who: 9,
    text: "Can we start a bit later? 8 is early for me",
    at: "8:15",
  },
  { id: 5, who: 9, text: "Making a poll", at: "8:15" },
];
export const groupAdmins = [4];
export const poll = {
  q: "Sunday start time?",
  options: ["7:30", "8:00", "9:00", "9:30"],
  votes: [2, 5, 7, 1],
};

// voice notes and attachments
export const waveform = [
  3, 5, 8, 6, 9, 12, 7, 5, 10, 14, 9, 6, 4, 8, 11, 13, 9, 6, 5, 7, 10, 8, 5, 3,
  6, 9, 7, 4, 3, 2,
];
export interface Attach {
  id: number;
  mine: boolean;
  kind: "text" | "voice" | "file" | "photo";
  text: string;
  secs?: number;
  size?: string;
}
export const attachSeed: Attach[] = [
  { id: 1, mine: false, kind: "photo", text: "Venue shortlist #2" },
  { id: 2, mine: false, kind: "voice", text: "", secs: 23 },
  {
    id: 3,
    mine: true,
    kind: "file",
    text: "Seating-plan-v3.pdf",
    size: "1.2 MB",
  },
];

// read receipts (group with per-person info)
export const receiptGroup = [1, 3, 6];
export const receiptSeed = [
  { id: 1, who: 1, text: "Draft deck is in the folder", at: "13:02" },
  { id: 2, who: -1, text: "Thanks, reading now", at: "13:05" },
];
export const receiptTimes = ["13:06", "13:07", "13:09"];

// message actions
export const actionsSeed: Msg[] = [
  {
    id: 1,
    who: 2,
    text: "Venue contract is signed for the offsite.",
    at: "11:02",
  },
  {
    id: 2,
    who: -1,
    text: "Amazing. I'll book the coach for Thursday morning.",
    at: "11:04",
  },
  {
    id: 3,
    who: 5,
    text: "Can someone share the dietary form again?",
    at: "11:10",
  },
  { id: 4, who: -1, text: "Here: forms.relay.test/offsite-food", at: "11:11" },
];
export const forwardTargets = [
  "#offsite-2025",
  "#general",
  people[0].name,
  people[6].name,
];

// reactions
export interface React {
  e: string;
  by: string[];
}
export const quickEmoji = ["👍", "❤️", "😂", "🎉", "👀", "🙏"];
export const allEmoji = [
  "👍",
  "👎",
  "❤️",
  "😂",
  "😮",
  "😢",
  "🎉",
  "🔥",
  "👀",
  "🙏",
  "✅",
  "❌",
  "💯",
  "🚀",
  "🤔",
  "👏",
  "😅",
  "🙌",
  "💡",
  "⭐",
  "☕",
  "🍕",
  "🌱",
  "🐛",
];
export const reactSeed: {
  id: number;
  who: number;
  text: string;
  at: string;
  reacts: React[];
}[] = [
  {
    id: 1,
    who: 3,
    text: "We crossed 10,000 signups this morning!",
    at: "9:58",
    reacts: [
      { e: "🎉", by: [p(0), p(1), p(5), p(6)] },
      { e: "🚀", by: [p(2)] },
    ],
  },
  {
    id: 2,
    who: 6,
    text: "Pizza in the kitchen at 1 to celebrate.",
    at: "10:04",
    reacts: [{ e: "🍕", by: [p(0), me] }],
  },
  {
    id: 3,
    who: 2,
    text: "Who's taking notes in the retro?",
    at: "10:20",
    reacts: [],
  },
];

// search in conversation
export const searchMsgs: Msg[] = [
  {
    id: 1,
    who: 0,
    text: "Kickoff for the redesign is Tuesday.",
    at: "Mon 9:00",
  },
  {
    id: 2,
    who: 1,
    text: "I'll prep the moodboard before kickoff.",
    at: "Mon 9:12",
  },
  {
    id: 3,
    who: -1,
    text: "Budget is approved, 40k for the quarter.",
    at: "Mon 11:40",
  },
  {
    id: 4,
    who: 3,
    text: "Can we move the budget review to Thursday?",
    at: "Mon 14:05",
  },
  { id: 5, who: 0, text: "Sure. Calendar invite sent.", at: "Mon 14:10" },
  {
    id: 6,
    who: 1,
    text: "Moodboard v1 is up, feedback welcome.",
    at: "Tue 8:40",
  },
  { id: 7, who: -1, text: "The serif headings are lovely.", at: "Tue 9:02" },
  {
    id: 8,
    who: 3,
    text: "Vendor quote came in under budget.",
    at: "Tue 13:30",
  },
  {
    id: 9,
    who: 0,
    text: "Great, sign it and send me the PDF.",
    at: "Tue 13:45",
  },
  {
    id: 10,
    who: 1,
    text: "Moodboard v2 adds the photography direction.",
    at: "Wed 10:00",
  },
  {
    id: 11,
    who: -1,
    text: "Let's freeze the moodboard and start wireframes.",
    at: "Wed 10:20",
  },
  {
    id: 12,
    who: 3,
    text: "Budget tracker updated with the vendor costs.",
    at: "Wed 16:05",
  },
];

// unread jump + date separators (Discord-style)
export interface DayMsg extends Msg {
  day: string;
}
export const unreadMsgs: DayMsg[] = [
  {
    id: 1,
    who: 7,
    text: "Patch notes for 2.3 are drafted.",
    at: "17:40",
    day: "Monday, 9 June",
  },
  {
    id: 2,
    who: 3,
    text: "Thanks, I'll review tonight.",
    at: "18:02",
    day: "Monday, 9 June",
  },
  {
    id: 3,
    who: 5,
    text: "Build 2.3.0-rc1 is on staging.",
    at: "10:15",
    day: "Yesterday",
  },
  { id: 4, who: 7, text: "Smoke tests green.", at: "10:48", day: "Yesterday" },
  {
    id: 5,
    who: 3,
    text: "Found a crash on the settings screen, ticket filed.",
    at: "15:20",
    day: "Yesterday",
  },
  {
    id: 6,
    who: 5,
    text: "Fix is merged, rc2 building.",
    at: "17:05",
    day: "Yesterday",
  },
  {
    id: 7,
    who: 9,
    text: "rc2 passes on my devices.",
    at: "9:12",
    day: "Today",
  },
  {
    id: 8,
    who: 7,
    text: "Store screenshots updated.",
    at: "9:30",
    day: "Today",
  },
  {
    id: 9,
    who: 3,
    text: "Release notes reviewed by support.",
    at: "9:41",
    day: "Today",
  },
  {
    id: 10,
    who: 5,
    text: "Submitting to review at 11 unless someone shouts.",
    at: "10:02",
    day: "Today",
  },
  { id: 11, who: 9, text: "Ship it 🚢", at: "10:05", day: "Today" },
];
export const firstUnread = 7;
export const unreadSince = "9:12";

// presence
export const statusPresets = [
  { emoji: "📅", text: "In a meeting", clear: "1 hour" },
  { emoji: "🚌", text: "Commuting", clear: "30 minutes" },
  { emoji: "🤒", text: "Out sick", clear: "Today" },
  { emoji: "🌴", text: "On holiday", clear: "This week" },
];
export const memberStatus: Record<number, string> = {
  0: "📅 In a meeting",
  2: "🍜 Lunch",
  8: "🌴 Back Monday",
};

// support inbox (Intercom-style team side)
export type Box = "open" | "snoozed" | "closed";
export interface Ticket {
  id: number;
  name: string;
  company: string;
  plan: string;
  subject: string;
  box: Box;
  wait: string;
  unread: boolean;
  msgs: { from: "them" | "us" | "note"; who: string; text: string }[];
}
const cust = fakeList(4102, 5, (f) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  company: f.company.name(),
}));
export const agents = [me, people[1].name, people[6].name, "Unassigned"];
export const tickets: Ticket[] = [
  {
    id: 1,
    ...cust[0],
    plan: "Pro · 12 seats",
    subject: "Can't export invoices to CSV",
    box: "open",
    wait: "4m",
    unread: true,
    msgs: [
      {
        from: "them",
        who: cust[0].name,
        text: "Hi! The export button on Billing spins forever. Tried Chrome and Firefox.",
      },
      {
        from: "them",
        who: cust[0].name,
        text: "We need the CSV for our month-end close today.",
      },
    ],
  },
  {
    id: 2,
    ...cust[1],
    plan: "Starter · 3 seats",
    subject: "How do I add a teammate?",
    box: "open",
    wait: "18m",
    unread: false,
    msgs: [
      {
        from: "them",
        who: cust[1].name,
        text: "How do I invite my co-founder?",
      },
      {
        from: "us",
        who: people[1].name,
        text: "Settings → Members → Invite. Want me to send a link?",
      },
    ],
  },
  {
    id: 3,
    ...cust[2],
    plan: "Business · 40 seats",
    subject: "SSO setup with our IdP",
    box: "open",
    wait: "1h",
    unread: true,
    msgs: [
      {
        from: "them",
        who: cust[2].name,
        text: "Our IT team wants SAML. Where's the metadata URL?",
      },
    ],
  },
  {
    id: 4,
    ...cust[3],
    plan: "Pro · 8 seats",
    subject: "Refund for duplicate charge",
    box: "snoozed",
    wait: "Tomorrow",
    unread: false,
    msgs: [
      {
        from: "them",
        who: cust[3].name,
        text: "We were charged twice in May.",
      },
      {
        from: "note",
        who: people[6].name,
        text: "Waiting on finance to confirm, snoozed till tomorrow.",
      },
    ],
  },
  {
    id: 5,
    ...cust[4],
    plan: "Starter · 1 seat",
    subject: "Dark mode?",
    box: "closed",
    wait: "2d",
    unread: false,
    msgs: [
      { from: "them", who: cust[4].name, text: "Any plans for dark mode?" },
      {
        from: "us",
        who: me,
        text: "Shipped last week! Settings → Appearance.",
      },
    ],
  },
];
export const savedReplies = [
  "Thanks for the details, looking into it now.",
  "Could you send a screenshot of what you see?",
  "This is fixed on our side, can you try again?",
];

// end-to-end encrypted chat details (Signal-style)
export const e2eContact = people[5];
export const safetyNumber = [
  "05812",
  "39410",
  "77206",
  "18853",
  "42091",
  "60337",
  "91524",
  "28860",
  "13379",
  "54102",
  "86241",
  "30775",
];
// 21x21 QR-like pattern, seeded so server and browser agree
export const qrCells: boolean[] = fakeList(4103, 21 * 21, (f) =>
  f.datatype.boolean(),
);
export const timerOptions = ["Off", "1 hour", "1 day", "1 week", "4 weeks"];

// Teams-style channel posts
export interface TeamPost {
  id: number;
  who: number;
  subject: string;
  text: string;
  at: string;
  replies: Reply[];
}
export const teamPosts: TeamPost[] = [
  {
    id: 1,
    who: 6,
    subject: "Q3 hiring plan",
    text: "Sharing the draft headcount plan. Please add open roles for your team by Friday.",
    at: "Mon 10:12",
    replies: [
      { who: 1, text: "Added two design roles.", at: "Mon 11:00" },
      {
        who: 3,
        text: "Eng needs one more backend hire, added.",
        at: "Mon 13:30",
      },
      { who: 6, text: "Thanks both, finalising Thursday.", at: "Tue 9:00" },
    ],
  },
  {
    id: 2,
    who: 2,
    subject: "Office move: what to pack",
    text: "Crates arrive Wednesday. Label everything with your desk number.",
    at: "Tue 15:40",
    replies: [
      { who: 9, text: "Do monitors go in crates too?", at: "Tue 16:02" },
    ],
  },
];
export const teamFiles = [
  { name: "Hiring plan Q3.xlsx", by: 6, at: "Mon" },
  { name: "Office floorplan.pdf", by: 2, at: "Tue" },
  { name: "Team photo.jpg", by: 9, at: "Last week" },
];

// Linear-style issue comments
export interface Activity {
  id: number;
  kind: "event" | "comment";
  who: number;
  text: string;
  at: string;
  replies?: Reply[];
  resolved?: boolean;
}
export const issue = {
  key: "REL-482",
  title: "Composer loses draft when switching channels",
  body: "Typing a message, switching to another channel and back clears the draft. Expected: drafts persist per channel.",
};
export const activity: Activity[] = [
  { id: 1, kind: "event", who: 3, text: "created the issue", at: "3d ago" },
  { id: 2, kind: "event", who: 3, text: "set priority to High", at: "3d ago" },
  {
    id: 3,
    kind: "comment",
    who: 0,
    text: "Repro'd on web and desktop. Drafts live in component state, so they go when the view unmounts.",
    at: "2d ago",
    replies: [
      {
        who: 3,
        text: "Could we keep them in the channel store?",
        at: "2d ago",
      },
    ],
  },
  {
    id: 4,
    kind: "event",
    who: 0,
    text: "moved from Todo to In Progress",
    at: "1d ago",
  },
  {
    id: 5,
    kind: "comment",
    who: 5,
    text: "Should drafts sync across devices, or is local enough for now?",
    at: "5h ago",
    replies: [],
  },
];

// message requests
export interface Request {
  id: number;
  name: string;
  handle: string;
  text: string;
  at: string;
  mutual: string;
  spam: boolean;
}
const strangers = fakeList(4104, 4, (f) => ({
  name: `${f.person.firstName()} ${f.person.lastName()}`,
  handle: f.internet.username().toLowerCase(),
}));
export const requests: Request[] = [
  {
    id: 1,
    ...strangers[0],
    text: "Hi! We met at the design meetup, here's the deck I mentioned.",
    at: "10:20",
    mutual: `Member of #design-meetup with ${p(1)}`,
    spam: false,
  },
  {
    id: 2,
    ...strangers[1],
    text: "Congratulations, you won a gift card! Claim at win-prize.test",
    at: "9:02",
    mutual: "No groups in common",
    spam: true,
  },
  {
    id: 3,
    ...strangers[2],
    text: "Are you still selling the bike?",
    at: "Yesterday",
    mutual: "No groups in common",
    spam: false,
  },
  {
    id: 4,
    ...strangers[3],
    text: "Hey, I'm organising the alumni dinner, are you coming?",
    at: "Mon",
    mutual: `2 groups in common, incl. Class of 2016`,
    spam: false,
  },
];
