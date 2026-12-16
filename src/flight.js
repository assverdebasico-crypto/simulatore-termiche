// Modello di volo del parapendio come sistema a pendolo: la vela sta sopra, il pilota sotto, legati dai cordini.
// Le forze aerodinamiche agiscono sulla vela, la resistenza del pilota in basso, il peso nel baricentro:
// da qui nascono da sole le cose che il pilota sente davvero - la vela che arretra entrando in termica e
// abbatte uscendone, la richiamata, lo stallo con l'abbattuta in uscita, il pendolo laterale.
// Sopra al modello fisico ci sono gli inconvenienti: chiusure asimmetriche e frontali (da raffiche, rotori,
// bordi di termica, acceleratore o mani alte in turbolenza), stallo, stallo paracadutale, vite negativa,
// spirale, cravatta; e gli strumenti per uscirne: freni, pompaggio, spostamento del peso, orecchie, emergenza.
import { G, DEG, clamp, damp, pointInPolygon, distToPolygon, wrapPi, smoothstep as smooth } from './util.js';
import { tabAt, rhoAt, RHO0 } from './wings.js';
import { LC } from './terrain.js';

const SUBSTEP = 1 / 120;
const NO_SNAP = new Set(['terrain', 'atmo', 'sites', 'powerlines', 'obstacles', 'listeners', 'wing', 'takeoff', 'track', 'hist',
  'input', 'air', 'stats', 'events', 'result', 'pumps', 'openEv']);

