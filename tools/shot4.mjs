import { chromium } from '/home/claude/sim/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const out = '/home/claude/preview/t25';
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
await page.route(/interpreter/, async (route) => {
  await route.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync('/home/claude/testdata/overpass.json'), headers: { 'Access-Control-Allow-Origin': '*' } });
});
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'media');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'sat', turb: 'real', fov: 100 }));
  localStorage.removeItem('termiche.day');
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.waitForFunction(() => window.__sim.sat.status === 'ready' && window.__sim.obstacles.buildings > 0, null, { timeout: 120000 }).catch(() => {});
await page.waitForTimeout(2000);
console.log('note:', await page.evaluate(() => document.getElementById('m-world').innerText));
await page.screenshot({ path: out + '_menu.png' });
// vista dall'alto sopra l'atterraggio: satellite (finto = mappa) contro disegnato
const top = async (name, mix) => {
  await page.evaluate((mix) => {
    const s = window.__sim; s.sat.mix.value = mix;
    s.st.mode = 'debug';
    s.camera.position.set(-400, 2600, 300); s.camera.lookAt(-400, 0, 299);
  }, mix);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: out + name });
};
await page.evaluate(() => { const s = window.__sim; s.startFlight(s.menu.cfg); });
await page.waitForTimeout(1500);
await page.screenshot({ path: out + '_fly.png' });
await page.evaluate(() => { const s = window.__sim; s.rig.follow = () => {}; });
await top('_top_sat.png', 1);
await top('_top_draw.png', 0);
await page.evaluate(() => { const s = window.__sim; s.sat.mix.value = 1; });
console.log(JSON.stringify(await page.evaluate(() => ({ tris: window.__sim.renderer.info.render.triangles, calls: window.__sim.renderer.info.render.calls }))));
await page.screenshot({ path: out + '_x.png' });
console.log(logs.slice(0, 25).join('\n'));
await browser.close();
