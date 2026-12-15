// Demo data for the celebrations gallery section (src/components/celebrate-*.tscl): the copy, lists and fixed
// numbers its variants show. Confetti physics lives in ~/lib/confetti.ts.
import { fakeList } from "~/lib/fake.ts";

// checkout: an order that gets paid
export const orderItems = [
  { name: "Linen overshirt", qty: 1, price: 68 },
  { name: "Canvas tote", qty: 2, price: 19 },
];
export const orderShipping = 6;
export const orderNumber = "HB-20418";
export const orderEmail = "maya@example.com";

// levelup
export const xpPerLevel = 200;
export const xpPerLesson = 35;
export const levelRewards = [
  ["Streak freeze", "Bronze frame"],
  ["Double XP for 15 min", "New hearts colour"],
  ["Silver frame", "Bonus lesson"],
];

// sale: a store's first order is the one worth a party
export const saleItems = [
  { name: "Risograph print, Harbour", price: 24 },
  { name: "Postcard set", price: 12 },
  { name: "Tote bag", price: 18 },
];
export const firstOrderNo = 1001;

// wrapped: a year in five cards
export const wrappedSlides = [
  { kicker: "Your 2026 in sound", big: "Ready?", sub: "Tap to start." },
  {
    kicker: "You listened for",
    big: "41,288 min",
    sub: "That's more than 91% of listeners in Lisbon.",
  },
  {
    kicker: "Your top artist",
    big: "Marlow Fields",
    sub: "1,904 minutes, mostly between 11pm and 2am.",
  },
  {
    kicker: "Your top song",
    big: "Low Tide",
    sub: "Played 212 times. It was a summer thing.",
  },
  {
    kicker: "Your listening personality",
    big: "The Night Owl",
    sub: "Share your year with the people who'd get it.",
  },
];

// kudos: an activity people react to
export const activity = {
  who: "Priya Nair",
  title: "Sunrise loop by the river",
  stats: [
    { label: "Distance", value: "8.2 km" },
    { label: "Pace", value: "5:08 /km" },
    { label: "Time", value: "42:10" },
  ],
};
export const reactions = [
  { emoji: "👏", label: "Kudos", base: 14 },
  { emoji: "🔥", label: "On fire", base: 6 },
  { emoji: "💪", label: "Strong", base: 3 },
  { emoji: "🎉", label: "Party", base: 2 },
];
// horizontal offsets (%) for the emoji that float up, fixed so every press looks alike
export const floatOffsets = [-30, 10, -8, 26, -18, 4];

// scratch: a reward under a scratch layer
export const scratchReward = {
  title: "$5 off your next order",
  code: "TIDE5",
  note: "Valid until January 31",
};

// certificate
export const course = {
  name: "Foundations of Interface Design",
  school: "Lumen School",
  hours: 14,
  date: "December 15, 2026",
  id: "LUM-7F3K-2026",
};

// launch: fixed countdown so server and browser agree on the first render
// ponytail: a real launch page counts down to a timestamp from the server's clock
export const launchIn = 3 * 3600 + 12 * 60 + 5;
export const launchProduct = {
  name: "Tidepool",
  tagline: "Shared notes that tidy themselves",
};
export const upvoteSteps = [3, 1, 4, 2, 5, 1, 3, 2];

// fireworks
export const finaleShots = 7;

// emojirain: words that make it rain
export const rainTriggers = [
  { words: ["congrats", "congratulations"], emoji: "🎉" },
  { words: ["happy birthday"], emoji: "🎂" },
  { words: ["thank you", "thanks"], emoji: "💜" },
  { words: ["snow"], emoji: "❄️" },
];
export const rainSuggestions = [
  "Congrats on the launch!",
  "Happy birthday, Sam",
  "Thanks for the help today",
];
export const chatSeed = [
  { who: "Jonas", text: "The build is green and live." },
  { who: "Aisha", text: "First customers are already signing up." },
];
// fixed columns and delays for the drops, so every rain looks alike
export const drops = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 96,
  delay: (i * 7) % 11,
  dur: 16 + ((i * 5) % 9),
}));

// record: a lift log with personal bests
export const lift = {
  name: "Bench press",
  best: { kg: 82.5, reps: 5 },
};
export const liftHistory = [
  { date: "Dec 1", kg: 80, reps: 5 },
  { date: "Dec 5", kg: 82.5, reps: 5 },
  { date: "Dec 10", kg: 80, reps: 6 },
];

// deploy: build log lines, then the site is live
export const buildLog = [
  "Cloning harbor-notes (main, 3f2a9c1)",
  "Installing dependencies",
  "Building 126 pages",
  "Optimising 48 images",
  "Uploading to the edge",
  "Assigning harbor-notes.shipyard.dev",
];
export const siteUrl = "https://harbor-notes.shipyard.dev";

// referral
export const referralGoal = 3;
export const referralLink = "https://tidepool.app/r/maya-4k2";
export const friends = fakeList(71, 4, (f) => f.person.fullName());

// league: this week's leaderboard
export const league = fakeList(83, 7, (f, i) => ({
  name: f.person.firstName() + " " + f.person.lastName()[0] + ".",
  xp: [920, 840, 760, 610, 520, 450, 380][i],
})).concat({ name: "You", xp: 560 });
export const promoteTop = 3;
export const lessonXp = 60;

// upgrade
export const proFeatures = [
  { title: "Unlimited projects", text: "No cap on boards or pages." },
  { title: "Version history", text: "Go back 90 days on anything." },
  { title: "Guests", text: "Invite clients without paying for seats." },
  { title: "Priority support", text: "A person replies within the hour." },
];

// share: a daily word puzzle result
export const puzzle = { name: "Wordlet", no: 412, guesses: 4 };
// c = right letter right place, p = right letter wrong place, a = absent
export const puzzleRows = ["aapac", "pcaac", "acccp", "ccccc"];
export const puzzleStats = [
  { label: "Played", value: "86" },
  { label: "Win %", value: "97" },
  { label: "Streak", value: "23" },
  { label: "Best", value: "31" },
];
export const guessSpread = [1, 9, 24, 31, 14, 4];
