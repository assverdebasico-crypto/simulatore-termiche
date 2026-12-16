// Termiche: sorgenti legate a terreno e superficie, bolle/colonne con ciclo di vita, cumuli associati.
import { clamp, smoothstep, DEG } from './util.js';
import { LC } from './terrain.js';
import { DRY } from './day.js';

const STEP = 90; // griglia di analisi (m)

// efficienza termica della superficie (quanto calore sensibile cede al sole)
const EFF = {
  [LC.SEA]: 0, [LC.BEACH]: 0.6, [LC.TOWN]: 0.9, [LC.CROP]: 0.62, [LC.GRASS]: 0.75, [LC.SCRUB]: 0.7,
  [LC.WOOD]: 0.42, [LC.ROCK]: 1.0, [LC.GRAVEL]: 0.88, [LC.ROAD]: 0.95, [LC.RAIL]: 0.9, [LC.PITCH]: 0.8,
};
const VEG = new Set([LC.CROP, LC.GRASS, LC.SCRUB]);

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function blur(src, nx, ny, sigma) {
  const r = Math.ceil(sigma * 2.5), k = [];
  let s = 0;
  for (let i = -r; i <= r; i++) { const w = Math.exp(-(i * i) / (2 * sigma * sigma)); k.push(w); s += w; }
  for (let i = 0; i < k.length; i++) k[i] /= s;
  const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let a = 0;
    for (let q = -r; q <= r; q++) a += src[j * nx + clamp(i + q, 0, nx - 1)] * k[q + r];
    tmp[j * nx + i] = a;
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let a = 0;
    for (let q = -r; q <= r; q++) a += tmp[clamp(j + q, 0, ny - 1) * nx + i] * k[q + r];
    out[j * nx + i] = a;
  }
  return out;
}

// distanza (m) con metrica chamfer da un insieme di celle
function chamfer(mask, nx, ny) {
  const INF = 1e9, d = new Float32Array(nx * ny);
  for (let i = 0; i < d.length; i++) d[i] = mask[i] ? 0 : INF;
  const a = STEP, b = STEP * 1.4142;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i;
    if (i > 0) d[k] = Math.min(d[k], d[k - 1] + a);
    if (j > 0) d[k] = Math.min(d[k], d[k - nx] + a);
    if (i > 0 && j > 0) d[k] = Math.min(d[k], d[k - nx - 1] + b);
    if (i < nx - 1 && j > 0) d[k] = Math.min(d[k], d[k - nx + 1] + b);
  }
  for (let j = ny - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) {
    const k = j * nx + i;
    if (i < nx - 1) d[k] = Math.min(d[k], d[k + 1] + a);
    if (j < ny - 1) d[k] = Math.min(d[k], d[k + nx] + a);
    if (i < nx - 1 && j < ny - 1) d[k] = Math.min(d[k], d[k + nx + 1] + b);
    if (i > 0 && j < ny - 1) d[k] = Math.min(d[k], d[k + nx - 1] + b);
  }
  return d;
}

