// Scuola manovre: registra le dimostrazioni volandole col motore di volo vero, in aria calma, sopra il mare
// davanti a Letojanni (come nei corsi SIV, che si fanno sull'acqua). Puro calcolo: niente DOM, si prova anche in node.
import { Flight } from './flight.js';
import { WINGS, tabAt } from './wings.js';
import { DEG, wrapPi } from './util.js';

export const SCHOOL_SPOT = { x: 1500, y: -500, z: 1250, heading: 20 };
export const REC_HZ = 60;

// aria ferma: nelle manovre conta solo quello che fa il pilota
export const calmAtmo = {
  turbScale: 0, field: { clouds: [] }, diag: {},
  airAt(x, y, z, t, o) { o.u = 0; o.v = 0; o.w = 0; o.turb = 0; o.suck = 0; o.rotor = 0; o.wakeKind = 0; return o; },
  vertical: () => 0, gustTip: () => 0, cloudDensity: () => 0,
};

const EV_IT = { chiusura: 'chiusura', frontale: 'frontale', stallo: 'stallo', vite: 'vite', paracadutale: 'stallo paracadutale', stalloB: 'stallo in B', emergenza: 'emergenza' };
// eventi previsti da ogni lezione (non contano come errori)
const EXPECT = {
  spirale: [], wingover: [], orecchie: [], stalloB: ['stalloB'], chiusura: ['chiusura'], frontale: ['frontale'],
  stallo: ['stallo'], paracadutale: ['stalloB', 'paracadutale'], vite: ['vite'], cravatta: ['chiusura'],
};

export const FIELDS = ['t', 'x', 'y', 'z', 'psi', 'phi', 'pitch', 'slip', 'kL', 'kR', 'kF', 'ears', 'sepK', 'kB', 'spin', 'reserve', 'reserveT',
  'V', 'vz', 'n', 'unload', 'bL', 'bR', 'bar', 'ws', 'aL', 'aR', 'bB', 'earsOn', 'cravL', 'cravR', 'mode'];

function hash(s) { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 100003; return h; }

// stato da registrare in un fotogramma
export function frameOf(f, inp) {
  return {
    t: f.t, x: f.x, y: f.y, z: f.z, psi: f.psi, phi: f.phi, pitch: f.pitch, slip: f.slip || 0,
    kL: f.kL, kR: f.kR, kF: f.kF, ears: f.ears, sepK: f.sepK, kB: f.kB, spin: f.spin, reserve: f.reserve, reserveT: f.reserveT,
    V: f.V, vz: f.vz, n: f.n, unload: f.unload || 0,
    bL: inp.bL || 0, bR: inp.bR || 0, bar: inp.bar || 0, ws: inp.ws || 0, aL: inp.aL || 0, aR: inp.aR || 0, bB: inp.bB || 0,
    earsOn: f.earsOn ? 1 : 0, cravL: f.cravL ? 1 : 0, cravR: f.cravR ? 1 : 0, mode: f.mode,
  };
}

// contesto del pilota della dimostrazione: fasi e frasi registrate col loro istante
function pilotContext(rec, f) {
  const S = {
    v: {}, phaseNow: '', z0: f.z, psi0: f.psi, maxTurnV: 0,
    // la fase decisa nell'ultimo richiamo del fotogramma vince (niente sfarfallii)
    phase(label) { S.pending = label; },
    commit() {
      if (!S.pending || S.pending === S.phaseNow) return;
      if (rec.phases.length && f.t - rec.phases[rec.phases.length - 1].t < 0.35) rec.phases[rec.phases.length - 1].label = S.pending;
      else rec.phases.push({ t: f.t, label: S.pending });
      S.phaseNow = S.pending;
    },
    say(key, text, cue = '') {
      if (S.said[key]) return;
      S.said[key] = true;
      const txt = typeof text === 'function' ? text() : text;
      if (txt) rec.says.push({ t: f.t, key, text: txt, cue });
    },
    maxTurn: () => S.maxTurnV,
    said: {},
  };
  return S;
}

export function makeFlight(env, lesson, variant) {
  const wing = WINGS[(variant && variant.wing) || lesson.wing];
  const f = new Flight(env.terrain, calmAtmo, env.sites, null);
  f.incidents = 1;
  f.seed = 4242 + hash(lesson.id + (variant ? variant.id : ''));
  const sp = env.spot || SCHOOL_SPOT;
  f.reset(wing, { x: sp.x, y: sp.y, h: sp.z }, sp.heading);
  f.x = sp.x; f.y = sp.y; f.z = sp.z;
  return f;
}

// il decollo della dimostrazione: qualche secondo di volo dal decollo scelto, poi si salta alla zona sul mare
export const TAKEOFF_DUR = 9;
function takeoffFrames(env, wing) {
  const to = env.takeoff;
  const f = new Flight(env.terrain, calmAtmo, env.sites, null);
  f.incidents = 0;
  f.reset(wing, to, env.heading ?? to.heading);
  const out = [];
  const inp = { bL: 0.08, bR: 0.08, bar: 0, ws: 0 };
  for (let i = 0; i <= TAKEOFF_DUR * 120 && f.state === 'flying'; i++) {
    if (i % 2 === 0) out.push(frameOf(f, inp));
    f.step(1 / 120, inp);
  }
  return out;
}

