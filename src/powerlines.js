// Linee elettriche (da OpenStreetMap): tralicci, cavi con catenaria e verifica di collisione.
import * as THREE from 'three';
import { DEG, clamp } from './util.js';

function segSegDist(p1, q1, p2, q2) {
  // distanza minima tra due segmenti 3D (Ericson, Real-Time Collision Detection)
  const d1 = [q1[0] - p1[0], q1[1] - p1[1], q1[2] - p1[2]];
  const d2 = [q2[0] - p2[0], q2[1] - p2[1], q2[2] - p2[2]];
  const r = [p1[0] - p2[0], p1[1] - p2[1], p1[2] - p2[2]];
  const a = d1[0] * d1[0] + d1[1] * d1[1] + d1[2] * d1[2];
  const e = d2[0] * d2[0] + d2[1] * d2[1] + d2[2] * d2[2];
  const f = d2[0] * r[0] + d2[1] * r[1] + d2[2] * r[2];
  let s, t;
  if (a <= 1e-9 && e <= 1e-9) { s = t = 0; }
  else if (a <= 1e-9) { s = 0; t = clamp(f / e, 0, 1); }
  else {
    const c = d1[0] * r[0] + d1[1] * r[1] + d1[2] * r[2];
    if (e <= 1e-9) { t = 0; s = clamp(-c / a, 0, 1); }
    else {
      const b = d1[0] * d2[0] + d1[1] * d2[1] + d1[2] * d2[2];
      const den = a * e - b * b;
      s = den !== 0 ? clamp((b * f - c * e) / den, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = clamp(-c / a, 0, 1); }
      else if (t > 1) { t = 1; s = clamp((b - c) / a, 0, 1); }
    }
  }
  const cx = p1[0] + d1[0] * s - (p2[0] + d2[0] * t);
  const cy = p1[1] + d1[1] * s - (p2[1] + d2[1] * t);
  const cz = p1[2] + d1[2] * s - (p2[2] + d2[2] * t);
  return Math.sqrt(cx * cx + cy * cy + cz * cz);
}

const CELL = 200;

export class PowerLines {
  constructor(terrain, features) {
    this.terrain = terrain;
    this.lines = features.lines || [];
    this.grid = new Map();
    this.towers = [];
    this.group = new THREE.Group();
    this.group.name = 'linee-elettriche';
    this.build();
  }

