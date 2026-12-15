// Demo data for the maps gallery section (src/components): the copy, lists and numbers its variants show.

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
