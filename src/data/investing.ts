// Demo data for the investing gallery section (src/components): the copy, lists and numbers its variants show.

// Gain/loss: the theme has no semantic green/red token, so these two are the only literal colours.
// Theme status tokens (--success / --danger). Use only for price direction.
export const GAIN = "color: var(--success)";

export const LOSS = "color: var(--danger)";

export const total = 48216.42;

export const holdings = [
  { tk: "NWND", name: "Northwind Traders", sh: 24, px: 214.62, d: 1.5 },
  {
    tk: "WRLD",
    name: "Global Equity Index ETF",
    sh: 61.4,
    px: 118.05,
    d: 0.42,
  },
  { tk: "GLBX", name: "Globex", sh: 40, px: 96.3, d: -2.11 },
  { tk: "INIT", name: "Initech", sh: 75, px: 41.88, d: 0.87 },
  { tk: "BOND", name: "Aggregate Bond ETF", sh: 52, px: 72.9, d: -0.12 },
];

export const stats = [
  { k: "Market cap", v: "$82.4B", hint: "Large company" },
  { k: "P/E ratio", v: "24.1", hint: "Lower than its sector average" },
  { k: "Dividend yield", v: "1.20%", hint: "Paid quarterly" },
  { k: "Volume", v: "4.1M", hint: "Avg 3.6M" },
  { k: "Beta", v: "0.92", hint: "Moves a bit less than the market" },
  { k: "Next earnings", v: "Jan 28", hint: "After market close" },
];

export const position = { sh: 24, avg: 168.2, px: 214.62 };

export const buyingPower = 3420.18;

export const owned = 24;

export const px = 214.62;

// watchlist
export const watch = [
  {
    tk: "NWND",
    name: "Northwind Traders",
    px: 214.62,
    d: 1.5,
    seed: 1.1,
    kind: "Stock",
  },
  {
    tk: "HOOL",
    name: "Hooli",
    px: 402.15,
    d: 2.84,
    seed: 2.3,
    kind: "Stock",
  },
  {
    tk: "GLBX",
    name: "Globex",
    px: 96.3,
    d: -2.11,
    seed: 0.8,
    kind: "Stock",
  },
  {
    tk: "STRK",
    name: "Stark Industries",
    px: 1188.4,
    d: -0.63,
    seed: 1.9,
    kind: "Stock",
  },
  {
    tk: "WRLD",
    name: "Global Equity Index ETF",
    px: 118.05,
    d: 0.42,
    seed: 0.5,
    kind: "ETF",
  },
  {
    tk: "UMBR",
    name: "Umbrella Health",
    px: 58.72,
    d: -4.36,
    seed: 2.7,
    kind: "Stock",
  },
  {
    tk: "CORE",
    name: "Corecoin",
    px: 95640.0,
    d: 1.12,
    seed: 1.4,
    kind: "Crypto",
  },
];

// markets
export const indices = [
  { name: "Large-cap index", v: 6012.4, d: 0.64, seed: 1.2 },
  { name: "Tech 100", v: 21480.1, d: 1.08, seed: 2.2 },
  { name: "Small-cap", v: 2318.9, d: -0.41, seed: 0.9 },
  { name: "10Y yield", v: 4.21, d: -0.9, seed: 1.7 },
];

export const movers = {
  Gainers: [
    { tk: "HOOL", name: "Hooli", px: 402.15, d: 8.42, seed: 1.3 },
    { tk: "PIED", name: "Pied Piper", px: 18.06, d: 6.9, seed: 2.6 },
    { tk: "NWND", name: "Northwind", px: 214.62, d: 5.12, seed: 0.7 },
    { tk: "VAND", name: "Vandelay", px: 33.4, d: 4.75, seed: 1.9 },
    { tk: "INIT", name: "Initech", px: 41.88, d: 3.2, seed: 2.4 },
    { tk: "SOYL", name: "Soylent Foods", px: 12.71, d: 2.98, seed: 1.1 },
  ],
  Losers: [
    { tk: "UMBR", name: "Umbrella Health", px: 58.72, d: -7.36, seed: 2.1 },
    { tk: "GLBX", name: "Globex", px: 96.3, d: -5.11, seed: 0.6 },
    { tk: "CYBD", name: "Cyberdyne", px: 140.2, d: -4.2, seed: 1.5 },
    { tk: "OSCP", name: "Oscorp", px: 77.05, d: -3.84, seed: 2.8 },
    { tk: "MASS", name: "Massive Dynamic", px: 22.9, d: -2.6, seed: 1.8 },
    { tk: "WAYN", name: "Wayne Freight", px: 301.4, d: -1.92, seed: 0.9 },
  ],
};