// vola la dimostrazione (o una variante) e restituisce la registrazione
export function simulate(lesson, variant, env) {
  const rec = simulateManeuver(lesson, variant, env);
  if (!env.takeoff) { rec.cut = 0; return rec; }
  // davanti: il decollo; poi un salto (trasferimento e salita in termica) fino alla zona delle manovre
  const pre = takeoffFrames(env, WINGS[rec.wing]);
  const T = pre.length ? pre[pre.length - 1].t + 1 / REC_HZ : 0;
  const sh = (a) => a.forEach((x) => { x.t += T; });
  sh(rec.frames); sh(rec.phases); sh(rec.says); sh(rec.marks); sh(rec.events);
  rec.frames = pre.concat(rec.frames);
  rec.phases.unshift({ t: 0, label: 'decollo' });
  rec.says.unshift({ t: 0, key: 'to', text: `Decollo da ${env.takeoff.name}. Si va verso il mare davanti a Letojanni: le manovre si provano solo sopra l'acqua, con quota e spazio.`, cue: '' },
    { t: T, key: 'cut', text: 'Dopo il trasferimento e un paio di termiche, siamo sopra la zona, a milleduecento metri.', cue: '' });
  rec.cut = T;
  rec.dur += T;
  return rec;
}

function simulateManeuver(lesson, variant, env) {
  const f = makeFlight(env, lesson, variant);
  const rec = { lesson: lesson.id, variant: variant ? variant.id : '', wing: f.wing.id, frames: [], phases: [], says: [], marks: [], dur: lesson.dur };
  const S = pilotContext(rec, f);
  const mark = (type) => (d) => rec.marks.push({ t: f.t, type, side: typeof d === 'number' ? d : d && d.side ? d.side : 0, why: d && d.why });
  ['collapse', 'frontal', 'reopen', 'stall', 'stallExit', 'spin', 'spinExit', 'cravatOpen', 'bstall', 'bstallExit', 'deepstall', 'ears'].forEach((e) => f.on(e, mark(e)));
  const opt = (variant && variant.opt) || {};
  const steps = Math.round(lesson.dur * 120);
  let inp = { bL: 0, bR: 0, bar: 0, ws: 0 };
  for (let i = 0; i <= steps && f.state === 'flying'; i++) {
    if (i % 2 === 0) {
      const c = lesson.pilot(f, f.t, S, opt);
      S.commit();
      inp = { bL: c.bL || 0, bR: c.bR || 0, bar: c.bar || 0, ws: c.ws || 0, aL: c.aL || 0, aR: c.aR || 0, bB: c.bB || 0, ears: c.ears, crav: c.crav };
      rec.frames.push(frameOf(f, inp));
    }
    f.step(1 / 120, inp);
    S.maxTurnV = Math.max(S.maxTurnV, Math.abs(wrapPi(f.psi - S.psi0)));
  }
  rec.frames.push(frameOf(f, inp));
  rec.events = f.events.map((e) => ({ t: e.t, type: e.type, side: e.side, k: e.k, why: e.why }));
  rec.result = f.result;
  rec.stats = recStats(rec, lesson);
  return rec;
}

// numeri della manovra (per le frasi, la valutazione e lo spartito)
export function recStats(rec, lesson) {
  const F = rec.frames;
  const w = WINGS[rec.wing];
  const t0 = tabAt(w.dyn, 'th', 0);
  let maxSink = 0, maxG = 0, minG = 9, maxBank = 0, minPitch = 99, maxPitch = -99, earsT = 0, bstT = 0, stallT = 0, spinT = 0, maxTurn = 0;
  const dt = 1 / REC_HZ;
  for (const fr of F) {
    maxSink = Math.max(maxSink, -fr.vz);
    maxG = Math.max(maxG, fr.n); minG = Math.min(minG, fr.n);
    maxBank = Math.max(maxBank, Math.abs(fr.phi) / DEG);
    minPitch = Math.min(minPitch, (fr.pitch - t0) / DEG);
    maxPitch = Math.max(maxPitch, (fr.pitch - t0) / DEG);
    if (fr.ears > 0.6) earsT += dt;
    if (fr.kB > 0.6) bstT += dt;
    if (fr.sepK > 0.6 && !fr.kB) stallT += dt;
    if (fr.spin) spinT += dt;
    maxTurn = Math.max(maxTurn, Math.abs(wrapPi(fr.psi - F[0].psi)) / DEG);
  }
  const ev = [];
  for (const e of rec.events || []) ev.push(e.type);
  for (const mk of rec.marks || []) if (mk.type === 'cravatOpen') ev.push('cravatta liberata');
  const exp = EXPECT[lesson.id] || [];
  const bad = [...new Set((rec.events || []).filter((e) => !exp.includes(e.type) && EV_IT[e.type]).map((e) => EV_IT[e.type] + (e.why === 'scarico' ? ' (ala esterna scarica)' : '')))];
  const last = F[F.length - 1] || {};
  return {
    maxSink, maxG, minG, maxBank, minPitch, maxPitch, earsT, bstT, stallT, spinT, maxTurn, ev, bad,
    zLost: F.length ? F[0].z - last.z : 0, endOk: last.mode !== 'paracadutale' && last.mode !== 'stallo' && !last.spin,
  };
}

// stato interpolato al tempo t (riproduzione)
export function sampleRec(rec, t, out = {}) {
  const F = rec.frames;
  if (!F.length) return out;
  const i = Math.max(0, Math.min(F.length - 2, Math.floor(t * REC_HZ)));
  const a = F[i], b = F[i + 1] || a;
  const u = Math.max(0, Math.min(1, t * REC_HZ - i));
  for (const k of FIELDS) {
    const va = a[k], vb = b[k];
    if (typeof va !== 'number') { out[k] = u < 0.5 ? va : vb; continue; }
    if (k === 'psi') out[k] = va + wrapPi(vb - va) * u;
    else if (k === 'spin' || k === 'reserve' || k === 'earsOn' || k === 'cravL' || k === 'cravR') out[k] = u < 0.5 ? va : vb;
    else out[k] = va + (vb - va) * u;
  }
  return out;
}
