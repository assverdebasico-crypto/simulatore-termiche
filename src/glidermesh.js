// Modello 3D procedurale del parapendio: vela a cassoni con profilo, cordini, pilota in imbrago.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { DEG, clamp } from './util.js';

const P = 13; // punti del profilo per lato

function airfoil(xi, t) {
  // spessore NACA a 4 cifre + curvatura moderata
  const yt = 5 * t * (0.2969 * Math.sqrt(xi) - 0.126 * xi - 0.3516 * xi * xi + 0.2843 * xi ** 3 - 0.1015 * xi ** 4);
  const m = 0.045, p = 0.32;
  const yc = xi < p ? (m / (p * p)) * (2 * p * xi - xi * xi) : (m / ((1 - p) ** 2)) * (1 - 2 * p + 2 * p * xi - xi * xi);
  return [yc + yt, yc - yt * 0.55];
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

export class GliderMesh {
  constructor(wing, opts = {}) {
    this.wing = wing;
    this.ghost = !!opts.ghost;
    this.root = new THREE.Group();          // posizione: piedi del pilota
    this.att = new THREE.Group();           // assetto, ruota attorno ai fianchi del pilota
    this.att.position.y = 1.0;
    // ordine come nel modello di volo: prua, poi inclinazione laterale, poi beccheggio attorno all'asse della vela
    this.att.rotation.order = 'YZX';
    this._qs = new THREE.Quaternion();
    this.root.add(this.att);
    this.buildCanopy();
    this.buildLines();
    this.buildPilot();
    this.buildReserve();
    this.brakes = { l: 0, r: 0 };
    this.shape = { kL: 0, kR: 0, kF: 0, ears: 0, sep: 0, kB: 0, t: 0 };
    this.shapeKey = '';
    this.risers = { a: 0, b: 0 };
    if (this.ghost) {
      // vela fantasma (prova guidata): semitrasparente, senza ombre
      this.root.traverse((o) => {
        if (!o.material) return;
        o.material.transparent = true; o.material.opacity = o.isLineSegments ? 0.18 : 0.3; o.material.depthWrite = false;
        o.renderOrder = 9;
      });
      this.reserveG.visible = false;
    }
  }

  buildReserve() {
    const g = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(3.6, 28, 10, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.7, side: THREE.DoubleSide }));
    dome.position.y = 12.5;
    const band = new THREE.Mesh(new THREE.TorusGeometry(3.6 * Math.sin(Math.PI * 0.42), 0.12, 6, 28), new THREE.MeshStandardMaterial({ color: 0xe0582a }));
    band.rotation.x = Math.PI / 2; band.position.y = 12.5 + 3.6 * Math.cos(Math.PI * 0.42);
    const pts = [];
    const rr = 3.6 * Math.sin(Math.PI * 0.42), yy = 12.5 + 3.6 * Math.cos(Math.PI * 0.42);
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; pts.push(Math.cos(a) * rr, yy, Math.sin(a) * rr, 0, 1.4, 0); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x888478, transparent: true, opacity: 0.6 }));
    g.add(dome, band, lines);
    g.visible = false;
    this.reserveG = g;
    this.root.add(g);
  }

  buildCanopy() {
    const w = this.wing;
    const N = w.cells, th = w.arcDeg * DEG;
    const R = (w.span / 2) / th;
    const H = w.lines;
    this.ribs = [];
    for (let r = 0; r <= N; r++) {
      const s = -1 + (2 * r) / N;
      const a = s * th;
      const e = Math.sqrt(Math.max(0, 1 - s * s));
      const c = w.tipChord + (w.rootChord - w.tipChord) * Math.pow(e, 0.85);
      const zle = -0.28 * c + 0.16 * w.rootChord * (1 - e);
      const cx = R * Math.sin(a), cy = H - R * (1 - Math.cos(a));
      const up = [Math.sin(a), Math.cos(a)];
      const t = 0.155 - 0.04 * Math.abs(s);
      this.ribs.push({ s, a, c, zle, cx, cy, up, t });
    }
    // per ogni cassone una striscia con vertici propri (colori netti)
    const loopN = 2 * P - 1;
    const nv = N * 2 * loopN;
    this.canopyPos = new Float32Array(nv * 3);
    const col = new Float32Array(nv * 3);
    this.vertInfo = []; // per ogni vertice: [rib, xi, side(+1 sopra / -1 sotto)]
    const idx = [];
    const palette = w.colors.map((c) => new THREE.Color(c));
    const dark = new THREE.Color(0x1c1c1e);
    const cellColor = (k) => {
      const f = Math.abs((k + 0.5) / N - 0.5) * 2; // 0 centro, 1 estremita'
      if (f > 0.78) return palette[1];
      if (f > 0.62) return palette[3];
      if (f > 0.18) return palette[0];
      return palette[2];
    };
    let v = 0;
    for (let k = 0; k < N; k++) {
      const cc = cellColor(k);
      const base = v;
      for (const rib of [k, k + 1]) {
        for (let q = 0; q < loopN; q++) {
          let xi, side;
          if (q < P) { xi = 1 - q / (P - 1); side = 1; } else { xi = (q - P + 1) / (P - 1); side = -1; }
          xi = side > 0 ? xi : xi;
          const xs = xi === 0 ? 0 : 0.5 - 0.5 * Math.cos(Math.PI * xi);
          this.vertInfo.push([rib, xs, side]);
          const lower = side < 0;
          const intake = lower && xs < 0.06;
          const c = intake ? dark : lower ? cc.clone().multiplyScalar(0.82) : cc;
          col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
          v++;
        }
      }
      for (let q = 0; q < loopN - 1; q++) {
        const a = base + q, b = base + q + 1, c2 = base + loopN + q, d = base + loopN + q + 1;
        idx.push(a, c2, b, b, c2, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.canopyPos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx);
    this.canopyGeo = geo;
    this.updateCanopy(0, 0);
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.0, side: THREE.DoubleSide });
    this.canopy = new THREE.Mesh(geo, mat);
    this.canopy.castShadow = false;
    this.att.add(this.canopy);
  }

  ribPoint(rib, xs, side, bl, br, out) {
    const R = this.ribs[rib];
    const [yu, yl] = airfoil(Math.max(xs, 1e-4), R.t);
    let yoff = (side > 0 ? yu : yl) * R.c;
    let z = R.zle + xs * R.c;
    // deflessione del bordo d'uscita (freni): lato sinistro s<0, destro s>0
    const wl = clamp((-R.s + 0.05) / 0.75, 0, 1), wr = clamp((R.s + 0.05) / 0.75, 0, 1);
    const def = (bl * wl + br * wr) * 34 * DEG;
    if (xs > 0.55 && def > 0) {
      const u = (xs - 0.55) / 0.45;
      const ang = def * u;
      const dz = (xs - 0.55) * R.c;
      z = R.zle + 0.55 * R.c + dz * Math.cos(ang);
      yoff -= dz * Math.sin(ang);
    }
    let x = R.cx + R.up[0] * yoff;
    let y = R.cy + R.up[1] * yoff;
    const S = this.shape;
    if (S) {
      const as = Math.abs(R.s), sg = R.s < 0 ? -1 : 1;
      // stallo / vela sgonfia: arco che si chiude, profilo che si affloscia
      if (S.sep > 0.02) {
        const fl = Math.sin(S.t * 7 + R.s * 5) * 0.12 * S.sep;
        x *= 1 - 0.2 * S.sep;
        y -= S.sep * (0.5 * as * as + 0.35 * xs) + fl;
        z += S.sep * 0.25 * Math.sin(S.t * 5 + R.s * 3);
      }
      // frontale: il bordo d'entrata si ripiega sotto e indietro
      if (S.kF > 0.02) { x *= 1 - 0.08 * S.kF; y -= S.kF * (0.35 + 0.5 * (1 - as)); }
      if (S.kF > 0.02 && xs < 0.62) {
        const g = S.kF * 1.9 * (1 - 0.35 * as) * Math.min(1, (0.62 - xs) / 0.25);
        const hz = R.zle + 0.62 * R.c, hy = y;
        const dz = z - hz, dy = 0;
        z = hz + dz * Math.cos(g) - dy * Math.sin(g);
        y = hy + dz * Math.sin(g) + dy * Math.cos(g);
      }
      // stallo in B: il profilo si spezza lungo la fila B, la parte dietro pende giu', l'arco si stringe
      if (S.kB > 0.02) {
        x *= 1 - 0.1 * S.kB;
        y -= S.kB * (0.35 * as * as + 0.1);
        if (xs > 0.3) {
          const g = S.kB * (1.25 + 0.12 * Math.sin(S.t * 6 + R.s * 4)) * Math.min(1, (xs - 0.3) / 0.12);
          const hz = R.zle + 0.3 * R.c, dz = z - hz;
          z = hz + dz * Math.cos(g);
          y -= dz * Math.sin(g);
        }
      }
      // chiusura asimmetrica e orecchie: la parte esterna dell'ala si piega sotto
      const k = Math.max(sg < 0 ? S.kL : S.kR, S.ears * 0.2);
      if (k > 0.02) {
        const sh = 1 - Math.min(0.92, k * (S.ears * 0.2 >= (sg < 0 ? S.kL : S.kR) ? 1 : 1.15));
        if (as > sh) {
          const H = this.ribs[Math.round(((sg * sh + 1) / 2) * (this.ribs.length - 1))];
          const u = Math.min(1, (as - sh) / 0.08);
          const beta = (S.ears * 0.2 >= (sg < 0 ? S.kL : S.kR) ? 2.7 : 2.5) * u * (1 - 0.35 * xs) + Math.sin(S.t * 9 + as * 6) * 0.08 * u;
          const ang = -sg * beta;
          const dx = x - H.cx, dy = y - H.cy;
          x = H.cx + dx * Math.cos(ang) - dy * Math.sin(ang);
          y = H.cy + dx * Math.sin(ang) + dy * Math.cos(ang);
        }
      }
    }
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
  }

  updateCanopy(bl, br) {
    const p = this.canopyPos, tmp = [0, 0, 0];
    for (let i = 0; i < this.vertInfo.length; i++) {
      const [rib, xs, side] = this.vertInfo[i];
      this.ribPoint(rib, xs, side, bl, br, tmp);
      p[i * 3] = tmp[0]; p[i * 3 + 1] = tmp[1]; p[i * 3 + 2] = tmp[2];
    }
    this.canopyGeo.attributes.position.needsUpdate = true;
  }

  buildLines() {
    const N = this.wing.cells;
    this.lineDefs = [];
    const step = Math.max(2, Math.round(N / 9));
    for (let r = 0; r <= N; r += step) {
      const side = this.ribs[r].s < 0 ? -1 : 1;
      for (const xs of [0.12, 0.62]) this.lineDefs.push({ r, xs, side, brake: false });
      if (Math.abs(this.ribs[r].s) > 0.25) this.lineDefs.push({ r, xs: 1.0, side, brake: true });
    }
    this.linePos = new Float32Array(this.lineDefs.length * 6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.linePos, 3));
    this.lineGeo = geo;
    this.lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x77726a, transparent: true, opacity: 0.5 }));
    this.lines.frustumCulled = false;
    this.att.add(this.lines);
    this.updateLines(0, 0);
  }

  updateLines(bl, br) {
    const tmp = [0, 0, 0];
    this.lineDefs.forEach((d, i) => {
      this.ribPoint(d.r, d.xs, -1, bl, br, tmp);
      const b = d.side < 0 ? bl : br;
      // i cordini dei freni finiscono sul girello della maniglia, in mano al pilota
      let end;
      if (d.brake) { const h = this.handPos(d.side, b); end = [h.x, h.y + 0.06, h.z]; } else end = [d.side * 0.21, 0.62, -0.04];
      this.linePos.set(tmp, i * 6);
      this.linePos.set(end, i * 6 + 3);
    });
    this.lineGeo.attributes.position.needsUpdate = true;
  }

  buildPilot() {
    const g = new THREE.Group();
    const suit = new THREE.MeshStandardMaterial({ color: this.wing.pilotColor, roughness: 0.8 });
    const pod = new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.7 });
    const helmet = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.35 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.38, 4, 10), suit);
    torso.position.set(0, 0.32, 0.05);
    torso.rotation.x = -0.35;
    g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), helmet);
    head.position.set(0, 0.72, -0.08);
    g.add(head);
    this.head = head;
    this.torso = torso;
    const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.85, 4, 10), pod);
    legs.rotation.x = Math.PI / 2 - 0.12;
    legs.position.set(0, 0.02, -0.55);
    g.add(legs);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.5), pod);
    seat.position.set(0, -0.06, 0.02);
    g.add(seat);
    // braccia (spalla-gomito-mano) e guanti che stringono le maniglie dei freni
    const seg = () => new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.031, 1, 10), suit);
    this.upperL = seg(); this.upperR = seg(); this.foreL = seg(); this.foreR = seg();
    g.add(this.upperL, this.upperR, this.foreL, this.foreR);
    const glove = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.75 });
    const cuffM = new THREE.MeshStandardMaterial({ color: 0xb8521a, roughness: 0.6 });
    const togM = new THREE.MeshStandardMaterial({ color: 0xe4572e, roughness: 0.45 });
    const swM = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, roughness: 0.3, metalness: 0.6 });
    const makeHand = (sx) => {
      const h = new THREE.Group();
      const fist = new THREE.Mesh(new RoundedBoxGeometry(0.082, 0.07, 0.078, 3, 0.026), glove);
      // dita piegate attorno alla maniglia, sul davanti del pugno, e pollice dal lato interno
      const knM = new THREE.MeshStandardMaterial({ color: 0x3a414b, roughness: 0.7 });
      for (let k = 0; k < 4; k++) {
        const f = new THREE.Mesh(new RoundedBoxGeometry(0.019, 0.05, 0.03, 2, 0.008), knM);
        f.position.set(-0.03 + k * 0.02, -0.006, -0.035);
        h.add(f);
      }
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.032, 3, 8), knM);
      thumb.position.set(sx * -0.042, 0.004, -0.022); thumb.rotation.set(0.3, 0, sx * 0.6);
      const tog = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.15, 10), togM);
      tog.rotation.z = Math.PI / 2; tog.position.y = 0.005;
      const swivel = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.004, 6, 12), swM);
      swivel.position.y = 0.065;
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.04, 0.065, 10), cuffM);
      cuff.position.y = -0.068;
      h.add(fist, thumb, tog, swivel, cuff);
      return h;
    };
    this.handL = makeHand(-1); this.handR = makeHand(1);
    g.add(this.handL, this.handR);
    this.pilot = g;
    this.att.add(g);
    this.updateArms(0, 0);
  }

  // posizione della mano: mani alte davanti alle bretelle, freno a fondo ai fianchi
  handPos(sx, b) {
    const u = Math.min(1, Math.max(0, b));
    const e = u * u * (3 - 2 * u) * 0.35 + u * 0.65;
    const p = new THREE.Vector3(sx * (0.28 + 0.03 * e), 0.66 - 0.54 * e, -0.3 + 0.28 * e);
    // mani sulle bretelle A o B (in alto, sopra le spalle) quando le si tira
    const R = this.risers || { b: 0 };
    const up = Math.max(R.b || 0, sx < 0 ? R.aL || 0 : R.aR || 0);
    if (up > 0.02) p.lerp(new THREE.Vector3(sx * 0.22, 1.02 - 0.34 * up, -0.06), Math.min(1, up * 4));
    return p;
  }

  updateArms(bl, br) {
    const put = (mesh, a, b) => {
      const dir = b.clone().sub(a);
      mesh.position.copy(a).add(b).multiplyScalar(0.5);
      mesh.scale.set(1, Math.max(dir.length(), 0.05), 1);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    };
    const place = (sx, b, upper, fore, hand) => {
      const sh = new THREE.Vector3(sx * 0.2, 0.52, 0.02);
      const hp = this.handPos(sx, b);
      // gomito in basso e un po' fuori: l'avambraccio sale verso la maniglia
      const elbow = new THREE.Vector3(sx * 0.33, Math.min(0.38, hp.y - 0.26), 0.15);
      const cuff = hp.clone().addScaledVector(hp.clone().sub(elbow).normalize(), -0.11);
      put(upper, sh, elbow);
      // in vista pilota l'avambraccio continua oltre il gomito, fuori dal campo visivo
      put(fore, this.pov ? elbow.clone().addScaledVector(elbow.clone().sub(cuff).normalize(), 0.3) : elbow, cuff);
      hand.position.copy(hp);
      // il pugno prosegue l'avambraccio: polsino verso il gomito, maniglia di traverso
      const fd = hp.clone().sub(elbow).normalize();
      hand.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fd);
    };
    place(-1, bl, this.upperL, this.foreL, this.handL);
    place(1, br, this.upperR, this.foreR, this.handR);
  }

  setBrakes(bl, br, force = false) {
    if (!force && Math.abs(bl - this.brakes.l) < 0.01 && Math.abs(br - this.brakes.r) < 0.01) return;
    this.brakes.l = bl; this.brakes.r = br;
    this.updateCanopy(bl, br);
    this.canopyGeo.computeVertexNormals();
    this.updateLines(bl, br);
    this.updateArms(bl, br);
  }

  // in vista pilota nascondo testa e busto (la camera e' agli occhi)
  setPov(on) {
    this.head.visible = !on;
    this.torso.visible = !on;
    // in vista pilota restano visibili avambracci, guanti e maniglie
    if (this.pov !== on) { this.pov = on; this.updateArms(this.brakes.l, this.brakes.r); }
    this.upperL.visible = !on;
    this.upperR.visible = !on;
  }

  // aggiorna posa da stato di volo (coordinate locali -> three.js)
  update(f) {
    this.root.position.set(f.x, f.z, -f.y);
    this.att.rotation.set(f.pitch || 0, -f.psi, -f.phi, 'YZX');
    // la vela si allinea al vento relativo anche quando arriva di lato (spirale picchiata: muso verso il basso)
    if (f.slip) { this._qs.setFromAxisAngle(Y_AXIS, -f.slip * 0.85); this.att.quaternion.multiply(this._qs); }
    // forma della vela: chiusure, frontale, orecchie, stallo, stallo in B, emergenza
    const S = this.shape;
    S.kL = f.kL || 0; S.kR = f.kR || 0; S.kF = f.kF || 0; S.ears = f.ears || 0; S.kB = f.kB || 0;
    S.sep = Math.max(f.sepK || 0, f.spin ? 0.6 : 0, f.reserve === 2 ? 1 : 0);
    S.t = f.t || 0;
    const inp = f.input || {};
    const rs = this.risers;
    const rk = `${Math.round((inp.bB || 0) * 20)}_${Math.round((inp.aL || 0) * 20)}_${Math.round((inp.aR || 0) * 20)}`;
    rs.b = inp.bB || 0; rs.aL = inp.aL || 0; rs.aR = inp.aR || 0;
    const moving = S.kL + S.kR + S.kF + S.ears + S.sep + S.kB > 0.02;
    const key = (moving ? `m${Math.round(S.t * 30)}_${Math.round(S.kL * 60)}_${Math.round(S.kR * 60)}_${Math.round(S.kF * 60)}_${Math.round(S.ears * 60)}_${Math.round(S.sep * 60)}_${Math.round(S.kB * 60)}` : 'still') + rk;
    const force = key !== this.shapeKey && (moving || this.shapeKey !== 'still');
    this.shapeKey = key;
    this.setBrakes(f.input.bL, f.input.bR, force);
    const rg = this.reserveG;
    rg.visible = !!f.reserve && !this.ghost;
    if (f.reserve) {
      const s = f.reserve === 2 ? 1 : Math.min(1, (f.reserveT || 0) / 2.4) ** 2;
      rg.scale.set(0.2 + 0.8 * s, s, 0.2 + 0.8 * s);
      rg.rotation.y = -f.psi;
    }
  }

  dispose() {
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
  }
}

