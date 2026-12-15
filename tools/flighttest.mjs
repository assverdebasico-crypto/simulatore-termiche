// Test del modello di volo senza grafica: autopilota verso l'atterraggio da entrambi i decolli.
import fs from 'fs';
const root = process.argv[2];
const { Heightfield, Terrain } = await import(root + '/src/terrain.js');
const { Atmosphere } = await import(root + '/src/atmosphere.js');
const { Flight } = await import(root + '/src/flight.js');
const { WINGS, sinkRate, bestGlide } = await import(root + '/src/wings.js');
const { PowerLines } = await import(root + '/src/powerlines.js');
const D = root + '/docs/data/';
const meta = JSON.parse(fs.readFileSync(D + 'terrain.json'));
const raw = (f) => Buffer.from(fs.readFileSync(D + f, 'utf8').trim(), 'base64');
const u16 = (f) => { const b = raw(f); return new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const near = new Heightfield(meta.near, u16(meta.near.file));
const far = new Heightfield(meta.far, u16(meta.far.file));
const lc = new Uint8Array(raw(meta.near.landcover));
const terrain = new Terrain(meta, near, far, lc);
const sites = JSON.parse(fs.readFileSync(D + 'sites.json'));
const features = JSON.parse(fs.readFileSync(D + 'features.json'));
const lines = new PowerLines(terrain, features);
console.log('tralicci', lines.towers.length);
for (const w of Object.values(WINGS)) {
  const bg = bestGlide(w);
  console.log(w.label, 'trim', (w.vtrim*3.6).toFixed(1), 'sink trim', sinkRate(w, w.vtrim).toFixed(2), 'min', sinkRate(w, w.vms).toFixed(2),
    'max', (w.vmax*3.6).toFixed(0), sinkRate(w, w.vmax).toFixed(2), 'best L/D', bg.ld.toFixed(2), '@', (bg.v*3.6).toFixed(1));
}
function run(toId, heading, wingId, wind, autopilot, maxT = 900, scripted = null) {
  const atmo = new Atmosphere(terrain);
  atmo.setWind(wind[0], wind[1]);
  const f = new Flight(terrain, atmo, sites, lines);
  const events = [];
  f.on('stall', () => events.push('stall@' + f.t.toFixed(1)));
  f.on('stallExit', () => events.push('exit@' + f.t.toFixed(1)));
  const to = sites.takeoffs.find((t) => t.id === toId);
  f.reset(WINGS[wingId], to, heading);
  const lz = sites.landings[0];
  const dt = 1 / 60;
  let minAgl = 1e9;
  while (f.state === 'flying' && f.t < maxT) {
    let inp = { bL: 0, bR: 0, bar: 0 };
    if (scripted) inp = scripted(f);
    else if (autopilot) {
      const dx = lz.x - f.x, dy = lz.y - f.y, d = Math.hypot(dx, dy);
      const brg = Math.atan2(dx, dy);
      let err = brg - f.psi; while (err > Math.PI) err -= 2 * Math.PI; while (err < -Math.PI) err += 2 * Math.PI;
      const h = f.z - lz.h;
      // troppo alti vicino al campo: fai otto/virate per perdere quota
      let target = err;
      if (d < 600 && h > 120) target = 1.2; // gira a destra
      const k = Math.max(-1, Math.min(1, target * 1.4));
      inp = { bL: k < 0 ? -k * 0.6 : 0, bR: k > 0 ? k * 0.6 : 0, bar: 0 };
      if (f.agl < 4 && f.agl > 0.5) { inp.bL = 1; inp.bR = 1; } // flare
    }
    f.step(dt, inp);
    if (f.agl !== undefined) minAgl = Math.min(minAgl, f.agl);
  }
  const r = f.result || {};
  return { toId, heading, wingId, wind, t: f.t.toFixed(0), z: f.z.toFixed(1), verdict: r.verdict, inLZ: r.inLZ, dTarget: r.dTarget?.toFixed(0),
    vz: r.vzImpact?.toFixed(2), vg: (r.vg * 3.6)?.toFixed(1), events, maxZ: f.stats.maxZ.toFixed(0), dist: (f.stats.dist/1000).toFixed(2) };
}
console.table([
  run('gallodoro', 100, 'ena', [90, 0], false),
  run('gallodoro', 100, 'ena', [90, 0], true),
  run('veneretta', 85, 'ena', [90, 0], true),
  run('veneretta', 85, 'enc', [90, 0], true),
  run('gallodoro', 100, 'enc', [90, 12], true),
  run('veneretta', 220, 'ena', [90, 0], false),
]);
// stallo
console.log(run('veneretta', 85, 'ena', [90, 0], false, 40, (f) => (f.t > 5 && f.t < 9 ? { bL: 1, bR: 1, bar: 0 } : { bL: 0, bR: 0, bar: 0 })));
// virata 360 a meta' freno: raggio e tempo
{
  const atmo = new Atmosphere(terrain);
  const f = new Flight(terrain, atmo, sites, null);
  const to = sites.takeoffs[1];
  f.reset(WINGS.ena, { ...to, h: 2000 }, 85);
  f.z = 2000;
  let psi0 = null, t0 = 0, z0 = 0, turned = 0, last = f.psi;
  while (f.t < 80) {
    f.step(1/60, { bL: 0, bR: 0.5, bar: 0 });
    if (f.t > 15 && psi0 === null) { psi0 = f.psi; t0 = f.t; z0 = f.z; last = f.psi; }
    if (psi0 !== null) { let d = f.psi - last; if (d < -Math.PI) d += 2*Math.PI; if (d > Math.PI) d -= 2*Math.PI; turned += d; last = f.psi; if (turned >= 2*Math.PI) break; }
  }
  console.log('360 EN-A freno dx 50%: tempo', (f.t - t0).toFixed(1), 's, bank', (f.phi*57.3).toFixed(1), '°, sink', ((z0 - f.z)/(f.t - t0)).toFixed(2), 'm/s, V', (f.V*3.6).toFixed(1), 'km/h, raggio', (f.V/Math.abs(f.yawRate)).toFixed(1), 'm');
}