// crypto
export const tokens = [
  { tk: "CORE", name: "Corecoin", amt: "0.04812", usd: 4602.1, d: 1.82 },
  { tk: "LUMN", name: "Lumen", amt: "0.9140", usd: 2904.33, d: -0.61 },
  { tk: "DOLR", name: "Dollar Token", amt: "812.40", usd: 812.4, d: 0 },
  { tk: "SLCE", name: "Solace", amt: "0.4710", usd: 93.72, d: 4.23 },
];

export const activity = [
  {
    what: "Received",
    detail: "0.0100 CORE from 0x9f3a…71c2",
    usd: 956.4,
    when: "Today, 09:14",
    icon: "in",
  },
  {
    what: "Swapped",
    detail: "200 DOLR → 0.0689 LUMN",
    usd: 0,
    when: "Yesterday",
    icon: "swap",
  },
  {
    what: "Sent",
    detail: "0.1000 SLCE to Leo's wallet",
    usd: -19.9,
    when: "Dec 6",
    icon: "out",
  },
  {
    what: "Bought",
    detail: "0.2500 LUMN with card •• 4821",
    usd: 794.2,
    when: "Dec 2",
    icon: "in",
  },
];

// goals
export const goals = [
  {
    name: "Home deposit",
    target: 90000,
    now: 25200,
    monthly: 900,
    years: 5,
    mono: "HD",
  },
  {
    name: "Retirement",
    target: 900000,
    now: 148000,
    monthly: 1500,
    years: 25,
    mono: "RT",
  },
  {
    name: "Emergency fund",
    target: 15000,
    now: 15000,
    monthly: 0,
    years: 1,
    mono: "EF",
  },
];

// The demo's fixed "now" for the dated variants (earnings, recurring, lots), so server and browser renders agree.
export const NOW = "2026-12-15";

// dividends: annual dividend per share and the months it pays (0 = Jan)
export const payers = [
  {
    tk: "NWND",
    name: "Northwind Traders",
    sh: 24,
    dps: 2.58,
    months: [2, 5, 8, 11],
  },
  {
    tk: "WRLD",
    name: "Global Equity Index ETF",
    sh: 61.4,
    dps: 2.12,
    months: [2, 5, 8, 11],
  },
  { tk: "INIT", name: "Initech", sh: 75, dps: 1.44, months: [0, 3, 6, 9] },
  {
    tk: "BOND",
    name: "Aggregate Bond ETF",
    sh: 52,
    dps: 3.06,
    months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  },
  {
    tk: "SOYL",
    name: "Soylent Foods",
    sh: 120,
    dps: 0.62,
    months: [1, 4, 7, 10],
  },
];
export const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// earnings calendar, week of Mon 14 Dec 2026
export const earningsDays = ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18"];
export const earnings = [
  {
    day: 0,
    tk: "VAND",
    name: "Vandelay Industries",
    when: "After close",
    eps: 0.84,
    rev: "$2.1B",
    beat: 5,
    owned: false,
  },
  {
    day: 1,
    tk: "INIT",
    name: "Initech",
    when: "Before open",
    eps: 0.61,
    rev: "$880M",
    beat: 7,
    owned: true,
  },
  {
    day: 1,
    tk: "OSCP",
    name: "Oscorp",
    when: "After close",
    eps: 1.92,
    rev: "$6.4B",
    beat: 4,
    owned: false,
  },
  {
    day: 1,
    tk: "PIED",
    name: "Pied Piper",
    when: "After close",
    eps: -0.12,
    rev: "$140M",
    beat: 3,
    owned: false,
  },
  {
    day: 2,
    tk: "NWND",
    name: "Northwind Traders",
    when: "After close",
    eps: 2.31,
    rev: "$9.8B",
    beat: 6,
    owned: true,
  },
  {
    day: 3,
    tk: "SOYL",
    name: "Soylent Foods",
    when: "Before open",
    eps: 0.22,
    rev: "$410M",
    beat: 2,
    owned: false,
  },
  {
    day: 3,
    tk: "CYBD",
    name: "Cyberdyne",
    when: "After close",
    eps: 1.05,
    rev: "$3.3B",
    beat: 8,
    owned: false,
  },
  {
    day: 4,
    tk: "GLBX",
    name: "Globex",
    when: "Before open",
    eps: 1.37,
    rev: "$5.0B",
    beat: 5,
    owned: true,
  },
];

