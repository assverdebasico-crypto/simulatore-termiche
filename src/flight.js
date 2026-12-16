// Modello di volo semplificato ma fisico del parapendio.
import { G, DEG, clamp, damp, pointInPolygon, distToPolygon, wrapPi } from './util.js';
import { sinkRate } from './wings.js';
import { LC } from './terrain.js';

const SUBSTEP = 1 / 120;
const SNAP_KEYS = ['x', 'y', 'z', 'psi', 'phi', 'pitch', 'pitchRate', 'vs', 'V', 'Vprev', 'vx', 'vy', 'vz', 'sink',
  'stallTimer', 'stalled', 't', 'vario', 'wPrev', 'uPrev', 'vPrev', 'inCloud', 'agl', 'trackTimer'];

export class Flight {
  constructor(terrain, atmosphere, sites, powerlines) {
    this.terrain = terrain;
    this.atmo = atmosphere;
    this.sites = sites;
    this.powerlines = powerlines;
    this.obstacles = null;
    this.listeners = {};
    this.air = { u: 0, v: 0, w: 0 };
    this.state = 'idle';
  }

  on(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
  emit(ev, data) { (this.listeners[ev] || []).forEach((f) => f(data)); }

  reset(wing, takeoff, launchHeading) {
    this.wing = wing;
    this.takeoff = takeoff;
    const hd = launchHeading * DEG;
    const fx = Math.sin(hd), fy = Math.cos(hd);
    const d = 22;
    this.x = takeoff.x + fx * d;
    this.y = takeoff.y + fy * d;
    this.z = Math.max(takeoff.h + 2.5, this.terrain.height(this.x, this.y) + 4.5);
    this.psi = hd;            // prua (rad, da nord in senso orario)
    this.phi = 0;             // inclinazione laterale (rad, + = virata a destra)
    this.pitch = 0;           // beccheggio visivo (rad, + = muso su)
    this.pitchRate = 0;
    this.vs = wing.vtrim;     // velocita' all'aria "di volo rettilineo" equivalente
    this.V = wing.vtrim;      // velocita' all'aria effettiva
    this.Vprev = this.V;
    this.vx = 0; this.vy = 0; this.vz = 0;
    this.sink = 0;
    this.stallTimer = 0;
    this.stalled = false;
    this.t = 0;
    this.state = 'flying';
    this.trackTimer = 0;
    this.track = [{ x: this.x, y: this.y, z: this.z, t: 0, vz: 0 }];
    this.stats = { maxZ: this.z, minZ: this.z, dist: 0, startZ: this.z, climbGain: 0, maxVario: 0, minVario: 0 };
    this.result = null;
    this.vario = 0;
    this.wPrev = undefined;
    this.inCloud = 0;
    this.input = { bL: 0, bR: 0, bar: 0 };
    this.hist = [];
    this.histTimer = 0;
  }

  // ------------------------------------------------ riavvolgimento
  snapshot() {
    const o = {};
    for (const k of SNAP_KEYS) o[k] = this[k];
    o.trackLen = this.track.length;
    o.stats = { ...this.stats };
    return o;
  }

  restore(o) {
    for (const k of SNAP_KEYS) this[k] = o[k];
    this.track.length = Math.min(this.track.length, o.trackLen);
    this.stats = { ...o.stats };
    this.state = 'flying';
    this.result = null;
    this.hist = this.hist.filter((h) => h.t <= o.t);
  }

  // torna indietro di 'sec' secondi; restituisce lo stato ripristinato (o null)
  rewind(sec = 10) {
    if (!this.hist.length) return null;
    const target = this.t - sec;
    let best = this.hist[0];
    for (const h of this.hist) if (h.t <= target) best = h;
    this.restore(best);
    return best;
  }

  step(dt, input) {
    if (this.state !== 'flying') return;
    this.input = input;
    let rem = Math.min(dt, 0.7);
    while (rem > 1e-6) {
      const h = Math.min(SUBSTEP, rem);
      this.integrate(h, input);
      rem -= h;
      if (this.state !== 'flying') break;
    }
  }

  integrate(dt, input) {
    const w = this.wing;
    const bL = input.bL, bR = input.bR;
    const bSym = (bL + bR) / 2;
    const bDiff = bR - bL;
    const barEff = input.bar * (1 - clamp(bSym * 3, 0, 1));

    // stallo: freni quasi a fondo troppo a lungo
    if (bSym > 0.88) this.stallTimer += dt;
    else this.stallTimer = Math.max(0, this.stallTimer - 2 * dt);
    if (!this.stalled && this.stallTimer > w.stallTime) {
      this.stalled = true;
      this.emit('stall');
    } else if (this.stalled && bSym < 0.45) {
      this.stalled = false;
      this.stallTimer = 0;
      this.vs = w.vtrim * 1.05;
      this.pitchRate -= 1.2;
      this.emit('stallExit');
    }

    let vTarget = w.vtrim + barEff * (w.vmax - w.vtrim) - bSym * (w.vtrim - w.vmin);
    if (this.stalled) vTarget = 3.0;
    this.vs = damp(this.vs, vTarget, this.stalled ? 0.6 : w.tauSpeed, dt);

    // inclinazione laterale
    let bankT = Math.sign(bDiff) * w.bankMax * DEG * Math.pow(Math.abs(bDiff), 1.15);
    if (this.stalled) bankT = Math.sin(this.t * 2.3) * 12 * DEG;
    this.phi = damp(this.phi, bankT, w.tauBank, dt);
    const n = 1 / Math.max(Math.cos(this.phi), 0.25);
    const V = this.vs * Math.sqrt(n);

    // caduta: polare + fattore di carico + resistenza del freno asimmetrico
    let sink = sinkRate(w, this.vs) * Math.pow(n, 1.5) + 0.3 * bDiff * bDiff;
    if (this.stalled) sink = 6.5;
    // scambio energia cinetica/potenziale (richiamata, picchiata, flare)
    const dV = (V - this.Vprev) / dt;
    const energy = this.stalled ? 0 : clamp(-(V * dV) / G * 0.8, -6, 6);
    this.Vprev = V;
    this.V = V;
    this.sink = sink;

    // prua
    const yawRate = this.stalled ? 0.25 * Math.sin(this.t * 0.9) : (G * Math.tan(this.phi)) / Math.max(V, 3) + w.flatYaw * bDiff;
    this.psi = wrapPi(this.psi + yawRate * dt);
    this.yawRate = yawRate;

    // aria
    this.atmo.airAt(this.x, this.y, this.z, this.t, this.air);
    // portanza asimmetrica: l'ala che entra nella termica si alza e la vela viene spinta fuori
    {
      const fx = Math.sin(this.psi), fy = Math.cos(this.psi), rx = fy, ry = -fx;
      const half = w.span * 0.42, zc = this.z + 1 + w.lines * 0.9;
      const xL = this.x - rx * half, yL = this.y - ry * half, xR = this.x + rx * half, yR = this.y + ry * half;
      const wL = this.atmo.vertical(xL, yL, zc), wR = this.atmo.vertical(xR, yR, zc);
      // raffiche su una sola semiala: scossoni di rollio (la vela EN-C reagisce di piu')
      const gL = this.atmo.gustTip(xL, yL, this.z, this.t), gR = this.atmo.gustTip(xR, yR, this.z, this.t);
      this.wTipL = wL + gL; this.wTipR = wR + gR;
      const k = w.id === 'enc' ? 1.3 : 1;
      if (!this.stalled) this.phi += (clamp((wL - wR) * 0.075, -0.35, 0.35) + clamp((gL - gR) * 0.17, -0.6, 0.6)) * dt * k;
    }
    // raffiche orizzontali: piccole imbardate e variazioni di velocita' all'aria
    if (this.air.turb > 0.3) {
      const dU = (this.air.u - (this.uPrev ?? this.air.u)) * Math.cos(this.psi) - (this.air.v - (this.vPrev ?? this.air.v)) * Math.sin(this.psi);
      this.psi = wrapPi(this.psi + clamp(dU * 0.02, -0.02, 0.02));
    }
    this.uPrev = this.air.u; this.vPrev = this.air.v;
    const dW = (this.air.w - (this.wPrev ?? this.air.w)) / dt;
    this.wPrev = this.air.w;
    this.pitchRate += clamp(-dW * 0.012, -0.5, 0.5);
    const vh = Math.sqrt(Math.max(0, V * V - sink * sink));
    this.vx = vh * Math.sin(this.psi) + this.air.u;
    this.vy = vh * Math.cos(this.psi) + this.air.v;
    this.vz = -sink + energy + this.air.w;

    // beccheggio visivo: oscillatore smorzato eccitato dalle variazioni di velocita'
    const pitchTarget = -barEff * 4 * DEG + bSym * 9 * DEG + (this.stalled ? 25 * DEG : 0);
    this.pitchRate += ((pitchTarget - this.pitch) * 5 - this.pitchRate * w.pitchDamp * 2 - dV * 0.05) * dt;
    this.pitch += this.pitchRate * dt;

    const ox = this.x, oy = this.y;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.z += this.vz * dt;
    this.t += dt;
    this.histTimer -= dt;
    if (this.histTimer <= 0) {
      this.histTimer = 0.25;
      this.hist.push(this.snapshot());
      if (this.hist.length > 360) this.hist.shift();
    }
    this.stats.dist += Math.hypot(this.x - ox, this.y - oy);
    this.stats.maxZ = Math.max(this.stats.maxZ, this.z);
    this.stats.minZ = Math.min(this.stats.minZ, this.z);

    // vario filtrato (come uno strumento vero, ~0.6 s)
    this.vario = damp(this.vario, this.vz, 0.6, dt);
    this.stats.maxVario = Math.max(this.stats.maxVario, this.vario);
    this.stats.minVario = Math.min(this.stats.minVario, this.vario);

    this.trackTimer += dt;
    if (this.trackTimer >= 1) {
      this.trackTimer = 0;
      this.track.push({ x: this.x, y: this.y, z: this.z, t: this.t, vz: this.vario });
    }

    this.cloudTimer = (this.cloudTimer || 0) - dt;
    if (this.cloudTimer <= 0) { this.cloudTimer = 0.25; this.inCloud = this.atmo.cloudDensity ? this.atmo.cloudDensity(this.x, this.y, this.z + 4) : 0; }
    this.stats.maxClimb = Math.max(this.stats.maxClimb || 0, this.vario);
    // collisioni
    if (this.powerlines) {
      const hit = this.powerlines.collide(this.x, this.y, this.z, this.psi, this.wing);
      if (hit) return this.finish('powerline', hit);
    }
    const hg = this.terrain.height(this.x, this.y);
    const ground = Math.max(hg, 0);
    this.agl = this.z - ground;
    if (this.obstacles) {
      const bh = this.obstacles.buildingHeight(this.x, this.y);
      if (bh > 0 && this.agl < bh) return this.finish('building');
    }
    if (this.z <= ground) {
      this.z = ground;
      this.finish(hg < 0.05 ? 'sea' : 'ground');
    }
  }

  finish(kind, info) {
    this.state = 'landed';
    const vzImpact = -this.vz;
    const vg = Math.hypot(this.vx, this.vy);
    const lzs = this.sites.landings;
    let inLZ = null, nearest = null, nearestD = Infinity;
    for (const lz of lzs) {
      if (lz.polygon && pointInPolygon(this.x, this.y, lz.polygon)) inLZ = lz;
      const d = lz.polygon ? distToPolygon(this.x, this.y, lz.polygon) : Math.hypot(this.x - lz.x, this.y - lz.y);
      if (d < nearestD) { nearestD = d; nearest = lz; }
    }
    const target = lzs[0];
    const dTarget = Math.hypot(this.x - target.x, this.y - target.y);
    const cls = this.terrain.landClass(this.x, this.y);
    const slope = this.terrain.slopeDeg(this.x, this.y);
    let verdict, grade;
    if (kind === 'powerline') {
      verdict = 'Collisione con una linea elettrica'; grade = 'bad';
    } else if (kind === 'building') {
      verdict = 'Collisione con un edificio'; grade = 'bad';
    } else if (kind === 'sea') {
      verdict = 'Ammaraggio'; grade = 'bad';
    } else if (vzImpact > 4.5 || vg > 15 || (slope > 32 && vzImpact > 2.5)) {
      verdict = 'Impatto duro'; grade = 'bad';
    } else if (inLZ) {
      if (vzImpact < 1.4 && vg < 9) { verdict = 'Atterraggio perfetto in campo'; grade = 'top'; }
      else { verdict = 'Atterraggio in campo, un po\' duro'; grade = 'ok'; }
    } else if (cls === LC.WOOD) {
      verdict = 'Fuori campo: sugli alberi'; grade = 'warn';
    } else if (cls === LC.TOWN || cls === LC.ROAD || cls === LC.RAIL) {
      verdict = 'Fuori campo: in paese o su strada'; grade = 'bad';
    } else if (slope > 25) {
      verdict = 'Fuori campo su pendio ripido'; grade = 'warn';
    } else {
      verdict = 'Fuori campo'; grade = 'warn';
    }
    this.result = {
      kind, verdict, grade, vzImpact, vg, inLZ: inLZ ? inLZ.name : null, nearest: nearest ? nearest.name : null,
      nearestD, dTarget, slope, cls, time: this.t, info,
    };
    this.track.push({ x: this.x, y: this.y, z: this.z, t: this.t, vz: this.vario });
    this.emit('landed', this.result);
  }

  // informazioni di navigazione verso l'atterraggio
  navInfo() {
    const lz = this.sites.landings[0];
    const dx = lz.x - this.x, dy = lz.y - this.y;
    const d = Math.hypot(dx, dy);
    const h = this.z - lz.h;
    const gs = Math.hypot(this.vx, this.vy);
    const glideNow = this.vz < -0.05 ? gs / -this.vz : Infinity;
    const bearing = (Math.atan2(dx, dy) / DEG + 360) % 360;
    return { d, h, need: h > 1 ? d / h : Infinity, glideNow, bearing };
  }
}