export class TerrainAnalysis {
  constructor(terrain) {
    const n = terrain.near;
    this.x0 = n.x0; this.y0 = n.y0;
    this.nx = Math.floor((n.x1 - n.x0) / STEP) + 1;
    this.ny = Math.floor((n.y1 - n.y0) / STEP) + 1;
    const N = this.nx * this.ny;
    this.h = new Float32Array(N);
    this.cls = new Uint8Array(N);
    for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) {
      const x = this.x0 + i * STEP, y = this.y0 + j * STEP;
      // media su 3x3 punti del grid a 30 m
      let s = 0;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) s += n.height(x + a * 30, y + b * 30);
      this.h[j * this.nx + i] = s / 9;
      this.cls[j * this.nx + i] = terrain.landClass(x, y);
    }
    this.hs = blur(this.h, this.nx, this.ny, 2.0);         // terreno liscio per la dinamica
    this.hs1 = blur(this.h, this.nx, this.ny, 1.0);
    // pendenze lisce
    this.gx = new Float32Array(N); this.gy = new Float32Array(N);
    this.nrm = new Float32Array(N * 3);
    this.lap = new Float32Array(N);
    for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) {
      const k = j * this.nx + i;
      const at = (arr, ii, jj) => arr[clamp(jj, 0, this.ny - 1) * this.nx + clamp(ii, 0, this.nx - 1)];
      this.gx[k] = (at(this.hs, i + 1, j) - at(this.hs, i - 1, j)) / (2 * STEP);
      this.gy[k] = (at(this.hs, i, j + 1) - at(this.hs, i, j - 1)) / (2 * STEP);
      const hx = (at(this.h, i + 1, j) - at(this.h, i - 1, j)) / (2 * STEP);
      const hy = (at(this.h, i, j + 1) - at(this.h, i, j - 1)) / (2 * STEP);
      const l = Math.hypot(hx, hy, 1);
      this.nrm[k * 3] = -hx / l; this.nrm[k * 3 + 1] = -hy / l; this.nrm[k * 3 + 2] = 1 / l; // locale x est, y nord, z su
      this.lap[k] = (at(this.hs1, i + 1, j) + at(this.hs1, i - 1, j) + at(this.hs1, i, j + 1) + at(this.hs1, i, j - 1) - 4 * at(this.hs1, i, j)) / (STEP * STEP);
    }
    // costa: distanza con segno (positiva a terra) e direzione verso terra
    const sea = new Uint8Array(N), land = new Uint8Array(N);
    for (let k = 0; k < N; k++) { sea[k] = this.cls[k] === LC.SEA || this.h[k] < 0.05 ? 1 : 0; land[k] = 1 - sea[k]; }
    const dLand = chamfer(land, this.nx, this.ny), dSea = chamfer(sea, this.nx, this.ny);
    this.sd = new Float32Array(N);
    for (let k = 0; k < N; k++) this.sd[k] = sea[k] ? -dLand[k] : dSea[k];
    const sds = blur(this.sd, this.nx, this.ny, 3.0);
    this.cx = new Float32Array(N); this.cy = new Float32Array(N);
    for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) {
      const k = j * this.nx + i;
      const at = (ii, jj) => sds[clamp(jj, 0, this.ny - 1) * this.nx + clamp(ii, 0, this.nx - 1)];
      let dx = at(i + 1, j) - at(i - 1, j), dy = at(i, j + 1) - at(i, j - 1);
      const l = Math.hypot(dx, dy) || 1;
      this.cx[k] = dx / l; this.cy[k] = dy / l;
    }
    this.sea = sea;
  }

  inside(x, y) {
    return x >= this.x0 && y >= this.y0 && x <= this.x0 + (this.nx - 1) * STEP && y <= this.y0 + (this.ny - 1) * STEP;
  }

  // interpolazione bilineare di un campo della griglia
  sample(arr, x, y) {
    let fx = (x - this.x0) / STEP, fy = (y - this.y0) / STEP;
    fx = clamp(fx, 0, this.nx - 1.001); fy = clamp(fy, 0, this.ny - 1.001);
    const i = fx | 0, j = fy | 0, tx = fx - i, ty = fy - j, k = j * this.nx + i, n = this.nx;
    return (arr[k] * (1 - tx) + arr[k + 1] * tx) * (1 - ty) + (arr[k + n] * (1 - tx) + arr[k + n + 1] * tx) * ty;
  }

  // ombra del terreno sulla cella (raggio verso il sole)
  shadowed(k, sx, sy, sz) {
    if (sz <= 0.01) return true;
    const i0 = k % this.nx, j0 = (k / this.nx) | 0;
    const h0 = this.h[k] + 5;
    const horiz = Math.hypot(sx, sy) || 1e-6;
    const ux = sx / horiz, uy = sy / horiz, tanE = sz / horiz;
    for (let d = STEP; d < 6000; d += STEP) {
      const i = Math.round(i0 + (ux * d) / STEP), j = Math.round(j0 + (uy * d) / STEP);
      if (i < 0 || j < 0 || i >= this.nx || j >= this.ny) return false;
      if (this.h[j * this.nx + i] > h0 + tanE * d) return true;
    }
    return false;
  }

  pickSources(max = 240, spacing = 420, seed = 7) {
    const rnd = mulberry(seed);
    const cand = [];
    for (let j = 2; j < this.ny - 2; j++) for (let i = 2; i < this.nx - 2; i++) {
      const k = j * this.nx + i;
      if (this.sea[k]) continue;
      // niente sorgenti troppo vicino al mare (aria marina stabile) o in mare
      if (this.sd[k] < 120) continue;
      let e = 0, c = 0;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { e += EFF[this.cls[k + a * this.nx + b]] ?? 0.6; c++; }
      e /= c;
      const convex = clamp(-this.lap[k] * 900, 0, 1.5);
      const slope = Math.hypot(this.gx[k], this.gy[k]);
      const score = e * (0.3 + convex) * (0.65 + 0.35 * smoothstep(0.08, 0.45, slope)) * (0.85 + 0.3 * rnd());
      cand.push({ k, i, j, score, e });
    }
    cand.sort((a, b) => b.score - a.score);
    const out = [];
    for (const c of cand) {
      if (out.length >= max) break;
      const x = this.x0 + c.i * STEP, y = this.y0 + c.j * STEP;
      if (out.some((s) => (s.x - x) ** 2 + (s.y - y) ** 2 < spacing * spacing)) continue;
      const cells = [];
      for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) {
        if (a * a + b * b > 10) continue;
        const ii = c.i + b, jj = c.j + a;
        if (ii < 0 || jj < 0 || ii >= this.nx || jj >= this.ny) continue;
        cells.push(jj * this.nx + ii);
      }
      out.push({ x, y, h: this.h[c.k], eff: c.e, cells, k: c.k, score: c.score });
    }
    return out;
  }
}

