// Ostacoli (edifici, boschi, abitato) e turbolenza meccanica.
// Ogni ostacolo alto H produce sottovento una bolla di ricircolo (fino a ~3H) e una scia turbolenta
// che si alza fino a ~2H e si spegne con la distanza. La lunghezza della scia dipende dalla stabilita':
// aria stabile (brezza di mare, poca convezione) = scie lunghe e "laminari"; aria convettiva = rimescolamento
// rapido. L'intensita' delle raffiche e' proporzionale al vento all'altezza dell'ostacolo.
import * as THREE from 'three';
import { clamp, smoothstep } from './util.js';
import { LC } from './terrain.js';
import { CORE } from './satellite.js';

export const OB = { NONE: 0, TREE: 1, BUILDING: 2, URBAN: 3 };

// ---------------------------------------------------------------- rumore di valore 3D (raffiche "congelate" e trasportate dal vento)
const P = new Uint8Array(512);
{
  let s = 1234567;
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
}
const fade = (t) => t * t * (3 - 2 * t);
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
  const X = xi & 255, Y = yi & 255, Z = zi & 255;
  const h = (a, b, c) => P[P[P[a] + b] + c] / 127.5 - 1;
  const X1 = (X + 1) & 255, Y1 = (Y + 1) & 255, Z1 = (Z + 1) & 255;
  const x00 = h(X, Y, Z) + (h(X1, Y, Z) - h(X, Y, Z)) * xf;
  const x10 = h(X, Y1, Z) + (h(X1, Y1, Z) - h(X, Y1, Z)) * xf;
  const x01 = h(X, Y, Z1) + (h(X1, Y, Z1) - h(X, Y, Z1)) * xf;
  const x11 = h(X, Y1, Z1) + (h(X1, Y1, Z1) - h(X, Y1, Z1)) * xf;
  const y0 = x00 + (x10 - x00) * yf, y1 = x01 + (x11 - x01) * yf;
  return y0 + (y1 - y0) * zf;
}
// due ottave, normalizzate a deviazione standard ~1
export function gust(x, y, z) {
  return (vnoise(x, y, z) + 0.5 * vnoise(x * 2.03 + 17.1, y * 2.03 - 9.3, z * 2.03 + 4.7)) * 2.41;
}

// ---------------------------------------------------------------- griglia degli ostacoli
export class ObstacleField {
  constructor(terrain) {
    this.terrain = terrain;
    const d = 5;
    this.d = d;
    this.x0 = CORE.x0; this.y0 = CORE.y0;
    this.nx = Math.ceil((CORE.x1 - CORE.x0) / d);
    this.ny = Math.ceil((CORE.y1 - CORE.y0) / d);
    this.h = new Uint8Array(this.nx * this.ny);     // altezza sul suolo (m)
    this.k = new Uint8Array(this.nx * this.ny);     // tipo
    this.buildings = 0;
    this.fillFromLandcover();
  }

  inside(x, y) {
    return x >= this.x0 && y >= this.y0 && x < this.x0 + this.nx * this.d && y < this.y0 + this.ny * this.d;
  }

  fillFromLandcover() {
    const t = this.terrain, n = t.near;
    for (let j = 0; j < this.ny; j++) {
      const y = this.y0 + (j + 0.5) * this.d;
      const lj = Math.round((y - n.y0) / n.dx);
      for (let i = 0; i < this.nx; i++) {
        const x = this.x0 + (i + 0.5) * this.d;
        const li = Math.round((x - n.x0) / n.dx);
        const c = t.landcover[lj * n.nx + li];
        const k = j * this.nx + i;
        // variazione deterministica dell'altezza delle chiome
        const r = ((i * 73856093) ^ (j * 19349663)) & 1023;
        if (c === LC.WOOD) { this.h[k] = 7 + (r % 6); this.k[k] = OB.TREE; }
        else if (c === LC.TOWN) { this.h[k] = 6; this.k[k] = OB.URBAN; }
        else { this.h[k] = 0; this.k[k] = 0; }
      }
    }
  }