  addSeg(a, b, kind) {
    const seg = { a, b, kind };
    const x0 = Math.floor(Math.min(a[0], b[0]) / CELL), x1 = Math.floor(Math.max(a[0], b[0]) / CELL);
    const y0 = Math.floor(Math.min(a[1], b[1]) / CELL), y1 = Math.floor(Math.max(a[1], b[1]) / CELL);
    for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) {
      const k = i + ',' + j;
      let list = this.grid.get(k);
      if (!list) this.grid.set(k, (list = []));
      list.push(seg);
    }
  }

  build() {
    const cable = [], tower = [];
    const T = this.terrain;
    for (const ln of this.lines) {
      const pts = ln.pts.map((p) => [p[0], p[1], Math.max(T.height(p[0], p[1]), 0)]);
      if (pts.length < 2) continue;
      const hv = ln.kind === 'hv';
      const H = ln.tower;
      // posizioni dei conduttori rispetto al traliccio: [laterale, altezza]
      const slots = hv
        ? [[-4.6, 0.70 * H], [4.6, 0.70 * H], [3.4, 0.86 * H], [0, H]]
        : [[-0.75, H], [0, H + 0.35], [0.75, H]];
      const dirs = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
        let dx = b[0] - a[0], dy = b[1] - a[1];
        const l = Math.hypot(dx, dy) || 1;
        dirs.push([dx / l, dy / l]);
      }
      const attach = pts.map((p, i) => {
        const [fx, fy] = dirs[i];
        const rx = fy, ry = -fx; // perpendicolare (destra della linea)
        return slots.map(([lat, hgt]) => [p[0] + rx * lat, p[1] + ry * lat, p[2] + hgt]);
      });
      // tralicci
      pts.forEach((p, i) => {
        this.towers.push({ x: p[0], y: p[1], z0: p[2], z1: p[2] + H + 1, r: hv ? 4.5 : 1.0 });
        const [fx, fy] = dirs[i];
        const rx = fy, ry = -fx;
        const L = (lx, ly, h) => [p[0] + rx * lx + fx * ly, p[1] + ry * lx + fy * ly, p[2] + h];
        const push = (u, v) => { tower.push(u, v); };
        if (hv) {
          const b = 3.2, t = 0.8;
          const corners = (w, h) => [L(-w, -w, h), L(w, -w, h), L(w, w, h), L(-w, w, h)];
          const levels = [0, 0.22, 0.42, 0.58, 0.70, 0.86, 1.0].map((f) => f * H);
          const rings = levels.map((h) => corners(b + (t - b) * (h / H), h));
          for (let k = 0; k < rings.length; k++) {
            for (let c = 0; c < 4; c++) {
              push(rings[k][c], rings[k][(c + 1) % 4]);
              if (k + 1 < rings.length) {
                push(rings[k][c], rings[k + 1][c]);
                push(rings[k][c], rings[k + 1][(c + 1) % 4]);
              }
            }
          }
          for (const [lat, hgt] of slots.slice(0, 3)) {
            push(L(0, 0, hgt), L(lat, 0, hgt));
            push(L(lat * 0.2, 0, hgt + 1.6), L(lat, 0, hgt));
            push(L(lat, 0, hgt), L(lat, 0, hgt - 1.6));
          }
        } else {
          push(L(0, 0, 0), L(0, 0, H + 0.6));
          push(L(-0.9, 0, H), L(0.9, 0, H));
        }
      });
      // cavi con catenaria
      const sagK = hv ? 0.03 : 0.02;
      for (let i = 0; i < pts.length - 1; i++) {
        const span = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        const sag = clamp(span * sagK, 1, hv ? 22 : 8);
        const nseg = Math.max(4, Math.min(16, Math.round(span / 30)));
        for (let c = 0; c < slots.length; c++) {
          const A = attach[i][c], B = attach[i + 1][c];
          let prev = A;
          for (let s = 1; s <= nseg; s++) {
            const u = s / nseg;
            const x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u;
            let z = A[2] + (B[2] - A[2]) * u - 4 * sag * u * (1 - u);
            z = Math.max(z, Math.max(T.height(x, y), 0) + (hv ? 8 : 5));
            const P = [x, y, z];
            cable.push(prev, P);
            this.addSeg(prev, P, ln.kind);
            prev = P;
          }
        }
      }
    }
    const toArr = (list) => {
      const a = new Float32Array(list.length * 3);
      list.forEach((p, i) => { a[i * 3] = p[0]; a[i * 3 + 1] = p[2]; a[i * 3 + 2] = -p[1]; });
      return a;
    };
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.BufferAttribute(toArr(cable), 3));
    this.cables = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x2b2d30, transparent: true, opacity: 0.9 }));
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.BufferAttribute(toArr(tower), 3));
    this.towerMesh = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: 0x5d6166 }));
    this.cables.frustumCulled = false;
    this.towerMesh.frustumCulled = false;
    this.group.add(this.cables, this.towerMesh);
  }

  // verifica se pilota, cordini o vela toccano un cavo o un traliccio
  collide(x, y, z, psi, wing) {
    const fx = Math.sin(psi), fy = Math.cos(psi);
    const rx = fy, ry = -fx;
    const pilot = [x, y, z + 0.9];
    const top = [x, y, z + 1 + wing.lines];
    const half = wing.span * 0.4;
    const tipL = [top[0] - rx * half, top[1] - ry * half, top[2] - wing.lines * 0.22];
    const tipR = [top[0] + rx * half, top[1] + ry * half, top[2] - wing.lines * 0.22];
    const keys = new Set();
    for (const p of [pilot, top, tipL, tipR]) keys.add(Math.floor(p[0] / CELL) + ',' + Math.floor(p[1] / CELL));
    for (const k of keys) {
      const list = this.grid.get(k);
      if (!list) continue;
      for (const s of list) {
        if (Math.abs(s.a[2] - z) > 60 && Math.abs(s.b[2] - z) > 60) continue;
        if (segSegDist(pilot, top, s.a, s.b) < 0.8 || segSegDist(tipL, tipR, s.a, s.b) < 0.8) {
          return { what: s.kind === 'hv' ? 'cavi dell\'alta tensione' : 'cavi della media tensione' };
        }
      }
    }
    for (const t of this.towers) {
      if (Math.abs(t.x - x) < 8 && Math.abs(t.y - y) < 8 && z < t.z1 && Math.hypot(t.x - x, t.y - y) < t.r) {
        return { what: 'un traliccio' };
      }
    }
    return null;
  }

  // cavo piu' vicino (per l'avviso di prossimita')
  nearestDistance(x, y, z) {
    let best = Infinity;
    const i0 = Math.floor(x / CELL), j0 = Math.floor(y / CELL);
    for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) {
      const list = this.grid.get(i + ',' + j);
      if (!list) continue;
      for (const s of list) best = Math.min(best, segSegDist([x, y, z], [x, y, z], s.a, s.b));
    }
    return best;
  }
}
