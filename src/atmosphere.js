// Atmosfera: vento a 3 quote con profilo vicino al suolo, brezza di mare, termiche e cumuli,
// ascendenza dinamica sui pendi al vento, discendenza e turbolenza di sottovento.
import { DEG, clamp, smoothstep } from './util.js';
import { ThermalField } from './thermals.js';

export class Atmosphere {
  constructor(terrain, day) {
    this.terrain = terrain;
    this.day = day;
    this.field = new ThermalField(terrain, day);
    this.ta = this.field.ta;
    this.sun = [0, 0, 1];
    this.sunElev = 45;
    this.doy = 120;
    this.acc = 0;
    this.diagTimer = 0;
    this.diag = day.diag();
    this.field.diag = this.diag;
    this.br = { k: 0, max: 0 };
    this.tmp = { u: 0, v: 0 };
  }

  // sun: direzione del sole in coordinate locali (x est, y nord, z su)
  setTime(minutes, sun, sunElev, doy, dryness) {
    this.day.minutes = minutes;
    this.day.sunElev = sunElev;
    this.sun = sun;
    this.sunElev = sunElev;
    this.doy = doy;
    this.field.dryness = dryness;
  }

  refreshDiag() {
    this.diag = this.day.diag(this.day.minutes, this.sunElev);
    this.field.diag = this.diag;
    this.br = this.day.breeze(this.day.minutes, this.doy);
    this.field.breeze = this.br;
  }

  stepField(h) {
    this.diagTimer -= h;
    if (this.diagTimer <= 0) { this.refreshDiag(); this.diagTimer = 8; }
    this.field.update(h, this.sun, (x, y) => this.field.shadeAt(x, y, this.sun));
  }

  update(dt) {
    this.acc += dt;
    let n = 0;
    while (this.acc >= 0.5 && n < 8) { this.acc -= 0.5; this.stepField(0.5); n++; }
  }

  // fa evolvere l'atmosfera per qualche decina di minuti prima del volo (cielo gia' formato)
  prewarm(minutesNow, sunAt, span = 30) {
    this.field.thermals = [];
    this.field.clouds = [];
    for (const s of this.field.sources) { s.active = null; s.E = Math.random() * 0.8; }
    const step = 5;
    for (let s = -span * 60; s <= 0; s += step) {
      const m = minutesNow + s / 60;
      const p = sunAt(m);
      this.setTime(m, p.sun, p.elev, this.doy, this.field.dryness);
      if (s === -span * 60) this.refreshDiag();
      this.stepField(step);
    }
    this.refreshDiag();
  }

  breezeAt(x, y, agl, out) {
    out.u = 0; out.v = 0; out.w = 0;
    const k = this.br.k;
    if (k < 0.02 || !this.ta.inside(x, y)) return out;
    const ta = this.ta;
    const sd = ta.sample(ta.sd, x, y);
    const L = 1500 + 4500 * k;
    const hf = (sd < 0 ? smoothstep(-6000, -300, sd) : 1 - smoothstep(0.3 * L, L, sd));
    const D = 250 + 450 * k;
    let vf;
    if (agl < 0.6 * D) vf = 1;
    else if (agl < D) vf = 1 - (agl - 0.6 * D) / (0.4 * D);
    else if (agl < 2.2 * D) vf = -0.25 * Math.sin((Math.PI * (agl - D)) / (1.2 * D));
    else vf = 0;
    // lo strato marino e' basso: sui rilievi alti la brezza arriva indebolita (diventa vento di pendio)
    const zAbs = this.terrain.height(x, y) + agl;
    const sp = this.br.max * hf * vf * (1 - 0.7 * smoothstep(350, 1000, zAbs));
    out.u = sp * ta.sample(ta.cx, x, y);
    out.v = sp * ta.sample(ta.cy, x, y);
    // convergenza sul fronte di brezza
    if (agl < 1000) out.w = 0.9 * k * Math.exp(-(((sd - L) / 450) ** 2));
    return out;
  }