// screener universe
export const sectors = [
  "Technology",
  "Health",
  "Consumer",
  "Energy",
  "Financials",
  "Industrials",
];
export const universe = [
  {
    tk: "HOOL",
    name: "Hooli",
    sector: "Technology",
    cap: 820,
    pe: 31.2,
    yld: 0.4,
    d: 2.84,
  },
  {
    tk: "NWND",
    name: "Northwind Traders",
    sector: "Consumer",
    cap: 82.4,
    pe: 24.1,
    yld: 1.2,
    d: 1.5,
  },
  {
    tk: "GLBX",
    name: "Globex",
    sector: "Industrials",
    cap: 41.7,
    pe: 14.8,
    yld: 2.6,
    d: -2.11,
  },
  {
    tk: "INIT",
    name: "Initech",
    sector: "Technology",
    cap: 12.3,
    pe: 18.5,
    yld: 3.4,
    d: 0.87,
  },
  {
    tk: "UMBR",
    name: "Umbrella Health",
    sector: "Health",
    cap: 35.9,
    pe: 42.0,
    yld: 0,
    d: -4.36,
  },
  {
    tk: "CYBD",
    name: "Cyberdyne",
    sector: "Technology",
    cap: 64.1,
    pe: 27.3,
    yld: 0.9,
    d: -1.2,
  },
  {
    tk: "OSCP",
    name: "Oscorp",
    sector: "Health",
    cap: 118,
    pe: 16.2,
    yld: 2.1,
    d: 0.35,
  },
  {
    tk: "SOYL",
    name: "Soylent Foods",
    sector: "Consumer",
    cap: 6.2,
    pe: 11.4,
    yld: 5.1,
    d: 0.62,
  },
  {
    tk: "PETR",
    name: "Petrolux",
    sector: "Energy",
    cap: 210,
    pe: 9.7,
    yld: 4.8,
    d: -0.74,
  },
  {
    tk: "SOLR",
    name: "Solaris Grid",
    sector: "Energy",
    cap: 18.6,
    pe: 35.5,
    yld: 0.6,
    d: 3.1,
  },
  {
    tk: "VAND",
    name: "Vandelay Industries",
    sector: "Industrials",
    cap: 9.8,
    pe: 13.1,
    yld: 3.0,
    d: 0.12,
  },
  {
    tk: "WAYN",
    name: "Wayne Freight",
    sector: "Industrials",
    cap: 74.5,
    pe: 19.9,
    yld: 1.7,
    d: -1.92,
  },
  {
    tk: "BNKR",
    name: "Bankora",
    sector: "Financials",
    cap: 156,
    pe: 10.8,
    yld: 3.9,
    d: 0.48,
  },
  {
    tk: "LEDG",
    name: "Ledgerline",
    sector: "Financials",
    cap: 22.4,
    pe: 21.6,
    yld: 1.1,
    d: 1.05,
  },
];
export const screens = [
  { id: "Dividend payers", sector: "All", pe: 60, yld: 3 },
  { id: "Value", sector: "All", pe: 15, yld: 0 },
  { id: "Growth tech", sector: "Technology", pe: 60, yld: 0 },
];

