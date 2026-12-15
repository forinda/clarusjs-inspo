// Demo data for the social gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

export const people = fakeList(5401, 12, (f, i) => {
  const first = f.person.firstName();
  const last = f.person.lastName();
  return {
    name: first + " " + last,
    handle: "@" + (first + last.slice(0, 2)).toLowerCase(),
    role: f.person.jobTitle(),
    followers: f.number.int({ min: 300, max: 90000 }),
    seed: `so-${i}`,
  };
});

export const shots = [0, 1, 2].map((i) => ({
  src: pic(`so-post-${i}`, 1200, 900),
  thumb: pic(`so-post-${i}`, 600, 450),
  alt: [
    "Harbour at first light",
    "Fish market stalls",
    "Ferry crossing in fog",
  ][i],
}));

export const comments = [
  {
    p: people[1],
    text: "That second photo is unreal. What time did you get there?",
    likes: 42,
    ago: "2h",
    replies: 4,
  },
  {
    p: people[2],
    text: "Saving this for my trip in March.",
    likes: 9,
    ago: "1h",
    replies: 0,
  },
];

export const replyList = [
  { p: people[0], text: "Just after six. The boats come in around seven." },
  { p: people[3], text: "Six?! Respect." },
  { p: people[4], text: "Go on a weekday, the weekend crowd is wild." },
  { p: people[1], text: "Noted, thank you both." },
];

export const bells = [
  { id: "all", label: "All", note: "Every upload and live" },
  {
    id: "personal",
    label: "Personalised",
    note: "Highlights we think you'll like",
  },
  { id: "none", label: "None", note: "No notifications" },
] as const;

export const subs = 248310;

export const panelTitle: Record<string, string> = {
  root: "Settings",
  account: "Account",
  privacy: "Privacy",
  blocked: "Blocked accounts",
  notifs: "Notifications",
  language: "Language",
};

export const langs = ["English", "Español", "Français", "Deutsch", "Português"];

// ---------- social-more.tscl ----------
// Relative times ("4m", "2h") are fixed strings, so server and browser render the same.

// composer
export const postLimit = 280;
export const audiences = ["Everyone", "Followers", "Close friends"];

// poll
export const poll = {
  q: "Where should the spring meetup be?",
  options: [
    { label: "Lisbon", votes: 412 },
    { label: "Kraków", votes: 268 },
    { label: "Montréal", votes: 351 },
    { label: "Online only", votes: 97 },
  ],
  left: "2 days left",
};

// notifications: grouped like Instagram ("A and 3 others liked")
export const notes = [
  {
    id: 1,
    kind: "like",
    who: [0, 2, 3, 4],
    what: "liked your photo",
    ago: "4m",
    unread: true,
  },
  {
    id: 2,
    kind: "mention",
    who: [1],
    what: "mentioned you: “@you the harbour shot is the one”",
    ago: "18m",
    unread: true,
  },
  {
    id: 3,
    kind: "follow",
    who: [6],
    what: "started following you",
    ago: "1h",
    unread: true,
  },
  {
    id: 4,
    kind: "reply",
    who: [3],
    what: "replied: “Six?! Respect.”",
    ago: "2h",
    unread: false,
  },
  {
    id: 5,
    kind: "follow",
    who: [7, 8],
    what: "started following you",
    ago: "5h",
    unread: false,
  },
  {
    id: 6,
    kind: "like",
    who: [9],
    what: "liked your comment",
    ago: "1d",
    unread: false,
  },
];

// direct messages
export const threads = [
  {
    with: 1,
    msgs: [
      { me: false, t: "Are you still up for the ferry shoot Saturday?" },
      { me: true, t: "Yes! 6am at the pier?" },
      { me: false, t: "Perfect. Bring the wide lens." },
    ],
  },
  {
    with: 2,
    msgs: [
      { me: false, t: "Sent you the edit, tell me what you think" },
      { me: true, t: "The colour on the third one is great" },
    ],
  },
  { with: 4, msgs: [{ me: false, t: "Thanks for the follow 🙌" }] },
];

// threaded comments (Reddit-style)
export type Comment = {
  id: string;
  who: number;
  text: string;
  score: number;
  ago: string;
  kids: Comment[];
};
export const thread: Comment[] = [
  {
    id: "a",
    who: 1,
    score: 128,
    ago: "3h",
    text: "The light in the second photo is unreal. Was that before sunrise?",
    kids: [
      {
        id: "a1",
        who: 0,
        score: 64,
        ago: "3h",
        text: "About ten minutes before. The fog did most of the work.",
        kids: [
          {
            id: "a1a",
            who: 3,
            score: 12,
            ago: "2h",
            text: "Fog is the best free filter there is.",
            kids: [],
          },
        ],
      },
      {
        id: "a2",
        who: 4,
        score: 9,
        ago: "2h",
        text: "Saving this for my March trip.",
        kids: [],
      },
    ],
  },
  {
    id: "b",
    who: 2,
    score: 41,
    ago: "1h",
    text: "Which ferry is this? The one from the north pier?",
    kids: [
      {
        id: "b1",
        who: 0,
        score: 18,
        ago: "58m",
        text: "Yes, the 6:40. Sit on the left side.",
        kids: [],
      },
    ],
  },
  { id: "c", who: 5, score: 3, ago: "12m", text: "First!", kids: [] },
];

