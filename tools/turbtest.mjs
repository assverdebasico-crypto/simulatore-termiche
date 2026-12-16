// Test senza grafica della turbolenza: scie degli edifici e rotori con vento diverso.
import fs from 'fs';
const root = '/home/claude/sim';
const { Heightfield, Terrain } = await import(root + '/src/terrain.js');
const { Day, DEFAULT_DAY, seaTempFor } = await import(root + '/src/day.js');
const { Atmosphere } = await import(root + '/src/atmosphere.js');
const { Flight } = await import(root + '/src/flight.js');
const { WINGS } = await import(root + '/src/wings.js');
const { ObstacleField, gust } = await import(root + '/src/turbulence.js');
const { parseOverpass } = await import(root + '/src/buildings.js');
const D = root + '/docs/data/';
const meta = JSON.parse(fs.readFileSync(D + 'terrain.json'));
const raw = (f) => Buffer.from(fs.readFileSync(D + f, 'utf8').trim(), 'base64');
const u16 = (f) => { const b = raw(f); return new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const terrain = new Terrain(meta, new Heightfield(meta.near, u16(meta.near.file)), new Heightfield(meta.far, u16(meta.far.file)), new Uint8Array(raw(meta.near.landcover)));
const sites = JSON.parse(fs.readFileSync(D + 'sites.json'));
// statistica del rumore
let s1 = 0, s2 = 0, N = 20000;
for (let i = 0; i < N; i++) { const g = gust(Math.random() * 100, Math.random() * 100, Math.random() * 100); s1 += g; s2 += g * g; }
console.log('rumore: media', (s1 / N).toFixed(3), 'dev.std', Math.sqrt(s2 / N - (s1 / N) ** 2).toFixed(3));
let t0 = performance.now();
const ob = new ObstacleField(terrain);
console.log('griglia ostacoli', ob.nx, 'x', ob.ny, (performance.now() - t0).toFixed(0), 'ms');
const list = parseOverpass(JSON.parse(fs.readFileSync('/home/claude/testdata/overpass.json')), sites.origin);
t0 = performance.now(); ob.setBuildings(list); console.log('edifici', list.length, (performance.now() - t0).toFixed(0), 'ms');
for (const [name, wkmh, wdir] of [['calmo', 5, 90], ['brezza 15', 15, 110], ['vento 25 da O', 25, 270]]) {
  const day = new Day({ ...DEFAULT_DAY, tsea: seaTempFor(110), w0kmh: wkmh, w0dir: wdir, w1kmh: wkmh * 1.2, w1dir: wdir, breeze: 0 });
  const atmo = new Atmosphere(terrain, day);
  atmo.obstacles = ob; atmo.doy = 110; day.minutes = 780; atmo.refreshDiag();
  // campiona lungo una linea sulla spiaggia/paese di Letojanni a 6, 15, 40 m dal suolo
  const out = { u: 0, v: 0 };
  for (const agl of [6, 15, 40]) {
    let mx = 0, sum = 0, n = 0, kinds = {};
    for (let x = -400; x <= 200; x += 5) for (let y = -300; y <= 400; y += 25) {
      const g = Math.max(terrain.height(x, y), 0);
      if (ob.buildingHeight(x, y) > 0) continue;
      atmo.airAt(x, y, g + agl, 100, out);
      mx = Math.max(mx, out.turb); sum += out.turb; n++;
      kinds[out.wakeKind] = (kinds[out.wakeKind] || 0) + 1;
    }
    console.log(`${name}: a ${agl} m turb media ${(sum / n).toFixed(2)} max ${mx.toFixed(2)} m/s  tipi`, JSON.stringify(kinds), 'stab', atmo.stab.toFixed(2));
  }
  // rotore: sottovento al crinale di Veneretta con vento da O
  let rmax = 0;
  for (let x = -3300; x < -2300; x += 20) { atmo.airAt(x, -1000, terrain.height(x, -1000) + 30, 50, out); rmax = Math.max(rmax, out.rotor); }
  console.log(`${name}: rotore max a est di Veneretta ${rmax.toFixed(2)} m/s`);
  // costo
  t0 = performance.now();
  for (let i = 0; i < 20000; i++) atmo.airAt(-100 + (i % 100), 50, 10, i * 0.01, out);
  console.log(`${name}: airAt vicino al suolo ${((performance.now() - t0) / 20000 * 1000).toFixed(1)} µs`);
}
// volo basso sopra il paese col vento: rollio e vario
const day = new Day({ ...DEFAULT_DAY, tsea: seaTempFor(110), w0kmh: 18, w0dir: 100, w1kmh: 20, w1dir: 100, breeze: 0 });
const atmo = new Atmosphere(terrain, day); atmo.obstacles = ob; atmo.doy = 110; day.minutes = 780; atmo.refreshDiag();
const f = new Flight(terrain, atmo, sites, null); f.obstacles = ob;
f.reset(WINGS.ena, sites.takeoffs[0], 200);
f.x = 300; f.y = 900; f.z = Math.max(terrain.height(300, 900), 0) + 40; f.psi = 200 * Math.PI / 180;
let phiMax = 0, vmin = 0, vmax = 0;
for (let i = 0; i < 20 * 60 && f.state === 'flying'; i++) {
  f.step(1 / 60, { bL: 0.15, bR: 0.15, bar: 0 });
  phiMax = Math.max(phiMax, Math.abs(f.phi)); vmin = Math.min(vmin, f.vario); vmax = Math.max(vmax, f.vario);
}
console.log('volo basso controvento sul paese: rollio max', (phiMax * 57.3).toFixed(1), '°, vario', vmin.toFixed(1), vmax.toFixed(1), 'stato', f.state, f.result?.verdict || '', 'agl', f.agl.toFixed(0));
// riavvolgimento
const t1 = f.t; f.rewind(10); console.log('riavvolto da', t1.toFixed(1), 'a', f.t.toFixed(1), 'stato', f.state);
for (const [lbl, wdir, wk] of [['vento di terra O 20', 270, 20], ['brezza di mare ESE 15', 110, 15]]) {
  const dy = new Day({ ...DEFAULT_DAY, tsea: seaTempFor(110), w0kmh: wk, w0dir: wdir, w1kmh: wk, w1dir: wdir, breeze: 0 });
  const at = new Atmosphere(terrain, dy); at.obstacles = ob; at.doy = 110; dy.minutes = 780; at.refreshDiag();
  const g = new Flight(terrain, at, sites, null); g.obstacles = ob;
  g.reset(WINGS.ena, sites.takeoffs[0], 200);
  // sopra il paese, poco sopra i tetti, rotta lungo la costa verso SSO
  g.x = 260; g.y = 700; g.z = Math.max(terrain.height(260, 700), 0) + 22; g.psi = 215 * Math.PI / 180;
  let pm = 0, vmn = 0, vmx = 0, tmax = 0;
  for (let i = 0; i < 12 * 120 && g.state === 'flying'; i++) {
    g.step(1 / 120, { bL: 0.2, bR: 0.2, bar: 0 });
    pm = Math.max(pm, Math.abs(g.phi)); vmn = Math.min(vmn, g.vario); vmx = Math.max(vmx, g.vario); tmax = Math.max(tmax, g.air.turb);
  }
  console.log(`${lbl}: rollio max ${(pm * 57.3).toFixed(1)}°, vario ${vmn.toFixed(1)}..${vmx.toFixed(1)}, turb max ${tmax.toFixed(2)}, ${g.state} ${g.result?.verdict || ''} agl ${g.agl.toFixed(0)}`);
}
