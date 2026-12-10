// Confetti without a dependency: particles as plain data, a fixed-step physics update, and a canvas loop that
// stops itself when the last piece has fallen out or faded. Colours come from the theme (CSS custom properties).

export type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  /** wobble phase: pieces flutter side to side as they fall */
  w: number;
  size: number;
  shape: "rect" | "circle" | "strip";
  color: string;
  /** seconds left */
  life: number;
};

export type Burst = {
  /** origin in canvas pixels */
  x: number;
  y: number;
  count?: number;
  /** direction in degrees, 0 = right, -90 = up */
  angle?: number;
  /** cone width in degrees */
  spread?: number;
  /** initial speed in px/s */
  speed?: number;
  colors: string[];
  life?: number;
};

export const GRAVITY = 900; // px/s²
export const DRAG = 1.6; // per second: air slows pieces fast, so bursts open then drift

/** Small seeded PRNG (mulberry32), so tests and demos can be repeatable. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const shapes: Piece["shape"][] = ["rect", "rect", "circle", "strip"];

export function spawn(b: Burst, rand = Math.random): Piece[] {
  const { count = 80, angle = -90, spread = 70, speed = 700, life = 3 } = b;
  return Array.from({ length: count }, () => {
    const dir = ((angle + (rand() - 0.5) * spread) * Math.PI) / 180;
    const v = speed * (0.45 + rand() * 0.55);
    return {
      x: b.x,
      y: b.y,
      vx: Math.cos(dir) * v,
      vy: Math.sin(dir) * v,
      rot: rand() * Math.PI * 2,
      vr: (rand() - 0.5) * 12,
      w: rand() * Math.PI * 2,
      size: 6 + rand() * 6,
      shape: shapes[Math.floor(rand() * shapes.length)],
      color: b.colors[Math.floor(rand() * b.colors.length)],
      life: life * (0.7 + rand() * 0.3),
    };
  });
}

/** Advance every piece by dt seconds; returns the pieces still worth drawing. */
export function step(ps: Piece[], dt: number, height: number): Piece[] {
  const k = Math.exp(-DRAG * dt);
  for (const p of ps) {
    p.vx *= k;
    p.vy = p.vy * k + GRAVITY * dt;
    p.w += dt * 6;
    p.x += (p.vx + Math.sin(p.w) * 40) * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.life -= dt;
  }
  return ps.filter((p) => p.life > 0 && p.y < height + 40);
}

/** Confetti colours: the theme's accent twice (it should dominate), its second hue, plus a fixed gold and pink. */
export function themeColors(el: Element): string[] {
  const cs = getComputedStyle(el);
  const v = (n: string) => cs.getPropertyValue(n).trim();
  const out = [
    v("--accent"),
    v("--accent"),
    v("--accent-2"),
    "#f5c542",
    "#ff7a90",
  ];
  return out.filter(Boolean);
}

export const reducedMotion = () =>
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A canvas that draws bursts until they settle. fire() adds a burst and starts the loop if it is idle,
 * so rapid clicks pile up instead of restarting. Size follows the canvas's box.
 * ponytail: one canvas per demo; a shared full-page layer if many need to fire at once.
 */
export function confettiCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  let pieces: Piece[] = [];
  let raf = 0;
  let last = 0;
  const fit = () => {
    const r = canvas.getBoundingClientRect();
    const d = devicePixelRatio || 1;
    canvas.width = Math.round(r.width * d);
    canvas.height = Math.round(r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return r;
  };
  const frame = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    const h = canvas.height / (devicePixelRatio || 1);
    pieces = step(pieces, dt, h);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 2);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      // squash by the wobble so flat pieces look like they turn over
      const s = Math.abs(Math.cos(p.w));
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          p.size / 2.4,
          (p.size / 2.4) * s + 0.5,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      } else if (p.shape === "strip")
        ctx.fillRect(-p.size / 6, -p.size, p.size / 3, p.size * 2 * s + 1);
      else
        ctx.fillRect(
          -p.size / 2,
          (-p.size / 3) * s,
          p.size,
          (p.size / 1.5) * s + 1,
        );
      ctx.restore();
    }
    raf = pieces.length ? requestAnimationFrame(frame) : 0;
  };
  return {
    /** Burst origin in the canvas's own CSS pixels. */
    fire(b: Omit<Burst, "colors"> & { colors?: string[] }) {
      if (reducedMotion()) return;
      if (!raf) fit();
      pieces.push(...spawn({ colors: themeColors(canvas), ...b }));
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    },
    /** Origin of an element's centre, in this canvas's pixels. */
    from(el: Element) {
      const a = el.getBoundingClientRect();
      const c = canvas.getBoundingClientRect();
      return {
        x: a.left + a.width / 2 - c.left,
        y: a.top + a.height / 2 - c.top,
      };
    },
    size: () => canvas.getBoundingClientRect(),
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      pieces = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
