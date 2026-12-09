// Records public/media/hero.webm source footage. Run via Playwright MCP browser_run_code_unsafe (filename=…),
// dev server on :5173. Output raw video lands in VIDEO_DIR; re-encode with ffmpeg afterwards.
async (page) => {
  const VIDEO_DIR = '/tmp/claude-1000/s/437292103343/scratchpad/vid';
  const b = page.context().browser();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: VIDEO_DIR, size: { width: 1280, height: 800 } } });
  // Visible cursor: headless video has none.
  await ctx.addInitScript(() => {
    addEventListener('DOMContentLoaded', () => {
      const c = document.createElement('div');
      c.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l16 10-7 1.5L9.5 21z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transition:transform .12s;will-change:left,top';
      document.documentElement.appendChild(c);
      addEventListener('mousemove', (e) => { c.style.left = e.clientX - 3 + 'px'; c.style.top = e.clientY - 2 + 'px'; }, true);
      addEventListener('dragover', (e) => { c.style.left = e.clientX - 3 + 'px'; c.style.top = e.clientY - 2 + 'px'; }, true);
      addEventListener('mousedown', () => (c.style.transform = 'scale(.82)'), true);
      addEventListener('mouseup', () => (c.style.transform = ''), true);
    });
  });
  const p = await ctx.newPage();
  await p.routeWebSocket(/.*/, () => {});
  const m = p.mouse;
  let pos = { x: 640, y: 400 };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  async function glide(x, y, ms = 600) {
    const steps = Math.max(8, Math.round(ms / 16));
    const from = { ...pos };
    for (let i = 1; i <= steps; i++) {
      const k = ease(i / steps);
      await m.move(from.x + (x - from.x) * k, from.y + (y - from.y) * k);
      await p.waitForTimeout(ms / steps);
    }
    pos = { x, y };
  }
  const center = async (loc) => { const r = await loc.boundingBox(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
  async function clickOn(loc, ms = 600, dx = 0) { const c = await center(loc); await glide(c.x + dx, c.y, ms); await p.waitForTimeout(120); await m.down(); await p.waitForTimeout(70); await m.up(); }

  await p.goto('http://localhost:5173/composer');
  await p.waitForTimeout(1200);
  await m.move(pos.x, pos.y);

  // 1. Load a preset
  await clickOn(p.getByRole('combobox', { name: 'Start from preset' }), 800);
  await p.waitForTimeout(450);
  await clickOn(p.getByRole('option', { name: /Campaign landing page/ }), 500);
  await p.waitForTimeout(300);
  await clickOn(p.getByRole('button', { name: 'Load', exact: true }), 450);
  await p.waitForTimeout(900);

  // 2. Drag the logo bar above the hero: the warning count reacts (hero should come first)
  const items = p.locator('ol > li[draggable]');
  const logo = await center(items.nth(1).locator('b'));
  const hero = await items.nth(0).boundingBox();
  await glide(logo.x - 60, logo.y, 600);
  await p.waitForTimeout(150);
  await m.down();
  await glide(logo.x - 50, hero.y + 12, 900);
  await p.waitForTimeout(250);
  await m.up();
  await p.waitForTimeout(1100);
  // …and back down with the arrow button
  await glide(150, (await items.nth(0).boundingBox()).y + 18, 500);
  await clickOn(items.nth(0).getByTitle('Move down'), 400);
  await p.waitForTimeout(800);

  // 3. Switch the hero variant
  await clickOn(items.nth(0).getByRole('combobox', { name: 'Variant' }), 600);
  await p.waitForTimeout(450);
  await clickOn(p.getByRole('option', { name: /Centered \+ product UI/ }), 500);
  await p.waitForTimeout(1100);

  // 4. Hue slider in the theme inspector
  const hue = p.locator('input[type=range]').first();
  const hb = await hue.boundingBox();
  const hx = (v) => hb.x + 7 + (hb.width - 14) * (v / 360);
  await glide(hx(264), hb.y + hb.height / 2, 800);
  await m.down();
  await glide(hx(150), hb.y + hb.height / 2, 1300);
  await glide(hx(28), hb.y + hb.height / 2, 900);
  await m.up();
  await p.waitForTimeout(700);

  // 5. Font pairing
  await clickOn(p.getByRole('combobox', { name: 'Font pairing' }), 700);
  await p.waitForTimeout(300);
  await p.keyboard.type('Fraun', { delay: 90 }); // filter: the full list runs past the viewport
  await p.waitForTimeout(350);
  await clickOn(p.getByRole('option', { name: /Fraunces \+ Inter/ }), 600);
  await p.waitForTimeout(1100);

  // 6. Dark mode
  await clickOn(p.getByRole('button', { name: 'Dark mode' }), 800);
  await p.waitForTimeout(1300);

  // 7. Scroll the canvas a little to show the rest of the page in the new theme
  await glide(640, 500, 600);
  for (let i = 0; i < 30; i++) { await m.wheel(0, 22); await p.waitForTimeout(30); }
  await p.waitForTimeout(1400);

  const path = await p.video().path();
  await ctx.close();
  return path;
}