// reactions (LinkedIn / Facebook)
export const reactions = [
  { id: "like", label: "Like", emoji: "👍", n: 96 },
  { id: "love", label: "Love", emoji: "❤️", n: 41 },
  { id: "haha", label: "Haha", emoji: "😂", n: 12 },
  { id: "wow", label: "Wow", emoji: "😮", n: 8 },
  { id: "sad", label: "Sad", emoji: "😢", n: 2 },
  { id: "clap", label: "Celebrate", emoji: "👏", n: 23 },
];

// trending
export const trendTabs = ["For you", "News", "Sports", "Entertainment"];
export const trends = [
  {
    tab: "For you",
    where: "Trending in Tech",
    tag: "#OpenWeights",
    posts: "48.2K",
  },
  {
    tab: "For you",
    where: "Photography · Trending",
    tag: "Golden hour",
    posts: "12.9K",
  },
  {
    tab: "For you",
    where: "Trending in Portugal",
    tag: "#LisbonMeetup",
    posts: "3,104",
  },
  {
    tab: "News",
    where: "Climate · Live",
    tag: "Ocean heat record",
    posts: "91K",
  },
  {
    tab: "News",
    where: "Business · Trending",
    tag: "Four-day week",
    posts: "22.4K",
  },
  {
    tab: "Sports",
    where: "Football · Trending",
    tag: "#DerbyDay",
    posts: "130K",
  },
  {
    tab: "Sports",
    where: "Cycling · Trending",
    tag: "Gravel worlds",
    posts: "6,882",
  },
  {
    tab: "Entertainment",
    where: "Music · Trending",
    tag: "Surprise album",
    posts: "204K",
  },
  {
    tab: "Entertainment",
    where: "TV · Trending",
    tag: "Season finale",
    posts: "77.1K",
  },
];

// feed tabs
export const feedPosts: Record<
  string,
  { who: number; text: string; ago: string }[]
> = {
  "For you": [
    {
      who: 6,
      text: "Hot take: the best camera is the one with a full battery.",
      ago: "12m",
    },
    {
      who: 2,
      text: "Spent the morning printing the harbour series. Paper matters more than I thought.",
      ago: "40m",
    },
    {
      who: 9,
      text: "Is anyone else's feed just fog photos this week?",
      ago: "1h",
    },
  ],
  Following: [
    { who: 1, text: "Ferry shoot at 6:40 Saturday. Who's in?", ago: "5m" },
    { who: 3, text: "New zine is up. 24 pages, all film.", ago: "2h" },
  ],
};
export const incoming = [
  { who: 4, text: "Fog's back. Going out with the 35mm.", ago: "now" },
  { who: 7, text: "Workshop slots for January are open.", ago: "now" },
  { who: 10, text: "Never trust a weather app at the coast.", ago: "now" },
];

// live
export const liveChat = [
  { who: 3, t: "first time catching this live!" },
  { who: 5, t: "what lens is that?" },
  { who: 7, t: "the fog is insane today" },
  { who: 2, t: "hi from Kraków 👋" },
  { who: 9, t: "can you show the settings again?" },
];
export const liveViewers = 1284;
export const quick = ["👏", "🔥", "😍", "📷"];

// audio room
export const roomSpeakers = [0, 1, 2, 3, 4];
export const roomListeners = 342;
export const speaking = 1;

// report flow
export const reportReasons = [
  {
    id: "spam",
    label: "Spam",
    detail: ["Fake engagement", "Scam or fraud", "Repeated posts"],
  },
  {
    id: "harass",
    label: "Harassment or bullying",
    detail: ["Targets me", "Targets someone else"],
  },
  {
    id: "false",
    label: "False information",
    detail: ["Health", "Politics", "Something else"],
  },
  {
    id: "ip",
    label: "Intellectual property",
    detail: ["Copyright", "Trademark"],
  },
];

// community
export const rules = [
  "Post your own photos only.",
  "Credit locations, not people, unless they agree.",
  "No sales or promos outside Friday threads.",
];
export const flairs = ["All", "Gear", "Critique", "Meetups"];
export const communityPosts = [
  {
    flair: "Critique",
    title: "Harbour at blue hour, too dark?",
    who: 1,
    votes: 214,
  },
  {
    flair: "Gear",
    title: "35mm or 50mm for street in fog",
    who: 3,
    votes: 188,
  },
  { flair: "Meetups", title: "Lisbon photo walk, March 14", who: 2, votes: 97 },
  {
    flair: "Critique",
    title: "First roll of Portra, be gentle",
    who: 6,
    votes: 76,
  },
  {
    flair: "Gear",
    title: "Lens cloth that actually works in rain",
    who: 8,
    votes: 41,
  },
];

// collections (save to)
export const collections = ["Travel ideas", "Light & fog", "Print later"];
