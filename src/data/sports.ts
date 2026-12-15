// Demo data for the sports gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";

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

// ---------- sports-more.tscl ----------

// bracket: quarter-final pairs, top half then bottom half
export const bracketQF = [
  "HCF",
  "KMR",
  "NFR",
  "ORC",
  "MBA",
  "RVR",
  "EGU",
  "SPA",
];

// boxscore: a fabricated basketball game, points per quarter
export const hoops = [
  { id: "HT", name: "Harbor Tides", rec: "14–6", q: [28, 31, 24, 30] },
  { id: "NS", name: "Northfield Stags", rec: "11–9", q: [26, 27, 33, 25] },
];
export const hoopers = fake(7601, (f) =>
  [0, 1].map(() =>
    Array.from({ length: 5 }, (_, i) => ({
      name: f.person.firstName("male")[0] + ". " + f.person.lastName(),
      pos: ["PG", "SG", "SF", "PF", "C"][i],
      min: f.number.int({ min: 24, max: 38 }),
      pts: f.number.int({ min: 6, max: 31 }),
      reb: f.number.int({ min: 1, max: 12 }),
      ast: f.number.int({ min: 0, max: 10 }),
    })),
  ),
);

// leaderboard: a running club, km per period
export const periods = ["Week", "Month", "Year"] as const;
export const clubRunners = fakeList(7701, 8, (f, i) => ({
  name: i === 5 ? "You" : f.person.fullName(),
  km: {
    Week: f.number.int({ min: 12, max: 64 }),
    Month: f.number.int({ min: 60, max: 240 }),
    Year: f.number.int({ min: 600, max: 2400 }),
  },
  runs: f.number.int({ min: 2, max: 7 }),
}));

// splits: a 10 km run, pace (s/km), elevation gain (m) and average heart rate per km
export const runSplits = [
  { pace: 318, elev: 4, hr: 142 },
  { pace: 309, elev: 12, hr: 151 },
  { pace: 331, elev: 28, hr: 160 },
  { pace: 305, elev: -6, hr: 156 },
  { pace: 301, elev: -14, hr: 155 },
  { pace: 312, elev: 9, hr: 158 },
  { pace: 324, elev: 22, hr: 163 },
  { pace: 298, elev: -18, hr: 161 },
  { pace: 296, elev: -3, hr: 164 },
  { pace: 284, elev: 2, hr: 171 },
];

// formation: pitch positions (x, y in % of the pitch, own goal at the bottom)
export const formations: Record<string, [string, number, number][]> = {
  "4-3-3": [
    ["GK", 50, 92],
    ["RB", 84, 72],
    ["CB", 62, 76],
    ["CB", 38, 76],
    ["LB", 16, 72],
    ["CM", 70, 52],
    ["CM", 50, 56],
    ["CM", 30, 52],
    ["RW", 80, 26],
    ["ST", 50, 18],
    ["LW", 20, 26],
  ],
  "4-4-2": [
    ["GK", 50, 92],
    ["RB", 84, 72],
    ["CB", 62, 76],
    ["CB", 38, 76],
    ["LB", 16, 72],
    ["RM", 84, 46],
    ["CM", 60, 52],
    ["CM", 40, 52],
    ["LM", 16, 46],
    ["ST", 62, 20],
    ["ST", 38, 20],
  ],
  "3-5-2": [
    ["GK", 50, 92],
    ["CB", 72, 76],
    ["CB", 50, 78],
    ["CB", 28, 76],
    ["RWB", 88, 50],
    ["CM", 66, 54],
    ["DM", 50, 62],
    ["CM", 34, 54],
    ["LWB", 12, 50],
    ["ST", 62, 20],
    ["ST", 38, 20],
  ],
};

// plan: a training week toward a 10 km race
export const planWeek = [
  { day: "Mon", type: "Rest", km: 0, note: "Mobility, 15 min" },
  { day: "Tue", type: "Intervals", km: 8, note: "6 × 800 m at 4:20/km" },
  { day: "Wed", type: "Easy", km: 6, note: "Conversational, 5:40/km" },
  { day: "Thu", type: "Tempo", km: 9, note: "20 min at 4:45/km" },
  { day: "Fri", type: "Rest", km: 0, note: "Optional yoga" },
  { day: "Sat", type: "Easy", km: 5, note: "Shake-out with strides" },
  { day: "Sun", type: "Long", km: 16, note: "Steady, last 3 km faster" },
];
export const planGoalKm = 44;

