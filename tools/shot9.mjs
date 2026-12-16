import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const out = '/home/claude/preview/t3k';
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
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'veneretta', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100, incidents: 'real', coach: 'testo' }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); s.flight.z += 300; });
await page.waitForTimeout(1500);
const log = async (lbl) => console.log(lbl, await page.evaluate(() => { const f = window.__sim.flight; return JSON.stringify({ t: +f.t.toFixed(1), mode: f.mode, pitch: +(f.pitch * 57.3).toFixed(0), V: +(f.V * 3.6).toFixed(0), vz: +f.vz.toFixed(1), coach: document.getElementById('coach').textContent }); }));
await page.keyboard.down('ArrowDown');
for (let i = 0; i < 8; i++) { await page.waitForTimeout(700); await log('freni'); }
await page.screenshot({ path: out + '_stallo.png' });
await page.keyboard.up('ArrowDown');
for (let i = 0; i < 8; i++) { await page.waitForTimeout(600); await log('mani su'); if (i === 3) await page.screenshot({ path: out + '_uscita.png' }); }
await page.keyboard.press('KeyO'); await page.waitForTimeout(1500); await log('orecchie');
await page.keyboard.press('KeyJ'); await page.keyboard.press('KeyJ'); await page.waitForTimeout(4000); await log('emergenza');
await page.screenshot({ path: out + '_emergenza.png' });
console.log(logs.join('\n'));
await browser.close();