// vettori 3D minimi (array di 3)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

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
    this.incidents = 1;        // 0 = niente inconvenienti, 1 = realistici, 1.5 = severi
    this.seed = 12345;
  }

  on(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
  emit(ev, data) { (this.listeners[ev] || []).forEach((f) => f(data)); }
  rand() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }

  reset(wing, takeoff, launchHeading) {
    this.wing = wing;
    this.takeoff = takeoff;
    const D = wing.dyn;
    const hd = launchHeading * DEG;
    const fx = Math.sin(hd), fy = Math.cos(hd);
    const d = 22;
    this.x = takeoff.x + fx * d;
    this.y = takeoff.y + fy * d;
    this.z = Math.max(takeoff.h + 2.5, this.terrain.height(this.x, this.y) + 4.5);
    this.psi = hd;            // prua (rad, da nord in senso orario)
    this.phi = 0;             // inclinazione laterale (rad, + = virata a destra)
    this.p = 0;               // velocita' di rollio
    this.pitch = tabAt(D, 'th', 0); // assetto del pendolo (rad, + = vela indietro / muso su)
    this.q = 0;
    const V = wing.vtrim * Math.sqrt(RHO0 / rhoAt(this.z));
    const gam = tabAt(D, 'gam', 0);
    this.atmo.airAt(this.x, this.y, this.z, 0, this.air);
    this.vx = V * Math.cos(gam) * fx + this.air.u;
    this.vy = V * Math.cos(gam) * fy + this.air.v;
    this.vz = V * Math.sin(gam);
    this.V = V; this.alpha = tabAt(D, 'alpha', 0); this.alphaS = 0.4; this.n = 1; this.sink = -this.vz;
    this.yawRate = 0;
    this.t = 0;
    this.state = 'flying';
    this.trackTimer = 0;
    this.track = [{ x: this.x, y: this.y, z: this.z, t: 0, vz: 0 }];
    this.stats = { maxZ: this.z, minZ: this.z, dist: 0, startZ: this.z, climbGain: 0, maxVario: 0, minVario: 0, maxG: 1 };
    this.result = null;
    this.vario = 0;
    this.inCloud = 0;
    this.input = { bL: 0, bR: 0, bar: 0, ws: 0 };
    this.hist = [];
    this.histTimer = 0;
    // stato degli inconvenienti
    this.sep = false; this.sepK = 0; this.stallT = 0; this.recT = 0; this.deepT = 0; this.grace = 0;
    this.spin = 0; this.spinTL = 0; this.spinTR = 0; this.spinExitT = 0;
    this.kL = 0; this.kR = 0; this.kF = 0; this.kLt = 0; this.kRt = 0; this.kFt = 0;
    this.phL = ''; this.phR = ''; this.phF = ''; this.cravL = false; this.cravR = false;
    this.colTL = 0; this.colTR = 0; this.colTF = 0; this.openMul = 1;
    this.ears = 0; this.earsOn = false;
    this.reserve = 0; this.reserveT = 0;
    this.extraBank = 0;
    this.ws = 0;
    this.nL = 0; this.nR = 0; this.nC = 0; this.surgeT = 0;
    this.bPrevL = 0; this.bPrevR = 0; this.bRateL = 0; this.bRateR = 0;
    this.mode = 'normale';
    this.pumps = { L: { down: false, last: -9, count: 0 }, R: { down: false, last: -9, count: 0 } };
    this.events = [];
    this.openEv = {};
  }

  // ------------------------------------------------ riavvolgimento
  snapshot() {
    const o = {};
    for (const k of Object.keys(this)) {
      if (NO_SNAP.has(k)) continue;
      const v = this[k];
      if (v === null || typeof v !== 'object') o[k] = v;
    }
    o.trackLen = this.track.length;
    o.evLen = this.events.length;
    o.stats = { ...this.stats };
    o.pumps = JSON.parse(JSON.stringify(this.pumps));
    o.openEv = { ...this.openEv };
    return o;
  }

  restore(o) {
    for (const k of Object.keys(o)) {
      if (k === 'trackLen' || k === 'evLen' || k === 'stats' || k === 'pumps' || k === 'openEv') continue;
      this[k] = o[k];
    }
    this.track.length = Math.min(this.track.length, o.trackLen);
    this.events.length = Math.min(this.events.length, o.evLen);
    this.stats = { ...o.stats };
    this.pumps = JSON.parse(JSON.stringify(o.pumps));
    this.openEv = { ...o.openEv };
    this.state = 'flying';
    this.result = null;
    this.hist = this.hist.filter((h) => h.t <= o.t);
  }

  rewind(sec = 10) {
    if (!this.hist.length) return null;
    const target = this.t - sec;
    let best = this.hist[0];
    for (const h of this.hist) if (h.t <= target) best = h;
    this.restore(best);
    return best;
  }

  // ------------------------------------------------ comandi speciali
  toggleEars() {
    if (this.reserve || this.state !== 'flying') return false;
    this.earsOn = !this.earsOn;
    this.emit('ears', this.earsOn);
    return this.earsOn;
  }

  throwReserve() {
    if (this.reserve || this.state !== 'flying') return false;
    this.reserve = 1; this.reserveT = 0;
    this.event('emergenza');
    this.emit('reserve', 1);
    return true;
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

  // registro degli eventi per il resoconto
  event(type, side = 0, extra = {}) {
    const e = { t: this.t, type, side, z: this.z, psi: this.psi, ...extra };
    this.events.push(e);
    return e;
  }

  pump(side, b) {
    const ps = this.pumps[side];
    if (!ps.down && b > 0.45) ps.down = true;
    else if (ps.down && b < 0.2) { ps.down = false; ps.last = this.t; ps.count++; }
  }
  pumping(side) { return this.t - this.pumps[side].last < 1.6; }

  integrate(dt, input) {
    const w = this.wing, D = w.dyn;
    const inc = this.incidents;
    // ---------------------------------------------------------------- comandi
    const bLraw = input.bL, bRraw = input.bR;
    this.pump('L', bLraw); this.pump('R', bRraw);
    this.bRateL = damp(this.bRateL, (bLraw - this.bPrevL) / dt, 0.12, dt);
    this.bRateR = damp(this.bRateR, (bRraw - this.bPrevR) / dt, 0.12, dt);
    this.bPrevL = bLraw; this.bPrevR = bRraw;
    // sul lato chiuso il freno non ha pressione e conta poco
    const effL = clamp(1 - 1.3 * this.kL, 0.12, 1), effR = clamp(1 - 1.3 * this.kR, 0.12, 1);
    const bL = this.reserve === 2 ? 0 : bLraw * effL, bR = this.reserve === 2 ? 0 : bRraw * effR;
    const bSym = (bL + bR) / 2, bDiff = bR - bL;
    const bar = this.reserve ? 0 : input.bar;
    const barEff = bar * (1 - clamp(bSym * 3, 0, 1));
    const c = clamp(bSym - barEff, -1, 1);
    this.ws = damp(this.ws, input.ws || 0, 0.35, dt);
    this.ears = damp(this.ears, this.earsOn ? 1 : 0, this.earsOn ? 0.6 : D.earsTau, dt);
    if (this.reserve === 1) { this.reserveT += dt; if (this.reserveT > 2.4) { this.reserve = 2; this.emit('reserve', 2); } }

    // ---------------------------------------------------------------- aria e basi
    this.atmo.airAt(this.x, this.y, this.z, this.t, this.air);
    const air = this.air;
    const rho = rhoAt(this.z);
    const sps = Math.sin(this.psi), cps = Math.cos(this.psi);
    const f = [sps, cps, 0], r = [cps, -sps, 0];
    const cph = Math.cos(this.phi), sph = Math.sin(this.phi);
    const cth = Math.cos(this.pitch), sth = Math.sin(this.pitch);
    const up0 = [sph * r[0], sph * r[1], cph];
    const lat = [cph * r[0], cph * r[1], -sph];
    const eup = [cth * up0[0] - sth * f[0], cth * up0[1] - sth * f[1], cth * up0[2]];
    const efw = [cth * f[0] + sth * up0[0], cth * f[1] + sth * up0[1], sth * up0[2]];
    const R = [this.vx - air.u, this.vy - air.v, this.vz - air.w];
    const Vw = [R[0] - D.hw * this.q * efw[0], R[1] - D.hw * this.q * efw[1], R[2] - D.hw * this.q * efw[2]];
    const Vp = [R[0] + D.hp * this.q * efw[0], R[1] + D.hp * this.q * efw[1], R[2] + D.hp * this.q * efw[2]];
    const vf = dot(Vw, efw), vu = dot(Vw, eup), vl = dot(Vw, lat);
    const Vs = Math.max(0.5, Math.hypot(vf, vu));
    const thR = tabAt(D, 'thR', c);
    const alpha = Math.atan2(-vu, vf) + thR;
    const dCL = tabAt(D, 'dCL', c), dCD = tabAt(D, 'dCD', c);
    const alphaS = D.alpha0 + (D.CLmax - dCL) / D.a;
    this.alpha = alpha; this.alphaS = alphaS; this.V = Vs;

    // ---------------------------------------------------------------- stallo e recupero
    if (!this.sep && !this.spin && this.reserve < 2) {
      if (this.grace > 0) { this.grace -= dt; this.stallT = 0; }
      else if (alpha > alphaS) this.stallT += dt;
      else this.stallT = Math.max(0, this.stallT - 2 * dt);
      if (this.stallT > D.sepT) {
        this.sep = true; this.stallT = 0; this.recT = 0; this.deepT = 0; this.deepSaid = false;
        this.openEv.stall = this.event('stallo');
        this.emit('stall');
      }
    } else if (this.sep) {
      if (c < 0.22) {
        this.recT += dt; this.deepT = 0;
        if (this.recT > D.recover) {
          this.sep = false; this.grace = 1.6; this.recT = 0;
          this.q -= 0.35 * D.surge;
          this.closeEv('stall');
          this.emit('stallExit');
        }
      } else {
        this.recT = 0;
        if (c < 0.6) { this.deepT += dt; if (this.deepT > 2.5 && !this.deepSaid) { this.deepSaid = true; this.event('paracadutale'); this.emit('deepstall'); } }
      }
    }
    this.sepK = damp(this.sepK, this.sep || this.reserve === 2 ? 1 : 0, this.sep ? 0.3 : 0.35, dt);

    // ---------------------------------------------------------------- vite negativa
    if (inc > 0 && !this.spin && !this.sep && this.reserve === 0) {
      const vr = Vs / (w.vtrim * Math.sqrt(RHO0 / rho));
      const base = D.bSpinTrim - (1 - clamp((vr - 0.68) / 0.32, 0, 1)) * D.bSpinSlowDrop - (inc > 1 ? 0.04 : 0);
      const test = (b, o, rate, kOther) => {
        let thr = base - (rate > 2.5 ? 0.08 : 0) - 0.36 * kOther;
        return b > thr && b - o > 0.25;
      };
      this.spinTL = test(bLraw, bRraw, this.bRateL, this.kR) ? this.spinTL + dt : Math.max(0, this.spinTL - 2 * dt);
      this.spinTR = test(bRraw, bLraw, this.bRateR, this.kL) ? this.spinTR + dt : Math.max(0, this.spinTR - 2 * dt);
      if (this.spinTL > D.spinT || this.spinTR > D.spinT) {
        this.spin = this.spinTL > D.spinT ? -1 : 1;
        this.spinTL = this.spinTR = 0; this.spinExitT = 0;
        this.kL = this.kR = this.kF = 0; this.phL = this.phR = this.phF = '';
        this.openEv.spin = this.event('vite', this.spin);
        this.emit('spin', this.spin);
      }
    } else if (this.spin) {
      const bs = this.spin < 0 ? bLraw : bRraw;
      if (bLraw > 0.8 && bRraw > 0.8) {
        // tirando anche l'altro freno si passa allo stallo completo
        this.spin = 0; this.sep = true; this.sepK = 0.8; this.closeEv('spin');
        this.openEv.stall = this.event('stallo'); this.emit('stall');
      } else if (bs < 0.35) {
        this.spinExitT += dt;
        if (this.spinExitT > D.spinExit) {
          const side = this.spin;
          this.spin = 0; this.grace = 1.3;
          this.q -= 0.5 * D.surge;
          this.p += side * 0.6;
          this.closeEv('spin');
          this.emit('spinExit', side);
        }
      } else this.spinExitT = 0;
    }

    // ---------------------------------------------------------------- chiusure (dalle condizioni e dagli errori)
    if (inc > 0 && !this.sep && !this.spin && this.reserve === 0 && Vs > 4) {
      const half = w.span * 0.42, zc = this.z + w.lines * 0.9;
      const xL = this.x - r[0] * half, yL = this.y - r[1] * half, xR = this.x + r[0] * half, yR = this.y + r[1] * half;
      const wC = this.atmo.vertical(this.x, this.y, zc) + this.atmo.gustTip(this.x, this.y, this.z, this.t);
      const wL = this.atmo.vertical(xL, yL, zc) + this.atmo.gustTip(xL, yL, this.z, this.t);
      const wR = this.atmo.vertical(xR, yR, zc) + this.atmo.gustTip(xR, yR, this.z, this.t);
      this.wTipL = wL; this.wTipR = wR; this.wTipC = wC;
      const rollA = 0.4 * this.p * half / Vs;
      const brakeA = (b) => (tabAt(D, 'thR', clamp(b - barEff, -1, 1)) - thR) * 0.5;
      // vortici piu' piccoli della vela (non risolti dal campo di vento): rumore proporzionale alla turbolenza
      const ou = (n) => n + (-n / 0.25) * dt + Math.sqrt(2 * dt / 0.25) * (this.rand() * 2 - 1) * 1.73;
      this.nL = ou(this.nL); this.nR = ou(this.nR); this.nC = ou(this.nC);
      // ai bordi delle termiche la differenza di salita tra le due semiali porta con se' vortici piccoli
      const sub = 0.4 * (air.turb || 0) + 0.35 * Math.abs(wL - wR) * (this.atmo.turbScale ?? 1);
      // pilotaggio attivo: un po' di pressione sui freni tiene la vela in tensione
      const press = 3 * DEG * smooth(0.05, 0.25, bSym) * (1 - smooth(0.5, 0.7, bSym));
      const aC = alpha + sub * 0.6 * this.nC / Vs + press;
      const aL = aC + (wL - wC) / Vs - rollA + brakeA(bL) + sub * this.nL / Vs;
      const aR = aC + (wR - wC) / Vs + rollA + brakeA(bR) + sub * this.nR / Vs;
      const sev = inc > 1 ? 1.5 * DEG : 0;
      const thA = D.alphaColA + sev, thF = D.alphaColF + sev;
      this.aTipL = aL; this.aTipR = aR;
      this.colTL = aL < thA && this.kL < 0.05 ? this.colTL + dt : 0;
      this.colTR = aR < thA && this.kR < 0.05 ? this.colTR + dt : 0;
      this.colTF = aC < thF && this.kF < 0.05 ? this.colTF + dt : 0;
      // abbattuta non frenata dopo stallo o vite: la vela passa davanti e il bordo d'entrata cede
      const surging = this.pitch < tabAt(D, 'th', 0) - 25 * DEG && this.q < -0.25;
      if (surging && bSym < 0.15 && this.kF < 0.05) this.surgeT += dt; else this.surgeT = Math.max(0, this.surgeT - dt);
      if (this.surgeT > 0.25) { this.surgeT = 0; if (this.rand() < D.surgeCol * (this.incidents > 1 ? 1.3 : 1)) this.collapseFrontal(0.04); }
      if (this.colTF > 0.03 && aL < thA + 2 * DEG && aR < thA + 2 * DEG) this.collapseFrontal(thF - aC);
      else if (this.colTL > 0.05) this.collapseSide('L', thA - aL);
      else if (this.colTR > 0.05) this.collapseSide('R', thA - aR);
    }
    this.updateCollapse('L', dt); this.updateCollapse('R', dt); this.updateFrontal(dt);

    // ---------------------------------------------------------------- coefficienti
    let CLatt = Math.min(D.CLmax, D.a * (alpha - D.alpha0) + dCL);
    CLatt = Math.max(CLatt, -0.4);
    const agl = this.agl ?? 50;
    const hb = (Math.max(0, agl) + w.lines) / w.span;
    const ge = (16 * hb * hb) / (1 + 16 * hb * hb);
    const CDatt = D.CD0 + D.Ki * ge * CLatt * CLatt + dCD + (alpha > alphaS ? (alpha - alphaS) * 0.8 : 0);
    const ac = clamp(alpha, -0.3, Math.PI / 2);
    const CLsep = 0.9 * Math.sin(2 * ac), CDsep = 0.15 + 1.1 * Math.sin(ac) ** 2;
    let CL = (1 - this.sepK) * CLatt + this.sepK * CLsep;
    let CD = (1 - this.sepK) * CDatt + this.sepK * CDsep;
    const lossA = 0.5 * (this.kL + this.kR) * 0.8;
    const Seff = D.S * (1 - lossA - 0.18 * this.ears);
    CL *= 1 - 0.8 * this.kF;
    CD += 0.05 * (this.kL + this.kR) + 0.25 * this.kF + 0.11 * this.ears + (this.cravL || this.cravR ? 0.03 : 0);
    if (this.spin) { CL *= 0.45; CD += 0.35; }
    if (this.reserve === 2) { CL *= 0.15; CD = 0.3; }

    // ---------------------------------------------------------------- forze
    const qd = 0.5 * rho * Vs * Vs;
    const vpx = [(vf * efw[0] + vu * eup[0]) / Vs, (vf * efw[1] + vu * eup[1]) / Vs, (vf * efw[2] + vu * eup[2]) / Vs];
    const lif = [(-vu * efw[0] + vf * eup[0]) / Vs, (-vu * efw[1] + vf * eup[1]) / Vs, (-vu * efw[2] + vf * eup[2]) / Vs];
    const side = -0.5 * rho * Math.abs(vl) * vl * 3.0;
    const Fw = [0, 0, 0];
    for (let i = 0; i < 3; i++) Fw[i] = qd * Seff * (CL * lif[i] - CD * vpx[i]) + side * lat[i];
    const vpn = Math.hypot(Vp[0], Vp[1], Vp[2]);
    const Fp = [-0.5 * rho * vpn * Vp[0] * D.SCdp, -0.5 * rho * vpn * Vp[1] * D.SCdp, -0.5 * rho * vpn * Vp[2] * D.SCdp];
    const F = [Fw[0] + Fp[0], Fw[1] + Fp[1], Fw[2] + Fp[2]];
    if (this.reserve === 2) {
      // emergenza aperta: grande resistenza rotonda (~5.5 m/s di discesa)
      const rn = Math.hypot(R[0], R[1], R[2]);
      for (let i = 0; i < 3; i++) F[i] += -0.5 * rho * rn * R[i] * 50;
    }
    // smorzamento delle oscillazioni lunghe di velocita' (massa d'aria apparente e flessibilita' della vela)
    // (agisce sullo scarto da una media lenta: smorza l'oscillazione senza spostare l'equilibrio)
    this.Vref = this.Vref === undefined ? Vs : damp(this.Vref, Vs, 4, dt);
    if (this.sepK < 0.5 && !this.spin && this.reserve === 0) {
      const kd = D.kd * D.m * (Vs - this.Vref) * (1 - this.sepK * 2);
      for (let i = 0; i < 3; i++) F[i] -= kd * vpx[i];
    } else this.Vref = Vs;
    this.n = Math.hypot(F[0], F[1], F[2]) / (D.m * G);
    F[2] -= D.m * G;
    this.vx += (F[0] / D.m) * dt;
    this.vy += (F[1] / D.m) * dt;
    this.vz += (F[2] / D.m) * dt;

    // ---------------------------------------------------------------- beccheggio (pendolo)
    const rw = [D.hw * eup[0], D.hw * eup[1], D.hw * eup[2]];
    const rp = [-D.hp * eup[0], -D.hp * eup[1], -D.hp * eup[2]];
    const tw = cross(rw, Fw), tp = cross(rp, Fp);
    const nu = cross(efw, eup);
    // i freni smorzano il beccheggio: e' cosi' che si ferma un'abbattuta
    let M = dot(tw, nu) + dot(tp, nu) - D.Cq * this.q * (1 + 3 * bSym * (1 - this.sepK));
    if (this.spin) M += (0.25 - this.pitch) * 2500;
    if (this.reserve === 2) M += -this.pitch * 3000 - this.q * 2000;
    this.q += (M / D.I) * dt;
    this.q = clamp(this.q, -4, 4);
    this.pitch = clamp(this.pitch + this.q * dt, -1.5, 1.6);

    // ---------------------------------------------------------------- rollio e virata
    let phiCmd;
    if (this.reserve === 2) phiCmd = 0.08 * Math.sin(this.t * 0.9);
    else if (this.spin) phiCmd = this.spin * 0.12 + 0.1 * Math.sin(this.t * 3.1);
    else if (this.sep) phiCmd = 0.12 * Math.sin(this.t * 1.7);
    else {
      const ad = Math.abs(bDiff);
      // spirale: virata tenuta stretta a lungo, l'inclinazione continua a crescere
      if (ad > 0.5 && Math.abs(this.phi) > 28 * DEG) this.extraBank = clamp(this.extraBank + Math.sign(bDiff) * dt * 0.45 * (ad - 0.5) / 0.5, -0.65, 0.65);
      else {
        const locked = D.spiralLock > 0 && this.n > 2.0 && Math.abs(this.phi) > 50 * DEG && Math.sign(this.extraBank) === Math.sign(this.phi)
          && !(Math.sign(bDiff) === -Math.sign(this.phi) && ad > 0.15);
        this.extraBank = damp(this.extraBank, 0, locked ? 12 : 1.2, dt);
      }
      phiCmd = Math.sign(bDiff) * w.bankMax * DEG * Math.pow(ad, 1.15) * (1 - 0.6 * this.ears) + this.ws * D.wsBank * DEG
        + (this.kR - this.kL) * D.colBank * DEG + this.extraBank;
      if (D.spiralLock > 0 && Math.abs(this.extraBank) > 0.05 && this.n > 2.0) phiCmd = Math.sign(this.phi) * Math.max(Math.abs(phiCmd), D.spiralLock * Math.abs(this.phi));
    }
    let rollAcc = D.rollW * D.rollW * (phiCmd - this.phi) - 2 * D.rollZ * D.rollW * this.p;
    if (this.wTipL !== undefined && !this.sep && !this.spin) rollAcc += clamp((this.wTipL - this.wTipR) * 0.35, -1.5, 1.5);
    this.p += rollAcc * dt;
    this.phi = clamp(this.phi + this.p * dt, -1.45, 1.45);

    const Rh = Math.hypot(R[0], R[1]);
    if (this.spin) this.yawRate = damp(this.yawRate, this.spin * D.spinRate, 0.5, dt);
    else if (this.reserve === 2) this.yawRate = damp(this.yawRate, 0.15, 2, dt);
    else {
      const chi = Math.atan2(R[0], R[1]);
      const wv = Rh > 2 ? 3.5 * wrapPi(chi - this.psi) : 0;
      this.yawRate = wv + w.flatYaw * bDiff + D.colYaw * (this.kR - this.kL);
    }
    this.psi = wrapPi(this.psi + this.yawRate * dt);

    // ---------------------------------------------------------------- movimento
    const ox = this.x, oy = this.y;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.z += this.vz * dt;
    this.t += dt;
    this.sink = -this.vz;
    this.histTimer -= dt;
    if (this.histTimer <= 0) {
      this.histTimer = 0.25;
      this.hist.push(this.snapshot());
      if (this.hist.length > 360) this.hist.shift();
    }
    this.stats.dist += Math.hypot(this.x - ox, this.y - oy);
    this.stats.maxZ = Math.max(this.stats.maxZ, this.z);
    this.stats.minZ = Math.min(this.stats.minZ, this.z);
    this.stats.maxG = Math.max(this.stats.maxG, this.n);
    this.vario = damp(this.vario, this.vz, 0.6, dt);
    this.stats.maxVario = Math.max(this.stats.maxVario, this.vario);
    this.stats.minVario = Math.min(this.stats.minVario, this.vario);
    this.trackTimer += dt;
    if (this.trackTimer >= 1) {
      this.trackTimer = 0;
      this.track.push({ x: this.x, y: this.y, z: this.z, t: this.t, vz: this.vario, m: this.modeCode() });
    }
    this.cloudTimer = (this.cloudTimer || 0) - dt;
    if (this.cloudTimer <= 0) { this.cloudTimer = 0.25; this.inCloud = this.atmo.cloudDensity ? this.atmo.cloudDensity(this.x, this.y, this.z + 4) : 0; }
    this.stats.maxClimb = Math.max(this.stats.maxClimb || 0, this.vario);
    this.updateMode(bSym, bDiff);

    // ---------------------------------------------------------------- collisioni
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

  // ------------------------------------------------ chiusure
  collapseSide(s, depth) {
    const D = this.wing.dyn;
    const big = this.wing.id === 'enc' ? 1.1 : 0.9;
    const k = clamp((0.3 + depth * 4) * big * (this.incidents > 1 ? 1.15 : 1), 0.22, 0.75);
    this['k' + s + 't'] = k; this['ph' + s] = 'fold';
    this['colT' + s] = 0;
    this.openMul = 0.75 + 0.6 * this.rand();
    if (D.cravP > 0 && k > 0.55 && this.rand() < D.cravP) { this['crav' + s] = true; this.pumps[s].count = 0; }
    const sg = s === 'L' ? -1 : 1;
    this.p += sg * 0.7 * k;
    this.openEv['col' + s] = this.event('chiusura', sg, { k });
    this.emit('collapse', { side: sg, k, cravat: this['crav' + s] });
  }

  collapseFrontal(depth) {
    const k = clamp(0.5 + depth * 5, 0.4, 1);
    this.kFt = k; this.phF = 'fold'; this.colTF = 0;
    this.openMul = 0.75 + 0.6 * this.rand();
    this.openEv.front = this.event('frontale', 0, { k });
    this.emit('frontal', k);
  }

  updateCollapse(s, dt) {
    const D = this.wing.dyn;
    const key = 'k' + s, ph = 'ph' + s;
    if (!this[ph]) return;
    if (this[ph] === 'fold') {
      this[key] = damp(this[key], this[key + 't'], 0.1, dt);
      if (this[key] > 0.92 * this[key + 't']) { this[ph] = 'hold'; this['hold' + s] = D.hold * this.openMul; }
      return;
    }
    const pump = this.pumping(s);
    if (this[ph] === 'hold') {
      // la parte chiusa resta piegata un attimo prima di riaprirsi (meno se si pompa)
      this['hold' + s] -= dt * (pump ? 2.5 : 1);
      if (this['hold' + s] <= 0) this[ph] = 'open';
      return;
    }
    const tau = D.tauOpen * this.openMul * (pump ? 0.4 : 1);
    this[key] -= (this[key] / tau) * dt + 0.02 * dt;
    if (this['crav' + s]) {
      if (this.pumps[s].count >= 2 && pump) { this['crav' + s] = false; this.emit('cravatOpen', s); }
      else this[key] = Math.max(this[key], 0.2);
    }
    if (this[key] <= 0.02) {
      this[key] = 0; this[ph] = '';
      this.closeEv('col' + s);
      this.emit('reopen', s === 'L' ? -1 : 1);
    }
  }

  updateFrontal(dt) {
    const D = this.wing.dyn;
    if (!this.phF) return;
    if (this.phF === 'fold') {
      this.kF = damp(this.kF, this.kFt, 0.08, dt);
      if (this.kF > 0.92 * this.kFt) this.phF = 'open';
      return;
    }
    const bSym = (this.input.bL + this.input.bR) / 2;
    const helped = bSym > 0.12 && bSym < 0.55;
    this.kF -= (this.kF / (D.tauFront * this.openMul * (helped ? 0.6 : 1))) * dt + 0.03 * dt;
    if (this.kF <= 0.03) {
      this.kF = 0; this.phF = '';
      this.closeEv('front');
      this.emit('reopen', 0);
      // a volte la frontale si riapre prima da un lato: resta una chiusura asimmetrica
      if (this.incidents > 0 && this.rand() < D.frontToAsym) this.collapseSide(this.rand() < 0.5 ? 'L' : 'R', 0.02);
    }
  }

  closeEv(key) {
    const e = this.openEv[key];
    if (!e) return;
    e.dur = this.t - e.t;
    e.dz = this.z - e.z;
    e.dpsi = wrapPi(this.psi - e.psi);
    e.ended = true;
    delete this.openEv[key];
  }

  // stato sintetico della vela per strumenti e istruttore
  updateMode(bSym, bDiff) {
    let m = 'normale';
    if (this.reserve) m = 'emergenza';
    else if (this.spin) m = 'vite';
    else if (this.sep) m = this.deepT > 2.5 ? 'paracadutale' : 'stallo';
    else if (this.kF > 0.05) m = 'frontale';
    else if (this.kL > 0.05 || this.kR > 0.05) m = (this.cravL || this.cravR) ? 'cravatta' : 'chiusura';
    else if (Math.abs(this.phi) > 55 * DEG || (this.sink > 6 && Math.abs(this.phi) > 35 * DEG)) m = 'spirale';
    else if (this.ears > 0.3) m = 'orecchie';
    else if (this.alpha > this.alphaS - 3 * DEG && bSym > 0.4) m = 'prestallo';
    this.mode = m;
    void bDiff;
  }

  modeCode() {
    return { normale: 0, prestallo: 1, orecchie: 2, spirale: 3, chiusura: 4, cravatta: 5, frontale: 6, stallo: 7, paracadutale: 8, vite: 9, emergenza: 10 }[this.mode] || 0;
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
    for (const k of Object.keys(this.openEv)) this.closeEv(k);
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
      verdict = this.reserve === 2 ? 'Ammaraggio sotto l\'emergenza' : 'Ammaraggio'; grade = 'bad';
    } else if (this.reserve === 2 && vzImpact < 7) {
      verdict = 'Atterraggio sotto l\'emergenza: rotolata e tanta fortuna'; grade = 'warn';
    } else if (vzImpact > 4.5 || vg > 15 || (slope > 32 && vzImpact > 2.5)) {
      verdict = this.mode === 'normale' || this.mode === 'prestallo' ? 'Impatto duro' : `Impatto duro (vela in ${this.mode})`; grade = 'bad';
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
      nearestD, dTarget, slope, cls, time: this.t, info, events: this.events.slice(),
    };
    this.track.push({ x: this.x, y: this.y, z: this.z, t: this.t, vz: this.vario, m: this.modeCode() });
    this.emit('landed', this.result);
  }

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
