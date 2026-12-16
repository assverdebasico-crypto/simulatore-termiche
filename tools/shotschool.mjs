// Fotografie della scuola manovre nel browser (chrome headless con swiftshader)
import { chromium } from 'playwright-core';
const out = process.argv[2] || '/home/claude/preview/sc';
const which = process.argv[3] || 'spirale';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const phone = process.env.PHONE === '1';
const context = await browser.newContext(phone ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 720 } });
const page = await context.newPage();
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`); });
await page.route(/World_Imagery/, (route) => route.fulfill({ status: 404, body: '' }));
await page.route(/interpreter/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"elements":[]}', headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'bassa');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100, incidents: 'real', coach: 'testo' }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.evaluate(() => document.getElementById('m-school').click());
await page.waitForTimeout(300);
await page.screenshot({ path: out + '_lista.png' });
const shots = JSON.parse(process.argv[4] || '[[12,"dietro"],[14,"lato"],[16,"alto"]]');
await page.evaluate((w) => { window.__sim.school.begin(w); }, which);
for (const [t, v] of shots) {
  await page.evaluate(([t, v]) => { const s = window.__sim.school; s.playing = false; s.setView(v); s.seek(t); }, [t, v]);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}_${which}_${v}_${t}.png` });
}
const info = await page.evaluate(() => { const s = window.__sim.school; return { t: s.t, dur: s.score.dur, lanes: s.score.lanes.map((l) => l.id), says: s.rec.says.length }; });
console.log(JSON.stringify(info));
console.log(logs.join('\n'));
await browser.close();
