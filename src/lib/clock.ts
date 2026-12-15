// Time maths shared by the clocks gallery variants. Pure functions of a timestamp, so the server can render a
// fixed demo moment and the browser swaps in the real time once it ticks.

/** The demo's fixed moment for server rendering: Thu 12 Mar 2026, 14:30:00 UTC. */
export const DEMO_NOW = Date.UTC(2026, 2, 12, 14, 30, 0);

/** Minutes a zone is ahead of UTC at `at` (handles half-hour zones and daylight saving). */
export const offsetMin = (tz: string, at: number) => {
  const name =
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "longOffset",
    })
      .formatToParts(at)
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const m = /GMT([+-])(\d{2}):(\d{2})/.exec(name);
  return m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0;
};

/** Wall-clock parts in a zone. */
export const partsIn = (tz: string, at: number) => {
  const d = new Date(at + offsetMin(tz, at) * 60000);
  return {
    h: d.getUTCHours(),
    m: d.getUTCMinutes(),
    s: d.getUTCSeconds(),
    ms: d.getUTCMilliseconds(),
    day: d.getUTCDay(),
    date: d.getUTCDate(),
  };
};

/** Hand angles in degrees (0 = 12 o'clock). `sweep` moves the second hand smoothly instead of ticking. */
export const hands = (
  h: number,
  m: number,
  s: number,
  ms = 0,
  sweep = false,
) => {
  const sec = s + (sweep ? ms / 1000 : 0);
  return {
    h: ((h % 12) + m / 60 + sec / 3600) * 30,
    m: (m + sec / 60) * 6,
    s: sec * 6,
  };
};

/** "+5:30", "−4", "±0" relative offset label. */
export const offsetLabel = (min: number) => {
  if (!min) return "±0";
  const a = Math.abs(min);
  return (
    (min > 0 ? "+" : "−") +
    Math.floor(a / 60) +
    (a % 60 ? ":" + String(a % 60).padStart(2, "0") : "")
  );
};

export const pad = (n: number) => String(n).padStart(2, "0");
export const hhmm = (h: number, m: number) => pad(h) + ":" + pad(m);

/** Split a duration in ms into days, hours, minutes, seconds (never negative). */
export const split = (ms: number) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(t / 86400),
    h: Math.floor((t % 86400) / 3600),
    m: Math.floor((t % 3600) / 60),
    s: t % 60,
  };
};
/** mm:ss, or h:mm:ss past an hour; tenths when asked. */
export const stopwatch = (ms: number, tenths = false) => {
  const { d, h, m, s } = split(ms);
  const hh = d * 24 + h;
  return (
    (hh ? hh + ":" + pad(m) : pad(m)) +
    ":" +
    pad(s) +
    (tenths ? "." + Math.floor((Math.max(0, ms) % 1000) / 100) : "")
  );
};
/** Is it daytime (07:00–19:00) on that wall clock? */
export const isDay = (h: number) => h >= 7 && h < 19;
/** Minutes after midnight (wraps) as "07:30". */
export const minStr = (min: number) => {
  const t = ((Math.round(min) % 1440) + 1440) % 1440;
  return hhmm(Math.floor(t / 60), t % 60);
};
/** A span in minutes as "7 h 45 m", "45 m" or "2 d 3 h". */
export const spanStr = (min: number) => {
  const t = Math.max(0, Math.round(min));
  const d = Math.floor(t / 1440),
    h = Math.floor((t % 1440) / 60),
    m = t % 60;
  if (d) return d + " d" + (h ? " " + h + " h" : "");
  return h ? h + " h" + (m ? " " + m + " m" : "") : m + " m";
};