export class Thermal {
  constructor(src, t, flux, rnd) {
    this.src = src;
    this.x = src.x + (rnd() - 0.5) * 60;
    this.y = src.y + (rnd() - 0.5) * 60;
    this.z0 = src.h;
    this.born = t;
    this.cutoff = null;
    this.flux = flux;
    this.phase = rnd() * 10;
    this.rmul = 0.85 + 0.35 * rnd();
    this.cloud = null;
    this.id = Math.floor(rnd() * 1e9);
  }
}

export class ThermalField {
  constructor(terrain, day, seed = 11) {
    this.terrain = terrain;
    this.day = day;
    this.ta = new TerrainAnalysis(terrain);
    this.sources = this.ta.pickSources();
    this.rnd = mulberry(seed);
    for (const s of this.sources) { s.E = this.rnd() * 0.5; s.thr = 1; s.insol = 0; s.active = null; s.flux = 0; s.top = 0; }
    this.thermals = [];
    this.clouds = [];
    this.t = 0;
    this.insolTimer = 0;
    this.lastSun = [0, 0, 0];
    this.diag = null;
    this.windShear = 1;
    this.dryness = 0;
    this.breeze = { k: 0, max: 0 };
  }

  // insolazione media nel bacino di ogni sorgente (versore normale . sole, con ombre del terreno)
  updateInsolation(sun) {
    const [sx, sy, sz] = sun;
    const ta = this.ta;
    for (const s of this.sources) {
      let acc = 0;
      for (const k of s.cells) {
        const d = ta.nrm[k * 3] * sx + ta.nrm[k * 3 + 1] * sy + ta.nrm[k * 3 + 2] * sz;
        if (d <= 0) continue;
        if (ta.shadowed(k, sx, sy, sz)) continue;
        acc += d * (EFF[ta.cls[k]] ?? 0.6) * (VEG.has(ta.cls[k]) ? 0.8 + 0.35 * this.dryness : 1);
      }
      s.insol = acc / s.cells.length;
    }
    this.lastSun = [sx, sy, sz];
  }

  // vento medio della colonna fino alla quota z (per l'inclinazione della termica)
  meanWind(z0, z) {
    const zm = (z0 + z) / 2;
    return this.day.freeWind(zm);
  }

  columnCenter(th, z, out) {
    const rise = th.rise || 1.5;
    const dz = Math.max(0, z - th.z0);
    const w = this.meanWind(th.z0, z);
    out[0] = th.x + (w[0] * dz) / rise;
    out[1] = th.y + (w[1] * dz) / rise;
    return out;
  }

