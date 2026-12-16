// Prove del modello di volo a pendolo in aria controllata.
const root = '/home/claude/sim';
const { Flight } = await import(root + '/src/flight.js');
const { WINGS, sinkRate } = await import(root + '/src/wings.js');
const DEG = Math.PI / 180;
const terrain = { height: () => -50, landClass: () => 0, slopeDeg: () => 0 };
const sites = { landings: [{ x: 0, y: 0, h: 0, name: 'lz' }] };
function makeAtmo(wfun = () => 0, gust = () => 0, turb = 0) {
  return {
    airAt(x, y, z, t, out) { out.u = 0; out.v = 0; out.w = wfun(x, y, z, t) + gust(x, y, z, t); out.turb = turb; return out; },
    vertical: (x, y, z) => wfun(x, y, z, 0),
    gustTip: (x, y, z, t) => gust(x, y, z, t),
    cloudDensity: () => 0,
  };
}
const wingId = process.argv[2] || 'ena';
const W = WINGS[wingId];
function newFlight(atmo, inc = 1) {
  const f = new Flight(terrain, atmo, sites, null);
  f.incidents = inc;
  f.reset(W, { x: 0, y: 0, h: 2000 }, 0);
  f.z = 2000;
  return f;
}
const run = (f, sec, ctl, every = null) => {
  const n = Math.round(sec * 120);
  for (let i = 0; i < n && f.state === 'flying'; i++) {
    const c = typeof ctl === 'function' ? ctl(f, i / 120) : ctl;
    f.step(1 / 120, { bL: c.bL ?? 0, bR: c.bR ?? 0, bar: c.bar ?? 0, ws: c.ws ?? 0 });
    if (every) every(f, i / 120);
  }
};
const fmt = (v, d = 1) => v.toFixed(d);
console.log(`== vela ${W.label}`);
// 1) polare in volo stabile
for (const [lbl, ctl] of [['mani alte', {}], ['freni 25%', { bL: 0.25, bR: 0.25 }], ['freni 45%', { bL: 0.45, bR: 0.45 }], ['freni 60%', { bL: 0.6, bR: 0.6 }], ['freni 80%', { bL: 0.8, bR: 0.8 }], ['acc. 50%', { bar: 0.5 }], ['acc. 100%', { bar: 1 }]]) {
  const f = newFlight(makeAtmo());
  let pmin = 9, pmax = -9;
  run(f, 25, ctl, (g, t) => { if (t > 15) { pmin = Math.min(pmin, g.pitch); pmax = Math.max(pmax, g.pitch); } });
  const V = Math.hypot(f.vx, f.vy, f.vz), vh = Math.hypot(f.vx, f.vy);
  const rhoK = Math.sqrt(1.225 / (1.225 * Math.pow(1 - 2.2558e-5 * f.z, 4.2559)));
  console.log(`${lbl.padEnd(10)} aria ${fmt(V * 3.6)} km/h (al livello mare ${fmt(V * 3.6 / rhoK)}) caduta ${fmt(-f.vz, 2)} (polare ${fmt(sinkRate(W, V / rhoK) * rhoK, 2)}) eff ${fmt(vh / -f.vz)} assetto ${fmt(f.pitch / DEG)}° oscill ${fmt((pmax - pmin) / DEG, 2)}° α ${fmt(f.alpha / DEG)}° stato ${f.mode}`);
}
// 2) virata 50% freno destro
{
  const f = newFlight(makeAtmo());
  run(f, 8, {});
  const psi0 = f.psi; let turned = 0, last = f.psi, t360 = null; let tAcc = 0;
  run(f, 40, { bR: 0.5 }, (g, t) => { turned += Math.abs(((g.psi - last + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); last = g.psi; if (t > 10 && t360 === null) { tAcc = t; } });
  void psi0;
  const V = Math.hypot(f.vx, f.vy);
  console.log(`virata 50% dx: inclinazione ${fmt(f.phi / DEG)}° caduta ${fmt(-f.vz, 2)} velocità ${fmt(V * 3.6)} km/h giri/40s ${fmt(turned / (2 * Math.PI), 2)} raggio ${fmt(V / Math.abs(f.yawRate))} m g ${fmt(f.n, 2)}`);
}
// 3) spirale: 80% freno destro tenuto
{
  const f = newFlight(makeAtmo());
  run(f, 5, {});
  let maxSink = 0, maxPhi = 0, maxG = 0;
  run(f, 25, { bR: 0.8 }, (g) => { maxSink = Math.max(maxSink, -g.vz); maxPhi = Math.max(maxPhi, Math.abs(g.phi)); maxG = Math.max(maxG, g.n); });
  console.log(`freno dx 80% tenuto 25 s: inclinazione max ${fmt(maxPhi / DEG)}° caduta max ${fmt(maxSink)} g max ${fmt(maxG, 2)} stato ${f.mode}`);
  let t1 = null;
  run(f, 20, {}, (g, t) => { if (t1 === null && Math.abs(g.phi) < 15 * DEG) t1 = t; });
  console.log(`  rilascio: sotto 15° dopo ${t1 === null ? 'mai' : fmt(t1) + ' s'} (inclinazione finale ${fmt(f.phi / DEG)}°)`);
}
// 4) stallo: freni tirati a fondo come da tastiera
{
  const f = newFlight(makeAtmo());
  run(f, 6, {});
  let tStall = null, maxClimb = -9, z0 = f.z;
  const ramp = (g, t) => ({ bL: Math.min(1, 0.16 + 0.8 * t), bR: Math.min(1, 0.16 + 0.8 * t) });
  run(f, 8, ramp, (g, t) => { maxClimb = Math.max(maxClimb, g.vz); if (tStall === null && g.sep) tStall = t; });
  console.log(`freni a fondo: stallo dopo ${tStall === null ? 'mai' : fmt(tStall) + ' s'}, salita max nella richiamata ${fmt(maxClimb, 2)} m/s, caduta in stallo ${fmt(-f.vz)} m/s, assetto ${fmt(f.pitch / DEG)}°, quota persa ${fmt(z0 - f.z)} m`);
  // uscita a mani alte di colpo, senza fermare l'abbattuta
  const snap = f.snapshot();
  let pmin = 9, tOut = null, events = [];
  f.on('frontal', (k) => events.push('frontale ' + k.toFixed(2)));
  f.on('collapse', (c) => events.push('chiusura ' + c.side + ' ' + c.k.toFixed(2)));
  run(f, 8, {}, (g, t) => { pmin = Math.min(pmin, g.pitch); if (tOut === null && !g.sep) tOut = t; });
  console.log(`  uscita a mani alte: vela riparte dopo ${tOut === null ? 'mai' : fmt(tOut) + ' s'}, abbattuta fino a ${fmt(pmin / DEG)}° davanti, eventi: ${events.join(', ') || 'nessuno'}`);
  // uscita frenando l'abbattuta
  f.restore(snap); f.state = 'flying'; f.sep = true;
  pmin = 9; events = [];
  run(f, 8, (g, t) => (g.sep ? {} : g.q < -0.2 ? { bL: 0.45, bR: 0.45 } : {}), (g) => { pmin = Math.min(pmin, g.pitch); });
  console.log(`  uscita frenando l'abbattuta: fino a ${fmt(pmin / DEG)}°, eventi: ${events.join(', ') || 'nessuno'}`);
}
// 5) freno destro a fondo di colpo a velocità di trim
{
  const f = newFlight(makeAtmo());
  run(f, 6, {});
  let spun = null;
  f.on('spin', () => { spun = f.t; });
  const t0 = f.t;
  run(f, 4, { bR: 1 });
  console.log(`freno dx a fondo da trim: ${spun ? 'vite dopo ' + fmt(spun - t0) + ' s' : 'nessuna vite'}; stato ${f.mode}, caduta ${fmt(-f.vz)}`);
  run(f, 4, {});
  console.log(`  rilascio: stato ${f.mode} dopo 4 s`);
}
// 6) virata stretta lenta: freni 50% + interno a fondo
{
  const f = newFlight(makeAtmo());
  run(f, 4, { bL: 0.5, bR: 0.5 });
  let spun = null; f.on('spin', () => { spun = f.t; });
  const t0 = f.t;
  run(f, 4, (g, t) => ({ bL: 0.5, bR: Math.min(1, 0.5 + 0.8 * t) }));
  console.log(`virata stretta a velocità bassa: ${spun ? 'vite dopo ' + fmt(spun - t0) + ' s' : 'nessuna vite'}`);
}
// 7) ingresso in termica: 2.5 m/s di ascendenza su 40 m
{
  const th = (x, y) => 2.5 * Math.min(1, Math.max(0, (y - 300) / 40)) * (y < 600 ? 1 : 0);
  const f = newFlight(makeAtmo(th));
  let pmax = -9, pmin = 9, pmin2 = 9;
  run(f, 60, {}, (g) => { if (g.y > 250 && g.y < 450) pmax = Math.max(pmax, g.pitch); if (g.y > 600 && g.y < 800) pmin2 = Math.min(pmin2, g.pitch); pmin = Math.min(pmin, g.pitch); });
  console.log(`termica 2.5 m/s: vela indietro fino a ${fmt(pmax / DEG)}°, in uscita abbatte fino a ${fmt(pmin2 / DEG)}° (riposo ${fmt(newFlight(makeAtmo()).pitch / DEG)}°) stato ${f.mode}`);
}
// 8) turbolenza: raffiche verticali casuali ~0.6 m/s
{
  let s = 1;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 - 0.5; };
  const grid = Array.from({ length: 4000 }, rnd);
  const gust = (x, y, z, t) => { const k = (y / 12 + 2000) | 0, u = y / 12 + 2000 - k; return (grid[k % 4000] * (1 - u) + grid[(k + 1) % 4000] * u) * 2.1; };
  for (const [lbl, ctl] of [['mani alte', {}], ['acc. a fondo', { bar: 1 }], ['freni 20%', { bL: 0.2, bR: 0.2 }]]) {
    const f = newFlight(makeAtmo(() => 0, gust, 0.6));
    let n = 0, s2 = 0, cols = 0, fr = 0;
    f.on('collapse', () => cols++); f.on('frontal', () => fr++);
    const p0 = f.pitch;
    run(f, 120, ctl, (g) => { n++; s2 += (g.pitch - p0) ** 2; });
    console.log(`turbolenza σ≈0.6 m/s, ${lbl.padEnd(12)}: beccheggio rms ${fmt(Math.sqrt(s2 / n) / DEG, 2)}°, chiusure ${cols}, frontali ${fr}`);
  }
  // turbolenza media e rotore forte
  for (const [sg, mul] of [['1.2', 2], ['2.4', 4]]) {
  const gust2 = (x, y, z, t) => gust(x, y, z, t) * mul;
  for (const [lbl, ctl] of [['mani alte', {}], ['freni 20%', { bL: 0.2, bR: 0.2 }], ['acc. a fondo', { bar: 1 }]]) {
    const f = newFlight(makeAtmo(() => 0, gust2, +sg));
    let cols = 0, fr = 0;
    f.on('collapse', () => cols++); f.on('frontal', () => fr++);
    let z0 = f.z; run(f, 120, ctl);
    console.log(`turbolenza σ≈${sg} m/s, ${lbl.padEnd(12)}: chiusure ${cols}, frontali ${fr}, viti ${f.events.filter((e) => e.type === 'vite').length}, stato ${f.mode}`);
  }
  }
}

// 9) chiusura asimmetrica: reazione nulla, controllo direzionale, controllo eccessivo
for (const [lbl, ctl] of [['nessuna reazione', () => ({})], ['tiene la direzione (dx 35%)', (g) => (g.kL > 0.05 ? { bR: 0.35 } : {})], ['frena troppo il lato aperto', (g) => (g.kL > 0.05 ? { bR: 0.95 } : {})], ['direzione + pompa sx', (g, t) => (g.kL > 0.05 ? { bR: 0.35, bL: (Math.floor(t * 1.4) % 2) ? 0.7 : 0 } : {})]]) {
  const f = newFlight(makeAtmo());
  run(f, 5, {});
  f.collapseSide('L', 0.06);
  const psi0 = f.psi, z0 = f.z; let tOpen = null, maxTurn = 0, spins = 0; f.on('spin', () => spins++);
  run(f, 15, ctl, (g, t) => { const d = Math.abs(((g.psi - psi0 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); maxTurn = Math.max(maxTurn, d); if (tOpen === null && g.kL === 0 && t > 0.5) tOpen = t; });
  console.log(`chiusura sx ${lbl.padEnd(28)}: riaperta dopo ${tOpen === null ? 'no' : fmt(tOpen) + ' s'}, cambio di rotta max ${fmt(maxTurn / DEG, 0)}°, quota persa ${fmt(z0 - f.z, 0)} m, viti ${spins}, stato ${f.mode}`);
}
// 10) orecchie, orecchie + acceleratore, emergenza
{
  const f = newFlight(makeAtmo()); run(f, 5, {});
  f.toggleEars(); run(f, 8, {});
  const s1 = -f.vz, v1 = Math.hypot(f.vx, f.vy) * 3.6;
  run(f, 8, { bar: 1 });
  console.log(`orecchie: caduta ${fmt(s1)} m/s a ${fmt(v1)} km/h; con acceleratore ${fmt(-f.vz)} m/s a ${fmt(Math.hypot(f.vx, f.vy) * 3.6)} km/h`);
  f.toggleEars(); run(f, 4, {}); console.log(`  orecchie fuori dopo 4 s: ${fmt(f.ears, 2)} stato ${f.mode}`);
  f.throwReserve(); run(f, 12, {});
  console.log(`emergenza: caduta ${fmt(-f.vz)} m/s, orizzontale ${fmt(Math.hypot(f.vx, f.vy))} m/s, stato ${f.mode}`);
}
// 11) riavvolgimento dopo una vite
{
  const f = newFlight(makeAtmo()); run(f, 12, {});
  run(f, 3, { bR: 1 });
  const m1 = f.mode; f.rewind(10);
  run(f, 1, {});
  console.log(`riavvolgimento: prima ${m1}, dopo ${f.mode}, t ${fmt(f.t)}`);
}
