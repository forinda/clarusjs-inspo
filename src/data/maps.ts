// Demo data for the maps gallery section (src/components): the copy, lists and numbers its variants show.

import { fake, fakeList } from "~/lib/fake.ts";

// search: numbered results ↔ numbered pins
export const places = [
  {
    id: "p1",
    name: "Harbor Roasters",
    cat: "Café",
    rating: 4.7,
    reviews: 812,
    dist: "350 m",
    open: "Open · closes 18:00",
    price: "$$",
    x: 330,
    y: 150,
  },
  {
    id: "p2",
    name: "Lantern Coffee Bar",
    cat: "Café",
    rating: 4.5,
    reviews: 403,
    dist: "600 m",
    open: "Open · closes 20:00",
    price: "$",
    x: 470,
    y: 250,
  },
  {
    id: "p3",
    name: "Millbrook Bakehouse",
    cat: "Bakery · Café",
    rating: 4.8,
    reviews: 1290,
    dist: "900 m",
    open: "Closes soon · 15:00",
    price: "$$",
    x: 290,
    y: 320,
  },
  {
    id: "p4",
    name: "Northwind Books & Coffee",
    cat: "Bookshop · Café",
    rating: 4.4,
    reviews: 188,
    dist: "1.2 km",
    open: "Open · closes 21:00",
    price: "$",
    x: 540,
    y: 120,
  },
  {
    id: "p5",
    name: "Riverside Kiosk",
    cat: "Coffee stand",
    rating: 4.2,
    reviews: 96,
    dist: "1.4 km",
    open: "Closed · opens 07:00",
    price: "$",
    x: 520,
    y: 380,
  },
];

// directions: mode tabs with durations, route options, steps
export const modes = [
  { id: "car", label: "Drive", time: "18 min" },
  { id: "transit", label: "Transit", time: "26 min" },
  { id: "bike", label: "Cycle", time: "21 min" },
  { id: "walk", label: "Walk", time: "52 min" },
];

export const routeA = "M300 430 L298 380 L255 378 L250 180 L440 180 L437 90";

export const routeB = "M300 430 L330 382 L430 392 L445 300 L440 180 L437 90";

export const options: Record<
  string,
  { time: string; dist: string; via: string; note: string }[]
> = {
  car: [
    {
      time: "18 min",
      dist: "6.4 km",
      via: "via Harbor St",
      note: "Fastest route, usual traffic",
    },
    {
      time: "22 min",
      dist: "5.9 km",
      via: "via Riverside Ave",
      note: "Avoids tolls",
    },
  ],
  transit: [
    {
      time: "26 min",
      dist: "Bus 12",
      via: "10:24 from Central Stn",
      note: "Every 8 min · $2.40",
    },
    {
      time: "31 min",
      dist: "U2 · Bus 40",
      via: "10:27 from Old Town",
      note: "1 change · $2.40",
    },
  ],
  bike: [
    {
      time: "21 min",
      dist: "6.1 km",
      via: "via Riverside path",
      note: "Mostly bike lanes · flat",
    },
    {
      time: "24 min",
      dist: "6.6 km",
      via: "via Park Lane",
      note: "Quieter streets",
    },
  ],
  walk: [
    {
      time: "52 min",
      dist: "4.3 km",
      via: "via Harbor St",
      note: "Mostly flat",
    },
    {
      time: "58 min",
      dist: "4.7 km",
      via: "via the park",
      note: "Through Millbrook Park",
    },
  ],
};

export const stepsByMode: Record<
  string,
  { turn: string; text: string; dist: string }[]
> = {
  car: [
    { turn: "start", text: "Head north on Station Rd", dist: "300 m" },
    { turn: "left", text: "Turn left onto Ring Rd", dist: "800 m" },
    { turn: "right", text: "Turn right onto Harbor St", dist: "3.9 km" },
    { turn: "straight", text: "Continue past the bridge", dist: "1.2 km" },
    { turn: "end", text: "Arrive at Globex HQ, on the right", dist: "" },
  ],
  transit: [
    { turn: "start", text: "Walk to Central Stn (stop C)", dist: "4 min" },
    {
      turn: "straight",
      text: "Bus 12 towards Harbor · 7 stops",
      dist: "18 min",
    },
    { turn: "right", text: "Get off at Harbor St / Pier", dist: "" },
    { turn: "end", text: "Walk to Globex HQ", dist: "4 min" },
  ],
  bike: [
    { turn: "start", text: "Head east on Station Rd", dist: "200 m" },
    { turn: "right", text: "Join the Riverside path", dist: "4.4 km" },
    { turn: "left", text: "Turn left onto Harbor St", dist: "1.5 km" },
    { turn: "end", text: "Bike parking at Globex HQ", dist: "" },
  ],
  walk: [
    { turn: "start", text: "Head north on Station Rd", dist: "300 m" },
    { turn: "right", text: "Turn right onto Harbor St", dist: "3.6 km" },
    { turn: "end", text: "Arrive at Globex HQ", dist: "" },
  ],
};