  update(dt, sun, shadeFn) {
    this.t += dt;
    const day = this.day, d = this.diag;
    if (!d) return;
    this.insolTimer -= dt;
    const moved = Math.abs(sun[0] - this.lastSun[0]) + Math.abs(sun[1] - this.lastSun[1]) + Math.abs(sun[2] - this.lastSun[2]);
    if (this.insolTimer <= 0 || moved > 0.02) { this.updateInsolation(sun); this.insolTimer = 90; }
    const w1 = day.freeWind(1000);
    const u1 = Math.hypot(w1[0], w1[1]);
    this.windShear = 1 - 0.65 * smoothstep(6, 12, u1);
    const veilF = 1 - 0.75 * d.veil;
    const sunF = smoothstep(1, 15, Math.asin(clamp(sun[2], -1, 1)) / DEG);
    // ricarica delle sorgenti e nascita delle termiche
    const br = this.breeze;
    for (const s of this.sources) {
      const shade = shadeFn ? shadeFn(s.x, s.y) : 0;
      // la brezza porta aria marina stabile vicino alla costa
      const sd = this.ta.sd[s.k];
      const marine = br.k * (1 - smoothstep(600, 1500 + 3500 * br.k, sd)) * 0.75;
      const flux = 0.34 * s.insol * veilF * sunF * (1 - 0.85 * shade) * (1 - marine);
      s.flux = flux;
      // plafond locale con piccolo bonus per i pendii molto soleggiati
      const bonus = clamp((s.insol - 0.45) * 2.2, -0.6, 1.0);
      const T0 = d.T0 + bonus;
      const exAt = T0 - DRY * s.h / 100 - day.envT(s.h);
      if (s.active) {
        s.E -= dt / s.activeDur;
        if (s.E <= 0 || exAt < 0.2) { s.active.cutoff = this.t; s.active = null; s.E = 0; }
        continue;
      }
      if (exAt < 0.25 || d.zi - s.h < 180) { s.E = Math.max(0, s.E - dt / 1200); continue; }
      s.E += (flux * dt) / (0.34 * 0.55 * 720);
      if (s.E >= s.thr) {
        const th = new Thermal(s, this.t, flux, this.rnd);
        const top = Math.min(d.zi + bonus * 60, d.zi + 120);
        th.top = top;
        th.lcl = d.lcl;
        th.cu = d.cu;
        th.cloudTop = d.cloudTop;
        th.wstar = Math.cbrt(0.034 * Math.max(flux, 0.02) * Math.max(80, top - s.h)) * this.windShear;
        th.rise = Math.max(0.9, 0.62 * th.wstar);
        s.active = th;
        s.activeDur = 360 + 420 * this.rnd();
        s.E = 1;
        s.thr = 0.75 + 0.6 * this.rnd();
        this.thermals.push(th);
      }
    }
    // termiche: aggiornamento parametri, nubi, morte
    const keep = [];
    for (const th of this.thermals) {
      // il plafond segue la giornata
      th.top = Math.max(th.z0 + 100, d.zi);
      th.lcl = d.lcl; th.cu = d.cu; th.cloudTop = d.cloudTop;
      const front = th.z0 + th.rise * (this.t - th.born);
      const base = th.cutoff === null ? th.z0 : th.z0 + th.rise * (this.t - th.cutoff);
      th.front = front; th.base = base;
      if (th.cu && !th.cloud && !th.noCloud && front >= th.lcl - 20) {
        const c = [0, 0];
        this.columnCenter(th, th.lcl, c);
        // non tutte le termiche fanno nube: servono forza e umidita'; le vicine si uniscono a una nube esistente
        const pCloud = clamp(0.25 + th.flux * 2.2 + 0.4 * d.spread + 0.25 * smoothstep(300, 1500, d.depth), 0.2, 0.95);
        const near = this.clouds.find((k) => k.fed && k.a > 0.2 && Math.hypot(k.x - c[0], k.y - c[1]) < k.R * 1.1);
        if (near) th.cloud = near;
        else if (this.rnd() < pCloud) {
          th.cloud = { x: c[0], y: c[1], base: th.lcl, born: this.t, g: 0, a: 0, R: 0, H: 0, fed: true, seed: th.id,
            Rmax: clamp(90 + 0.16 * Math.min(d.depth, 2500) + 320 * th.flux, 80, 480) * (1 + 1.5 * d.spread), depth: d.depth };
          this.clouds.push(th.cloud);
        } else th.noCloud = true;
      }
      if (th.cloud) {
        const c = th.cloud;
        c.depth = d.depth; c.base = d.lcl;
        if (th.cutoff === null || base < th.lcl) {
          const cc = [0, 0];
          this.columnCenter(th, th.lcl, cc);
          c.x += (cc[0] - c.x) * Math.min(1, dt / 20);
          c.y += (cc[1] - c.y) * Math.min(1, dt / 20);
          c.fed = true;
        } else c.fed = false;
      }
      if (base > th.top + 50) { if (th.cloud) th.cloud.fed = false; continue; }
      keep.push(th);
    }
    this.thermals = keep;
    // nubi: crescita, deriva, dissolvimento
    const kc = [];
    for (const c of this.clouds) {
      const w = day.freeWind(c.base + c.H * 0.4);
      if (!c.fed) { c.x += w[0] * dt; c.y += w[1] * dt; }
      if (c.fed) { c.g = Math.min(1, c.g + dt / 240); c.a = Math.min(1, c.a + dt / 120); c.dying = 0; }
      else {
        c.dying = (c.dying || 0) + dt;
        if (c.dying > 120) c.a -= dt / (240 + 260 * d.spread);
        c.g = Math.min(1.25, c.g + dt / (900 / (0.3 + d.spread)));
      }
      c.R = c.Rmax * (0.25 + 0.75 * c.g);
      c.H = Math.max(40, Math.min(c.depth, 3500) * Math.pow(Math.min(c.g, 1), 0.7));
      if (c.a > 0 || c.fed) kc.push(c);
    }
    this.clouds = kc;
  }

