// Demo data for the transport gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

// Shared route on the map: pickup bottom-centre, drop-off top-right (viewBox 800×500).
export const route = "M354 440 L352 385 L255 378 L250 180 L440 180 L444 90";

// ride: vehicle classes, ETA + price per row, the CTA names the pick
export const rides = [
  {
    id: "standard",
    name: "Standard",
    seats: 4,
    eta: "3 min",
    drop: "10:42",
    price: "$14.20",
    note: "Everyday rides",
  },
  {
    id: "comfort",
    name: "Comfort",
    seats: 4,
    eta: "5 min",
    drop: "10:44",
    price: "$18.40",
    note: "Newer cars, extra legroom",
  },
  {
    id: "xl",
    name: "XL",
    seats: 6,
    eta: "7 min",
    drop: "10:47",
    price: "$24.90",
    note: "Groups and luggage",
  },
  {
    id: "green",
    name: "Green",
    seats: 4,
    eta: "4 min",
    drop: "10:43",
    price: "$15.60",
    note: "Electric and hybrid",
  },
];

// tracking
export const tripSteps = [
  "Requested",
  "Driver assigned",
  "Arriving",
  "On trip",
];

// tickets: one row grammar (dep — duration — arr), Fastest/Cheapest tags
export const days = ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18"];

export const journeys = [
  {
    id: "j1",
    dep: "06:42",
    arr: "08:51",
    dur: "2h 09m",
    mins: 129,
    changes: 1,
    via: "Change at Millbrook",
    op: "Regional",
    price: 29.5,
  },
  {
    id: "j2",
    dep: "07:15",
    arr: "08:55",
    dur: "1h 40m",
    mins: 100,
    changes: 0,
    via: "Direct",
    op: "Express",
    price: 46,
  },
  {
    id: "j3",
    dep: "07:48",
    arr: "10:20",
    dur: "2h 32m",
    mins: 152,
    changes: 2,
    via: "Change at Millbrook, Eastgate",
    op: "Regional",
    price: 19.9,
  },
  {
    id: "j4",
    dep: "08:15",
    arr: "09:57",
    dur: "1h 42m",
    mins: 102,
    changes: 0,
    via: "Direct",
    op: "Express",
    price: 42,
  },
  {
    id: "j5",
    dep: "09:05",
    arr: "11:12",
    dur: "2h 07m",
    mins: 127,
    changes: 1,
    via: "Change at Millbrook",
    op: "Coach",
    price: 24.4,
  },
];

// seat: 2+2 coach, two passengers
export const seatRows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const taken = [
  "1A",
  "1B",
  "2D",
  "3A",
  "3C",
  "4B",
  "5C",
  "5D",
  "6A",
  "7B",
  "7C",
  "8D",
  "9A",
  "9B",
  "10C",
];

export const passFields = [
  { k: "Passenger", v: "Maya Reyes" },
  { k: "Flight", v: "AC 482" },
  { k: "Gate", v: "B14" },
  { k: "Seat", v: "14C" },
  { k: "Boarding", v: "07:35" },
  { k: "Group", v: "3" },
];

export const passSteps = [
  { t: "06:50", label: "Bag drop closes", done: true },
  { t: "07:20", label: "Security recommended by", done: true },
  { t: "07:35", label: "Boarding starts · Gate B14", done: false },
  { t: "07:55", label: "Gate closes", done: false },
];

export const departures = [
  {
    t: "08:14",
    to: "Harbor City",
    via: "Millbrook · Eastgate",
    plat: "4",
    status: "On time",
  },
  {
    t: "08:21",
    to: "Airport",
    via: "Central Park · Terminal 1",
    plat: "2",
    status: "Boarding",
  },
  {
    t: "08:30",
    to: "Northfield",
    via: "Lakeside",
    plat: "7",
    status: "Delayed 6 min",
  },
  {
    t: "08:42",
    to: "Westbridge",
    via: "Old Town · Riverside",
    plat: "1",
    status: "On time",
  },
  {
    t: "08:55",
    to: "Harbor City",
    via: "Express",
    plat: "4",
    status: "On time",
  },
  {
    t: "09:03",
    to: "Southport",
    via: "Millbrook",
    plat: "5",
    status: "Cancelled",
  },
  {
    t: "09:10",
    to: "Airport",
    via: "Central Park · Terminal 1",
    plat: "2",
    status: "On time",
  },
];

