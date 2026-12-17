// Fotografie dell'interfaccia di volo nuova: desktop e telefono (PHONE=1), freni col dito, pedalina, termica.
import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const PHONE = !!process.env.PHONE;
const out = '/home/claude/preview/ui' + (PHONE ? '_phone' : '');
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const ctxOpts = PHONE ? { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } };
const page = await (await browser.newContext(ctxOpts)).newPage();
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') logs.push(`[err] ${m.text()}`); });
await page.route(/World_Imagery/, (route) => route.fulfill({ status: 404, body: '' }));
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"elements":[]}', headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'bassa');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'veneretta', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100, incidents: 'off', coach: 'testo' }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.screenshot({ path: out + '_menu.png' });
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); s.flight.z += 400; });
await page.waitForTimeout(5000);
await page.screenshot({ path: out + '_volo.png' });
// freno sinistro col "dito": trascina nella zona sinistra
const zl = await page.$('#z-l');
const b = await zl.boundingBox();
const x = b.x + b.width * 0.5, y = b.y + 60;
await page.mouse.move(x, y); await page.mouse.down();
for (let i = 1; i <= 10; i++) { await page.mouse.move(x - (i > 6 ? (i - 6) * 12 : 0), y + i * 12); await page.waitForTimeout(40); }
await page.waitForTimeout(1500);
console.log('freno sx', await page.evaluate(() => { const s = window.__sim; return JSON.stringify({ bL: +s.flight.input.bL.toFixed(2), ws: +(s.flight.input.ws || 0).toFixed(2), phi: +(s.flight.phi * 57.3).toFixed(0) }); }));
await page.screenshot({ path: out + '_freno.png' });
await page.mouse.up();
await page.waitForTimeout(500);
console.log('rilascio', await page.evaluate(() => +window.__sim.flight.input.bL.toFixed(2)));
// pedalina: spingi in su
const pd = await (await page.$('#c-acc')).boundingBox();
await page.mouse.move(pd.x + 40, pd.y + pd.height * 0.6); await page.mouse.down();
for (let i = 1; i <= 8; i++) { await page.mouse.move(pd.x + 40, pd.y + pd.height * 0.6 - i * 12); await page.waitForTimeout(40); }
await page.waitForTimeout(1200);
console.log('pedalina', await page.evaluate(() => +window.__sim.flight.input.bar.toFixed(2)));
await page.screenshot({ path: out + '_pedalina.png' });
await page.mouse.up();
// lucchetto
await page.mouse.click(pd.x + pd.width - 10, pd.y + pd.height - 12);
await page.mouse.move(pd.x + 40, pd.y + pd.height * 0.6); await page.mouse.down();
for (let i = 1; i <= 4; i++) { await page.mouse.move(pd.x + 40, pd.y + pd.height * 0.6 - i * 12); await page.waitForTimeout(40); }
await page.mouse.up(); await page.waitForTimeout(600);
console.log('pedalina agganciata', await page.evaluate(() => +window.__sim.flight.input.bar.toFixed(2)));
await page.mouse.click(pd.x + pd.width - 10, pd.y + pd.height - 12); await page.waitForTimeout(600);
console.log('sganciata', await page.evaluate(() => +window.__sim.flight.input.bar.toFixed(2)));
// in termica: girare un po' con i tasti e fotografare l'assistente
await page.keyboard.down('ArrowRight'); await page.waitForTimeout(25000); await page.keyboard.up('ArrowRight');
await page.screenshot({ path: out + '_giro.png' });
await page.click('#h-speed'); await page.waitForTimeout(300);
console.log('tempo', await page.evaluate(() => window.__sim.st.speed));
await page.keyboard.press('KeyO'); await page.waitForTimeout(800);
await page.screenshot({ path: out + '_orecchie.png' });
console.log(logs.join('\n'));
await browser.close();
