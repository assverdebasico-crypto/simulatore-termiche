// Test senza grafica: giornata, termiche, nubi, salita in termica.
import fs from 'fs';
const root = process.argv[2];
const preset = process.argv[3] || 'buona';
const date = process.argv[4] || '2027-04-20';
const { Heightfield, Terrain } = await import(root + '/src/terrain.js');
const { Day, PRESETS, DEFAULT_DAY, flyability, seaTempFor } = await import(root + '/src/day.js');
const { Atmosphere } = await import(root + '/src/atmosphere.js');
const { Flight } = await import(root + '/src/flight.js');
const { WINGS } = await import(root + '/src/wings.js');
const { sunPosition, localToUTC, dayOfYear } = await import(root + '/src/sun.js');
const D = root + '/docs/data/';
const meta = JSON.parse(fs.readFileSync(D + 'terrain.json'));
const raw = (f) => Buffer.from(fs.readFileSync(D + f, 'utf8').trim(), 'base64');
const u16 = (f) => { const b = raw(f); return new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const terrain = new Terrain(meta, new Heightfield(meta.near, u16(meta.near.file)), new Heightfield(meta.far, u16(meta.far.file)), new Uint8Array(raw(meta.near.landcover)));
const sites = JSON.parse(fs.readFileSync(D + 'sites.json'));
const doy = dayOfYear(date);
const day = new Day({ ...DEFAULT_DAY, tsea: seaTempFor(doy), ...PRESETS[preset].p });
const t0 = performance.now();
const atmo = new Atmosphere(terrain, day);
console.log('analisi terreno + sorgenti', (performance.now() - t0).toFixed(0), 'ms, sorgenti', atmo.field.sources.length);
const sunAt = (m) => { const p = sunPosition(localToUTC(date, m), sites.origin.lat, sites.origin.lon);
  const el = p.elevation * Math.PI / 180, az = p.azimuth * Math.PI / 180;
  return { sun: [Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), Math.sin(el)], elev: p.elevation }; };
atmo.doy = doy;
for (const h of [10, 12, 14, 16]) {
  const d = day.diag(h * 60, sunAt(h * 60).elev);
  const br = day.breeze(h * 60, doy);
  console.log(`${h}h Ts ${d.Ts.toFixed(1)} zi ${d.zi.toFixed(0)} lcl ${d.lcl.toFixed(0)} cu ${d.cu} depth ${d.depth.toFixed(0)} w* ${d.wstar.toFixed(2)} spread ${d.spread.toFixed(2)} | ${d.sky} | brezza ${(br.k*br.max*3.6).toFixed(0)} km/h | ${flyability(d, day, br.k*br.max*3.6).verdict}`);
}
const m = 13 * 60;
const t1 = performance.now();
atmo.prewarm(m, sunAt, 30);
console.log('prewarm', (performance.now() - t1).toFixed(0), 'ms; termiche', atmo.field.thermals.length, 'nubi', atmo.field.clouds.length);
const ths = atmo.field.thermals.slice().sort((a, b) => b.wstar - a.wstar);
console.log('w* termiche (max, mediana):', ths[0]?.wstar.toFixed(2), ths[Math.floor(ths.length/2)]?.wstar.toFixed(2));
// salita: vela EN-A messa in una termica forte, virata costante al 45% di freno destro con correzione verso il nucleo
const th = ths.find((t) => t.cutoff === null && t.z0 < 700) || ths[0];
const f = new Flight(terrain, atmo, sites, null);
f.reset(WINGS.ena, { x: th.x, y: th.y, h: th.z0 }, 90);
f.z = th.z0 + 250; { const c = [0, 0]; atmo.field.columnCenter(th, f.z, c); f.x = c[0] + 20; f.y = c[1]; }
let zmax = f.z, dtSum = 0;
const zStart = f.z;
for (let i = 0; i < 60 * 240 && f.state === 'flying'; i++) {
  // centraggio semplice: stringi quando il vario sale, allarga quando scende
  const br = f.vario > 0.5 ? 0.55 : 0.4;
  f.step(1 / 60, { bL: 0, bR: br, bar: 0 });
  if (i % 30 === 0) atmo.update(0.5);
  zmax = Math.max(zmax, f.z);
}
console.log(`termica da ${th.z0.toFixed(0)} m: partito ${zStart.toFixed(0)}, quota max ${zmax.toFixed(0)} dopo 4 min, ora ${f.z.toFixed(0)}, salita media ${((zmax - zStart) / 240).toFixed(2)} m/s, stato ${f.state}, vario max ${f.stats.maxVario.toFixed(1)}`);
const w = []; for (let r = 0; r <= 300; r += 30) { const c = [0, 0]; atmo.field.columnCenter(th, th.z0 + 400, c); w.push(atmo.field.vertical(c[0] + r, c[1], th.z0 + 400).toFixed(1)); }
let pos = 0, tot = 0; for (let x = -6000; x <= 6000; x += 100) for (let y = -4000; y <= 6000; y += 100) { const z = 1000; if (terrain.height(x, y) < 0 || terrain.height(x,y) > 900) continue; tot++; if (atmo.vertical(x, y, z) > 0.8) pos++; }
console.log('frazione di area con ascendenza > 0.8 m/s a 1000 m:', (pos / tot * 100).toFixed(1), '%');
console.log('profilo radiale a +400 m:', w.join(' '));
{
  const f2 = new Flight(terrain, atmo, sites, null);
  const th2 = atmo.field.thermals.filter((t) => t.cutoff === null).sort((a, b) => b.wstar - a.wstar)[0];
  f2.reset(WINGS.ena, { x: th2.x, y: th2.y, h: th2.z0 }, 90);
  const c = [0, 0]; f2.z = th2.z0 + 300; atmo.field.columnCenter(th2, f2.z, c); f2.x = c[0] + 25; f2.y = c[1];
  for (let i = 0; i < 60 * 60; i++) {
    f2.step(1 / 60, { bL: 0, bR: 0.45, bar: 0 });
    if (i % 30 === 0) atmo.update(0.5);
    if (i % 300 === 0) { atmo.field.columnCenter(th2, f2.z, c); console.log('t', (i/60).toFixed(0), 'z', f2.z.toFixed(0), 'air.w', f2.air.w.toFixed(2), 'vert', atmo.vertical(f2.x, f2.y, f2.z).toFixed(2), 'dist from core', Math.hypot(f2.x - c[0], f2.y - c[1]).toFixed(0), 'cut', th2.cutoff, 'sink', f2.sink.toFixed(2), 'phi', (f2.phi*57.3).toFixed(0)); }
  }
}