  // vento orizzontale medio (senza raffiche) -> out.u, out.v (m/s, verso cui va l'aria)
  windAt(x, y, z, out) {
    const day = this.day;
    const hg = this.terrain.height(x, y);
    const sea = hg < 0.05;
    const agl = Math.max(z - Math.max(hg, 0), 0.5);
    const z0 = sea ? 0.0005 : 0.25;
    const f = Math.min(1.6, Math.log(agl / z0 + 1) / Math.log(10 / z0 + 1));
    const ws = day.surfaceWind(), wf = day.freeWind(z);
    const b = smoothstep(120, 450, agl);
    out.u = ws[0] * f * (1 - b) + wf[0] * b;
    out.v = ws[1] * f * (1 - b) + wf[1] * b;
    const br = this.breezeAt(x, y, agl, this.tmp);
    out.u += br.u; out.v += br.v;
    out.front = br.w;
    out.agl = agl;
    return out;
  }

  // ascendenza dinamica (pendii al vento) e discendenza di sottovento
  dynamic(x, y, z, wind) {
    const ta = this.ta;
    if (!ta.inside(x, y)) return { w: 0, lee: 0 };
    const gx = ta.sample(ta.gx, x, y), gy = ta.sample(ta.gy, x, y);
    const hs = Math.max(ta.sample(ta.hs, x, y), 0);
    const a = Math.max(z - hs, 0);
    // vento a ~80 m dal suolo
    const low = this.windAt(x, y, hs + 80, { u: 0, v: 0 });
    const dot = low.u * gx + low.v * gy;
    const U = Math.hypot(low.u, low.v);
    let w = dot > 0 ? 0.55 * dot * Math.exp(-a / 170) : 0.7 * dot * Math.exp(-a / 260);
    w = clamp(w, -3.5, 4);
    const lee = U > 1 ? clamp(-dot / (0.22 * U), 0, 1) * Math.exp(-a / 320) : 0;
    void wind;
    return { w, lee, U };
  }

  vertical(x, y, z) {
    const d = this.diag;
    let w = this.field.vertical(x, y, z);
    if (z < d.zi && d.wstar > 0.3) w -= 0.12 * d.wstar * (1 - smoothstep(d.zi - 150, d.zi, z));
    return w;
  }

  airAt(x, y, z, t, out) {
    this.windAt(x, y, z, out);
    const dyn = this.dynamic(x, y, z, out);
    const suck = { v: 0 };
    let w = this.field.vertical(x, y, z, suck);
    const d = this.diag;
    if (z < d.zi && d.wstar > 0.3) w -= 0.12 * d.wstar * (1 - smoothstep(d.zi - 150, d.zi, z));
    w += dyn.w + out.front;
    // turbolenza: sottovento + meccanica vicino al suolo
    const U = Math.hypot(out.u, out.v);
    const A = 0.2 * (dyn.U || U) * dyn.lee + 0.05 * U * Math.exp(-out.agl / 80);
    if (A > 0.01) {
      const n1 = Math.sin(t * 1.7 + x * 0.013) * 0.55 + Math.sin(t * 3.1 + y * 0.021 + 1.3) * 0.3 + Math.sin(t * 5.3 + (x + y) * 0.03) * 0.15;
      const n2 = Math.sin(t * 2.3 - y * 0.017 + 0.7) * 0.6 + Math.sin(t * 4.1 + x * 0.025) * 0.4;
      w += A * n1;
      out.u += A * 0.8 * n2;
      out.v += A * 0.8 * n1;
    }
    out.w = w;
    out.suck = suck.v;
    out.lee = dyn.lee;
    return out;
  }

  cloudDensity(x, y, z) { return this.field.cloudDensity(x, y, z); }

  surfaceWind(x, y) {
    const o = { u: 0, v: 0 };
    this.windAt(x, y, Math.max(this.terrain.height(x, y), 0) + 6, o);
    return o;
  }
}

export function sunLocal(sunDirThree) {
  return [sunDirThree.x, -sunDirThree.z, sunDirThree.y];
}

export { DEG };
