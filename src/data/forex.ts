// Demo data for the forex gallery section (src/components): the copy, lists and numbers its variants show.
import { type Ccy, pairs } from "~/lib/fx.ts";
import { fakeList } from "~/lib/fake.ts";

// The demo's "now": Thu 12 Mar 2026, 12:00 UTC. Releases before it have actuals.
export const days = ["Wed 11 Mar", "Thu 12 Mar", "Fri 13 Mar"];

export const NOW_DAY = 1;

export const NOW_MIN = 12 * 60;

export const ccyList: Ccy[] = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "NZD"];

export const impacts = [
  { n: 3, label: "High" },
  { n: 2, label: "Medium" },
  { n: 1, label: "Low" },
];

export const GAIN = "color: var(--success)";

export const LOSS = "color: var(--danger)";

export const shown = [pairs[0], pairs[1], pairs[2], pairs[8]];

export const frames = [
  { id: "1m", vol: 0.00008, mins: 1 },
  { id: "5m", vol: 0.00016, mins: 5 },
  { id: "15m", vol: 0.00028, mins: 15 },
  { id: "1H", vol: 0.0005, mins: 60 },
  { id: "4H", vol: 0.0011, mins: 240 },
  { id: "1D", vol: 0.0024, mins: 1440 },
];

export const N = 72;

export const W = 720;

export const H = 280;

export const VH = 56;

// ponytail: markups and fees are typical published figures, not quotes; a real app fetches them per corridor
export const providers = [
  { name: "Your bank", markup: 0.031, fee: 25, eta: "1–3 business days" },
  { name: "Debit card abroad", markup: 0.0275, fee: 0, eta: "Instant" },
  {
    name: "Tallyway transfer",
    markup: 0.0045,
    fee: 3.5,
    eta: "Within an hour",
  },
];

// How each period scales today's move (seeded so it isn't a plain multiple per currency).
export const periods = [
  { id: "1H", k: 0.18, skew: 0.9 },
  { id: "1D", k: 1, skew: 0 },
  { id: "1W", k: 2.6, skew: -0.7 },
  { id: "1M", k: 5.1, skew: 1.3 },
];

export const BALANCE = 10_000;

export const levers = [10, 20, 30, 50, 100];

export const tabs = ["All", "Majors", "Crosses", "Starred"] as const;

// account and margin: open positions (lots > 0 is long), entry prices near the table rates
export const START_BALANCE = 25_000;
export const LEVERAGE = 30;
export const openPositions = [
  { id: "p1", pair: 0, lots: 1.2, entry: 1.0831 },
  { id: "p2", pair: 2, lots: -0.8, entry: 151.88 },
  { id: "p3", pair: 1, lots: 0.5, entry: 1.2694 },
  { id: "p4", pair: 4, lots: -1.5, entry: 0.6561 },
];
export const MARGIN_CALL = 100;
export const STOP_OUT = 50;

// position sizer presets
export const riskSteps = [0.5, 1, 2, 3];

// sessions, in UTC hours (winter times)
export const sessions = [
  { name: "Sydney", open: 21, close: 6 },
  { name: "Tokyo", open: 0, close: 9 },
  { name: "London", open: 8, close: 17 },
  { name: "New York", open: 13, close: 22 },
];
export const zones = [
  { id: "UTC", off: 0 },
  { id: "New York", off: -5 },
  { id: "London", off: 0 },
  { id: "Nairobi", off: 3 },
  { id: "Tokyo", off: 9 },
];

// client sentiment: % of client positions that are long
export const sentiment = [
  { pair: 0, long: 38, chg: -6 },
  { pair: 1, long: 64, chg: 4 },
  { pair: 2, long: 27, chg: -3 },
  { pair: 3, long: 72, chg: 9 },
  { pair: 4, long: 58, chg: 1 },
  { pair: 5, long: 49, chg: -2 },
  { pair: 6, long: 81, chg: 5 },
  { pair: 7, long: 44, chg: 2 },
  { pair: 9, long: 23, chg: -8 },
];
export const CROWDED = 70;

// alerts: pips away from the table mid when the demo starts
export const alertSeeds = [
  {
    id: "a1",
    pair: 0,
    above: true,
    pips: 2,
    note: "Breakout of the Asian range",
  },
  { id: "a2", pair: 2, above: false, pips: 25, note: "" },
  { id: "a3", pair: 1, above: true, pips: 40, note: "Last week's high" },
];

// swap points per standard lot per night, in account USD (long, short)
export const swaps = [
  { pair: 0, long: -9.8, short: 4.1 },
  { pair: 1, long: -6.2, short: 1.9 },
  { pair: 2, long: 14.6, short: -22.3 },
  { pair: 3, long: 7.9, short: -14.2 },
  { pair: 4, long: -2.4, short: -1.1 },
  { pair: 8, long: 11.2, short: -19.8 },
];
// the demo starts on Thursday; Wednesday night is charged three times (it covers the weekend)
export const START_WEEKDAY = 4;