// classes: a gym timetable
export const classDays = ["Mon 15", "Tue 16", "Wed 17", "Thu 18", "Fri 19"];
export const classTypes = ["All", "Strength", "Cardio", "Mind"];
export const gymClasses = fakeList(7801, 15, (f, i) => {
  const t = (["Strength", "Cardio", "Mind"] as const)[i % 3];
  const cap = f.helpers.arrayElement([12, 16, 20]);
  return {
    day: classDays[Math.floor(i / 3)],
    time: ["07:00", "12:15", "18:30"][i % 3],
    type: t,
    name: f.helpers.arrayElement(
      t === "Strength"
        ? ["Barbell Club", "Kettlebell Flow", "Lift Lab"]
        : t === "Cardio"
          ? ["Row & Ride", "Tread Intervals", "Spin 45"]
          : ["Slow Flow Yoga", "Breath & Stretch", "Pilates Core"],
    ),
    coach: f.person.firstName(),
    len: f.helpers.arrayElement([30, 45, 60]),
    cap,
    booked: i % 5 === 1 ? cap : f.number.int({ min: 3, max: cap - 1 }),
  };
});

// shotmap: shots on a half pitch (x across 0–100, y from goal line 0–50)
export const shots = fakeList(7901, 22, (f, i) => {
  const team = i % 2;
  const y = f.number.int({ min: 3, max: 30 });
  const xg =
    Math.round(
      Math.max(
        0.02,
        0.42 - y / 75 + f.number.float({ min: -0.06, max: 0.06 }),
      ) * 100,
    ) / 100;
  return {
    team,
    x: f.number.int({ min: 18, max: 82 }),
    y,
    xg,
    min: f.number.int({ min: 2, max: 90 }),
    player: squads[team][f.number.int({ min: 6, max: 10 })],
    out:
      i === 3 || i === 10 || i === 15
        ? "Goal"
        : f.helpers.arrayElement(["Saved", "Missed", "Blocked"]),
  };
});

// race: event and fixed "now" (UTC ms) so server and browser agree
export const raceEvent = {
  name: "Harbor City 10K",
  date: "Sun 15 Mar 2027",
  at: Date.UTC(2027, 2, 15, 8, 0),
};
export const raceNow = Date.UTC(2026, 11, 15, 9, 30);
export const raceDistances = [
  { id: "5K", km: 5 },
  { id: "10K", km: 10 },
  { id: "Half", km: 21.0975 },
  { id: "Marathon", km: 42.195 },
];

// tickets: stands and prices
export const stands = [
  { id: "N", name: "North Stand", price: 34, left: 112, pos: "col-span-3" },
  { id: "W", name: "West Stand", price: 48, left: 26, pos: "row-span-1" },
  { id: "E", name: "East Stand", price: 52, left: 0, pos: "row-span-1" },
  { id: "S", name: "South Stand", price: 30, left: 240, pos: "col-span-3" },
];

// records: best efforts, newest attempt last (seconds)
export const efforts = [
  {
    id: "1K",
    best: 214,
    date: "Oct 2026",
    tries: [242, 236, 229, 231, 222, 214],
  },
  {
    id: "5K",
    best: 1302,
    date: "Nov 2026",
    tries: [1410, 1388, 1372, 1349, 1330, 1302],
  },
  {
    id: "10K",
    best: 2765,
    date: "Sep 2026",
    tries: [2950, 2911, 2864, 2765, 2790, 2801],
  },
  { id: "Half", best: 6240, date: "Apr 2026", tries: [6702, 6544, 6390, 6240] },
];

// predictor: next round, no odds; 3 points for an exact score, 1 for the right result
export const predictFixtures = [
  { h: "HCF", a: "EGU", kick: "Sat 15:00" },
  { h: "NFR", a: "LSW", kick: "Sat 17:30" },
  { h: "ORC", a: "MBA", kick: "Sun 14:00" },
  { h: "KMR", a: "WBT", kick: "Sun 16:30" },
];
export const predictResults = [
  [2, 0],
  [1, 1],
  [0, 2],
  [3, 1],
];

// zones: heart-rate zones as % of max, and minutes spent in each on today's ride
export const hrZones = [
  { z: 1, name: "Recovery", lo: 50, hi: 60, min: 9, tone: "bg-muted/50" },
  { z: 2, name: "Endurance", lo: 60, hi: 70, min: 31, tone: "bg-success" },
  { z: 3, name: "Tempo", lo: 70, hi: 80, min: 18, tone: "bg-accent" },
  { z: 4, name: "Threshold", lo: 80, hi: 90, min: 11, tone: "bg-warning" },
  { z: 5, name: "Max", lo: 90, hi: 100, min: 4, tone: "bg-danger" },
];
