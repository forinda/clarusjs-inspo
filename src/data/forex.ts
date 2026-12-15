// Demo data for the forex gallery section (src/components): the copy, lists and numbers its variants show.
import { type Ccy, pairs } from "~/lib/fx.ts";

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