// turn-by-turn: step through maneuvers
export const maneuvers = [
  { turn: "right", dist: "200 m", street: "Harbor St", then: "left" },
  { turn: "left", dist: "1.4 km", street: "Pier Rd", then: "straight" },
  {
    turn: "straight",
    dist: "800 m",
    street: "Pier Rd towards Harbor",
    then: "end",
  },
  {
    turn: "end",
    dist: "50 m",
    street: "Globex HQ is on your right",
    then: "end",
  },
];

export const hours = [
  { d: "Mon", h: "07:00–18:00" },
  { d: "Tue", h: "07:00–18:00" },
  { d: "Wed", h: "07:00–18:00" },
  { d: "Thu", h: "07:00–20:00" },
  { d: "Fri", h: "07:00–20:00" },
  { d: "Sat", h: "08:00–17:00" },
  { d: "Sun", h: "Closed" },
];

export const busy = [10, 25, 55, 80, 70, 45, 50, 65, 40, 20, 10];

export const reviews = [
  {
    who: "Priya Shah",
    r: 5,
    when: "2 weeks ago",
    text: "Quiet in the mornings, great filter coffee and plenty of sockets.",
  },
  {
    who: "Leo Varga",
    r: 4,
    when: "1 month ago",
    text: "Busy at lunch. The pastries sell out by noon, go early.",
  },
];

// transit: line badge chains
export const trips = [
  {
    id: "t1",
    dep: "10:24",
    arr: "10:50",
    dur: "26 min",
    fare: "$2.40",
    legs: [
      { k: "walk", l: "4" },
      { k: "bus", l: "12" },
      { k: "walk", l: "4" },
    ],
    detail: [
      {
        k: "walk",
        title: "Walk to Central Stn, stop C",
        sub: "350 m · 4 min",
        t: "10:20",
      },
      {
        k: "bus",
        line: "12",
        title: "Bus 12 towards Harbor",
        sub: "7 stops · 18 min · every 8 min",
        t: "10:24",
      },
      {
        k: "walk",
        title: "Get off at Harbor St / Pier, walk to Globex HQ",
        sub: "300 m · 4 min",
        t: "10:46",
      },
    ],
  },
  {
    id: "t2",
    dep: "10:27",
    arr: "10:58",
    dur: "31 min",
    fare: "$2.40",
    legs: [
      { k: "walk", l: "3" },
      { k: "metro", l: "U2" },
      { k: "bus", l: "40" },
      { k: "walk", l: "2" },
    ],
    detail: [
      {
        k: "walk",
        title: "Walk to Old Town station",
        sub: "250 m · 3 min",
        t: "10:24",
      },
      {
        k: "metro",
        line: "U2",
        title: "U2 towards Eastgate",
        sub: "4 stops · 9 min",
        t: "10:27",
      },
      {
        k: "bus",
        line: "40",
        title: "Change at Millbrook · Bus 40 towards Pier",
        sub: "5 stops · 14 min · 3 min transfer",
        t: "10:39",
      },
      {
        k: "walk",
        title: "Walk to Globex HQ",
        sub: "150 m · 2 min",
        t: "10:56",
      },
    ],
  },
  {
    id: "t3",
    dep: "10:31",
    arr: "10:59",
    dur: "28 min",
    fare: "$3.10",
    legs: [
      { k: "walk", l: "6" },
      { k: "tram", l: "T4" },
      { k: "walk", l: "5" },
    ],
    detail: [
      {
        k: "walk",
        title: "Walk to Market Sq",
        sub: "450 m · 6 min",
        t: "10:25",
      },
      {
        k: "tram",
        line: "T4",
        title: "Tram T4 towards Harbor",
        sub: "9 stops · 17 min",
        t: "10:31",
      },
      {
        k: "walk",
        title: "Walk to Globex HQ",
        sub: "400 m · 5 min",
        t: "10:54",
      },
    ],
  },
];

// locator: filters (all must match), list ↔ pins
export const filters = [
  "Open now",
  "Parking",
  "Step-free access",
  "Weekend hours",
];

