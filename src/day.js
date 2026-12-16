// La giornata: parametri continui (come da emagramma) e diagnostica derivata.
// Il tipo di cielo non e' una categoria: nasce da plafond, base e spessore delle nubi calcolati qui.
import { clamp, smoothstep, lerp, DEG } from './util.js';

export const DRY = 0.98;      // adiabatica secca (°C / 100 m)
export const MOIST = 0.6;     // adiabatica satura (°C / 100 m)
export const DEW = 0.2;       // rugiada della bolla (°C / 100 m)
export const PARCEL_EXCESS = 1.5;

// adiabatica satura: ~0,6 °C/100 m nell'aria tiepida, piu' ripida al freddo in quota
export function moistLapse(T) {
  return clamp(0.58 + 0.0075 * (20 - T), 0.45, 0.92);
}

export const DEFAULT_DAY = {
  tmax: 22, amp: 9, td: 10, t1500: 8, lapse: 0.75, lapseUp: 0.62,
  invBase: 1900, invThick: 200, invDT: 3,
  w0dir: 90, w0kmh: 5, w1dir: 270, w1kmh: 10, w2dir: 270, w2kmh: 20,
  veilAm: 0, veilPm: 0.1, tsea: 17, breeze: 1,
  dTd: 0.2, dT1500: 0,
};

export const PRESETS = {
  blu: { label: 'Blu stabile', p: { tmax: 21, amp: 9, td: 2, t1500: 10, lapse: 0.62, lapseUp: 0.55, invBase: 1300, invThick: 250, invDT: 4, w0kmh: 4, w1kmh: 8, w2kmh: 15, veilAm: 0, veilPm: 0, dTd: 0, dT1500: 0.1 } },
  piatti: { label: 'Cumuli piatti', p: { tmax: 22, amp: 9, td: 12, t1500: 8.5, lapse: 0.74, lapseUp: 0.6, invBase: 1800, invThick: 250, invDT: 4, w0kmh: 5, w1kmh: 10, w2kmh: 18, veilAm: 0, veilPm: 0.05, dTd: 0.1, dT1500: 0 } },
  buona: { label: 'Bella termica', p: { tmax: 24, amp: 11, td: 8, t1500: 7, lapse: 0.82, lapseUp: 0.62, invBase: 2600, invThick: 200, invDT: 2.5, w0kmh: 6, w1kmh: 10, w2kmh: 18, veilAm: 0, veilPm: 0.05, dTd: 0.1, dT1500: -0.1 } },
  sovra: { label: 'Sovrasviluppo', p: { tmax: 26, amp: 10, td: 14, t1500: 9, lapse: 0.88, lapseUp: 0.78, invBase: 4200, invThick: 150, invDT: 0.5, w0kmh: 5, w1kmh: 8, w2kmh: 12, veilAm: 0, veilPm: 0.15, dTd: 0.4, dT1500: -0.3 } },
  velata: { label: 'Velata', p: { tmax: 20, amp: 6, td: 9, t1500: 8, lapse: 0.72, lapseUp: 0.6, invBase: 2000, invThick: 200, invDT: 2, w0kmh: 6, w1kmh: 12, w2kmh: 25, veilAm: 0.35, veilPm: 0.8, dTd: 0.2, dT1500: 0 } },
  ventosa: { label: 'Ventosa', p: { tmax: 21, amp: 7, td: 6, t1500: 8, lapse: 0.75, lapseUp: 0.62, invBase: 2200, invThick: 200, invDT: 2, w0dir: 300, w0kmh: 18, w1dir: 300, w1kmh: 30, w2dir: 290, w2kmh: 45, veilAm: 0, veilPm: 0.1, dTd: 0, dT1500: 0 } },
};

// temperatura del mare tipica a Letojanni per giorno dell'anno
export function seaTempFor(doy) {
  return 19.5 - 5 * Math.cos((2 * Math.PI * (doy - 45)) / 365);
}

export function windVec(dirFrom, kmh) {
  const a = (dirFrom + 180) * DEG, U = kmh / 3.6;
  return [U * Math.sin(a), U * Math.cos(a)];
}

export class Day {
  constructor(params) {
    this.p = { ...DEFAULT_DAY, ...(params || {}) };
    this.minutes = 750;
    this.sunElev = 45;
    this.cache = null;
  }

  set(params) { Object.assign(this.p, params); this.cache = null; }

  // ora decimale -> fattori orari
  hour() { return this.minutes / 60; }