  // sostituisce l'abitato "medio" con gli edifici veri
  setBuildings(list) {
    for (let k = 0; k < this.k.length; k++) if (this.k[k] === OB.URBAN) { this.k[k] = 0; this.h[k] = 0; }
    const d = this.d;
    for (const b of list) {
      const ring = b.ring;
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let q = 0; q < ring.length; q += 2) {
        x0 = Math.min(x0, ring[q]); x1 = Math.max(x1, ring[q]); y0 = Math.min(y0, ring[q + 1]); y1 = Math.max(y1, ring[q + 1]);
      }
      const i0 = Math.max(0, Math.floor((x0 - this.x0) / d)), i1 = Math.min(this.nx - 1, Math.floor((x1 - this.x0) / d));
      const j0 = Math.max(0, Math.floor((y0 - this.y0) / d)), j1 = Math.min(this.ny - 1, Math.floor((y1 - this.y0) / d));
      const H = Math.min(255, Math.round(b.h));
      let marked = 0;
      for (let j = j0; j <= j1; j++) {
        const y = this.y0 + (j + 0.5) * d;
        for (let i = i0; i <= i1; i++) {
          const x = this.x0 + (i + 0.5) * d;
          if (inRing(x, y, ring)) {
            const k = j * this.nx + i;
            if (this.k[k] !== OB.BUILDING || this.h[k] < H) { this.h[k] = H; this.k[k] = OB.BUILDING; }
            marked++;
          }
        }
      }
      if (!marked && i0 <= i1 && j0 <= j1) {
        const k = (((j0 + j1) >> 1) * this.nx) + ((i0 + i1) >> 1);
        this.h[k] = Math.max(this.h[k], H); this.k[k] = OB.BUILDING;
      }
    }
    this.buildings = list.length;
  }

  // altezza dell'ostacolo e tipo nel punto
  at(x, y, out) {
    if (this.inside(x, y)) {
      const k = Math.floor((y - this.y0) / this.d) * this.nx + Math.floor((x - this.x0) / this.d);
      out.h = this.h[k]; out.k = this.k[k];
      return out;
    }
    const c = this.terrain.landClass(x, y);
    if (c === LC.WOOD) { out.h = 9; out.k = OB.TREE; } else if (c === LC.TOWN) { out.h = 6; out.k = OB.URBAN; } else { out.h = 0; out.k = 0; }
    return out;
  }

  buildingHeight(x, y) {
    if (!this.inside(x, y)) return 0;
    const k = Math.floor((y - this.y0) / this.d) * this.nx + Math.floor((x - this.x0) / this.d);
    return this.k[k] === OB.BUILDING ? this.h[k] : 0;
  }
}

function inRing(x, y, r) {
  let inside = false;
  for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
    const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi) inside = !inside;
  }
  return inside;
}

// distanze di campionamento sopravento (m): fitte vicino, rade lontano
const UPWIND = [];
for (let d = 3; d < 60; d += 4) UPWIND.push(d);
for (let d = 62; d < 160; d += 8) UPWIND.push(d);
for (let d = 165; d <= 320; d += 15) UPWIND.push(d);
const DOWNWIND = [4, 9, 14, 20, 27, 35];

