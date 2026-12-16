import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const out = '/home/claude/preview/t25c';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.route(/World_Imagery/, (route) => route.fulfill({ status: 404, body: '' }));
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync('/home/claude/testdata/overpass.json'), headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'media');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'sat', turb: 'real', fov: 100 }));
  localStorage.setItem('termiche.day', JSON.stringify({ w0dir: 270, w0kmh: 18, w1dir: 270, w1kmh: 20, breeze: 0 }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.waitForFunction(() => window.__sim.obstacles.buildings > 0, null, { timeout: 60000 }).catch(() => {});
await page.waitForTimeout(1500);
console.log('note:', await page.evaluate(() => document.getElementById('m-world').innerText));
await page.evaluate(() => { const s = window.__sim; s.wakes.toggle(true); s.rig.preview = () => {}; s.camera.position.set(300, 1500, -1500); s.camera.lookAt(300, 0, -1501); });
await page.waitForFunction(() => window.__sim.wakes.fresh, null, { timeout: 120000 });
await page.waitForTimeout(800);
await page.evaluate(() => document.getElementById('menu').classList.add('hidden'));
console.log(await page.evaluate(() => { const w = window.__sim.wakes; let mx = 0, n = 0; for (const v of w.data) { mx = Math.max(mx, v); if (v > 60) n++; } return JSON.stringify({ mx, n, box: w.u.uWakeBox.value }); }));
await page.screenshot({ path: out + '_wakes.png' });
console.log(logs.join('\n'));
await browser.close();
