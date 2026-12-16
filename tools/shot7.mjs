import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.route(/World_Imagery\/MapServer\/tile\/(\d+)\/(\d+)\/(\d+)/, async (route) => {
  const m = route.request().url().match(/tile\/(\d+)\/(\d+)\/(\d+)/);
  const f = `/home/claude/testdata/tiles/${m[1]}/${m[2]}/${m[3]}.jpg`;
  if (fs.existsSync(f)) await route.fulfill({ status: 200, contentType: 'image/jpeg', body: fs.readFileSync(f), headers: { 'Access-Control-Allow-Origin': '*' } });
  else await route.fulfill({ status: 404, body: '' });
});
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync('/home/claude/testdata/overpass.json'), headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'bassa');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'sat', turb: 'real', fov: 100 }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); });
await page.waitForTimeout(3000);
// trascino il freno destro a metà
const r = await page.evaluate(() => { const b = document.querySelector('#c-right .track').getBoundingClientRect(); return [b.left + b.width / 2, b.top, b.height]; });
await page.touchscreen.tap(r[0], r[1] + r[2] * 0.5).catch(() => {});
for (let i = 0; i < 6; i++) { console.log(await page.evaluate(() => { const s = window.__sim; return JSON.stringify({ st: s.input.state, kb: s.input.kb, an: s.input.analog, pad: s.input.pad, mode: s.st.mode, fps: s.st.fps }); })); await page.waitForTimeout(300); }
await page.screenshot({ path: '/home/claude/preview/t25_mobile.png' });
console.log(logs.join('\n'));
await browser.close();