export const locations = [
  {
    id: "l1",
    name: "Acme Old Town",
    addr: "12 Market Sq",
    dist: "0.8 km",
    open: true,
    hours: "Open · closes 19:00",
    tags: ["Open now", "Step-free access", "Weekend hours"],
    x: 320,
    y: 200,
  },
  {
    id: "l2",
    name: "Acme Harbor",
    addr: "48 Harbor St",
    dist: "1.9 km",
    open: true,
    hours: "Open · closes 20:00",
    tags: ["Open now", "Parking", "Step-free access", "Weekend hours"],
    x: 460,
    y: 110,
  },
  {
    id: "l3",
    name: "Acme Millbrook",
    addr: "3 Mill Lane",
    dist: "2.6 km",
    open: false,
    hours: "Closed · opens Mon 08:00",
    tags: ["Parking"],
    x: 280,
    y: 360,
  },
  {
    id: "l4",
    name: "Acme Riverside",
    addr: "90 Riverside Ave",
    dist: "3.4 km",
    open: true,
    hours: "Open · closes 17:30",
    tags: ["Open now", "Parking", "Step-free access"],
    x: 520,
    y: 330,
  },
  {
    id: "l5",
    name: "Acme Northfield",
    addr: "Unit 7, Northfield Park",
    dist: "5.1 km",
    open: false,
    hours: "Closed · opens 09:00",
    tags: ["Parking", "Weekend hours"],
    x: 380,
    y: 60,
  },
];

// explore: category chips filter the card carousel and the pins
export const cats = ["All", "Food", "Coffee", "Parks", "Museums"];

export const spots = [
  {
    name: "Pier 9 Kitchen",
    cat: "Food",
    rating: 4.6,
    dist: "400 m",
    note: "Seafood · $$",
    seed: "explore-food-1",
    x: 470,
    y: 120,
  },
  {
    name: "Harbor Roasters",
    cat: "Coffee",
    rating: 4.7,
    dist: "350 m",
    note: "Café · $$",
    seed: "explore-coffee-1",
    x: 330,
    y: 150,
  },
  {
    name: "Millbrook Park",
    cat: "Parks",
    rating: 4.8,
    dist: "700 m",
    note: "Park · playground",
    seed: "explore-park-1",
    x: 300,
    y: 300,
  },
  {
    name: "City Museum",
    cat: "Museums",
    rating: 4.5,
    dist: "1.1 km",
    note: "History · $12",
    seed: "explore-museum-1",
    x: 520,
    y: 230,
  },
  {
    name: "Noodle Bar Hooli",
    cat: "Food",
    rating: 4.3,
    dist: "900 m",
    note: "Asian · $",
    seed: "explore-food-2",
    x: 390,
    y: 380,
  },
  {
    name: "Lantern Coffee",
    cat: "Coffee",
    rating: 4.5,
    dist: "600 m",
    note: "Café · $",
    seed: "explore-coffee-2",
    x: 430,
    y: 260,
  },
  {
    name: "Gallery Stark",
    cat: "Museums",
    rating: 4.4,
    dist: "1.5 km",
    note: "Modern art · free",
    seed: "explore-museum-2",
    x: 560,
    y: 360,
  },
];

// trip: multi-stop, reorder by click, route redraws through the stops
export const pool = [
  { name: "Home", addr: "21 Station Rd", x: 300, y: 420, stay: 0 },
  { name: "Millbrook Park", addr: "Park Lane", x: 290, y: 230, stay: 30 },
  { name: "Globex HQ", addr: "48 Harbor St", x: 450, y: 100, stay: 60 },
  { name: "Harbor Roasters", addr: "5 Pier Rd", x: 540, y: 250, stay: 20 },
];

export const extra = {
  name: "Initech Depot",
  addr: "Unit 4, Eastgate",
  x: 420,
  y: 330,
  stay: 15,
};

export const letters = "ABCDEFG";

// ---- maps-more.tscl ----

// pickup: legal pickup spots the dragged pin snaps to (Gojek, Uber)
export const pickupSpots = [
  { id: "A", name: "Main entrance", addr: "48 Harbor St", x: 250, y: 180 },
  { id: "B", name: "Bus bay", addr: "Ring Rd, stop 4", x: 440, y: 180 },
  { id: "C", name: "Side door", addr: "Station Rd 7", x: 355, y: 280 },
  { id: "D", name: "Car park exit", addr: "Riverside Ave", x: 258, y: 378 },
];
export const pickupStart = { x: 330, y: 240 };

