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

// formation: where each coach stops against the platform sectors (DB Navigator Wagenreihung, SBB)
export const formTrain = {
  name: "ICE 1527",
  to: "Hamburg Hbf",
  platform: "7",
  dep: "10:42",
  myCoach: 7,
  mySeat: "64",
};
export const sectors = ["A", "B", "C", "D", "E", "F"];
export type Perk = "first" | "quiet" | "bike" | "bistro" | "access" | "family";
export const perks: { id: Perk; label: string }[] = [
  { id: "first", label: "1st class" },
  { id: "quiet", label: "Quiet zone" },
  { id: "bike", label: "Bikes" },
  { id: "bistro", label: "Bistro" },
  { id: "access", label: "Step-free" },
  { id: "family", label: "Family area" },
];
// n 0 is a power car: no seats, not selectable. Two units per sector.
export const coaches: { id: string; n: number; perks: Perk[] }[] = [
  { id: "pc-front", n: 0, perks: [] },
  { id: "c1", n: 1, perks: ["first", "quiet"] },
  { id: "c2", n: 2, perks: ["first"] },
  { id: "c3", n: 3, perks: ["bistro"] },
  { id: "c4", n: 4, perks: ["access"] },
  { id: "c5", n: 5, perks: ["family"] },
  { id: "c6", n: 6, perks: [] },
  { id: "c7", n: 7, perks: ["quiet"] },
  { id: "c8", n: 8, perks: [] },
  { id: "c9", n: 9, perks: ["bike"] },
  { id: "c10", n: 10, perks: ["bike"] },
  { id: "pc-rear", n: 0, perks: [] },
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

// ---- variants in transport-more.tscl ----

// rental: car classes filter, sort, free-cancellation toggle (Kayak, Turo, Hertz)
export const carClasses = ["All", "Compact", "SUV", "Van", "Electric"];
export const rentalDays = 3;
export const cars = [
  {
    id: "c1",
    name: "Kestrel City",
    cls: "Compact",
    seats: 4,
    bags: 1,
    auto: false,
    perDay: 34,
    rating: 4.4,
    freeCancel: true,
    supplier: "Northline Rent",
  },
  {
    id: "c2",
    name: "Arden Cross",
    cls: "SUV",
    seats: 5,
    bags: 3,
    auto: true,
    perDay: 61,
    rating: 4.7,
    freeCancel: true,
    supplier: "Fernhill Cars",
  },
  {
    id: "c3",
    name: "Volta E5",
    cls: "Electric",
    seats: 5,
    bags: 2,
    auto: true,
    perDay: 58,
    rating: 4.8,
    freeCancel: false,
    supplier: "Brightline Drive",
  },
  {
    id: "c4",
    name: "Harbor Nine",
    cls: "Van",
    seats: 9,
    bags: 5,
    auto: false,
    perDay: 89,
    rating: 4.2,
    freeCancel: true,
    supplier: "Northline Rent",
  },
  {
    id: "c5",
    name: "Kestrel Plus",
    cls: "Compact",
    seats: 5,
    bags: 2,
    auto: true,
    perDay: 41,
    rating: 4.5,
    freeCancel: false,
    supplier: "Fernhill Cars",
  },
  {
    id: "c6",
    name: "Ridge Trail",
    cls: "SUV",
    seats: 7,
    bags: 4,
    auto: true,
    perDay: 74,
    rating: 4.6,
    freeCancel: true,
    supplier: "Brightline Drive",
  },
];

// fares: low-fare calendar for one month (Ryanair, Google Flights). Day 1 is a Monday; 0 = no flight.
export const fareMonth = "March 2027";
export const farePrices = [
  62, 48, 0, 55, 91, 112, 84, 59, 41, 39, 0, 72, 104, 96, 58, 45, 44, 51, 77,
  118, 101, 63, 38, 42, 0, 81, 125, 99, 66, 52, 49,
];
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// line: one line drawn as a strip of stops with live vehicles between them (Transit, Citymapper)
export const lineName = "Line 4";
export const lineStops = [
  "Harbor Gate",
  "Mill Street",
  "Central Station",
  "Old Market",
  "University",
  "Riverside",
  "Fernhill",
  "North Depot",
];
// vehicles sit between stop i and i+1 at `at` (0..1), per direction
export const lineVehicles = {
  north: [
    { after: 0, at: 0.6 },
    { after: 3, at: 0.2 },
    { after: 5, at: 0.8 },
  ],
  south: [
    { after: 1, at: 0.4 },
    { after: 4, at: 0.7 },
  ],
};
export const myStop = "University";

// status: network status board with a "my lines" filter (TfL, MTA)
export const lines = [
  { id: "l1", name: "Line 1", status: "Good service", detail: "" },
  {
    id: "l2",
    name: "Line 2",
    status: "Minor delays",
    detail:
      "Signal failure at Old Market. Trains run every 8 minutes instead of 4.",
  },
  { id: "l3", name: "Line 3", status: "Good service", detail: "" },
  {
    id: "l4",
    name: "Line 4",
    status: "Part closure",
    detail:
      "No trains between Riverside and North Depot until 18:00. Rail replacement buses run every 10 minutes.",
  },
  { id: "l5", name: "Harbor Tram", status: "Good service", detail: "" },
  {
    id: "l6",
    name: "Airport Express",
    status: "Severe delays",
    detail:
      "A broken-down train at Fernhill. Tickets are accepted on Line 4 and buses 12 and 31.",
  },
];
export const myLines = ["l2", "l4"];

// checkin: bags per passenger, total updates as you go (airline online check-in)
export const travellers = fakeList(7310, 3, (f) => f.person.fullName());
export const bagFees = { cabin: 0, checked: 35 };
export const maxBags = 3;

// parking: pay-by-phone session with a duration stepper (EasyPark, ParkMobile)
export const zone = {
  code: "4120",
  name: "Old Market, zone B",
  perHour: 2.8,
  maxMins: 240,
};
export const plate = "KX24 RWN";
// ponytail: fixed clock (14:05) so server and browser renders match; a real app reads the device time
export const parkNow = 14 * 60 + 5;

// pass: stored-value card with a weekly fare cap (TfL, OMNY)
export const passBalance = 12.4;
export const topUps = [10, 20, 40];
export const capWeek = 34;
export const capSpent = 22.5;
export const passTrips = [
  { line: "Line 4", from: "Central Station", fare: 2.5, when: "Today 08:12" },
  { line: "Bus 12", from: "University", fare: 2.0, when: "Yesterday 18:40" },
  { line: "Line 2", from: "Old Market", fare: 2.5, when: "Yesterday 08:05" },
];

// carpool: shared rides with seats left, walking distance at both ends and instant booking (BlaBlaCar)
export const carpools = fakeList(7320, 5, (f, i) => ({
  id: "p" + i,
  driver: f.person.fullName(),
  rating: [4.9, 4.7, 4.8, 4.6, 5.0][i],
  dep: ["07:10", "08:30", "09:45", "12:20", "17:05"][i],
  arr: ["09:25", "10:50", "11:55", "14:40", "19:15"][i],
  walkFrom: ["300 m", "1.2 km", "150 m", "800 m", "450 m"][i],
  walkTo: ["500 m", "200 m", "2.1 km", "350 m", "600 m"][i],
  seats: [1, 3, 2, 4, 2][i],
  price: [18, 15, 21, 14, 19][i],
  instant: [true, false, true, true, false][i],
}));
