// Demo data for the lms gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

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

export const certId = "LMA-7Q4K-2291-TS";

export const skills = [
  "Type narrowing",
  "Generics",
  "Discriminated unions",
  "Strict mode",
  "API typing",
];