  // velocita' verticale delle termiche (e della nube) nel punto
  vertical(x, y, z, cloudSuckOut) {
    let w = 0;
    const cc = [0, 0];
    const t = this.t;
    let suck = 0;
    for (const th of this.thermals) {
      if (Math.abs(th.x - x) > 4500 || Math.abs(th.y - y) > 4500) continue;
      const lo = Math.max(th.z0, th.base), hi = th.cu ? Math.max(th.front, 0) : Math.min(th.front, th.top);
      if (z < lo - 30 || z > hi + 60) continue;
      const topZ = th.cu ? th.lcl : th.top;
      const span = Math.max(60, topZ - th.z0);
      const zr = clamp((z - th.z0) / span, 0, 1.4);
      this.columnCenter(th, Math.min(z, topZ + 200), cc);
      const r = Math.hypot(x - cc[0], y - cc[1]);
      const r2 = 0.102 * Math.cbrt(Math.min(zr, 1)) * (1 - 0.25 * Math.min(zr, 1)) * span;
      const Rc = clamp(1.0 * r2 + 25, 30, 180) * th.rmul;
      if (r > Rc * 3.4) continue;
      let shape;
      const mature = th.cloud ? clamp(th.cloud.g * 1.4, 0, 1) * th.cloud.a : 0;
      if (zr <= 1) {
        shape = 1.6 * Math.cbrt(Math.max(zr, 0.004)) * (1 - 0.88 * zr * zr);
        if (th.cu && th.cloud) {
          const s = mature * clamp(th.cloud.depth / 1400, 0.25, 1.2) * smoothstep(0.72, 1.0, zr);
          shape += 0.75 * s;
          suck = Math.max(suck, s);
        }
      } else if (th.cu && th.cloud && z < th.lcl + th.cloud.H) {
        // dentro la nube: la corrente continua (e accelera nelle nubi spesse)
        const u = (z - th.lcl) / Math.max(50, th.cloud.H);
        shape = (0.6 + 0.5 * clamp(th.cloud.depth / 1500, 0, 1)) * (1 - u) * mature + 0.1;
      } else {
        shape = 0.19 * Math.max(0, 1 - (zr - 1) * 6);
      }
      // ingresso/uscita della bolla: bordi morbidi
      const edge = smoothstep(lo - 30, lo + 40, z) * (1 - smoothstep(hi - 40, hi + 60, z));
      const age = t - th.born;
      const pulse = 0.88 + 0.12 * Math.sin(t * 0.21 + th.phase) * Math.sin(t * 0.053 + th.phase * 2);
      const W = 1.8 * th.wstar * shape * edge * pulse * smoothstep(0, 60, age);
      const q = r / Rc;
      w += W * (Math.exp(-q * q) - 0.15 * Math.exp(-((q - 2.1) ** 2) / 0.8));
      // turbolenza interna ai bordi
      if (q < 2) w += 0.22 * W * Math.sin(t * 1.9 + x * 0.05 + th.phase) * Math.sin(t * 1.3 - y * 0.04) * smoothstep(0.3, 1.2, q);
    }
    if (cloudSuckOut) cloudSuckOut.v = suck;
    return w;
  }

  // densita' della nube nel punto (0..1)
  cloudDensity(x, y, z) {
    let best = 0;
    for (const c of this.clouds) {
      if (z < c.base - 5 || z > c.base + c.H + 20) continue;
      const u = (z - c.base) / Math.max(c.H, 1);
      const R = c.R * Math.pow(Math.max(0.05, 1 - u * u), 0.5);
      const d = Math.hypot(x - c.x, y - c.y);
      if (d < R) best = Math.max(best, c.a * smoothstep(R, R * 0.6, d));
    }
    return best;
  }

  // ombra delle nubi al suolo (0..1) lungo la direzione del sole
  shadeAt(x, y, sun) {
    const [sx, sy, sz] = sun;
    if (sz < 0.05) return 1;
    let s = 0;
    const hg = Math.max(this.terrain.height(x, y), 0);
    for (const c of this.clouds) {
      const dz = c.base + c.H * 0.3 - hg;
      if (dz <= 0) continue;
      const px = x + (sx / sz) * dz, py = y + (sy / sz) * dz;
      const d = Math.hypot(px - c.x, py - c.y);
      if (d < c.R) s = Math.max(s, c.a * smoothstep(c.R, c.R * 0.55, d) * clamp(0.5 + c.H / 600, 0.5, 1));
    }
    return s;
  }
}
