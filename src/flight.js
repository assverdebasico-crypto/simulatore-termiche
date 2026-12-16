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
    // manovre (tappa 3½): bretelle A, stallo in B, energia del rollio, scarico dell'ala esterna
    this.aL = 0; this.aR = 0; this.aTL = 0; this.aTR = 0;
    this.bB = 0; this.bst = false; this.bstT = 0; this.bstRel = 0; this.kB = 0;
    this.deepLock = false;
    this.Vroll = V; this.unload = 0; this.unloadSide = 0; this.bankT = 0;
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
    const bLraw = input.bL || 0, bRraw = input.bR || 0;
    this.pump('L', bLraw); this.pump('R', bRraw);
    this.bRateL = damp(this.bRateL, (bLraw - this.bPrevL) / dt, 0.12, dt);
    this.bRateR = damp(this.bRateR, (bRraw - this.bPrevR) / dt, 0.12, dt);
    this.bPrevL = bLraw; this.bPrevR = bRraw;
    // sul lato chiuso il freno non ha pressione e conta poco
    const effL = clamp(1 - 1.3 * this.kL, 0.12, 1), effR = clamp(1 - 1.3 * this.kR, 0.12, 1);
    const bL = this.reserve === 2 ? 0 : bLraw * effL, bR = this.reserve === 2 ? 0 : bRraw * effR;
    const bSym = (bL + bR) / 2, bDiff = bR - bL;
    const bar = this.reserve ? 0 : input.bar || 0;
    const barEff = bar * (1 - clamp(bSym * 3, 0, 1));
    const c = clamp(bSym - barEff, -1, 1);
    this.ws = damp(this.ws, input.ws || 0, 0.35, dt);
    // bretelle A e B tirate (0..1) e orecchie comandate da un copione (scuola manovre)
    const aLr = this.reserve ? 0 : input.aL || 0, aRr = this.reserve ? 0 : input.aR || 0;
    const bBr = this.reserve ? 0 : input.bB || 0;
    this.aL = aLr; this.aR = aRr; this.bB = bBr;
    if (input.ears !== undefined && !!input.ears !== this.earsOn && !this.reserve) this.toggleEars();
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
    // con le orecchie dentro la parte di vela che vola lavora piu' carica: lo stallo arriva prima
    const alphaS = D.alpha0 + (D.CLmax - dCL) / D.a - this.ears * 4 * DEG;
    this.alpha = alpha; this.alphaS = alphaS; this.V = Vs;
    // derapata: in spirale l'aria arriva anche di lato (dal basso); la vela si orienta col vento relativo
    this.slip = clamp(Math.atan2(vl, Math.max(2, vf)), -1.1, 1.1);

    // ---------------------------------------------------------------- stallo in B
    // Tirando le bretelle B il profilo si spezza lungo la fila B: il flusso si stacca, la vela resta sopra
    // la testa, ferma in avanti, e si scende a 7-8 m/s. Si esce rilasciando le B insieme e senza esitare:
    // la vela riparte con una piccola abbattuta. Rilasciate piano, la vela resta in stallo paracadutale.
    if (!this.bst) {
      if (bBr > 0.55 && !this.spin && !this.sep && this.reserve === 0) {
        this.bstT += dt;
        if (this.bstT > 0.3) {
          this.bst = true; this.bstT = 0; this.bstRel = 0;
          this.kL = this.kR = this.kF = 0; this.phL = this.phR = this.phF = '';
          this.openEv.bst = this.event('stalloB');
          this.emit('bstall');
        }
      } else this.bstT = Math.max(0, this.bstT - dt);
    } else {
      if (bBr < 0.5) this.bstRel += dt; else this.bstRel = 0;
      if (bBr < 0.15) {
        const slow = this.bstRel > D.bstSlow;
        this.bst = false; this.closeEv('bst');
        if (slow) {
          // rilascio lento: la vela non riprende velocita' e resta paracadutale
          this.sep = true; this.sepK = Math.max(this.sepK, 0.85); this.deepLock = true; this.recT = 0;
          this.deepT = 3; this.deepSaid = true;
          this.openEv.stall = this.event('paracadutale');
          this.emit('deepstall', { lock: true });
        } else {
          this.grace = 1.4;
          this.q -= 0.08 * D.surge;
          this.emit('bstallExit');
        }
      }
    }
    this.kB = damp(this.kB, this.bst ? 1 : 0, this.bst ? 0.45 : D.bstOpen, dt);

    // ---------------------------------------------------------------- stallo e recupero
    if (this.bst || this.kB > 0.4 || this.kF > 0.2) {
      this.stallT = 0;
    } else if (!this.sep && !this.spin && this.reserve < 2) {
      if (this.grace > 0) { this.grace -= dt; this.stallT = 0; }
      else if (alpha > alphaS) this.stallT += dt;
      else this.stallT = Math.max(0, this.stallT - 2 * dt);
      if (this.stallT > D.sepT) {
        this.sep = true; this.stallT = 0; this.recT = 0; this.deepT = 0; this.deepSaid = false;
        this.openEv.stall = this.event('stallo');
        this.emit('stall');
      }
    } else if (this.sep) {
      // uscita asimmetrica dallo stallo: la meta' rilasciata riparte, l'altra resta in stallo e la vela entra in vite
      if (!this.deepLock && inc > 0 && Math.abs(bLraw - bRraw) > 0.45 && Math.min(bLraw, bRraw) < 0.35 && this.sepK > 0.6) {
        this.asymT = (this.asymT || 0) + dt;
        if (this.asymT > 0.35) {
          this.asymT = 0; this.sep = false; this.closeEv('stall');
          this.spin = bLraw > bRraw ? -1 : 1; this.spinExitT = 0;
          this.openEv.spin = this.event('vite', this.spin);
          this.emit('spin', this.spin);
        }
      } else this.asymT = 0;
    }
    if (this.sep) {
      // stallo paracadutale "bloccato" (dopo un rilascio lento delle B): non basta alzare le mani,
      // serve l'acceleratore per ridare velocita' alla vela
      const out = this.deepLock ? barEff > 0.3 && bSym < 0.15 : c < 0.22;
      if (out) {
        this.recT += dt; if (!this.deepLock) this.deepT = 0;
        if (this.recT > D.recover * (this.deepLock ? 1.6 : 1)) {
          this.sep = false; this.grace = 1.6; this.recT = 0; this.deepLock = false; this.deepT = 0;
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
    if (inc > 0 && !this.spin && !this.sep && !this.bst && this.reserve === 0) {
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

    // ---------------------------------------------------------------- chiusure indotte con le bretelle A (scuola SIV)
    const calm = !this.sep && !this.spin && !this.bst && this.reserve === 0 && Vs > 4;
    this.aTL = calm && aLr > 0.35 ? this.aTL + dt : 0;
    this.aTR = calm && aRr > 0.35 ? this.aTR + dt : 0;
    if (calm) {
      if (aLr > 0.35 && aRr > 0.35 && !this.phF && this.aTL > 0.04 && this.aTR > 0.04) {
        this.collapseFrontal(0, 0.35 + 0.55 * Math.min(aLr, aRr));
      } else if (this.aTL > 0.14 && aRr < 0.2 && !this.phL && !this.phF) {
        this.collapseSide('L', 0, 0.25 + 0.5 * aLr);
      } else if (this.aTR > 0.14 && aLr < 0.2 && !this.phR && !this.phF) {
        this.collapseSide('R', 0, 0.25 + 0.5 * aRr);
      }
    }

    // ---------------------------------------------------------------- scarico dell'ala esterna
    // A forte inclinazione con poco carico (fine del pendolo di un wingover, uscita brusca da una virata
    // stretta) l'ala che sta in alto perde pressione: senza un po' di freno esterno si chiude.
    {
      const aphi = Math.abs(this.phi);
      const un = Math.min(1.2, smooth(68 * DEG, 96 * DEG, aphi) * smooth(1.6, 0.95, this.n) * (1 + 0.4 * smooth(0.9, 0.4, this.n)))
        * (this.sep || this.spin || this.bst ? 0 : 1);
      const outerB = this.phi > 0 ? bL : bR;
      this.unloadSide = this.phi > 0 ? -1 : 1;
      this.unload = un * (1 - smooth(0.08, 0.42, outerB));
    }

    // ---------------------------------------------------------------- chiusure (dalle condizioni e dagli errori)
    if (inc > 0 && !this.sep && !this.spin && !this.bst && this.reserve === 0 && Vs > 4) {
      const half = w.span * 0.42, zc = this.z + w.lines * 0.9;
      const xL = this.x - r[0] * half, yL = this.y - r[1] * half, xR = this.x + r[0] * half, yR = this.y + r[1] * half;
      const wC = this.atmo.vertical(this.x, this.y, zc) + this.atmo.gustTip(this.x, this.y, this.z, this.t);
      const wL = this.atmo.vertical(xL, yL, zc) + this.atmo.gustTip(xL, yL, this.z, this.t);
      const wR = this.atmo.vertical(xR, yR, zc) + this.atmo.gustTip(xR, yR, this.z, this.t);
      this.wTipL = wL; this.wTipR = wR; this.wTipC = wC;
      // il rollio veloce scarica l'ala che sale (meno di quanto direbbe la rotazione rigida: l'arco della vela e il pendolo la attenuano)
      const rollA = clamp(0.15 * this.p * half / Vs, -4 * DEG, 4 * DEG);
      const brakeA = (b) => (tabAt(D, 'thR', clamp(b - barEff, -1, 1)) - thR) * 0.5;
      // vortici piu' piccoli della vela (non risolti dal campo di vento): rumore proporzionale alla turbolenza
      const ou = (n) => n + (-n / 0.25) * dt + Math.sqrt(2 * dt / 0.25) * (this.rand() * 2 - 1) * 1.73;
      this.nL = ou(this.nL); this.nR = ou(this.nR); this.nC = ou(this.nC);
      // ai bordi delle termiche la differenza di salita tra le due semiali porta con se' vortici piccoli
      const sub = 0.4 * (air.turb || 0) + 0.35 * Math.abs(wL - wR) * (this.atmo.turbScale ?? 1);
      // pilotaggio attivo: un po' di pressione sui freni tiene la vela in tensione
      const press = 3 * DEG * smooth(0.05, 0.25, bSym) * (1 - smooth(0.5, 0.7, bSym));
      const aC = alpha + sub * 0.6 * this.nC / Vs + press;
      const unA = this.unload * D.unloadDeg * DEG;
      const aL = aC + (wL - wC) / Vs - rollA + brakeA(bL) + sub * this.nL / Vs - (this.unloadSide < 0 ? unA : 0);
      const aR = aC + (wR - wC) / Vs + rollA + brakeA(bR) + sub * this.nR / Vs - (this.unloadSide > 0 ? unA : 0);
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
    const sK = Math.max(this.sepK, this.kB);
    let CL = (1 - sK) * CLatt + sK * CLsep;
    let CD = (1 - sK) * CDatt + sK * CDsep;
    const lossA = 0.5 * (this.kL + this.kR) * 0.8;
    const Seff = D.S * (1 - lossA - 0.18 * this.ears - 0.22 * this.kB);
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
    if (this.kB > 0.01) {
      // stallo in B: la vela spezzata fa da paracadute (resistenza grande, appena un po' di portanza)
      const rn = Math.max(0.5, Math.hypot(R[0], R[1], R[2]));
      const qB = 0.5 * rho * rn * rn * D.SCb;
      const kb = this.kB;
      for (let i = 0; i < 3; i++) Fw[i] = (1 - kb) * Fw[i] + kb * (-qB * R[i] / rn + 0.22 * qB * lif[i] + side * lat[i]);
    }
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
    if (this.sepK < 0.5 && this.kB < 0.5 && !this.spin && this.reserve === 0) {
      const kd = D.kd * D.m * (Vs - this.Vref) * (1 - this.sepK * 2);
      for (let i = 0; i < 3; i++) F[i] -= kd * vpx[i];
    } else this.Vref = Vs;
    // tensione dei cordini modulata dal pendolo laterale: quando il pilota oscilla rispetto alla gravita'
    // apparente della virata, in cima all'oscillazione la vela si scarica (la traiettoria cade) e in fondo
    // si carica (la traiettoria risale). E' lo scambio di energia che fa "respirare" un wingover.
    {
      const nA = Math.hypot(F[0], F[1], F[2]) / (D.m * G);
      // la traiettoria (e con lei la gravita' apparente) segue l'inclinazione dei cordini con un ritardo
      this.phiApp = damp(this.phiApp ?? this.phi, this.phi, D.appTau, dt);
      let dn = 0;
      if (!this.sep && !this.spin && this.kB < 0.3 && this.reserve === 0) {
        const th = this.phi - this.phiApp, thd = this.p - th / D.appTau;
        dn = clamp(nA * (Math.cos(th) - 1) + D.swingL * thd * thd / G, -0.95 * nA, 1.6);
      }
      this.swingN = dn;
      for (let i = 0; i < 3; i++) F[i] += D.m * G * dn * eup[i];
    }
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
    // stallo in B: la vela resta quieta sopra la testa, appena indietro
    if (this.kB > 0.05) M += this.kB * (-(this.pitch - (tabAt(D, 'th', 0) + 0.12)) * 2600 - this.q * 1600);
    if (this.reserve === 2) M += -this.pitch * 3000 - this.q * 2000;
    this.q += (M / D.I) * dt;
    this.q = clamp(this.q, -4, 4);
    this.pitch = clamp(this.pitch + this.q * dt, -1.5, 1.6);

    // ---------------------------------------------------------------- rollio e virata
    // Il rollio e' il pendolo laterale del pilota sotto la vela. L'inclinazione di regime dipende dai freni e
    // dal peso; la velocita' in eccesso rispetto a quella su cui il pendolo si era assestato (dopo una
    // picchiata, all'inversione di una virata) e' energia che entra nel pendolo e lo porta piu' in alto:
    // e' cosi' che si costruisce un wingover - anche oltre i 90 gradi - e che la spirale "ingaggia".
    // Senza energia (in alto, lenti) il pendolo ricade.
    this.Vroll = damp(this.Vroll ?? Vs, Vs, D.rollTau, dt);
    const en = clamp(Vs / Math.max(3, this.Vroll), 0.7, D.rollEnMax) ** 2;
    let phiCmd;
    if (this.reserve === 2) phiCmd = 0.08 * Math.sin(this.t * 0.9);
    else if (this.spin) phiCmd = this.spin * 0.12 + 0.1 * Math.sin(this.t * 3.1);
    else if (this.sep) phiCmd = 0.12 * Math.sin(this.t * 1.7);
    else if (this.kB > 0.5) phiCmd = 0.05 * Math.sin(this.t * 1.3) + this.ws * 2 * DEG;
    else {
      const ad = Math.abs(bDiff);
      // spirale: virata stretta tenuta (freno interno e peso dentro), l'inclinazione continua a crescere fino a
      // un valore che dipende da quanto si spinge; il freno esterno la modera. Le vele sportive restano in
      // spirale anche lasciando i comandi (spirale stabile): bisogna contrastare con l'esterno.
      const drive = ad + 0.12 * Math.max(0, this.ws * Math.sign(bDiff));
      const tgt = Math.abs(this.phi) > 28 * DEG ? Math.sign(bDiff) * 0.65 * clamp((drive - D.spiralIn) / 0.25, 0, 1) : 0;
      const locked = D.spiralLock > 0 && this.n > 2.0 && Math.abs(this.phi) > 50 * DEG && Math.sign(this.extraBank) === Math.sign(this.phi)
        && !(Math.sign(bDiff) === -Math.sign(this.phi) && ad > 0.15);
      if (locked && Math.abs(tgt) < Math.abs(this.extraBank)) this.extraBank = damp(this.extraBank, 0, 12, dt);
      else this.extraBank = damp(this.extraBank, tgt, Math.abs(tgt) > Math.abs(this.extraBank) ? D.spiralTau : D.spiralOut, dt);
      phiCmd = (Math.sign(bDiff) * w.bankMax * DEG * Math.pow(ad, 1.15) * (1 - 0.6 * this.ears) + this.ws * D.wsBank * DEG) * en
        + (this.kR - this.kL) * D.colBank * DEG + this.extraBank;
      if (D.spiralLock > 0 && Math.abs(this.extraBank) > 0.05 && this.n > 2.0) phiCmd = Math.sign(this.phi) * Math.max(Math.abs(phiCmd), D.spiralLock * Math.abs(this.phi));
    }
    let rollAcc = D.rollW * D.rollW * (phiCmd - this.phi) - 2 * D.rollZ * D.rollW * this.p;
    // oltre la verticale, senza carico, il pilota ricade sotto la vela per gravita'
    const aph = Math.abs(this.phi);
    if (aph > 75 * DEG && !this.sep && !this.spin) rollAcc -= Math.sign(this.phi) * (G / w.lines) * Math.sin(aph) * clamp(1.2 - this.n, 0, 1) * smooth(75 * DEG, 100 * DEG, aph) * 1.5;
    if (this.wTipL !== undefined && !this.sep && !this.spin) rollAcc += clamp((this.wTipL - this.wTipR) * 0.35, -1.5, 1.5);
    this.p += rollAcc * dt;
    this.phi = clamp(this.phi + this.p * dt, -2.1, 2.1);
    if (Math.abs(this.phi) >= 2.1) this.p = 0;
    this.bankT = Math.abs(this.phi) > 55 * DEG ? this.bankT + dt : Math.max(0, this.bankT - 2 * dt);
    this.stats.maxBank = Math.max(this.stats.maxBank || 0, Math.abs(this.phi));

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
  // kForce: chiusura indotta tirando la bretella A (dimensione decisa da quanto si tira)
  collapseSide(s, depth, kForce = 0) {
    const D = this.wing.dyn;
    const big = this.wing.id === 'enc' ? 1.1 : 0.9;
    const sg = s === 'L' ? -1 : 1;
    const k = kForce > 0 ? clamp(kForce, 0.2, 0.78) : clamp((0.3 + depth * 4) * big * (this.incidents > 1 ? 1.15 : 1), 0.22, 0.75);
    const why = kForce > 0 ? 'indotta' : this.unload > 0.25 && this.unloadSide === sg ? 'scarico' : '';
    this['k' + s + 't'] = k; this['ph' + s] = 'fold';
    this['colT' + s] = 0;
    this.openMul = kForce > 0 ? 1 : 0.75 + 0.6 * this.rand();
    const forced = kForce > 0 && this.input && this.input.crav;
    if (forced || (D.cravP > 0 && k > 0.55 && this.rand() < D.cravP)) { this['crav' + s] = true; this.pumps[s].count = 0; }
    this.p += sg * 0.7 * k;
    this.openEv['col' + s] = this.event('chiusura', sg, { k, why });
    this.emit('collapse', { side: sg, k, cravat: this['crav' + s], why });
  }

  collapseFrontal(depth, kForce = 0) {
    const k = kForce > 0 ? clamp(kForce, 0.35, 1) : clamp(0.5 + depth * 5, 0.4, 1);
    this.kFt = k; this.phF = 'fold'; this.colTF = 0;
    this.openMul = kForce > 0 ? 1 : 0.75 + 0.6 * this.rand();
    this.openEv.front = this.event('frontale', 0, { k, why: kForce > 0 ? 'indotta' : '' });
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
    // finche' la bretella A e' tenuta giu' la chiusura non si riapre
    if ((s === 'L' ? this.aL : this.aR) > 0.3) {
      this[ph] = 'hold'; this['hold' + s] = Math.max(this['hold' + s] || 0, 0.25);
      this[key] = damp(this[key], this[key + 't'], 0.2, dt);
      return;
    }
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
    if (this.aL > 0.3 && this.aR > 0.3) { this.kF = damp(this.kF, this.kFt, 0.2, dt); return; }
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
    else if (this.bst || this.kB > 0.3) m = 'stalloB';
    else if (this.bankT > 2.5 || (this.sink > 7 && Math.abs(this.phi) > 40 * DEG && this.bankT > 0.8)) m = 'spirale';
    else if (this.ears > 0.3) m = 'orecchie';
    else if (this.alpha > this.alphaS - 3 * DEG && bSym > 0.4) m = 'prestallo';
    this.mode = m;
    void bDiff;
  }

  modeCode() {
    return { normale: 0, prestallo: 1, orecchie: 2, spirale: 3, chiusura: 4, cravatta: 5, frontale: 6, stallo: 7, paracadutale: 8, vite: 9, emergenza: 10, stalloB: 11 }[this.mode] || 0;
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
