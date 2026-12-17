// Prova guidata nel browser: un "pilota" segue esattamente i comandi fantasma (o li sbaglia apposta)
import { chromium } from 'playwright-core';
const out = process.argv[2] || '/home/claude/preview/tr';
const which = process.argv[3] || 'spirale';
const mode = process.argv[4] || 'segui';   // segui | sbaglia
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 620 } });
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
page.on('console', (m) => { if (m.type() === 'error') logs.push(`[err] ${m.text()}`); });
await page.route(/World_Imagery/, (r) => r.fulfill({ status: 404, body: '' }));
await page.route(/interpreter/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"elements":[]}', headers: { 'Access-Control-Allow-Origin': '*' } }));
await page.addInitScript(() => {
  localStorage.setItem('termiche.q', 'bassa');
  localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff: 'gallodoro', launch: 0, wing: 'ena', minutes: 800, date: '2027-04-20', terrain: 'draw', turb: 'real', fov: 100, incidents: 'real', coach: 'testo' }));
});
await page.goto('http://localhost:8123/', { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('loading').classList.contains('hidden'), null, { timeout: 180000 });
await page.evaluate(([w, mode]) => {
  const S = window.__sim, sc = S.school;
  sc.begin(w); sc.playing = false;
  // il pilota di prova: legge lo spartito della dimostrazione e lo esegue (con o senza errori)
  const inp = S.input, orig = inp.update.bind(inp);
  inp.update = (dt) => {
    const s = orig(dt);
    if (!sc.inManeuver()) return s;
    const f = S.flight, t = f.t - sc.trial.t0;
    const F = sc.man.frames, g = F[Math.min(F.length - 1, Math.max(0, Math.round(t * 60)))];
    for (const k of ['bL', 'bR', 'ws', 'bar', 'aL', 'aR', 'bB']) s[k] = g[k] || 0;
    if (mode === 'sbaglia') { s.bL = Math.min(1, s.bL * 0.3); s.bR = Math.min(1, s.bR * 0.3); }
    if (!!g.earsOn !== !!f.earsOn) f.toggleEars();
    return s;
  };
  sc.pip = false; sc.syncButtons();
  sc.startTrial();
}, [which, mode]);
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}_${which}_decollo.png` });
await page.evaluate(() => {
  const S = window.__sim, sc = S.school, f = S.flight;
  // portato in quota sopra la zona (come dopo trasferimento e termiche)
  f.x = 1500; f.y = -500; f.z = 1250;
  S.st.speed = 1;
});
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}_${which}_zona.png` });
await page.evaluate(() => {
  const S = window.__sim, sc = S.school;
  sc.beginManeuver();
  S.st.speed = 3;
});
await page.waitForTimeout(+(process.env.MID || 6000));
await page.screenshot({ path: `${out}_${which}_${mode}_mid.png` });
const st0 = await page.evaluate(() => { const f = window.__sim.flight; return { t: f.t, mode: f.mode, phi: f.phi * 57.3, z: f.z, st: window.__sim.st.mode, trial: !!window.__sim.st.trial }; });
console.log('metà', JSON.stringify(st0));
await page.waitForFunction(() => !document.getElementById('sc-result').classList.contains('hidden'), null, { timeout: 240000 });
await page.waitForTimeout(500);
await page.screenshot({ path: `${out}_${which}_${mode}_fine.png` });
console.log(await page.evaluate(() => document.getElementById('sr-title').textContent + ' | ' + document.getElementById('sr-list-items').innerText.replace(/\n/g, ' | ')));
// rivedi la dimostrazione e poi esci al menu
await page.click('#sr-demo');
await page.waitForTimeout(800);
console.log('dopo rivedi', await page.evaluate(() => JSON.stringify({ mode: window.__sim.st.mode, active: window.__sim.school.active, playing: window.__sim.school.playing, atmoCalm: window.__sim.flight.atmo === window.__sim.atmo })));
await page.click('#sc-exit');
await page.waitForTimeout(500);
console.log('dopo esci', await page.evaluate(() => JSON.stringify({ mode: window.__sim.st.mode, menu: !document.getElementById('menu').classList.contains('hidden'), atmoOk: window.__sim.flight.atmo === window.__sim.atmo })));
console.log(logs.join('\n'));
await browser.close();