// layers: one base map (radio) and any overlays (checkboxes)
export const bases = ["Default", "Satellite", "Terrain"];
export const overlays = [
  { id: "traffic", label: "Traffic", icon: "lucide:car" },
  { id: "transit", label: "Transit", icon: "lucide:tram-front" },
  { id: "bike", label: "Bike lanes", icon: "lucide:bike" },
];
export const traffic = [
  { d: "M0 180 L250 180", s: "ok" },
  { d: "M250 180 L440 180", s: "jam" },
  { d: "M440 180 L800 180", s: "slow" },
  { d: "M240 0 L250 180", s: "ok" },
  { d: "M250 180 L260 500", s: "slow" },
  { d: "M440 0 C430 200 460 300 420 500", s: "ok" },
  { d: "M0 380 C200 370 400 400 800 360", s: "jam" },
];
export const transitLine = "M130 40 L130 280 L355 280 L355 460";
export const stations = [
  { x: 130, y: 40 },
  { x: 130, y: 180 },
  { x: 240, y: 280 },
  { x: 355, y: 280 },
  { x: 355, y: 460 },
];
export const bikeLanes = [
  "M0 230 L250 230",
  "M520 180 L530 500",
  "M610 120 L800 110",
];
export const contours = [
  "M90 420 C150 340 300 330 330 420 S200 500 90 420 Z",
  "M130 420 C170 370 270 370 290 420 S200 470 130 420 Z",
  "M520 60 C600 20 720 60 700 140 S560 170 520 60 Z",
  "M560 80 C610 55 680 80 665 125 S580 140 560 80 Z",
];

// delivery: one status rail, courier position per stage (DoorDash, Deliveroo)
export const deliveryRoute = "M525 300 L520 180 L250 180 L258 378";
export const deliveryStages = [
  {
    label: "Order confirmed",
    time: "10:02",
    eta: "10:31–10:41",
    x: 525,
    y: 300,
  },
  {
    label: "Preparing your food",
    time: "10:05",
    eta: "10:31–10:38",
    x: 525,
    y: 300,
  },
  { label: "Picked up", time: "10:19", eta: "10:32", x: 400, y: 180 },
  { label: "Almost there", time: "10:27", eta: "10:31", x: 252, y: 270 },
  { label: "Delivered", time: "10:31", eta: "", x: 258, y: 378 },
];
export const courier = fake(4201, (f) => ({
  name: f.person.firstName(),
  vehicle: "Silver e-bike",
  rating: 4.9,
}));
export const restaurant = "Lantern Noodle Bar";