// multi-currency wallet
export const walletCcys: Ccy[] = ["USD", "EUR", "GBP", "JPY", "CHF"];
export const wallet: Partial<Record<Ccy, number>> = {
  USD: 2480.5,
  EUR: 1312.2,
  GBP: 640.0,
  JPY: 152000,
  CHF: 0,
};
export const LOCK_SECS = 30;
export const FX_FEE = 0.004;

// pivots: methods
export const pivotMethods = ["Classic", "Fibonacci", "Camarilla", "Woodie"];

// technical summary: timeframes and the indicator set
export const techFrames = ["15m", "1H", "4H", "1D", "1W"];
export const oscillators = [
  "RSI (14)",
  "Stochastic (14,3,3)",
  "CCI (20)",
  "MACD (12,26)",
  "Momentum (10)",
  "Williams %R",
];
export const averages = [
  "EMA 10",
  "SMA 10",
  "EMA 20",
  "SMA 20",
  "EMA 50",
  "SMA 50",
  "EMA 100",
  "SMA 200",
];
export const verdicts = ["Strong sell", "Sell", "Neutral", "Buy", "Strong buy"];

// news
export const news = [
  {
    id: "n1",
    t: "08:02",
    ccy: ["GBP"],
    high: true,
    title: "UK wage growth cools for a third month",
    body: "Average earnings ex-bonus rose 4.1% against 4.3% expected, adding to bets on a spring rate cut; sterling slipped a quarter of a cent.",
  },
  {
    id: "n2",
    t: "09:15",
    ccy: ["EUR"],
    high: false,
    title: "German factory orders beat on large aerospace contracts",
    body: "Orders rose 1.8% on the month. Excluding big-ticket items they fell 0.4%, so economists read the beat as noise.",
  },
  {
    id: "n3",
    t: "10:40",
    ccy: ["JPY"],
    high: true,
    title: "Finance ministry says it is watching yen moves with urgency",
    body: "The stronger wording came as USD/JPY tested 152. Traders treat it as the last step before intervention.",
  },
  {
    id: "n4",
    t: "11:05",
    ccy: ["AUD", "NZD"],
    high: false,
    title: "Iron ore climbs on steel output forecasts",
    body: "Commodity currencies firmed with the metal; the Australian dollar led the majors on the day.",
  },
  {
    id: "n5",
    t: "11:30",
    ccy: ["USD"],
    high: true,
    title: "Jobless claims due at 13:30 UTC",
    body: "Consensus is 218k. A print above 230k would be the highest since summer and test the dollar's rally.",
  },
  {
    id: "n6",
    t: "11:48",
    ccy: ["CAD"],
    high: false,
    title: "Crude steadies after inventory draw",
    body: "The loonie tracked oil higher in the European morning but stayed inside yesterday's range.",
  },
  {
    id: "n7",
    t: "11:55",
    ccy: ["EUR", "USD"],
    high: false,
    title: "Options expiries cluster near 1.0850 in EUR/USD",
    body: "About €2.1B of strikes roll off at the New York cut, which can pin price into the afternoon.",
  },
];

// trade journal: 24 closed trades, seeded
export const journal = fakeList(4107, 24, (f, i) => ({
  id: "t" + i,
  pair: f.helpers.arrayElement([0, 0, 1, 2, 2, 4, 8]),
  side: f.helpers.arrayElement(["Buy", "Sell"]),
  lots: f.helpers.arrayElement([0.2, 0.5, 1, 1.5]),
  pips:
    Math.round(
      (f.number.float({ min: -32, max: 48 }) + (i % 5 === 0 ? 20 : 0)) * 10,
    ) / 10,
  day: "Mar " + (2 + Math.floor(i / 2.5)),
}));

// copy trading: seeded traders
export const traders = fakeList(5521, 6, (f, i) => ({
  name: f.person.fullName(),
  country: f.location.countryCode(),
  ret: Math.round(f.number.float({ min: 6, max: 64 }) * 10) / 10,
  dd: Math.round(f.number.float({ min: 4, max: 38 }) * 10) / 10,
  risk: f.number.int({ min: 2, max: 8 }),
  copiers: f.number.int({ min: 120, max: 9800 }),
  seed: i + 2,
}));
export const copySorts = ["Return", "Lowest risk", "Most copied"] as const;
export const MIN_COPY = 200;

// correlation: pairs to compare and a coefficient per (a, b, period), symmetric
export const corrPairs = [0, 1, 2, 3, 4, 6, 8];
export const corrPeriods = ["1W", "1M", "6M"];