// ombra della vela proiettata sul terreno lungo la direzione del sole
export class GliderShadow {
  constructor(wing) {
    const shape = [];
    const N = 24;
    for (let i = 0; i <= N; i++) {
      const s = -1 + (2 * i) / N;
      const e = Math.sqrt(Math.max(0, 1 - s * s));
      shape.push([s * wing.span * 0.42, -(wing.tipChord + (wing.rootChord - wing.tipChord) * e) * 0.3]);
    }
    for (let i = N; i >= 0; i--) {
      const s = -1 + (2 * i) / N;
      const e = Math.sqrt(Math.max(0, 1 - s * s));
      shape.push([s * wing.span * 0.42, (wing.tipChord + (wing.rootChord - wing.tipChord) * e) * 0.7]);
    }
    this.local = shape; // [laterale, longitudinale] alla quota della vela
    this.wing = wing;
    const n = shape.length;
    this.pos = new Float32Array((n + 1) * 3 + 4 * 3);
    const idx = [];
    for (let i = 1; i < n; i++) idx.push(0, i, i + 1);
    const p0 = n + 1;
    idx.push(p0, p0 + 1, p0 + 2, p0, p0 + 2, p0 + 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setIndex(idx);
    this.geo = geo;
    this.mat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
  }

  update(f, terrain, sunDirThree) {
    // direzione del sole in coordinate locali (x est, y nord, z su)
    const sx = sunDirThree.x, sy = -sunDirThree.z, sz = sunDirThree.y;
    if (sz < 0.05) { this.mesh.visible = false; return; }
    const hit = terrain.raycast(f.x, f.y, f.z + 1 + this.wing.lines * 0.9, -sx, -sy, -sz, 5000, 4);
    if (!hit) { this.mesh.visible = false; return; }
    const hgt = hit.t * sz;
    const gx = hit.z < 0.2 ? [0, 0] : terrain.grad(hit.x, hit.y);
    const fx = Math.sin(f.psi), fy = Math.cos(f.psi), rx = fy, ry = -fx;
    const cphi = Math.cos(f.phi), sphi = Math.sin(f.phi);
    const project = (px, py, pz, out, o) => {
      // raggio dal punto p lungo -sole fino al piano tangente del terreno
      const a = gx[0], b = gx[1];
      const denom = -sz + a * sx + b * sy;
      const num = hit.z + a * (px - hit.x) + b * (py - hit.y) - pz;
      const t = num / (denom || -1e-6);
      out[o] = px - sx * t; out[o + 1] = pz - sz * t + 0.15; out[o + 2] = -(py - sy * t);
    };
    const L = this.wing.lines;
    const topZ = f.z + 1 + L * cphi;
    const cLat = L * sphi;
    const n = this.local.length;
    project(f.x + rx * cLat, f.y + ry * cLat, topZ, this.pos, 0);
    for (let i = 0; i < n; i++) {
      const [lat, lon] = this.local[i];
      const ll = cLat + lat * cphi;
      const px = f.x + rx * ll + fx * -lon;
      const py = f.y + ry * ll + fy * -lon;
      const pz = topZ - lat * sphi - Math.abs(lat) * 0.22;
      project(px, py, pz, this.pos, (i + 1) * 3);
    }
    // macchietta del pilota
    const pz = f.z + 1;
    const q = [[-0.35, -0.6], [0.35, -0.6], [0.35, 0.5], [-0.35, 0.5]];
    q.forEach(([lat, lon], k) => {
      project(f.x + rx * lat + fx * lon, f.y + ry * lat + fy * lon, pz, this.pos, (n + 1 + k) * 3);
    });
    this.geo.attributes.position.needsUpdate = true;
    // sfumatura: con la quota l'ombra si allarga (diametro del sole) e sbiadisce
    this.mat.opacity = 0.42 * clamp(1 - hgt / 450, 0, 1);
    this.mesh.visible = this.mat.opacity > 0.01;
  }
}