// sector heatmap: weight is index weight in %, d1/d5 the day and week change
export const heat = [
  {
    sector: "Technology",
    stocks: [
      { tk: "HOOL", w: 12, d1: 2.84, d5: 4.1 },
      { tk: "CYBD", w: 6, d1: -1.2, d5: 2.2 },
      { tk: "INIT", w: 3, d1: 0.87, d5: -0.6 },
      { tk: "PIED", w: 2, d1: 6.9, d5: 11.2 },
    ],
  },
  {
    sector: "Financials",
    stocks: [
      { tk: "BNKR", w: 7, d1: 0.48, d5: -1.4 },
      { tk: "LEDG", w: 3, d1: 1.05, d5: 0.3 },
    ],
  },
  {
    sector: "Health",
    stocks: [
      { tk: "OSCP", w: 6, d1: 0.35, d5: -2.8 },
      { tk: "UMBR", w: 3, d1: -4.36, d5: -7.9 },
    ],
  },
  {
    sector: "Consumer",
    stocks: [
      { tk: "NWND", w: 5, d1: 1.5, d5: 3.3 },
      { tk: "SOYL", w: 2, d1: 0.62, d5: 1.1 },
      { tk: "MASS", w: 2, d1: -2.6, d5: -0.4 },
    ],
  },
  {
    sector: "Energy",
    stocks: [
      { tk: "PETR", w: 5, d1: -0.74, d5: 1.9 },
      { tk: "SOLR", w: 2, d1: 3.1, d5: 5.6 },
    ],
  },
  {
    sector: "Industrials",
    stocks: [
      { tk: "WAYN", w: 4, d1: -1.92, d5: -3.1 },
      { tk: "GLBX", w: 3, d1: -2.11, d5: 0.8 },
      { tk: "VAND", w: 2, d1: 0.12, d5: 0.6 },
    ],
  },
];

// recurring investments
export const autoAssets = [
  { tk: "WRLD", name: "Global Equity Index ETF", px: 118.05 },
  { tk: "BOND", name: "Aggregate Bond ETF", px: 72.9 },
  { tk: "NWND", name: "Northwind Traders", px: 214.62 },
];
export const cadences = [
  { id: "Weekly", days: 7, perYear: 52 },
  { id: "Every 2 weeks", days: 14, perYear: 26 },
  { id: "Monthly", days: 0, perYear: 12 },
];

// round-ups: card purchases this month
export const purchases = [
  { what: "Bluebird Coffee", amt: 4.35, when: "Dec 14" },
  { what: "Metro fare", amt: 2.75, when: "Dec 14" },
  { what: "Greenleaf Grocers", amt: 61.18, when: "Dec 13" },
  { what: "Paperback & Co", amt: 18.0, when: "Dec 12" },
  { what: "Northside Pharmacy", amt: 9.62, when: "Dec 11" },
  { what: "Lumen Streaming", amt: 11.99, when: "Dec 10" },
  { what: "Corner Deli", amt: 7.4, when: "Dec 9" },
];
export const multipliers = [1, 2, 3, 10];
export const ROUNDUP_AT = 5;

// compare: seeds and drift per series
export const compareSet = [
  { tk: "NWND", seed: 1.1, drift: 0.35, vol: 1.6 },
  { tk: "HOOL", seed: 2.3, drift: 0.55, vol: 2.4 },
  { tk: "GLBX", seed: 0.8, drift: -0.1, vol: 1.8 },
  { tk: "WRLD", seed: 0.5, drift: 0.2, vol: 0.9 },
  { tk: "Large-cap index", seed: 1.2, drift: 0.22, vol: 1.0 },
];
export const compareRanges = [
  { id: "1M", n: 22, k: 0.15 },
  { id: "1Y", n: 52, k: 1 },
  { id: "5Y", n: 60, k: 3.2 },
];

