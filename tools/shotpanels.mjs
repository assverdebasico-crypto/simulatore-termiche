// Fotografie di istruttore (radio), pausa e strumento sul telefono (PHONE=1)
import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
const PHONE = !!process.env.PHONE;
const out = '/home/claude/preview/pn' + (PHONE ? '_phone' : '');
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const ctxOpts = PHONE ? { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } };
const page = await (await browser.newContext(ctxOpts)).newPage();
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.route(/World_Imagery/, (route) => route.fulfill({ status: 404, body: '' }));
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"elements":[]}', headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'bassa');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100, incidents: 'off', coach: 'testo' }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
if (PHONE) await page.screenshot({ path: out + '_menu.png' });
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); s.flight.z += 300; });
await page.waitForTimeout(4000);
await page.evaluate(() => { document.getElementById('coach').textContent = 'Chiusura a sinistra! Tieni la direzione col peso a destra e pompa il freno sinistro.'; document.getElementById('coach').className = 'coach show bad'; });
await page.waitForTimeout(400);
await page.screenshot({ path: out + '_radio.png' });
await page.keyboard.press('KeyP'); await page.waitForTimeout(600);
await page.screenshot({ path: out + '_pausa.png' });
await page.keyboard.press('KeyP'); await page.keyboard.press('KeyH'); await page.waitForTimeout(600);
await page.screenshot({ path: out + '_aiuto.png' });
console.log(logs.join('\n') || 'ok');
await browser.close();