  // temperatura dell'aria al suolo (livello del mare) nel corso del giorno
  surfaceT(minutes = this.minutes) {
    const p = this.p, h = minutes / 60;
    const veil = this.veilAt(minutes);
    const tmax = p.tmax - 3.5 * veil;
    const tmin = tmax - p.amp * (1 - 0.4 * veil);
    let f;
    if (h < 6.5) f = 0;
    else if (h < 14.5) f = 0.5 - 0.5 * Math.cos(Math.PI * (h - 6.5) / 8);
    else f = 1 - 0.45 * smoothstep(14.5, 21, h);
    return tmin + (tmax - tmin) * f;
  }

  tdAt(minutes = this.minutes) { return this.p.td + this.p.dTd * (minutes / 60 - 12); }
  t1500At(minutes = this.minutes) { return this.p.t1500 + this.p.dT1500 * (minutes / 60 - 12); }
  veilAt(minutes = this.minutes) {
    const h = minutes / 60;
    return clamp(lerp(this.p.veilAm, this.p.veilPm, smoothstep(9, 17, h)), 0, 1);
  }

  // curva di stato: temperatura dell'ambiente alla quota z (m s.l.m.)
  envT(z, minutes = this.minutes) {
    const p = this.p;
    const top = p.invBase + p.invThick;
    const f = (zz) => p.invDT * clamp((zz - p.invBase) / Math.max(10, p.invThick), 0, 1);
    const g = (zz) => p.lapse * Math.min(zz, top) + (p.lapseUp ?? p.lapse) * Math.max(0, zz - top);
    return this.t1500At(minutes) - (g(z) - g(1500)) / 100 + f(z) - f(1500);
  }

  // risale la bolla da quota z0 con temperatura T0 e rugiada Td0 (al livello del mare equivalente)
  parcel(T0sl, Td0sl, z0 = 0, minutes = this.minutes) {
    const lcl = Math.max(0, ((T0sl - Td0sl) / (DRY - DEW)) * 100);
    let z = z0, top = null, cloudTop = null;
    const ST = 20, N = 650, arr = new Float32Array(N + 2);
    let Tc = T0sl;
    for (let i = 0; i <= N + 1; i++) {
      arr[i] = Tc;
      const zz = i * ST;
      Tc -= (zz < lcl ? DRY : moistLapse(Tc)) * ST / 100;
    }
    const Tp = (zz) => { const f = clamp(zz / ST, 0, N - 0.001), i = f | 0; return arr[i] + (arr[i + 1] - arr[i]) * (f - i); };
    const startEx = Tp(z0) - this.envT(z0, minutes);
    if (startEx <= 0) return { lcl, top: z0, cloudTop: null, startEx, cu: false, depth: 0, Tp };
    const step = 20;
    let prevEx = startEx;
    for (z = z0 + step; z < 13000; z += step) {
      const ex = Tp(z) - this.envT(z, minutes);
      if (ex <= 0) {
        const zc = z - step * (ex / (ex - prevEx));
        if (zc <= lcl) { top = zc; break; }
        cloudTop = zc; top = lcl; break;
      }
      prevEx = ex;
    }
    if (top === null) { top = lcl; cloudTop = 13000; }
    const cu = cloudTop !== null && cloudTop > lcl + 30;
    return { lcl, top: cu ? lcl : top, dryTop: cu ? lcl : top, cloudTop: cu ? cloudTop : null, startEx, cu, depth: cu ? cloudTop - lcl : 0, Tp };
  }

  // diagnostica della giornata in un istante
  diag(minutes = this.minutes, sunElev = this.sunElev) {
    const Ts = this.surfaceT(minutes);
    const Td = Math.min(this.tdAt(minutes), Ts);
    const T0 = Ts + PARCEL_EXCESS;
    const pc = this.parcel(T0, Td, 0, minutes);
    const veil = this.veilAt(minutes);
    const sunF = Math.pow(Math.max(0, Math.sin(sunElev * DEG)), 1.25) * (1 - 0.75 * veil);
    // flusso di calore sensibile di riferimento (K m/s) e velocita' convettiva w*
    const flux = 0.3 * sunF;
    const zi = pc.top;
    const wstar = zi > 50 ? Math.cbrt(0.034 * flux * zi) : 0;
    // allargamento dei cumuli: base vicina all'inversione e aria umida sotto
    const nearInv = pc.cu ? 1 - smoothstep(0, 500, this.p.invBase - pc.lcl) : 0;
    const spread = pc.cu ? clamp(nearInv * smoothstep(0.5, 3.5, this.p.invDT) * (0.6 + 0.4 * smoothstep(400, 0, pc.depth)), 0, 1) : 0;
    let sky;
    if (zi < 150 || wstar < 0.4) sky = 'stabile, termica assente o debolissima';
    else if (!pc.cu) sky = 'termiche blu, senza cumuli';
    else if (pc.depth < 350) sky = spread > 0.5 ? 'cumuli piatti che si allargano' : 'cumuli piatti';
    else if (pc.depth < 1500) sky = spread > 0.5 ? 'cumuli che si allargano e coprono' : 'cumuli';
    else if (pc.depth < 3500) sky = 'cumuli sviluppati (congestus)';
    else sky = 'sovrasviluppo: rischio temporale';
    return { minutes, Ts, Td, T0, lcl: pc.lcl, zi, cu: pc.cu, cloudTop: pc.cloudTop, depth: pc.depth, wstar, flux, veil, spread, sky, startEx: pc.startEx, Tp: pc.Tp };
  }

