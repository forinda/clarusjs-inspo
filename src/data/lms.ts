// Demo data for the lms gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";

export const tutors = fakeList(
  7301,
  8,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const topics = ["All", "Design", "Code", "Data", "Business"];

export const levels = ["Any level", "Beginner", "Intermediate", "Advanced"];

export const lengths = [
  { id: "any", label: "Any length" },
  { id: "short", label: "Under 3 h" },
  { id: "mid", label: "3–10 h" },
  { id: "long", label: "10 h+" },
];

export const courses = [
  {
    id: "c1",
    title: "Type and layout for screens",
    topic: "Design",
    level: "Beginner",
    hours: 4.5,
    rating: 4.8,
    learners: 12840,
    t: 0,
  },
  {
    id: "c2",
    title: "Practical TypeScript",
    topic: "Code",
    level: "Intermediate",
    hours: 11,
    rating: 4.9,
    learners: 30211,
    t: 1,
  },
  {
    id: "c3",
    title: "SQL for analysts",
    topic: "Data",
    level: "Beginner",
    hours: 6,
    rating: 4.7,
    learners: 21490,
    t: 2,
  },
  {
    id: "c4",
    title: "Pricing your product",
    topic: "Business",
    level: "Intermediate",
    hours: 2.5,
    rating: 4.6,
    learners: 5320,
    t: 3,
  },
  {
    id: "c5",
    title: "Design systems in depth",
    topic: "Design",
    level: "Advanced",
    hours: 14,
    rating: 4.9,
    learners: 8710,
    t: 0,
  },
  {
    id: "c6",
    title: "Web performance budgets",
    topic: "Code",
    level: "Advanced",
    hours: 3,
    rating: 4.7,
    learners: 4120,
    t: 4,
  },
  {
    id: "c7",
    title: "Dashboards people read",
    topic: "Data",
    level: "Intermediate",
    hours: 5,
    rating: 4.5,
    learners: 9930,
    t: 5,
  },
  {
    id: "c8",
    title: "Writing for interfaces",
    topic: "Design",
    level: "Beginner",
    hours: 1.5,
    rating: 4.8,
    learners: 15600,
    t: 6,
  },
  {
    id: "c9",
    title: "Statistics without fear",
    topic: "Data",
    level: "Advanced",
    hours: 12,
    rating: 4.6,
    learners: 7040,
    t: 7,
  },
];

export const curriculum = [
  {
    id: "s1",
    title: "Getting started",
    lessons: [
      { id: "l1", title: "Welcome and course map", min: 4 },
      { id: "l2", title: "Setting up your editor", min: 9 },
      { id: "l3", title: "Your first typed function", min: 12 },
    ],
  },
  {
    id: "s2",
    title: "Types that model your domain",
    lessons: [
      { id: "l4", title: "Unions and narrowing", min: 14 },
      { id: "l5", title: "Discriminated unions", min: 11 },
      { id: "l6", title: "Generics without tears", min: 17 },
      { id: "l7", title: "Exercise: an order state machine", min: 20 },
    ],
  },
  {
    id: "s3",
    title: "Working with real code",
    lessons: [
      { id: "l8", title: "Typing API responses", min: 13 },
      { id: "l9", title: "Strict mode migration", min: 16 },
      { id: "l10", title: "Final project brief", min: 6 },
    ],
  },
];

export const dur = 754;

export const chapters = [
  { at: 0, title: "Why narrowing matters" },
  { at: 128, title: "typeof and in guards" },
  { at: 301, title: "Custom type predicates" },
  { at: 495, title: "Exhaustive switch with never" },
  { at: 660, title: "Recap and exercise" },
];

export const questions = [
  {
    q: 'After `if (typeof x === "string")`, what is the type of x inside the block?',
    opts: ["unknown", "string", "string | undefined", "any"],
    a: 1,
    why: "typeof is a type guard: TypeScript narrows x to string for the rest of that branch.",
  },
  {
    q: "Which property makes a union discriminated?",
    opts: [
      "An optional id on every member",
      "A shared literal field like kind",
      "An index signature",
      "A generic parameter",
    ],
    a: 1,
    why: "A literal field present on every member lets a switch on that field narrow to one member.",
  },
  {
    q: "What does assigning to a `never` variable in a default branch catch?",
    opts: [
      "Runtime errors",
      "Unused imports",
      "Cases you forgot to handle",
      "Implicit any",
    ],
    a: 2,
    why: "If a new union member is added and not handled, it reaches the default and fails to assign to never.",
  },
  {
    q: "`function isFish(p: Pet): p is Fish` is a…",
    opts: ["Type predicate", "Type assertion", "Overload", "Decorator"],
    a: 0,
    why: "The `p is Fish` return type makes it a user-defined type guard the compiler trusts.",
  },
];

export const week = ["M", "T", "W", "T", "F", "S", "S"];

export const streakDays = [true, true, true, true, false, true, true];

export const work = [
  {
    title: "Exercise: order state machine",
    course: "Practical TypeScript",
    when: "Tomorrow",
    tab: "Due soon",
    kind: "Assignment",
  },
  {
    title: "Module 2 quiz",
    course: "Practical TypeScript",
    when: "Fri 12 Dec",
    tab: "Due soon",
    kind: "Quiz",
  },
  {
    title: "Peer review: two dashboards",
    course: "Dashboards people read",
    when: "Mon 15 Dec",
    tab: "Due soon",
    kind: "Review",
  },
  {
    title: "Join exercise set B",
    course: "SQL for analysts",
    when: "2 days late",
    tab: "Overdue",
    kind: "Assignment",
  },
  {
    title: "Setup checklist",
    course: "Practical TypeScript",
    when: "Done 2 Dec",
    tab: "Done",
    kind: "Task",
  },
  {
    title: "Module 1 quiz · 9/10",
    course: "SQL for analysts",
    when: "Done 28 Nov",
    tab: "Done",
    kind: "Quiz",
  },
];

export const enrolled = [
  { title: "SQL for analysts", pct: 72, t: 2 },
  { title: "Dashboards people read", pct: 35, t: 5 },
  { title: "Writing for interfaces", pct: 100, t: 6 },
];

export const ranges = ["7 days", "30 days", "90 days"];

export const stats: Record<
  string,
  {
    enrol: number;
    enrolD: number;
    comp: number;
    compD: number;
    rating: number;
    revenue: number;
    bars: number[];
    funnel: number[];
  }
> = {
  "7 days": {
    enrol: 412,
    enrolD: 8,
    comp: 41,
    compD: 2,
    rating: 4.8,
    revenue: 6180,
    bars: [48, 61, 55, 72, 66, 59, 51],
    funnel: [412, 351, 230, 169],
  },
  "30 days": {
    enrol: 1864,
    enrolD: 14,
    comp: 38,
    compD: -3,
    rating: 4.7,
    revenue: 27960,
    bars: [52, 58, 49, 63, 70, 66, 74, 61, 69, 77, 81, 72],
    funnel: [1864, 1491, 912, 708],
  },
  "90 days": {
    enrol: 5203,
    enrolD: 21,
    comp: 36,
    compD: 1,
    rating: 4.7,
    revenue: 78040,
    bars: [410, 455, 398, 502, 470, 533, 561, 590, 548, 612, 640, 655, 701],
    funnel: [5203, 4110, 2490, 1873],
  },
};

export const funnelSteps = [
  "Enrolled",
  "Started lesson 1",
  "Reached halfway",
  "Completed",
];

export const dropoff = [
  { lesson: "2.3 Generics without tears", left: 31, mins: 17 },
  { lesson: "2.4 Exercise: order state machine", left: 18, mins: 20 },
  { lesson: "3.2 Strict mode migration", left: 12, mins: 16 },
  { lesson: "1.2 Setting up your editor", left: 7, mins: 9 },
];

// grader: one assignment's submissions, marked against a rubric
export const gradeTask = {
  title: "Essay: Designing for trust",
  course: "UX Writing",
  due: "Dec 8, 2026",
  latePenalty: 0.1,
};
export const rubric = [
  {
    id: "argument",
    name: "Argument",
    desc: "One clear claim, kept to the end",
    ratings: [
      { label: "Sharp", pts: 5 },
      { label: "Clear", pts: 3 },
      { label: "Vague", pts: 1 },
      { label: "None", pts: 0 },
    ],
  },
  {
    id: "evidence",
    name: "Evidence",
    desc: "Examples from real products, cited",
    ratings: [
      { label: "Rich", pts: 5 },
      { label: "Some", pts: 3 },
      { label: "Thin", pts: 1 },
      { label: "None", pts: 0 },
    ],
  },
  {
    id: "structure",
    name: "Structure",
    desc: "Each paragraph moves the argument on",
    ratings: [
      { label: "Tight", pts: 5 },
      { label: "Mostly", pts: 3 },
      { label: "Loose", pts: 1 },
      { label: "None", pts: 0 },
    ],
  },
  {
    id: "mechanics",
    name: "Mechanics",
    desc: "Spelling, grammar, within the word limit",
    ratings: [
      { label: "Clean", pts: 5 },
      { label: "Minor", pts: 3 },
      { label: "Many", pts: 1 },
      { label: "Poor", pts: 0 },
    ],
  },
];
const essays = [
  [
    "Trust is built in the moments a product could take advantage of you and doesn't. A cancel button that is as easy to find as the sign-up button says more than any privacy page.",
    "Take the bank that shows the exchange fee before you confirm. Nothing about it is clever; it simply refuses to surprise you, and that refusal is the design.",
  ],
  [
    "Most apps ask for trust before they have earned it. Permission prompts on first launch are the clearest case: the app wants your location before it has shown you a single thing.",
    "The better pattern waits. A map app that asks only when you tap Near me gets a yes because the reason is on screen.",
  ],
  [
    "I think trust is about colours and fonts because people judge quickly. Blue feels safe and that is why banks use it.",
    "Also reviews are important and so is having a nice logo, and security badges at checkout help a lot.",
  ],
  [
    "Undo is the most trustworthy button in software. When an email client lets you take back a sent message for ten seconds, it admits people make mistakes and plans for them.",
    "Compare a form that wipes every field after one error. The cost of a mistake decides how carefully people move, and careful users are not relaxed users.",
  ],
  [
    "A product earns trust when what it says matches what it does. If a plan says cancel anytime, the cancel flow is where that promise is checked.",
    "Dark patterns borrow trust they cannot repay: the extra screen of offers, the guilt-trip button. Each one wins a metric and loses a customer later.",
  ],
];
export const submissions = fakeList(8401, 5, (f, i) => ({
  id: "st" + i,
  name: f.person.fullName(),
  at: [
    "Dec 7, 21:14",
    "Dec 8, 09:02",
    "Dec 8, 23:41",
    "Dec 9, 10:15",
    "Dec 6, 18:30",
  ][i],
  late: i === 3,
  words: f.number.int({ min: 820, max: 1240 }),
  body: essays[i],
}));
// already marked when the grader opens: rating index per criterion, by submission
export const seedGrades: Record<string, Record<string, number>> = {
  st0: { argument: 0, evidence: 1, structure: 0, mechanics: 0 },
  st4: { argument: 1, evidence: 0, structure: 1, mechanics: 1 },
};

// ---------- lms-more.tscl ----------

// flashcards: a small review deck
export const deck = [
  {
    front: "What does a never return type mean?",
    back: "The function never returns: it throws or loops forever.",
  },
  {
    front: "unknown vs any: what's the difference?",
    back: "unknown must be narrowed before use; any turns checking off.",
  },
  {
    front: "What is a discriminated union?",
    back: "A union whose members share a literal tag, like kind, that narrows the type.",
  },
  {
    front: "What does Partial<T> do?",
    back: "Makes every property of T optional.",
  },
  {
    front: "What does as const do to a literal?",
    back: "Freezes it to its narrowest readonly literal type.",
  },
];
// Anki-style answer buttons and the interval each one schedules
export const ratings = [
  { id: "again", label: "Again", next: "1 min", tone: "danger" },
  { id: "hard", label: "Hard", next: "6 min", tone: "warning" },
  { id: "good", label: "Good", next: "1 day", tone: "success" },
  { id: "easy", label: "Easy", next: "4 days", tone: "accent" },
];

// path: one unit's lessons, in order
export const pathUnit = {
  title: "Unit 3 · Narrowing",
  lessons: [
    "typeof guards",
    "Truthiness",
    "The in operator",
    "Type predicates",
    "Exhaustive checks",
    "Unit review",
  ],
};
export const pathDone = 2;

// assignment
export const assignment = {
  title: "Exercise: an order state machine",
  due: "Fri 19 Dec, 23:59",
  points: 100,
  brief:
    "Model an order as a discriminated union with the states draft, paid, shipped and cancelled. Write a transition function that only allows legal moves, and a test for each illegal one.",
  rubric: [
    { k: "States as a union with a literal tag", pts: 30 },
    { k: "Transition function rejects illegal moves", pts: 40 },
    { k: "A test for every illegal move", pts: 20 },
    { k: "Readable names and comments", pts: 10 },
  ],
};
export const sampleFiles = ["order.ts", "order.test.ts", "notes.md"];

// gradebook: weighted groups, scores out of 100; null = not graded yet
export const gradeGroups = [
  {
    k: "Quizzes",
    w: 20,
    items: [
      { n: "Quiz 1", s: 90 },
      { n: "Quiz 2", s: 72 },
      { n: "Quiz 3", s: null },
    ],
  },
  {
    k: "Exercises",
    w: 40,
    items: [
      { n: "Exercise 1", s: 84 },
      { n: "Exercise 2", s: null },
    ],
  },
  { k: "Final project", w: 40, items: [{ n: "Project", s: null }] },
] as { k: string; w: number; items: { n: string; s: number | null }[] }[];
export const letters = [
  { min: 90, l: "A" },
  { min: 80, l: "B" },
  { min: 70, l: "C" },
  { min: 60, l: "D" },
  { min: 0, l: "F" },
];

// sessions: a cohort's live calls, times in UTC hours; the first two already happened
export const cohortSessions = fakeList(8101, 6, (f, i) => ({
  week: i + 1,
  title: [
    "Kick-off and course map",
    "Narrowing clinic",
    "Generics live-code",
    "Office hours",
    "Project critiques",
    "Demo day",
  ][i],
  date: [
    "Tue 2 Dec",
    "Tue 9 Dec",
    "Tue 16 Dec",
    "Thu 18 Dec",
    "Tue 23 Dec",
    "Tue 30 Dec",
  ][i],
  utc: [17, 17, 17, 14, 17, 16][i],
  host: f.person.firstName() + " " + f.person.lastName(),
  past: i < 2,
}));
export const zones = [
  { id: "UTC", label: "London (UTC)", off: 0 },
  { id: "EST", label: "New York (UTC−5)", off: -5 },
  { id: "IST", label: "Bengaluru (UTC+5:30)", off: 5.5 },
  { id: "JST", label: "Tokyo (UTC+9)", off: 9 },
];

// discussion: a course forum
export const threads = fakeList(8201, 7, (f, i) => ({
  id: "t" + i,
  title: [
    "Why does my union not narrow after an early return?",
    "Generics: when to constrain with extends?",
    "Exercise 2 test keeps failing on cancelled orders",
    "Is satisfies worth it over a type annotation?",
    "Strict null checks broke half my project",
    "Best way to type a fetch wrapper?",
    "Tip: never in the default branch catches new states",
  ][i],
  by: f.person.firstName() + " " + f.person.lastName()[0] + ".",
  lesson: f.helpers.arrayElement([
    "Lesson 4",
    "Lesson 6",
    "Exercise 2",
    "Lesson 9",
  ]),
  votes: f.number.int({ min: 0, max: 42 }),
  replies: [3, 5, 0, 8, 0, 4, 2][i],
  staff: [true, false, false, true, false, false, true][i],
  ago: ["2 h", "5 h", "1 d", "1 d", "2 d", "3 d", "4 d"][i],
}));

// exercise: the starter code and the checks a submission must pass
export const exStarter = `type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; side: number };

function area(s: Shape): number {
  // return the area for each kind
}`;
export const exChecks = [
  {
    k: "Handles circle",
    re: "circle[\\s\\S]*Math\\.PI",
    hint: "Use Math.PI * s.r ** 2 for a circle.",
  },
  {
    k: "Handles square",
    re: "square[\\s\\S]*side\\s*(\\*\\*\\s*2|\\*\\s*s\\.side)",
    hint: "A square's area is s.side ** 2.",
  },
  {
    k: "Narrows on kind",
    re: "(switch\\s*\\(\\s*s\\.kind|s\\.kind\\s*===)",
    hint: "Switch on s.kind so each branch knows its fields.",
  },
];
export const exSolution = `type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; side: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.r ** 2;
    case "square":
      return s.side ** 2;
  }
}`;

// enroll: buy box
export const enrollPlans = [
  {
    id: "course",
    label: "This course",
    price: 89,
    per: "once",
    note: "Lifetime access to Practical TypeScript",
  },
  {
    id: "pass",
    label: "All-access",
    price: 24,
    per: "month",
    note: "Every course, cancel any time",
  },
];
export const coupons: Record<string, number> = { WINTER25: 25, STUDENT: 40 };
export const includes = [
  "11 hours of video, 38 lessons",
  "12 graded exercises with feedback",
  "Certificate with a verify link",
  "Course forum with instructor answers",
];

// mastery: skills per unit with a level 0–4 (not started, attempted, familiar, proficient, mastered)
export const masteryLevels = [
  "Not started",
  "Attempted",
  "Familiar",
  "Proficient",
  "Mastered",
];
export const masteryUnits = [
  {
    k: "Basics",
    skills: [
      ["Annotations", 4],
      ["Inference", 4],
      ["Arrays and tuples", 3],
      ["Functions", 3],
    ],
  },
  {
    k: "Narrowing",
    skills: [
      ["typeof guards", 3],
      ["Truthiness", 2],
      ["The in operator", 2],
      ["Type predicates", 1],
      ["Exhaustive checks", 0],
    ],
  },
  {
    k: "Generics",
    skills: [
      ["Generic functions", 1],
      ["Constraints", 0],
      ["Generic types", 0],
    ],
  },
] as { k: string; skills: [string, number][] }[];

// transcript: lines of the current lesson, start time in seconds
export const transcript = [
  {
    at: 0,
    text: "In this lesson we look at narrowing, how TypeScript works out a more specific type.",
  },
  { at: 9, text: "Start with a value that could be a string or a number." },
  {
    at: 16,
    text: "Inside an if with typeof x equals string, the type becomes string.",
  },
  {
    at: 27,
    text: "That's a type guard. The checker follows your control flow.",
  },
  {
    at: 38,
    text: "Early returns narrow too: after the return, the string case is gone.",
  },
  {
    at: 50,
    text: "The in operator narrows objects by checking for a property.",
  },
  { at: 61, text: "And a custom type predicate lets you name your own guard." },
  { at: 73, text: "Finally, a switch on a union's tag narrows every case." },
  {
    at: 84,
    text: "Add a never check in the default branch, and new states can't slip through.",
  },
];

// planner: course length and a fixed "today" so server and browser agree
export const planHours = 11;
export const planDone = 3.5;
export const planToday = Date.UTC(2026, 11, 15);
export const planDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// league: this week's XP board, 10 people; top 3 promote, bottom 2 drop
export const league = fake(8301, (f) =>
  Array.from({ length: 10 }, (_, i) => ({
    name:
      i === 6
        ? "You"
        : f.person.firstName() + " " + f.person.lastName()[0] + ".",
    xp: [612, 540, 498, 455, 430, 402, 388, 301, 240, 120][i],
  })),
);
export const leagueName = "Sapphire League";

// placement: goals and levels that pick a starting point
export const placeGoals = [
  {
    id: "job",
    label: "Use it at work",
    pitch: "Exercises use a real service codebase.",
  },
  {
    id: "switch",
    label: "Move from JavaScript",
    pitch: "Each lesson starts from the JavaScript you know.",
  },
  {
    id: "curious",
    label: "Just curious",
    pitch: "Short lessons, puzzles over projects.",
  },
];
export const placeLevels = [
  { id: 0, label: "New to programming" },
  { id: 1, label: "I write JavaScript" },
  { id: 2, label: "I've used TypeScript a bit" },
  { id: 3, label: "I use it every day" },
];
export const placeStarts = [
  { unit: "Unit 1 · Programming basics", skip: 0 },
  { unit: "Unit 2 · Types for JS developers", skip: 1 },
  { unit: "Unit 3 · Narrowing", skip: 2 },
  { unit: "Unit 5 · Generics", skip: 4 },
];
export const dailyGoals = [
  { id: 5, label: "Casual" },
  { id: 10, label: "Regular" },
  { id: 20, label: "Serious" },
];
