// Quanti inconvenienti capitano volando "normalmente" nell'atmosfera vera, per giornata e vela.
import fs from 'fs';
const root = '/home/claude/sim';
const { Heightfield, Terrain } = await import(root + '/src/terrain.js');
const { Day, PRESETS, DEFAULT_DAY, seaTempFor } = await import(root + '/src/day.js');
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
const date = '2027-06-20', doy = dayOfYear(date);
const sunAt = (m) => { const p = sunPosition(localToUTC(date, m), sites.origin.lat, sites.origin.lon);
  const el = p.elevation * Math.PI / 180, az = p.azimuth * Math.PI / 180;
  return { sun: [Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), Math.sin(el)], elev: p.elevation }; };
for (const preset of (process.argv[2] || 'buona,sovra,ventosa').split(',')) {
  const day = new Day({ ...DEFAULT_DAY, tsea: seaTempFor(doy), ...PRESETS[preset].p });
  const atmo = new Atmosphere(terrain, day);
  atmo.doy = doy;
  atmo.prewarm(14 * 60, sunAt, 30);
  for (const wid of ['ena', 'enc']) for (const style of ['mani alte', 'attivo']) {
    let col = 0, fr = 0, sp = 0, st = 0, secs = 0, turbSum = 0;
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let run = 0; run < 16; run++) {
      const f = new Flight(terrain, atmo, sites, null);
      f.incidents = 1;
      const x0 = -4000 + rnd() * 5000, y0 = -2500 + rnd() * 6000;
      f.reset(WINGS[wid], { x: x0, y: y0, h: Math.max(0, terrain.height(x0, y0)) }, rnd() * 360);
      f.z = Math.max(terrain.height(x0, y0), 0) + 250 + rnd() * 500;
      f.on('collapse', () => col++); f.on('frontal', () => fr++); f.on('spin', () => sp++); f.on('stall', () => st++);
      let turn = 0, turnT = 0;
      for (let i = 0; i < 60 * 180 && f.state === 'flying'; i++) {
        turnT -= 1 / 60;
        if (turnT <= 0) { turn = rnd() < 0.5 ? 0 : (rnd() < 0.5 ? -1 : 1); turnT = 5 + rnd() * 20; }
        const base = style === 'attivo' ? 0.15 : 0;
        const ctl = { bL: base + (turn < 0 ? 0.4 : 0), bR: base + (turn > 0 ? 0.4 : 0), bar: 0, ws: 0 };
        if (f.mode === 'chiusura') { const s = f.kL > f.kR ? -1 : 1; if (s < 0) ctl.bR = 0.35; else ctl.bL = 0.35; }
        f.step(1 / 60, ctl);
        if (i % 30 === 0) atmo.update(0.5);
        if (f.agl < 120) f.z += 200;
        secs += 1 / 60; turbSum += f.air.turb || 0;
      }
    }
    const h = secs / 3600;
    console.log(`${preset.padEnd(8)} ${WINGS[wid].label} ${style.padEnd(9)}: chiusure ${(col / h).toFixed(1)}/h, frontali ${(fr / h).toFixed(1)}/h, viti ${(sp / h).toFixed(1)}/h, stalli ${(st / h).toFixed(1)}/h (turbolenza media ${(turbSum / (secs * 60)).toFixed(2)} m/s)`);
  }
}