  // vento sinottico libero alla quota z (m s.l.m.) -> [u, v] m/s
  freeWind(z) {
    const p = this.p;
    const w0 = windVec(p.w0dir, p.w0kmh * 1.45), w1 = windVec(p.w1dir, p.w1kmh), w2 = windVec(p.w2dir, p.w2kmh);
    if (z <= 1000) { const t = clamp(z / 1000, 0, 1); return [lerp(w0[0], w1[0], t), lerp(w0[1], w1[1], t)]; }
    const t = clamp((z - 1000) / 1500, 0, 1);
    return [lerp(w1[0], w2[0], t), lerp(w1[1], w2[1], t)];
  }

  surfaceWind() { return windVec(this.p.w0dir, this.p.w0kmh); }

  // intensita' della brezza di mare (0..1) e velocita' massima (m/s)
  breeze(minutes = this.minutes, doy = 120) {
    if (!this.p.breeze) return { k: 0, max: 0 };
    const Ts = this.surfaceT(minutes);
    const dT = Ts - (this.p.tsea ?? seaTempFor(doy));
    const h = minutes / 60;
    let k = smoothstep(1.5, 8, dT) * smoothstep(9, 12, h) * (1 - smoothstep(17.5, 20, h));
    // vento sinottico al suolo da terra (ovest) la contrasta
    const [u0] = this.surfaceWind();
    k *= clamp(1 - Math.max(0, u0) / 6, 0.15, 1);
    return { k, max: 1.5 + 3.0 * k, dT };
  }

  // previsione oraria (per la finestra della giornata)
  forecast(sunElevFn, fromH = 8, toH = 18) {
    const out = [];
    for (let h = fromH; h <= toH; h += 0.5) {
      const m = h * 60;
      const d = this.diag(m, sunElevFn(m));
      out.push({ h, ...d, br: this.breeze(m).max * this.breeze(m).k });
    }
    return out;
  }
}

// giudizio sintetico di volabilita'
export function flyability(d, day, breezeKmh) {
  const notes = [];
  const w1 = day.p.w1kmh, w0 = day.p.w0kmh;
  let score = 0;
  if (d.wstar > 0.4) score += clamp((d.wstar - 0.4) / 2, 0, 1) * 2;
  if (d.zi > 600) score += clamp((d.zi - 600) / 1200, 0, 1);
  if (w1 > 25 || w0 > 20) { notes.push('vento forte in quota: termiche spezzate, attenzione al sottovento'); score -= 1.5; }
  else if (w1 > 18) notes.push('vento sostenuto in quota');
  if (d.depth > 3500) { notes.push('sviluppo verticale: rischio temporale e risucchio'); score -= 2; }
  else if (d.depth > 1500) notes.push('cumuli alti: occhio al risucchio sotto la base');
  if (d.spread > 0.5) notes.push('i cumuli tendono a coprire il sole');
  if (d.veil > 0.5) notes.push('velature: riscaldamento ridotto');
  if (breezeKmh > 16) notes.push(`brezza forte in atterraggio (${Math.round(breezeKmh)} km/h)`);
  const t = d.wstar * 1.15;
  const term = d.zi < 150 || d.wstar < 0.4 ? 'nessuna termica sfruttabile' : t < 1 ? 'termica debole' : t < 2 ? 'termica moderata' : t < 3 ? 'termica buona' : 'termica forte';
  let verdict = score > 2 ? 'giornata buona' : score > 1 ? 'giornata volabile' : score > 0 ? 'volabile, ma povera' : 'poco volabile';
  if (score < -0.5) verdict = 'sconsigliata';
  return { verdict, term, climb: t, notes };
}