// scia degli ostacoli nel punto (x, y, z) col vento basso (u, v) -> out
export function obstacleWake(ob, terrain, x, y, z, u, v, stab, out) {
  out.sig = 0; out.def = 0; out.wm = 0; out.H = 0; out.kind = 0; out.L = 10;
  const U = Math.hypot(u, v);
  if (U < 0.8) return out;
  const ex = u / U, ey = v / U;
  const o = { h: 0, k: 0 };
  const Ld = 7 * stab;
  for (let q = 0; q < UPWIND.length; q++) {
    const d = UPWIND[q];
    const xs = x - ex * d, ys = y - ey * d;
    ob.at(xs, ys, o);
    const H = o.h;
    if (H < 2.5) continue;
    if (d > 26 * H) continue;
    const zr = z - Math.max(terrain.height(xs, ys), 0);
    const hw = H * (1.15 + 0.85 * smoothstep(0, 5, d / H) - 0.35 * smoothstep(8, 25, d / H));
    if (zr > hw || zr < -2) continue;
    const r = d / H;
    // l'abitato "medio" e i boschi sono rugosita' diffusa: scia piu' debole di un edificio isolato
    const kf = o.k === OB.BUILDING ? 1 : o.k === OB.URBAN ? 0.75 : 0.6;
    const fz = 1 - smoothstep(0.55 * hw, hw, zr);
    const sig = 0.42 * U * Math.exp(-r / Ld) * fz * kf;
    if (sig > out.sig) { out.sig = sig; out.H = H; out.kind = o.k; out.L = clamp(0.7 * H, 4, 22); }
    out.def = Math.max(out.def, 0.75 * Math.exp(-r / (3.5 * stab)) * fz * kf);
    out.wm = Math.min(out.wm, -0.2 * U * Math.exp(-(((r - 2.2) / 1.4) ** 2)) * fz * kf);
  }
  // lato al vento di un ostacolo: l'aria sale per scavalcarlo
  for (let q = 0; q < DOWNWIND.length; q++) {
    const d = DOWNWIND[q];
    const xs = x + ex * d, ys = y + ey * d;
    ob.at(xs, ys, o);
    const H = o.h;
    if (H < 4 || o.k === OB.TREE || d > 2 * H) continue;
    const zr = z - Math.max(terrain.height(xs, ys), 0);
    if (zr > 1.4 * H || zr < 0) continue;
    out.wm = Math.max(out.wm, 0.25 * U * (1 - d / (2 * H)) * (1 - smoothstep(0.8 * H, 1.4 * H, zr)));
  }
  return out;
}

// ---------------------------------------------------------------- mappa delle scie sul terreno (tasto U)
// Griglia di 256x256 celle da 10 m attorno al pilota: intensita' delle raffiche a ~8 m dal suolo
// col vento del momento. Si ricalcola a pezzi, qualche riga per fotogramma.
export class WakeOverlay {
  constructor(atmo, uniforms, N = 256, cell = 10) {
    this.atmo = atmo; this.N = N; this.cell = cell;
    this.data = new Uint8Array(N * N);
    this.tex = new THREE.DataTexture(this.data, N, N, THREE.RedFormat, THREE.UnsignedByteType);
    this.tex.magFilter = THREE.LinearFilter; this.tex.minFilter = THREE.LinearFilter;
    this.tex.needsUpdate = true;
    this.u = uniforms;           // { uWake, uWakeBox }
    this.u.uWake.value = this.tex;
    this.on = false;
    this.row = 0; this.cx = 0; this.cy = 0;
    this.wk = { sig: 0, def: 0, wm: 0, H: 0, kind: 0, L: 10 };
    this.w = { u: 0, v: 0 };
  }
  toggle(on = !this.on) { this.on = on; this.u.uWakeBox.value.w = on ? 1 : 0; this.row = 0; this.fresh = false; return on; }
  update(x, y) {
    if (!this.on) return;
    const N = this.N, c = this.cell, a = this.atmo, t = a.terrain;
    if (this.row === 0) { this.cx = Math.round(x / 50) * 50; this.cy = Math.round(y / 50) * 50; this.x0 = this.cx - (N * c) / 2; this.y0 = this.cy - (N * c) / 2; }
    const rows = 6;
    for (let r = 0; r < rows && this.row < N; r++, this.row++) {
      const yy = this.y0 + (this.row + 0.5) * c;
      for (let i = 0; i < N; i++) {
        const xx = this.x0 + (i + 0.5) * c;
        const g = Math.max(t.height(xx, yy), 0);
        a.windAt(xx, yy, g + 10, this.w);
        let s = 0;
        if (a.obstacles) s = obstacleWake(a.obstacles, t, xx, yy, g + 8, this.w.u, this.w.v, a.stab, this.wk).sig;
        const dyn = a.dynamic(xx, yy, g + 15, this.w);
        const sR = 0.32 * (dyn.U || 0) * dyn.lee * a.stabRotor * (0.35 + 0.65 * dyn.sep);
        s = Math.sqrt(s * s + sR * sR) * a.turbScale;
        this.data[this.row * N + i] = Math.min(255, Math.round((s / 2.5) * 255));
      }
    }
    if (this.row >= N) {
      this.tex.needsUpdate = true;
      this.u.uWakeBox.value.set(this.x0, this.y0, N * c, 1);
      this.row = 0;
      this.fresh = true;
    }
  }
}
