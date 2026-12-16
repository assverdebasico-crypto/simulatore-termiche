import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const out = '/home/claude/preview/t3';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') logs.push(`[err] ${m.text()}`); });
await page.route(/World_Imagery/, (route) => route.fulfill({ status: 404, body: '' }));
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync('/home/claude/testdata/overpass.json'), headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'bassa');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100, incidents: 'real', coach: 'testo' }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); });
await page.waitForTimeout(2500);
const states = [
  ['normale', {}],
  ['chiusura', { kL: 0.55, phL: 'hold', holdL: 999 }],
  ['frontale', { kF: 0.9, phF: 'hold' }],
  ['orecchie', { ears: 1, earsOn: true }],
  ['stallo', { sep: true, sepK: 1, pitch: 0.5 }],
  ['emergenza', { reserve: 2, sepK: 1 }],
];
for (const [name, set] of states) {
  await page.evaluate((set) => {
    const s = window.__sim, f = s.flight;
    Object.assign(f, { kL: 0, kR: 0, kF: 0, ears: 0, earsOn: false, sep: false, sepK: 0, reserve: 0, phL: '', phF: '', spin: 0 }, set);
    s.st.paused = true;
    f.updateMode(0, 0);
  }, set);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}_${name}.png` });
}
await page.evaluate(() => { const s = window.__sim, f = s.flight; Object.assign(f, { kL: 0, kR: 0, kF: 0, ears: 0, earsOn: false, sep: false, sepK: 0, reserve: 0, phL: '', phF: '' }); s.st.paused = false; f.collapseSide('R', 0.06); });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${out}_coach.png` });
console.log(await page.evaluate(() => document.getElementById('coach').textContent + ' | ' + document.getElementById('h-wing').textContent));
console.log(logs.join('\n'));
await browser.close();