// share: who and for how long (Google Maps, Find My)
export const shareDurations = [
  { id: "15m", label: "15 min", until: "until 10:15" },
  { id: "1h", label: "1 hour", until: "until 11:00" },
  { id: "off", label: "Until I turn it off", until: "until you stop" },
];
export const shareContacts = fakeList(
  4202,
  5,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

// saved: lists as layers, each with its own glyph (Google Maps Saved)
export const savedLists = [
  { id: "fav", name: "Favourites", icon: "lucide:heart", glyph: "circle" },
  { id: "want", name: "Want to go", icon: "lucide:flag", glyph: "square" },
  {
    id: "trip",
    name: "Lisbon weekend",
    icon: "lucide:luggage",
    glyph: "diamond",
  },
];
export const savedPins = [
  { list: "fav", name: "Harbor Roasters", x: 330, y: 150 },
  { list: "fav", name: "Millbrook Park", x: 290, y: 320 },
  { list: "fav", name: "Northwind Books", x: 540, y: 120 },
  { list: "want", name: "Old Town Gallery", x: 200, y: 110 },
  { list: "want", name: "Pier 9 Oysters", x: 600, y: 300 },
  { list: "want", name: "Cinema Lumen", x: 470, y: 250 },
  { list: "want", name: "Night market", x: 400, y: 400 },
  { list: "trip", name: "Miradouro", x: 180, y: 260 },
  { list: "trip", name: "Tram 28 stop", x: 520, y: 380 },
];
export const shortcuts = [
  { name: "Home", icon: "lucide:house", addr: "21 Station Rd" },
  { name: "Work", icon: "lucide:briefcase", addr: "48 Harbor St" },
];

// report: big targets, then one sub-choice (Waze)
export const reportTypes = [
  {
    id: "traffic",
    label: "Traffic",
    icon: "lucide:car",
    subs: ["Moderate", "Heavy", "Standstill"],
  },
  {
    id: "police",
    label: "Police",
    icon: "lucide:siren",
    subs: ["Visible", "Hidden", "Other side"],
  },
  {
    id: "crash",
    label: "Crash",
    icon: "lucide:car-front",
    subs: ["Minor", "Major", "Other side"],
  },
  {
    id: "hazard",
    label: "Hazard",
    icon: "lucide:triangle-alert",
    subs: ["Object on road", "Pothole", "Stopped vehicle"],
  },
  {
    id: "closure",
    label: "Closure",
    icon: "lucide:construction",
    subs: ["Road works", "Event", "Flooding"],
  },
  {
    id: "camera",
    label: "Camera",
    icon: "lucide:camera",
    subs: ["Speed", "Red light"],
  },
];
export const reportsNearby = [
  {
    type: "Pothole",
    icon: "lucide:triangle-alert",
    x: 520,
    y: 180,
    ago: "4 min ago",
  },
  {
    type: "Heavy traffic",
    icon: "lucide:car",
    x: 250,
    y: 300,
    ago: "12 min ago",
  },
];
export const reportHere = { x: 400, y: 180 };

// offline: frame the area, size before you download (Google Maps offline)
export const offlineSizes = [
  { label: "Neighbourhood", w: 220, h: 140, mb: 38 },
  { label: "City centre", w: 360, h: 230, mb: 112 },
  { label: "Metro area", w: 540, h: 340, mb: 286 },
];
export const freeSpace = "6.4 GB free on this device";

// parking: price on the pin for the chosen stay (SpotHero, ParkWhiz)
export const stays = [
  { label: "1 hr", h: 1 },
  { label: "2 hr", h: 2 },
  { label: "4 hr", h: 4 },
  { label: "All day", h: 10 },
];
export const lots = [
  {
    id: "g1",
    name: "Harbor St Garage",
    rate: 4.5,
    max: 28,
    walk: "2 min",
    left: 14,
    covered: true,
    x: 300,
    y: 150,
  },
  {
    id: "g2",
    name: "Pier Rd lot",
    rate: 3,
    max: 32,
    walk: "6 min",
    left: 41,
    covered: false,
    x: 520,
    y: 240,
  },
  {
    id: "g3",
    name: "Station Rd Park & Pay",
    rate: 6,
    max: 22,
    walk: "4 min",
    left: 5,
    covered: true,
    x: 220,
    y: 330,
  },
  {
    id: "g4",
    name: "Millbrook Centre",
    rate: 2.5,
    max: 18,
    walk: "11 min",
    left: 80,
    covered: true,
    x: 420,
    y: 410,
  },
  {
    id: "g5",
    name: "Eastgate surface lot",
    rate: 2,
    max: 25,
    walk: "14 min",
    left: 23,
    covered: false,
    x: 610,
    y: 130,
  },
];
export const parkingDest = { name: "Globex HQ", x: 400, y: 230 };

// geofence: radius drawn as you drag (Life360, Find My)
export const fenceCenter = { name: "Home", x: 400, y: 250 };
export const fencePlaces = [
  { name: "Harbor Roasters", m: 180, x: 430, y: 215 },
  { name: "Station Rd stop", m: 320, x: 345, y: 300 },
  { name: "Millbrook School", m: 540, x: 290, y: 180 },
  { name: "Riverside Gym", m: 760, x: 560, y: 320 },
  { name: "Old Town market", m: 940, x: 220, y: 330 },
];
export const fenceWho = fakeList(4203, 3, (f) => f.person.firstName());

// elevation: scrub the profile, the marker moves on the map (Strava, Komoot)
export const climb = Array.from({ length: 25 }, (_, i) => ({
  x: 150 + i * 21,
  y: Math.round(400 - i * 10 + Math.sin(i / 2) * 30),
  ele: Math.round(140 + 170 * Math.sin(i / 7) + 35 * Math.sin(i / 2)),
  km: i * 0.5,
}));
export const climbName = "Millbrook hill loop";

// prices: price pills instead of pins (Airbnb, Zillow)
export const homes = fakeList(4204, 8, (f, i) => ({
  id: "h" + i,
  name:
    f.helpers.arrayElement([
      "Loft",
      "Cottage",
      "Studio",
      "Townhouse",
      "Flat",
      "Cabin",
    ]) +
    " in " +
    f.helpers.arrayElement([
      "Old Town",
      "Millbrook",
      "the harbour",
      "Eastgate",
    ]),
  price: f.number.int({ min: 9, max: 42 }) * 10,
  rating: f.number.float({ min: 4.3, max: 5, fractionDigits: 2 }),
  beds: f.number.int({ min: 1, max: 4 }),
  x: [210, 300, 380, 470, 560, 260, 440, 600][i],
  y: [140, 230, 120, 200, 140, 370, 330, 390][i],
}));
export const priceMax = 420;

// clusters: counts merge and split with zoom (Apple Maps, Mapbox)
export const chargers = fakeList(4205, 30, (f) => ({
  x: f.number.int({ min: 140, max: 660 }),
  y: f.number.int({ min: 70, max: 430 }),
}));
