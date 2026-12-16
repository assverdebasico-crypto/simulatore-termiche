import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const out = '/home/claude/preview/t25b';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
const logs = [];
page.on('console', (m) => { if (!/GPU stall|Automatic fallback/.test(m.text())) logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.route(/World_Imagery\/MapServer\/tile\/(\d+)\/(\d+)\/(\d+)/, async (route) => {
  const m = route.request().url().match(/tile\/(\d+)\/(\d+)\/(\d+)/);
  const f = `/home/claude/testdata/tiles/${m[1]}/${m[2]}/${m[3]}.jpg`;
  if (fs.existsSync(f)) await route.fulfill({ status: 200, contentType: 'image/jpeg', body: fs.readFileSync(f), headers: { 'Access-Control-Allow-Origin': '*' } });
  else await route.fulfill({ status: 404, body: '', headers: { 'Access-Control-Allow-Origin': '*' } });
});
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync('/home/claude/testdata/overpass.json'), headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'media');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100 }));
  localStorage.setItem('termiche.day', JSON.stringify({ w0dir: 270, w0kmh: 18, w1dir: 270, w1kmh: 20, breeze: 0 }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.waitForFunction(() => window.__sim.obstacles.buildings > 0, null, { timeout: 60000 }).catch(() => {});
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); const f = s.flight; f.x = 250; f.y = 650; f.z = Math.max(s.terrain.height(250, 650), 0) + 45; f.psi = 3.75; s.rig.snap(); s.wakes.toggle(true); });
await page.waitForTimeout(9000);
await page.screenshot({ path: out + '_wake.png' });
await page.evaluate(() => { const s = window.__sim; s.input.fire('camera'); });
await page.waitForTimeout(2500);
await page.screenshot({ path: out + '_pov.png' });
// rewind e velocita'
const r = await page.evaluate(() => { const s = window.__sim; const t0 = s.flight.t; s.rewind(); return { t0, t1: s.flight.t, mode: s.st.mode, turb: s.flight.air.turb, kind: s.flight.air.wakeKind, ck: document.getElementById('ck-turb').textContent + ' / ' + document.getElementById('ck-turbw').textContent }; });
console.log(JSON.stringify(r));
console.log(logs.slice(0, 25).join('\n'));
await browser.close();