// options chain on NWND
export const expiries = [
  { id: "Dec 19", days: 4 },
  { id: "Jan 16", days: 32 },
  { id: "Mar 20", days: 95 },
];
export const strikes = [195, 200, 205, 210, 215, 220, 225, 230, 235];

// order history
export const orders = [
  {
    id: "o1",
    tk: "NWND",
    side: "Buy",
    type: "Limit",
    qty: 5,
    px: 205.0,
    status: "Open",
    when: "Dec 15, 09:41",
    steps: ["Placed Dec 15, 09:41", "Waiting for price ≤ $205.00"],
  },
  {
    id: "o2",
    tk: "WRLD",
    side: "Buy",
    type: "Recurring",
    qty: 0.847,
    px: 118.05,
    status: "Open",
    when: "Dec 15, 09:30",
    steps: ["Scheduled Dec 15", "Fills at market open"],
  },
  {
    id: "o3",
    tk: "GLBX",
    side: "Sell",
    type: "Stop",
    qty: 10,
    px: 88.0,
    status: "Open",
    when: "Dec 12, 14:02",
    steps: ["Placed Dec 12, 14:02", "Sells at market if price ≤ $88.00"],
  },
  {
    id: "o4",
    tk: "INIT",
    side: "Buy",
    type: "Market",
    qty: 25,
    px: 41.62,
    status: "Filled",
    when: "Dec 11, 10:15",
    steps: ["Placed Dec 11, 10:15", "Filled 25 at $41.62, 10:15"],
  },
  {
    id: "o5",
    tk: "HOOL",
    side: "Sell",
    type: "Limit",
    qty: 2,
    px: 410.0,
    status: "Filled",
    when: "Dec 9, 15:58",
    steps: [
      "Placed Dec 8, 11:20",
      "Filled 1 at $410.00, Dec 9 15:40",
      "Filled 1 at $410.00, Dec 9 15:58",
    ],
  },
  {
    id: "o6",
    tk: "UMBR",
    side: "Buy",
    type: "Limit",
    qty: 15,
    px: 52.0,
    status: "Cancelled",
    when: "Dec 5, 16:00",
    steps: ["Placed Dec 1, 09:35", "Expired at close Dec 5"],
  },
];
export const orderTabs = ["Open", "Filled", "Cancelled"];

// tax lots of NWND; px is today's price
export const lots = [
  { id: "l1", date: "2023-03-14", sh: 8, cost: 142.1 },
  { id: "l2", date: "2024-08-02", sh: 6, cost: 238.4 },
  { id: "l3", date: "2025-11-20", sh: 5, cost: 176.25 },
  { id: "l4", date: "2026-06-09", sh: 3, cost: 229.8 },
  { id: "l5", date: "2026-11-30", sh: 2, cost: 221.5 },
];
// ponytail: flat illustrative rates; real tax depends on income, state and filing status
export const taxRates = { short: 0.32, long: 0.15 };

// risk profile
export const horizons = [
  { id: "< 3 years", score: 2 },
  { id: "3–10 years", score: 5 },
  { id: "10+ years", score: 8 },
];
export const reactions = [
  { id: "Sell everything", score: -2 },
  { id: "Wait it out", score: 0 },
  { id: "Buy more", score: 2 },
];
export const riskStart = 10_000;

// analyst ratings on NWND
export const ratings = [
  { id: "Now", buy: 18, hold: 7, sell: 2, lo: 175, avg: 238, hi: 290 },
  { id: "3M ago", buy: 14, hold: 10, sell: 3, lo: 160, avg: 221, hi: 265 },
  { id: "6M ago", buy: 11, hold: 12, sell: 4, lo: 150, avg: 204, hi: 250 },
];
export const ratingChanges = [
  {
    firm: "Halden Securities",
    from: "Hold",
    to: "Buy",
    target: 255,
    when: "Dec 10",
  },
  {
    firm: "Ostrava Capital",
    from: "Buy",
    to: "Buy",
    target: 240,
    when: "Dec 3",
  },
  {
    firm: "Meridian Research",
    from: "Sell",
    to: "Hold",
    target: 205,
    when: "Nov 21",
  },
];