export const arrivals = [
  {
    t: "08:11",
    to: "Airport",
    via: "Terminal 1 · Central Park",
    plat: "3",
    status: "Arrived",
  },
  {
    t: "08:19",
    to: "Northfield",
    via: "Lakeside",
    plat: "6",
    status: "On time",
  },
  {
    t: "08:26",
    to: "Harbor City",
    via: "Eastgate · Millbrook",
    plat: "4",
    status: "Delayed 3 min",
  },
  {
    t: "08:38",
    to: "Westbridge",
    via: "Riverside · Old Town",
    plat: "1",
    status: "On time",
  },
  {
    t: "08:47",
    to: "Southport",
    via: "Millbrook",
    plat: "5",
    status: "On time",
  },
  {
    t: "08:59",
    to: "Airport",
    via: "Terminal 1",
    plat: "3",
    status: "On time",
  },
  { t: "09:06", to: "Lakeside", via: "Local", plat: "8", status: "On time" },
];

// delivery
export const orderSteps = [
  { label: "Order placed", time: "12:02", state: "done" },
  { label: "Being prepared", time: "12:05", state: "done" },
  { label: "Picked up by Sam", time: "12:21", state: "done" },
  { label: "On the way", time: "Now", state: "now" },
  { label: "Delivered", time: "12:34–12:40", state: "next" },
];

export const orderItems = [
  { q: 2, name: "Grain bowl", price: "$23.00" },
  { q: 1, name: "Sparkling water", price: "$3.50" },
  { q: 1, name: "Lemon tart", price: "$6.00" },
];

// scooter: nearby vehicles, list ↔ pin selection
export const vehicles = [
  {
    id: "AC63",
    type: "Scooter",
    battery: 92,
    range: "34 km",
    dist: "60 m",
    x: 470,
    y: 225,
  },
  {
    id: "BK12",
    type: "E-bike",
    battery: 71,
    range: "48 km",
    dist: "140 m",
    x: 540,
    y: 130,
  },
  {
    id: "AC88",
    type: "Scooter",
    battery: 46,
    range: "17 km",
    dist: "210 m",
    x: 320,
    y: 330,
  },
  {
    id: "BK40",
    type: "E-bike",
    battery: 18,
    range: "9 km",
    dist: "260 m",
    x: 540,
    y: 350,
  },
  {
    id: "AC21",
    type: "Scooter",
    battery: 64,
    range: "24 km",
    dist: "320 m",
    x: 310,
    y: 140,
  },
];

// flight: one status word; changed values keep the old one struck through
export const flights = [
  {
    id: "LK218",
    from: "AMS",
    fromCity: "Amsterdam",
    to: "LIS",
    toCity: "Lisbon",
    sched: "14:05",
    est: "14:40",
    arrSched: "16:15",
    arrEst: "16:46",
    gate: "C4",
    oldGate: "B12",
    term: "2",
    status: "Delayed",
    progress: 0,
    updates: [
      { t: "12:58", text: "Gate changed from B12 to C4" },
      { t: "12:31", text: "Departure delayed 35 min: late inbound aircraft" },
      { t: "09:00", text: "Check-in open" },
    ],
  },
  {
    id: "LK402",
    from: "LIS",
    fromCity: "Lisbon",
    to: "MAD",
    toCity: "Madrid",
    sched: "11:20",
    est: "11:20",
    arrSched: "13:35",
    arrEst: "13:29",
    gate: "14",
    oldGate: "",
    term: "1",
    status: "In flight",
    progress: 62,
    updates: [
      { t: "11:24", text: "Departed, arriving 6 min early" },
      { t: "10:50", text: "Boarding" },
    ],
  },
  {
    id: "LK77",
    from: "MAD",
    fromCity: "Madrid",
    to: "OSL",
    toCity: "Oslo",
    sched: "18:50",
    est: "18:50",
    arrSched: "22:35",
    arrEst: "22:35",
    gate: "",
    oldGate: "",
    term: "4S",
    status: "On time",
    progress: 0,
    updates: [{ t: "08:00", text: "Gate shown 90 min before departure" }],
  },
];

