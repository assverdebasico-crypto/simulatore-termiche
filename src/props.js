// Oggetti di scena: maniche a vento, bersaglio in atterraggio, etichette dei paesi.
import * as THREE from 'three';
import { DEG, clamp } from './util.js';

export class WindSock {
  constructor(x, y, terrain) {
    this.x = x; this.y = y;
    const h = Math.max(terrain.height(x, y), 0);
    this.group = new THREE.Group();
    this.group.position.set(x, h, -y);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 6, 6), new THREE.MeshStandardMaterial({ color: 0xbfc3c7, roughness: 0.5, metalness: 0.4 }));
    pole.position.y = 3;
    this.group.add(pole);
    // manica a strisce bianco/arancio
    const geo = new THREE.CylinderGeometry(0.42, 0.22, 2.4, 14, 5, true);
    geo.translate(0, -1.2, 0);
    const col = [];
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const band = Math.floor((-pos.getY(i) / 2.4) * 5 - 1e-3);
      const c = band % 2 === 0 ? new THREE.Color(0xff5a1f) : new THREE.Color(0xf5f5f5);
      col.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.sock = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }));
    this.pivot = new THREE.Group();
    this.pivot.position.y = 5.9;
    this.pivot.add(this.sock);
    this.group.add(this.pivot);
    this.t = Math.random() * 10;
  }

  update(dt, wind) {
    this.t += dt;
    const sp = Math.hypot(wind.u, wind.v) * 3.6;
    const lift = clamp(sp / 26, 0, 1);               // 0 = appesa, 1 = orizzontale
    const dir = Math.atan2(wind.u, wind.v);          // verso cui va l'aria (da nord, orario)
    const flutter = Math.sin(this.t * (3 + sp * 0.2)) * (0.05 + 0.08 * lift);
    this.pivot.rotation.order = 'YXZ';
    this.pivot.rotation.y = -dir + flutter * 0.6;
    this.pivot.rotation.x = lift * 86 * DEG + 4 * DEG + flutter;
  }
}

export function makeTarget(x, y, terrain) {
  const h = Math.max(terrain.height(x, y), 0) + 0.08;
  const g = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.MeshStandardMaterial({ color: 0xff6a1a, roughness: 0.9 }));
  disc.rotation.x = -Math.PI / 2;
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 3.4, 40), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  g.add(disc, ring);
  g.position.set(x, h, -y);
  g.traverse((o) => { if (o.material) { o.material.polygonOffset = true; o.material.polygonOffsetFactor = -2; } });
  return g;
}

export class PlaceLabels {
  constructor(container, places, terrain) {
    this.container = container;
    this.items = places.map((p) => {
      const el = document.createElement('div');
      el.className = 'plabel';
      el.textContent = p.name;
      container.appendChild(el);
      const h = Math.max(terrain.height(p.x, p.y), 0);
      return { el, v: new THREE.Vector3(p.x, h + 40, -p.y), shown: false };
    });
    this.on = true;
    this.tmp = new THREE.Vector3();
  }
  toggle(on = !this.on) { this.on = on; if (!on) this.items.forEach((i) => { i.el.style.display = 'none'; i.shown = false; }); return on; }
  update(camera, W, H) {
    if (!this.on) return;
    const placed = [];
    const cand = [];
    for (const it of this.items) {
      const d = it.v.distanceTo(camera.position);
      const front = this.tmp.copy(it.v).applyMatrix4(camera.matrixWorldInverse).z < -1;
      this.tmp.copy(it.v).project(camera);
      const vis = front && d < 9000 && Math.abs(this.tmp.x) < 1.05 && Math.abs(this.tmp.y) < 1.05;
      it.d = d; it.sx = ((this.tmp.x + 1) / 2) * W; it.sy = ((1 - this.tmp.y) / 2) * H;
      if (vis) cand.push(it); else if (it.shown) { it.el.style.display = 'none'; it.shown = false; }
    }
    cand.sort((a, b) => a.d - b.d);
    for (const it of cand) {
      const clash = placed.some((p) => Math.abs(p.sx - it.sx) < 90 && Math.abs(p.sy - it.sy) < 22);
      const vis = !clash;
      if (vis !== it.shown) { it.el.style.display = vis ? 'block' : 'none'; it.shown = vis; }
      if (vis) {
        placed.push(it);
        it.el.style.transform = `translate(${it.sx}px, ${it.sy}px) translate(-50%, -100%)`;
        it.el.style.opacity = String(clamp(1.25 - it.d / 9000, 0.3, 1));
      }
    }
  }
}
