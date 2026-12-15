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