export const plugs = ["CCS", "Type 2", "CHAdeMO"];

export const sites = [
  {
    id: "s1",
    name: "Harbor Market garage",
    kind: "Charging",
    plugs: ["CCS", "Type 2"],
    kw: 150,
    free: 3,
    total: 6,
    price: "$0.42/kWh",
    dist: "0.4 km",
    x: 470,
    y: 225,
  },
  {
    id: "s2",
    name: "Eastgate retail park",
    kind: "Charging",
    plugs: ["CCS", "CHAdeMO"],
    kw: 350,
    free: 1,
    total: 8,
    price: "$0.55/kWh",
    dist: "1.1 km",
    x: 610,
    y: 120,
  },
  {
    id: "s3",
    name: "Library kerbside",
    kind: "Charging",
    plugs: ["Type 2"],
    kw: 22,
    free: 2,
    total: 2,
    price: "$0.30/kWh",
    dist: "0.7 km",
    x: 300,
    y: 330,
  },
  {
    id: "s4",
    name: "Old Town hub",
    kind: "Charging",
    plugs: ["CCS", "Type 2", "CHAdeMO"],
    kw: 120,
    free: 0,
    total: 4,
    price: "$0.45/kWh",
    dist: "1.6 km",
    x: 200,
    y: 140,
  },
  {
    id: "p1",
    name: "Central Station P2",
    kind: "Parking",
    plugs: [],
    kw: 0,
    free: 84,
    total: 420,
    price: "$3.20/h",
    dist: "0.3 km",
    x: 360,
    y: 200,
  },
  {
    id: "p2",
    name: "Harbor St multistorey",
    kind: "Parking",
    plugs: [],
    kw: 0,
    free: 12,
    total: 260,
    price: "$2.60/h",
    dist: "0.8 km",
    x: 520,
    y: 340,
  },
  {
    id: "p3",
    name: "Riverside open lot",
    kind: "Parking",
    plugs: [],
    kw: 0,
    free: 0,
    total: 90,
    price: "$1.80/h",
    dist: "1.3 km",
    x: 640,
    y: 420,
  },
];

// fleet: status filter drives table and map; exceptions first.
// ponytail: positions and pings are static, no live movement; tick x/y in an effect if the demo needs motion.
export const fleetStatus = ["All", "Late", "Idle", "Moving", "Offline"];

export const statusRank: Record<string, number> = {
  Late: 0,
  Idle: 1,
  Offline: 2,
  Moving: 3,
};

export const fleetRaw = fakeList(7301, 9, (f, i) => ({
  id: "VN-" + (204 + i * 7),
  driver: f.person.firstName() + " " + f.person.lastName().slice(0, 1) + ".",
  status: [
    "Moving",
    "Late",
    "Moving",
    "Idle",
    "Moving",
    "Offline",
    "Moving",
    "Late",
    "Idle",
  ][i],
  speed: [42, 18, 55, 0, 36, 0, 61, 24, 0][i],
  stop: [
    "14 Harbor St",
    "Eastgate depot",
    "Millbrook Rd 220",
    "Old Town square",
    "Lakeside 8",
    "Riverside yard",
    "Central Park N",
    "Westbridge 31",
    "Northfield Mall",
  ][i],
  eta: [
    "10:42",
    "10:58 (+14)",
    "11:05",
    "—",
    "10:51",
    "—",
    "11:20",
    "11:12 (+9)",
    "—",
  ][i],
  ping: [
    "now",
    "now",
    "1 min",
    "6 min",
    "now",
    "48 min",
    "now",
    "2 min",
    "12 min",
  ][i],
  x: [470, 260, 600, 140, 400, 700, 520, 330, 220][i],
  y: [180, 380, 120, 230, 290, 430, 380, 170, 90][i],
}));

export const fleet = [...fleetRaw].sort(
  (a, b) => statusRank[a.status] - statusRank[b.status],
);
