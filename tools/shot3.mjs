import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
const [,, out = '/home/claude/preview/t2', preset = 'buona'] = process.argv;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
const logs = [];
page.on('console', (m) => { if (!/GPU stall|Automatic fallback/.test(m.text())) logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'alta');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'veneretta', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20' }));
  localStorage.removeItem('termiche.day');
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.evaluate((p) => { document.querySelector(`#dp-presets [data-p="${p}"]`)?.click(); window.__sim.dayPanel.close(); }, preset);
await page.waitForTimeout(3000);
await page.screenshot({ path: out + '_menu.png' });
await page.evaluate(() => window.__sim.dayPanel.open());
await page.waitForTimeout(1500);
await page.screenshot({ path: out + '_panel.png' });
await page.evaluate(() => window.__sim.dayPanel.close());
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); });
await page.waitForTimeout(6000);
await page.screenshot({ path: out + '_fly.png' });
const info = await page.evaluate(() => { const s = window.__sim; return { th: s.atmo.field.thermals.length, cl: s.atmo.field.clouds.length, diag: { zi: s.atmo.diag.zi, lcl: s.atmo.diag.lcl, cu: s.atmo.diag.cu, sky: s.atmo.diag.sky }, tris: s.renderer.info.render.triangles, calls: s.renderer.info.render.calls }; });
console.log(JSON.stringify(info));
// vista alta verso la costa per vedere cumuli e ombre
await page.evaluate(() => { const s = window.__sim; const f = s.flight; f.z = 1500; f.x = -2500; f.y = -1500; f.psi = 0.6; s.rig.dist = 120; s.rig.pitchOff = 0.25; s.rig.snap(); });
await page.waitForTimeout(5000);
await page.screenshot({ path: out + '_sky.png' });
console.log(logs.slice(0, 25).join('\n'));
await browser.close();
