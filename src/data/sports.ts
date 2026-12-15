// Demo data for the sports gallery section (src/components): the copy, lists and numbers its variants show.
import { fake } from "~/lib/fake.ts";

export const clubs = [
  { id: "HCF", name: "Harbor City" },
  { id: "NFR", name: "Northfield Rovers" },
  { id: "MBA", name: "Millbrook Athletic" },
  { id: "EGU", name: "Eastgate United" },
  { id: "LSW", name: "Lakeside Wanderers" },
  { id: "WBT", name: "Westbridge Town" },
  { id: "SPA", name: "Southport Albion" },
  { id: "RVR", name: "Riverside Rangers" },
  { id: "ORC", name: "Oakridge City" },
  { id: "KMR", name: "Kingsmoor" },
];

export const squads = fake(7201, (f) =>
  [0, 1].map(() => Array.from({ length: 11 }, () => f.person.lastName())),
);

export const shirt = [1, 2, 5, 4, 3, 8, 6, 10, 7, 9, 11];

export const kick = 63 * 60 + 20;

export const teams = fake(7301, (f) =>
  clubs.map((c) => {
    const side = () => {
      const w = f.number.int({ min: 1, max: 7 });
      const d = f.number.int({ min: 0, max: 9 - w });
      const l = 9 - w - d;
      return {
        w,
        d,
        l,
        gf: w * 2 + d + f.number.int({ min: 0, max: 5 }),
        ga: l * 2 + d + f.number.int({ min: 0, max: 5 }),
      };
    };
    return {
      ...c,
      home: side(),
      away: side(),
      form: Array.from({ length: 5 }, () =>
        f.helpers.arrayElement(["W", "D", "L"]),
      ),
    };
  }),
);

export const playerName = fake(7501, (f) => f.person.fullName({ sex: "male" }));

export const seasons: Record<
  string,
  {
    apps: number;
    starts: number;
    mins: number;
    goals: number;
    assists: number;
    xg: number;
    shots: number;
    pass: number;
    months: number[];
  }
> = {
  "2025/26": {
    apps: 17,
    starts: 15,
    mins: 1388,
    goals: 9,
    assists: 4,
    xg: 7.6,
    shots: 41,
    pass: 78,
    months: [2, 1, 3, 2, 1],
  },
  "2024/25": {
    apps: 36,
    starts: 31,
    mins: 2802,
    goals: 14,
    assists: 7,
    xg: 15.2,
    shots: 88,
    pass: 75,
    months: [1, 2, 1, 3, 1],
  },
  Career: {
    apps: 164,
    starts: 139,
    mins: 12460,
    goals: 61,
    assists: 29,
    xg: 58.9,
    shots: 402,
    pass: 76,
    months: [11, 13, 12, 14, 11],
  },
};

export const recent = [
  { vs: "NFR", home: true, res: "W", score: "2–1", g: 1, a: 1, rating: 8.1 },
  { vs: "RVR", home: false, res: "D", score: "1–1", g: 0, a: 1, rating: 7.2 },
  { vs: "LSW", home: true, res: "W", score: "3–0", g: 2, a: 0, rating: 8.7 },
  { vs: "KMR", home: false, res: "L", score: "0–2", g: 0, a: 0, rating: 6.1 },
];

export const exercises = [
  {
    name: "Back squat",
    unit: "kg",
    sets: [
      { reps: 5, kg: 80 },
      { reps: 5, kg: 80 },
      { reps: 5, kg: 82.5 },
    ],
  },
  {
    name: "Romanian deadlift",
    unit: "kg",
    sets: [
      { reps: 8, kg: 60 },
      { reps: 8, kg: 60 },
      { reps: 8, kg: 60 },
    ],
  },
  {
    name: "Walking lunge",
    unit: "kg",
    sets: [
      { reps: 12, kg: 16 },
      { reps: 12, kg: 16 },
    ],
  },
  {
    name: "Plank",
    unit: "s",
    sets: [
      { reps: 45, kg: 0 },
      { reps: 45, kg: 0 },
    ],
  },
];

export const posNames: Record<string, string> = {
  GK: "Goalkeeper",
  DEF: "Defender",
  MID: "Midfielder",
  FWD: "Forward",
};

export const nums = [
  1, 13, 2, 3, 4, 5, 15, 22, 6, 8, 10, 14, 16, 18, 7, 9, 11, 19,
];

export const pvForm = [
  {
    id: "HCF",
    games: [
      { vs: "EGU", s: "1–0", r: "W" },
      { vs: "NFR", s: "2–1", r: "W" },
      { vs: "RVR", s: "1–1", r: "D" },
      { vs: "LSW", s: "3–0", r: "W" },
      { vs: "KMR", s: "0–2", r: "L" },
    ],
  },
  {
    id: "MBA",
    games: [
      { vs: "SPA", s: "0–0", r: "D" },
      { vs: "WBT", s: "2–0", r: "W" },
      { vs: "ORC", s: "1–3", r: "L" },
      { vs: "RVR", s: "2–2", r: "D" },
      { vs: "NFR", s: "1–0", r: "W" },
    ],
  },
];

export const compare = [
  { k: "League position", h: "2nd", a: "6th", hv: 9, av: 5 },
  { k: "Goals per game", h: "1.9", a: "1.3", hv: 1.9, av: 1.3 },
  { k: "Conceded per game", h: "0.8", a: "1.2", hv: 0.8, av: 1.2 },
  { k: "Clean sheets", h: "7", a: "4", hv: 7, av: 4 },
];

export const h2h = { h: 4, d: 3, a: 2 };

export const meetings = [
  { date: "Apr 2025", home: "MBA", away: "HCF", s: "1–2" },
  { date: "Nov 2024", home: "HCF", away: "MBA", s: "0–0" },
  { date: "Mar 2024", home: "MBA", away: "HCF", s: "2–1" },
  { date: "Oct 2023", home: "HCF", away: "MBA", s: "3–1" },
  { date: "Feb 2023", home: "HCF", away: "MBA", s: "1–1" },
];
