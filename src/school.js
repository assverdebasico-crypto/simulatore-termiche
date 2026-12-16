// Scuola manovre (tappa 3½): dimostrazione volata dal motore di volo e riprodotta al rallentatore, tre viste
// (dietro, di lato, dall'alto), spartito dei comandi con il cursore e spiegazione a voce, varianti "cosa
// succede se...", e la prova guidata in cui si vola davvero seguendo i comandi fantasma.
import * as THREE from 'three';
import { LESSONS, GROUPS, CHANNELS, lessonById } from './lessons.js';
import { simulate, sampleRec, recStats, frameOf, calmAtmo, SCHOOL_SPOT, REC_HZ } from './schoolsim.js';
import { GliderMesh } from './glidermesh.js';
import { WINGS, tabAt } from './wings.js';
import { DEG, clamp, damp, wrapPi } from './util.js';
import { Voice } from './voice.js';

const $ = (id) => document.getElementById(id);
const VIEWS = ['dietro', 'lato', 'alto'];
const VIEW_LABEL = { dietro: 'da dietro', lato: 'di lato', alto: 'dall\'alto' };
// zona delle manovre sul mare davanti a Letojanni (con la barca, come nei corsi SIV)
export const ZONE = { x: SCHOOL_SPOT.x, y: SCHOOL_SPOT.y, r: 800 };
const MARK_LABEL = { collapse: 'chiusura', frontal: 'frontale', stall: 'stallo', spin: 'vite', bstall: 'stallo B', deepstall: 'paracadutale', cravatOpen: 'liberata' };

// ---------------------------------------------------------------- voce
class Narrator {
  constructor(el) {
    this.el = el; this.on = true;
    this.until = 0; this.minUntil = 0; this.speaking = false;
  }
  setOn(v) { this.on = v; if (!v) this.cancel(true); }
  cancel(keepText) {
    Voice.cancel();
    this.speaking = false; this.until = 0; this.minUntil = 0;
    if (!keepText) { this.el.textContent = ''; this.el.classList.remove('show'); }
  }
  say(text, hold = true) {
    const now = performance.now() / 1000;
    this.el.textContent = text; this.el.classList.add('show');
    const est = 0.8 + text.length / 14;
    this.minUntil = hold ? now + Math.min(est, 0.6 + text.length / 24) : 0;
    this.until = hold ? now + est * 1.6 : 0;
    if (this.on) {
      this.speaking = true;
      Voice.speak(text, { onend: () => { this.speaking = false; } });
    } else this.speaking = false;
  }
  busy() {
    const now = performance.now() / 1000;
    return now < this.minUntil || (this.speaking && now < this.until);
  }
}

// ---------------------------------------------------------------- spartito
const COL = {
  brake: '#7cc4ff', bar: '#ffd25a', riser: '#ff9f5a', B: '#c49bff', ears: '#7be3a6', ws: '#5fd6d0',
  phi: '#ffe7a0', n: '#ff8fb0', grid: 'rgba(255,255,255,0.10)', txt: 'rgba(238,243,248,0.7)',
};

class ScoreView {
  constructor(canvas, onSeek) {
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.rec = null; this.user = null; this.trial = false;
    this.static = document.createElement('canvas');
    let drag = false;
    const tAt = (e) => {
      const r = this.cv.getBoundingClientRect();
      return clamp(((e.clientX - r.left) - this.X0) / (r.width - this.X0 - 8), 0, 1) * this.dur;
    };
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.rec || this.trial) return;
      e.preventDefault(); e.stopPropagation(); drag = true; canvas.setPointerCapture(e.pointerId); onSeek(tAt(e), 'start');
    });
    canvas.addEventListener('pointermove', (e) => { if (drag) onSeek(tAt(e), 'move'); });
    const up = (e) => { if (!drag) return; drag = false; onSeek(tAt(e), 'end'); };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
  }

  set(rec, lesson, trial = false) {
    this.rec = rec; this.lesson = lesson; this.trial = trial; this.user = null;
    this.dur = Math.max(1, rec.frames[rec.frames.length - 1].t);
    // canali usati dalla dimostrazione (piu' quelli chiave della lezione)
    const used = new Set(lesson.keys || []);
    for (const fr of rec.frames) for (const c of CHANNELS) {
      const v = c.id === 'ears' ? fr.earsOn : fr[c.id];
      if (Math.abs(v || 0) > 0.03) used.add(c.id);
    }
    this.lanes = CHANNELS.filter((c) => used.has(c.id));
    this.layout();
  }

  layout() {
    const r = this.cv.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const compact = window.innerHeight < 560;
    this.LH = compact ? 11 : 21;
    this.RH = compact ? 16 : 32;
    this.TOP = compact ? 13 : 17;
    this.X0 = compact ? 60 : 76;
    const H = this.TOP + this.lanes.length * this.LH + 2 * this.RH + 6;
    this.cv.style.height = H + 'px';
    this.W = Math.max(200, r.width || this.cv.parentElement.clientWidth || 800);
    this.H = H;
    for (const c of [this.cv, this.static]) { c.width = Math.round(this.W * dpr); c.height = Math.round(H * dpr); }
    this.dpr = dpr;
    this.drawStatic();
  }

  X(t) { return this.X0 + (t / this.dur) * (this.W - this.X0 - 8); }

  laneY(i) { return this.TOP + i * this.LH; }

  // disegna una curva dei fotogrammi su una corsia
  curve(ctx, frames, key, y0, h, kind, color, alpha, tMax = Infinity) {
    if (!frames.length) return;
    const W = this.W, step = Math.max(1, Math.floor(frames.length / (W - this.X0)));
    const val = (fr) => (key === 'ears' ? fr.earsOn : key === 'phi' ? fr.phi / DEG : fr[key] || 0);
    const yOf = (v) => {
      if (kind === 'center') return y0 + h / 2 - clamp(v, -1, 1) * (h / 2 - 1.5);
      if (kind === 'phi') return y0 + h / 2 - clamp(v / 110, -1, 1) * (h / 2 - 1.5);
      if (kind === 'n') return y0 + h - 1 - clamp(v / 4, 0, 1) * (h - 3);
      return y0 + h - 1 - clamp(v, 0, 1) * (h - 3);
    };
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color; ctx.fillStyle = color;
    ctx.beginPath();
    let first = true, lastX = 0;
    for (let i = 0; i < frames.length; i += step) {
      const fr = frames[i];
      if (fr.t > tMax) break;
      const x = this.X(fr.t), y = yOf(val(fr));
      if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
      lastX = x;
    }
    if (kind === 'brake' || kind === 'bar' || kind === 'riser' || kind === 'toggle') {
      ctx.lineTo(lastX, y0 + h - 1); ctx.lineTo(this.X(frames[0].t), y0 + h - 1); ctx.closePath();
      ctx.globalAlpha = alpha * 0.5; ctx.fill(); ctx.globalAlpha = alpha;
    }
    ctx.lineWidth = 1.8; ctx.stroke();
    ctx.globalAlpha = 1;
  }

  drawStatic() {
    const c = this.static.getContext('2d');
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, this.W, this.H);
    if (!this.rec) return;
    const rec = this.rec, F = rec.frames;
    c.font = `${this.LH < 14 ? 9 : 11}px system-ui`;
    c.textBaseline = 'middle';
    // fasi
    const ph = rec.phases;
    for (let i = 0; i < ph.length; i++) {
      const t0 = ph[i].t, t1 = i + 1 < ph.length ? ph[i + 1].t : this.dur;
      const x0 = this.X(t0), x1 = this.X(t1);
      c.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.11)';
      c.fillRect(x0, 1, x1 - x0, this.TOP - 3);
      c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0 - 2, this.TOP); c.clip();
      c.fillStyle = COL.txt; c.fillText(ph[i].label, x0 + 3, this.TOP / 2);
      c.restore();
    }
    // frasi dell'istruttore
    c.fillStyle = '#ffd25a';
    for (const s of rec.says) { c.beginPath(); c.arc(this.X(s.t), this.TOP - 2, 2.2, 0, Math.PI * 2); c.fill(); }
    // corsie dei comandi
    const ghostA = this.trial ? 0.32 : 1;
    this.lanes.forEach((ln, i) => {
      const y = this.laneY(i);
      c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(this.X0, y, this.W - this.X0 - 8, this.LH - 1);
      c.fillStyle = COL.txt; c.fillText(ln.label, 4, y + this.LH / 2);
      const col = ln.id === 'bB' ? COL.B : ln.id === 'ears' ? COL.ears : ln.id === 'ws' ? COL.ws : COL[ln.kind] || COL.brake;
      if (ln.kind === 'center') { c.strokeStyle = COL.grid; c.beginPath(); c.moveTo(this.X0, y + this.LH / 2); c.lineTo(this.W - 8, y + this.LH / 2); c.stroke(); }
      this.curve(c, F, ln.id, y, this.LH - 1, ln.kind, col, ghostA);
    });
    // corsie dei risultati: inclinazione e carico
    const yP = this.TOP + this.lanes.length * this.LH + 2, yN = yP + this.RH;
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(this.X0, yP, this.W - this.X0 - 8, this.RH - 2); c.fillRect(this.X0, yN, this.W - this.X0 - 8, this.RH - 2);
    c.fillStyle = COL.txt; c.fillText('inclinazione', 4, yP + this.RH / 2); c.fillText('carico (g)', 4, yN + this.RH / 2);
    c.strokeStyle = COL.grid;
    const hp = this.RH - 2;
    for (const g of [-90, 0, 90]) { const yy = yP + hp / 2 - (g / 110) * (hp / 2 - 1.5); c.setLineDash(g ? [3, 3] : []); c.beginPath(); c.moveTo(this.X0, yy); c.lineTo(this.W - 8, yy); c.stroke(); }
    c.setLineDash([]);
    const y1g = yN + hp - 1 - (1 / 4) * (hp - 3);
    c.beginPath(); c.moveTo(this.X0, y1g); c.lineTo(this.W - 8, y1g); c.stroke();
    this.curve(c, F, 'phi', yP, hp, 'phi', COL.phi, this.trial ? 0.3 : 1);
    this.curve(c, F, 'n', yN, hp, 'n', COL.n, this.trial ? 0.3 : 1);
    // salto dal decollo alla zona delle manovre
    if (rec.cut) {
      const x = this.X(rec.cut);
      c.strokeStyle = 'rgba(159,232,255,0.9)'; c.setLineDash([3, 3]);
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, this.H); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#9fe8ff'; c.fillText('⏩', x + 2, this.TOP + 6);
    }
    // inconvenienti
    c.fillStyle = '#ff6b62';
    for (const mk of rec.marks) {
      const lab = MARK_LABEL[mk.type];
      if (!lab) continue;
      const x = this.X(mk.t);
      c.beginPath(); c.moveTo(x, yP + 1); c.lineTo(x - 4, yP - 5); c.lineTo(x + 4, yP - 5); c.closePath(); c.fill();
      if (!this.trial) c.fillText(lab, x + 5, yP + 6);
    }
    this.yP = yP; this.yN = yN;
  }

  draw(t, userFrames) {
    const c = this.ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.cv.width, this.cv.height);
    if (!this.rec) return;
    c.drawImage(this.static, 0, 0);
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (userFrames && userFrames.length) {
      this.lanes.forEach((ln, i) => {
        const col = ln.id === 'bB' ? COL.B : ln.id === 'ears' ? COL.ears : ln.id === 'ws' ? COL.ws : COL[ln.kind] || COL.brake;
        this.curve(c, userFrames, ln.id, this.laneY(i), this.LH - 1, ln.kind, col, 1, t);
      });
      this.curve(c, userFrames, 'phi', this.yP, this.RH - 2, 'phi', COL.phi, 1, t);
      this.curve(c, userFrames, 'n', this.yN, this.RH - 2, 'n', COL.n, 1, t);
    }
    const x = this.X(Math.min(t, this.dur));
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, this.H); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.95)'; c.font = '600 10px system-ui'; c.textBaseline = 'top';
    c.fillText(t.toFixed(1) + ' s', Math.min(x + 3, this.W - 34), this.H - 11);
  }
}

// ---------------------------------------------------------------- telecamere della scuola
class SchoolCam {
  constructor(cam) { this.cam = cam; this.tlp = null; this.yaw = null; }
  reset() { this.tlp = null; this.yaw = null; }
  place(view, T, psi, heading0, dt, look = { yaw: 0, pitch: 0, k: 1 }, terrain) {
    const cam = this.cam;
    if (!this.tlp) { this.tlp = T.clone(); this.yaw = psi; }
    this.tlp.lerp(T, 1 - Math.exp(-dt / (view === 'alto' ? 0.7 : 0.3)));
    this.yaw += wrapPi(psi - this.yaw) * (1 - Math.exp(-dt / 0.22));
    const up = new THREE.Vector3(0, 1, 0);
    cam.up.copy(up);
    if (view === 'dietro') {
      const yaw = this.yaw + look.yaw, p = 0.12 + look.pitch, d = 25 * look.k;
      const fwd = new THREE.Vector3(Math.sin(yaw), 0, -Math.cos(yaw));
      cam.position.copy(T).addScaledVector(fwd, -d * Math.cos(p)).add(new THREE.Vector3(0, d * Math.sin(p), 0));
      keepAbove(cam.position, terrain);
      cam.lookAt(T.clone().addScaledVector(fwd, 4));
    } else if (view === 'lato') {
      const a = heading0 + Math.PI / 2 + look.yaw, p = 0.06 + look.pitch, d = 34 * look.k;
      const dir = new THREE.Vector3(Math.sin(a), 0, -Math.cos(a));
      cam.position.copy(this.tlp).addScaledVector(dir, d * Math.cos(p)).add(new THREE.Vector3(0, d * Math.sin(p), 0));
      keepAbove(cam.position, terrain);
      cam.lookAt(this.tlp);
    } else {
      const d = 65 * look.k;
      cam.position.copy(this.tlp).add(new THREE.Vector3(0, d, 0));
      cam.up.set(Math.sin(heading0 + look.yaw), 0, -Math.cos(heading0 + look.yaw));
      cam.lookAt(this.tlp);
      cam.up.copy(up);
    }
  }
}

function keepAbove(p, terrain) {
  const g = Math.max(terrain.height(p.x, -p.z), 0) + 3;
  if (p.y < g) p.y = g;
}

// ---------------------------------------------------------------- scia
class Trail {
  constructor(color, opacity, max = 4000) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setDrawRange(0, 0);
    this.line = new THREE.Line(this.geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
    this.line.frustumCulled = false;
    this.line.renderOrder = 8;   // dopo il mare (trasparente), altrimenti lo copre
    this.n = 0;
  }
  setFrames(frames, lift = 1) {
    const step = Math.max(1, Math.ceil(frames.length / this.max));
    let n = 0;
    for (let i = 0; i < frames.length && n < this.max; i += step) {
      const f = frames[i];
      this.pos[n * 3] = f.x; this.pos[n * 3 + 1] = f.z + lift; this.pos[n * 3 + 2] = -f.y; n++;
    }
    this.n = n; this.step = step; this.frames = frames; this.t0 = frames.length ? frames[0].t : 0;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.setDrawRange(0, n);
    this.geo.computeBoundingSphere();
  }
  // traccia fino al tempo t (solo gli ultimi 'win' secondi, se indicato)
  upTo(t, win = 0) {
    if (!this.frames) return;
    const tt = t - this.t0;
    if (tt < 0) { this.geo.setDrawRange(0, 0); return; }
    const i = Math.min(this.n, Math.ceil((tt * REC_HZ) / this.step) + 1);
    const i0 = win > 0 ? Math.max(0, Math.floor(((tt - win) * REC_HZ) / this.step)) : 0;
    this.geo.setDrawRange(i0, Math.max(0, i - i0));
  }
  push(x, y, z) {
    if (this.n >= this.max) return;
    this.pos[this.n * 3] = x; this.pos[this.n * 3 + 1] = z + 1; this.pos[this.n * 3 + 2] = -y;
    this.n++;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.setDrawRange(0, this.n);
  }
  clear() { this.n = 0; this.frames = null; this.geo.setDrawRange(0, 0); }
}

// barca dei corsi SIV: segna la zona delle manovre sul mare
function makeBoat() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.5 });
  const red = new THREE.MeshStandardMaterial({ color: 0xd8382c, roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a3440, roughness: 0.4 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 7.5), white);
  hull.position.y = 0.3;
  const bow = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.4, 4), white);
  bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1, 1, 0.55); bow.position.set(0, 0.3, -4.9);
  const band = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.2, 7.55), red);
  band.position.y = 0.55;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 2.2), white);
  cabin.position.set(0, 1.25, 0.8);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.45, 2.0), dark);
  glass.position.set(0, 1.4, 0.8);
  g.add(hull, bow, band, cabin, glass);
  // scia a poppa e boe arancioni attorno
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(3, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false }));
  wake.rotation.x = -Math.PI / 2; wake.position.set(0, 0.05, 10.5);
  g.add(wake);
  const buoyM = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.4, emissive: 0x401800 });
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), buoyM);
    b.position.set(Math.cos(a) * 60, 0.4, Math.sin(a) * 60);
    g.add(b);
  }
  g.scale.setScalar(1.6);
  return g;
}

// ---------------------------------------------------------------- scuola
export class School {
  constructor(ctx) {
    this.ctx = ctx;
    this.lesson = null; this.variant = null; this.rec = null; this.base = null;
    this.cache = new Map();
    this.t = 0; this.speed = 0.5; this.playing = false; this.view = 'dietro'; this.pip = !ctx.isTouch;
    this.sayIdx = 0; this.markIdx = 0; this.trial = null;
    this.pose = { input: {} };
    this.narr = new Narrator($('sc-say'));
    this.narr.setOn(ctx.coach.mode === 'voce');
    this.score = new ScoreView($('sc-canvas'), (t, ph) => this.onSeek(t, ph));
    this.cams = { main: new SchoolCam(ctx.camera) };
    this.pipCams = VIEWS.map(() => new THREE.PerspectiveCamera(55, 16 / 9, 0.3, 200000));
    this.pipRigs = this.pipCams.map((c) => new SchoolCam(c));
    this.trailAll = new Trail(0xffffff, 0.22);
    this.trailNow = new Trail(0xffc845, 0.95);
    this.trailUser = new Trail(0x7cc4ff, 0.95);
    ctx.scene.add(this.trailAll.line, this.trailNow.line, this.trailUser.line);
    this.showTrails(false);
    this.ghost = null;
    this.boat = makeBoat();
    this.boat.position.set(ZONE.x, 0.2, -ZONE.y);
    this.boat.visible = false;
    ctx.scene.add(this.boat);
    this.buildUI();
    window.addEventListener('resize', () => { if (this.rec) this.score.layout(); });
  }

  // ------------------------------------------------------------ interfaccia
  buildUI() {
    const list = $('sc-groups');
    list.innerHTML = '';
    for (const g of GROUPS) {
      const sec = document.createElement('section');
      sec.innerHTML = `<label>${g.label}</label>`;
      const box = document.createElement('div');
      box.className = 'sc-cards';
      for (const L of LESSONS.filter((l) => l.group === g.id)) {
        const b = document.createElement('button');
        b.className = 'sc-card';
        b.innerHTML = `<b>${L.title}</b><small>${L.short}</small>${L.wing === 'enc' ? '<i>EN-C</i>' : ''}`;
        b.onclick = () => this.begin(L.id);
        box.appendChild(b);
      }
      sec.appendChild(box);
      list.appendChild(sec);
    }
    $('sc-list-close').onclick = () => this.closeList();
    const seg = (id, items, cur, fn) => {
      const el = $(id); el.innerHTML = '';
      for (const [v, lab] of items) {
        const b = document.createElement('button');
        b.textContent = lab; b.dataset.v = v;
        b.className = String(v) === String(cur) ? 'on' : '';
        b.onclick = () => { [...el.children].forEach((c) => c.classList.toggle('on', c === b)); fn(v); };
        el.appendChild(b);
      }
    };
    seg('sc-views', VIEWS.map((v) => [v, VIEW_LABEL[v]]), this.view, (v) => this.setView(v));
    seg('sc-speeds', [[0.25, '×¼'], [0.5, '×½'], [1, '×1']], this.speed, (v) => this.setSpeed(+v));
    $('sc-pip').onclick = () => { this.pip = !this.pip; this.syncButtons(); };
    $('sc-voice').onclick = () => { this.narr.setOn(!this.narr.on); this.syncButtons(); };
    $('sc-play').onclick = () => this.togglePlay();
    $('sc-restart').onclick = () => { this.seek(0); this.playing = true; this.syncButtons(); };
    $('sc-exit').onclick = () => (this.inManeuver() ? this.endTrial('stop') : this.exit());
    $('sc-try').onclick = () => (this.inManeuver() ? this.endTrial('stop') : this.trial ? this.backToDemo() : this.startTrial());
    $('sc-other').onclick = () => { this.exit(true); this.openList(); };
    $('sr-again').onclick = () => this.retry();
    $('sr-fly').onclick = () => this.keepFlying();
    $('sc-go').onclick = () => this.beginManeuver();
    $('sr-demo').onclick = () => { $('sc-result').classList.add('hidden'); this.backToDemo(); };
    $('sr-list').onclick = () => { $('sc-result').classList.add('hidden'); this.exit(true); this.openList(); };
    window.addEventListener('keydown', (e) => this.onKey(e));
    // bretelle A/B a schermo (prova guidata sul telefono)
    const hold = (id, key, val) => {
      const el = $(id);
      const on = (e) => { e.preventDefault(); e.stopPropagation(); this.ctx.input.analog[key] = val; el.classList.add('active'); };
      const off = () => { this.ctx.input.analog[key] = 0; el.classList.remove('active'); };
      el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('pointerleave', off);
    };
    hold('sc-tal', 'aL', 0.7); hold('sc-tar', 'aR', 0.7); hold('sc-tb', 'bB', 1);
    $('sc-tears').onclick = () => this.ctx.flight().toggleEars();
  }

  onKey(e) {
    if (this.trial && e.code === 'KeyI' && !e.repeat) { this.beginManeuver(); return; }
    if (!this.active || this.trial) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
    const k = e.code;
    if (k === 'Space') { e.preventDefault(); this.togglePlay(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); this.seek(this.t - 2); }
    else if (k === 'ArrowRight') { e.preventDefault(); this.seek(this.t + 2); }
    else if (k === 'Digit1' || k === 'Digit2' || k === 'Digit3') this.setView(VIEWS[+k.slice(-1) - 1]);
    else if (k === 'KeyC' || k === 'KeyV') this.setView(VIEWS[(VIEWS.indexOf(this.view) + 1) % VIEWS.length]);
    else if (k === 'Escape') this.exit();
  }

  syncButtons() {
    $('sc-play').textContent = this.playing ? '❚❚' : '▶';
    $('sc-pip').classList.toggle('on', this.pip);
    $('sc-voice').classList.toggle('on', this.narr.on);
    $('sc-voice').textContent = this.narr.on ? 'voce' : 'testo';
    [...$('sc-views').children].forEach((c) => c.classList.toggle('on', c.dataset.v === this.view));
    [...$('sc-speeds').children].forEach((c) => c.classList.toggle('on', +c.dataset.v === this.speed));
    $('sc-pips').classList.toggle('hidden', !this.pip);
    $('sc-try').textContent = this.trial ? 'Fine prova' : 'Prova tu';
    $('sc-go').classList.toggle('hidden', !this.trial || this.inManeuver());
    $('sc-zone').classList.toggle('hidden', !this.trial || this.inManeuver());
    $('school').classList.toggle('trial', !!this.trial);
    document.body.classList.toggle('sctrial', !!this.trial);
    requestAnimationFrame(() => {
      const b = document.querySelector('.sc-bottom');
      if (b) document.documentElement.style.setProperty('--scb', Math.round(b.getBoundingClientRect().height + 16) + 'px');
    });
    $('sc-exit').textContent = this.inManeuver() ? 'Interrompi' : 'Esci';
  }

  openList() { this.ctx.onOpenList(); $('sc-list').classList.remove('hidden'); }
  closeList() { $('sc-list').classList.add('hidden'); this.ctx.onCloseList(); }

  // ------------------------------------------------------------ dimostrazione
  record(variant) {
    const key = this.lesson.id + '/' + (variant ? variant.id : '') + '/' + this.ctx.takeoff().site.id + this.ctx.takeoff().heading;
    if (!this.cache.has(key)) {
      const to = this.ctx.takeoff();
      const rec = simulate(this.lesson, variant, { terrain: this.ctx.terrain, sites: this.ctx.sites, spot: SCHOOL_SPOT, takeoff: to.site, heading: to.heading });
      this.cache.set(key, rec);
    }
    return this.cache.get(key);
  }

  begin(id, variantId = '') {
    $('sc-list').classList.add('hidden');
    this.lesson = lessonById(id);
    this.view = this.lesson.view || 'dietro';
    this.base = this.record(null);
    this.active = true;
    this.boat.visible = true;
    this.ctx.onEnter();
    $('school').classList.remove('hidden');
    $('sc-name').textContent = this.lesson.title;
    this.buildVariants();
    this.setVariant(variantId);
  }

  buildVariants() {
    const el = $('sc-vars'); el.innerHTML = '';
    const items = [{ id: '', title: 'la dimostrazione' }, ...(this.lesson.variants || [])];
    for (const v of items) {
      const b = document.createElement('button');
      b.className = 'chip'; b.dataset.v = v.id;
      b.textContent = v.id ? '…' + v.title : v.title;
      b.onclick = () => this.setVariant(v.id);
      el.appendChild(b);
    }
  }

  setVariant(id) {
    const v = (this.lesson.variants || []).find((x) => x.id === id) || null;
    this.variant = v;
    this.rec = v ? this.record(v) : this.base;
    [...$('sc-vars').children].forEach((c) => c.classList.toggle('on', c.dataset.v === (id || '')));
    $('sc-variant').textContent = v ? 'cosa succede se ' + v.title : '';
    this.ctx.ensureWing(WINGS[this.rec.wing]);
    this.score.set(this.rec, this.lesson);
    const man = this.rec.frames.filter((x) => x.t >= (this.rec.cut || 0));
    this.trailAll.setFrames(man);
    this.trailNow.setFrames(man);
    this.h0 = man.length ? man[0].psi : 0;
    this.trailUser.clear();
    this.showTrails(true);
    this.trailUser.line.visible = false;
    this.cams.main.reset(); this.pipRigs.forEach((r) => r.reset());
    this.ctx.rig.yawOff = 0; this.ctx.rig.pitchOff = 0; this.ctx.rig.dist = 24;
    // una variante parte poco prima del punto in cui si separa dalla dimostrazione
    let t0 = 0;
    if (v && this.rec.wing === this.base.wing) {
      const A = this.base.frames, B = this.rec.frames;
      for (let i = 0; i < Math.min(A.length, B.length); i++) {
        const a = A[i], b = B[i];
        if (Math.abs(a.bL - b.bL) + Math.abs(a.bR - b.bR) + Math.abs(a.ws - b.ws) + Math.abs(a.bB - b.bB) + Math.abs(a.bar - b.bar) + Math.abs(a.aL - b.aL) > 0.02) { t0 = Math.max(0, a.t - 4); break; }
      }
    }
    this.seek(t0);
    this.playing = true;
    this.syncButtons();
  }

  setView(v) {
    this.view = v; this.cams.main.reset();
    this.ctx.rig.yawOff = 0; this.ctx.rig.pitchOff = 0; this.ctx.rig.dist = 24;
    this.syncButtons();
  }

  setSpeed(k) {
    this.speed = k;
    if (this.trial) this.ctx.setTrialSpeed(k);
    this.syncButtons();
  }

  togglePlay() {
    if (!this.rec) return;
    if (!this.playing && this.t >= this.score.dur - 0.05) this.seek(0);
    this.playing = !this.playing;
    if (!this.playing) this.narr.cancel(true);
    this.syncButtons();
  }

  onSeek(t, ph) {
    if (ph === 'start') { this.wasPlaying = this.playing; this.playing = false; }
    this.seek(t);
    if (ph === 'end') { this.playing = this.wasPlaying; this.syncButtons(); }
  }

  seek(t) {
    const jump = Math.abs(t - this.t) > 0.5;
    this.t = clamp(t, 0, this.score.dur);
    if (jump) { this.cams.main.reset(); this.pipRigs.forEach((r) => r.reset()); }
    this.narr.cancel(true);
    this.sayIdx = this.rec.says.findIndex((s) => s.t >= this.t - 1e-6);
    if (this.sayIdx < 0) this.sayIdx = this.rec.says.length;
    // mostra l'ultima frase gia' detta
    const prev = this.rec.says.filter((s) => s.t < this.t - 1e-6).pop();
    $('sc-say').textContent = prev ? prev.text : '';
    this.markIdx = this.rec.marks.findIndex((m) => m.t >= this.t);
    if (this.markIdx < 0) this.markIdx = this.rec.marks.length;
    this.syncButtons();
  }

  showTrails(on) { this.trailsOn = on; this.trailAll.line.visible = on; this.trailNow.line.visible = on; }

  // scia adatta alla vista: dall'alto tutta la traccia, di lato gli ultimi secondi, da dietro pochissimo
  trailsFor(view) {
    if (!this.trailsOn) return;
    const trial = !!this.trial;
    this.trailAll.line.visible = view === 'alto';
    this.trailNow.line.visible = !trial;
    if (!trial) this.trailNow.upTo(this.tNow || 0, view === 'alto' ? 0 : view === 'lato' ? 10 : 0.01);
    if (trial) this.trailUser.line.visible = view !== 'dietro';
  }

  // posa della vela per il modello 3D a partire da un fotogramma
  poseFrom(fr) {
    const p = this.pose;
    Object.assign(p, fr);
    p.input = { bL: fr.bL, bR: fr.bR, bar: fr.bar, bB: fr.bB, aL: fr.aL, aR: fr.aR };
    p.wing = WINGS[this.rec.wing];
    return p;
  }

  canopyCenter(glider) {
    glider.att.updateMatrixWorld(true);
    return glider.att.localToWorld(new THREE.Vector3(0, (this.ctx.glider().wing.lines || 7) * 0.5, 0));
  }

  updateDemo(dt) {
    if (!this.rec) return;
    const ctx = this.ctx;
    // avanza (aspettando la voce quando una frase non e' ancora finita)
    if (this.playing) {
      const next = this.rec.says[this.sayIdx];
      const waiting = next && this.t + dt * this.speed >= next.t && this.narr.busy();
      if (!waiting) this.t += dt * this.speed;
      $('school').classList.toggle('waiting', !!waiting);
      while (this.sayIdx < this.rec.says.length && this.rec.says[this.sayIdx].t <= this.t) {
        const s = this.rec.says[this.sayIdx++];
        if (!this.narr.busy()) this.narr.say(s.text);
        else { this.sayIdx--; break; }
      }
      while (this.markIdx < this.rec.marks.length && this.rec.marks[this.markIdx].t <= this.t) {
        const mk = this.rec.marks[this.markIdx++];
        if (mk.type === 'collapse' || mk.type === 'frontal') ctx.vario.flap();
      }
      if (this.t >= this.score.dur) { this.t = this.score.dur; this.playing = false; this.syncButtons(); }
    }
    this.fov(true);
    this.viewOffset(true);
    const fr = sampleRec(this.rec, this.t);
    const pose = this.poseFrom(fr);
    const glider = ctx.glider();
    glider.update(pose);
    ctx.shadow().update(pose, ctx.terrain, ctx.sky.sunDir);
    const T = this.canopyCenter(glider);
    const rig = ctx.rig;
    // al salto dal decollo alla zona delle manovre la telecamera riparte da capo
    const seg = this.t < (this.rec.cut || 0) ? 0 : 1;
    if (seg !== this.seg) { this.seg = seg; this.cams.main.reset(); this.pipRigs.forEach((r) => r.reset()); }
    const h0 = seg ? this.h0 : this.rec.frames[0].psi;
    this.cams.main.place(this.view, T, pose.psi, h0, dt, { yaw: rig.yawOff, pitch: rig.pitchOff, k: rig.dist / 24 }, ctx.terrain);
    if (this.pip) this.placePips(T, pose.psi, h0, dt);
    this.tNow = this.t;
    this.trailsFor(this.view);
    this.score.draw(this.t);
    this.readout(pose);
    const ph = this.rec.phases.filter((p) => p.t <= this.t + 1e-6).pop();
    $('sc-phase').textContent = ph ? ph.label : '';
    ctx.vario.setRate(0);
    ctx.vario.setFlight(fr.V, WINGS[this.rec.wing].vtrim, 'normale');
  }

  placePips(T, psi, h0, dt, trial) {
    // in prova la vista principale "da dietro" e' quella del volo: i riquadri mostrano lato e alto
    const others = trial && this.view === 'dietro' ? ['lato', 'alto'] : VIEWS.filter((v) => v !== this.view);
    others.forEach((v, i) => {
      const r = this.pipRigs[i];
      if (r.view !== v) { r.reset(); r.view = v; }
      r.place(v, T, psi, h0, dt, { yaw: 0, pitch: 0, k: 1 }, this.ctx.terrain);
    });
    const labs = $('sc-pips').children;
    others.forEach((v, i) => { labs[i].textContent = VIEW_LABEL[v]; });
  }

  // due riquadri con le altre viste
  renderPips(renderer, scene) {
    if (!this.pip || !this.active) return;
    const els = [...$('sc-pips').children];
    const H = window.innerHeight;
    renderer.setScissorTest(true);
    els.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.width < 10) return;
      const cam = this.pipCams[i];
      this.trailsFor(this.pipRigs[i].view);
      cam.aspect = r.width / r.height; cam.updateProjectionMatrix();
      renderer.setViewport(r.left, H - r.bottom, r.width, r.height);
      renderer.setScissor(r.left, H - r.bottom, r.width, r.height);
      renderer.render(scene, cam);
    });
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, window.innerWidth, H);
    this.trailsFor(this.trial && this.view === 'dietro' ? 'dietro' : this.view);
  }

  readout(p) {
    const vz = p.vz;
    $('sc-read').innerHTML = `<span><b>${Math.round(Math.abs(p.phi) / DEG)}°</b> inclinazione</span><span><b>${p.n.toFixed(1)}</b> g</span>`
      + `<span><b class="${vz < -4 ? 'dn' : vz > 0.3 ? 'up' : ''}">${(vz > 0 ? '+' : '') + vz.toFixed(1)}</b> m/s</span><span><b>${Math.round(p.V * 3.6)}</b> km/h</span><span><b>${Math.round(p.z)}</b> m</span>`
      + (p.mode && p.mode !== 'normale' ? `<span class="mode">${p.mode === 'stalloB' ? 'stallo in B' : p.mode}</span>` : '');
  }

  exit(silent) {
    this.narr.cancel();
    this.active = false; this.playing = false; this.rec = null;
    this.boat.visible = false;
    if (this.trial) this.stopTrialFlight();
    this.showTrails(false); this.trailUser.line.visible = false;
    $('school').classList.add('hidden');
    $('sc-result').classList.add('hidden');
    this.fov(false);
    this.viewOffset(false);
    this.ctx.onExit(silent);
  }

  backToDemo() {
    if (this.trial) this.stopTrialFlight();
    this.ctx.onEnter();
    $('school').classList.remove('hidden');
    this.setVariant(this.variant ? this.variant.id : '');
  }

  // ------------------------------------------------------------ prova guidata: dal decollo, in aria vera
  startTrial() {
    const L = this.lesson;
    this.narr.cancel();
    this.rec = this.base; this.variant = null;
    [...$('sc-vars').children].forEach((c) => c.classList.toggle('on', c.dataset.v === ''));
    $('sc-variant').textContent = 'prova guidata';
    $('sc-result').classList.add('hidden');
    this.ghostRemove();
    this.ctx.startTrialFlight(L, WINGS[L.wing]);
    this.trial = { phase: 'trasferimento', frames: [], marks: [], t0: 0, nextRec: 0, sayIdx: 0, lastT: 0, crav: false, told: {} };
    this.ctx.coach.school = null;
    this.showTrails(false); this.trailUser.clear(); this.trailUser.line.visible = false;
    this.view = 'dietro'; this.cams.main.reset();
    this.setTransfer(true);
    this.narr.say(`Prova guidata: ${L.title.toLowerCase()}. Decolla e porta la vela sopra la zona delle manovre, sul mare davanti a Letojanni, dove c'è la barca. Ti servono almeno ${this.needAlt()} metri sull'acqua.`, false);
  }

  // quota minima sul mare per cominciare: quella che la manovra consuma, piu' un margine
  needAlt() { return Math.max(350, Math.ceil((this.base.stats.zLost + 200) / 50) * 50); }
  inZone(f) { return Math.hypot(f.x - ZONE.x, f.y - ZONE.y) < ZONE.r; }
  inManeuver() { return !!this.trial && this.trial.phase === 'manovra'; }

  setTransfer(on) {
    $('school').classList.toggle('transfer', on);
    this.ctx.setTrialHud(on);
    if (on) { this.viewOffset(false); document.querySelectorAll('.cbar .ghost').forEach((g) => g.classList.add('hidden')); }
    this.syncButtons();
  }

  // lo spartito della sola manovra (dopo il salto dal decollo), con i tempi che partono da zero
  maneuverRec() {
    const b = this.base;
    if (b._man) return b._man;
    const c = b.cut || 0;
    const sh = (a) => a.filter((x) => x.t >= c - 1e-6).map((x) => ({ ...x, t: x.t - c }));
    b._man = { lesson: b.lesson, wing: b.wing, cut: 0, frames: sh(b.frames), phases: sh(b.phases), says: sh(b.says).filter((x) => x.key !== 'cut'), marks: sh(b.marks), stats: b.stats };
    return b._man;
  }

  ghostRemove() {
    if (this.ghost) { this.ctx.scene.remove(this.ghost.root); this.ghost.dispose(); this.ghost = null; }
  }

  // la dimostrazione riportata dove sei tu: stessa partenza, stessa prua
  xfFrame(g) {
    const X = this.xf, dx = g.x - X.p0.x, dy = g.y - X.p0.y, c = Math.cos(X.d), sn = Math.sin(X.d);
    return { ...g, x: X.c0.x + dx * c + dy * sn, y: X.c0.y - dx * sn + dy * c, z: X.c0.z + (g.z - X.p0.z), psi: g.psi + X.d };
  }

  beginManeuver() {
    const tr = this.trial, f = this.ctx.flight();
    if (!tr || tr.phase === 'manovra') return;
    if (!this.inZone(f) || f.agl < this.needAlt()) {
      this.narr.say(this.inZone(f) ? `Sei troppo basso: ${Math.round(f.agl)} metri, ne servono ${this.needAlt()}. Cerca una termica.` : 'Prima porta la vela sopra la zona delle manovre, sul mare.', false);
      return;
    }
    const L = this.lesson, man = this.maneuverRec();
    const p0 = man.frames[0];
    this.xf = { p0, c0: { x: f.x, y: f.y, z: f.z }, d: wrapPi(f.psi - p0.psi) };
    this.man = man;
    Object.assign(tr, { phase: 'manovra', t0: f.t, frames: [], marks: [], nextRec: 0, lastT: 0, sayIdx: 0, crav: false });
    this.score.set(man, L, true);
    this.ghost = new GliderMesh(WINGS[L.wing], { ghost: true });
    this.ctx.scene.add(this.ghost.root);
    this.ctx.coach.school = { mute: new Set(L.mute || []) };
    document.querySelectorAll('.cbar .ghost').forEach((g) => g.classList.remove('hidden'));
    this.trailAll.setFrames(man.frames.map((x) => this.xfFrame(x)));
    this.showTrails(true); this.trailNow.line.visible = false;
    this.trailUser.clear(); this.trailUser.line.visible = true;
    this.ctx.setTrialSpeed(this.speed);
    this.setTransfer(false);
    this.cams.main.reset();
  }

  // il pannello dello spartito copre il basso dello schermo: sposto il centro della vista nello spazio libero
  viewOffset(on) {
    const cam = this.ctx.camera;
    if (!on) { if (cam.view && cam.view.enabled) cam.clearViewOffset(); return; }
    const W = window.innerWidth, H = window.innerHeight;
    const b = document.querySelector('.sc-bottom');
    const top = b ? b.getBoundingClientRect().top : H;
    const off = Math.round(Math.max(0, H / 2 - (50 + top) / 2));
    if (!cam.view || !cam.view.enabled || cam.view.offsetY !== off || cam.view.fullWidth !== W || cam.view.fullHeight !== H) cam.setViewOffset(W, H, 0, off, W, H);
  }

  // campo visivo: stretto (teleobiettivo) per osservare la vela, quello del pilota in volo da dietro
  fov(school) {
    const want = school ? (window.innerHeight < 560 ? 86 : 62) : this.ctx.userFov();
    if (this.fovNow !== want) { this.fovNow = want; this.ctx.rig.setHFov(want); }
  }

  // camera della prova: da dietro come in volo, oppure le viste della scuola
  trialCamera(f, glider, dt) {
    if (!this.trial) return false;
    if (!this.inManeuver()) { this.fov(false); this.viewOffset(false); return false; }
    this.fov(this.view !== 'dietro');
    this.viewOffset(true);
    const T = this.canopyCenter(glider);
    const h0 = this.xf ? this.man.frames[0].psi + this.xf.d : f.psi;
    if (this.pip) this.placePips(T, f.psi, h0, dt, true);
    if (this.view === 'dietro') return false;
    this.cams.main.place(this.view, T, f.psi, h0, dt, { yaw: this.ctx.rig.yawOff, pitch: this.ctx.rig.pitchOff, k: this.ctx.rig.dist / 24 }, this.ctx.terrain);
    return true;
  }

  updateTrial(f) {
    const tr = this.trial;
    if (!tr) return;
    if (tr.phase !== 'manovra') return this.updateTransfer(f);
    const man = this.man;
    const t = f.t - tr.t0;
    // registra i comandi del pilota e lo stato della vela
    if (t < tr.lastT - 0.01) { tr.frames = tr.frames.filter((x) => x.t <= t); tr.nextRec = t; this.trailUser.n = Math.min(this.trailUser.n, Math.floor(tr.frames.length / 6)); }
    tr.lastT = t;
    const crav = !!(f.cravL || f.cravR);
    if (tr.crav && !crav) tr.marks.push({ type: 'cravatOpen', t });
    tr.crav = crav;
    while (tr.nextRec <= t) {
      const fr = frameOf(f, f.input || {});
      fr.t = tr.nextRec;
      tr.frames.push(fr);
      if (tr.frames.length % 6 === 0) this.trailUser.push(f.x, f.y, f.z);
      tr.nextRec += 1 / REC_HZ;
    }
    // vela fantasma e comandi fantasma: dove sarebbe e cosa farebbe l'istruttore adesso
    const dur = this.score.dur;
    const g = this.xfFrame(sampleRec(man, Math.min(t, dur)));
    const wing = WINGS[man.wing];
    Object.assign(this.pose, g); this.pose.input = { bL: g.bL, bR: g.bR, bar: g.bar, bB: g.bB, aL: g.aL, aR: g.aR }; this.pose.wing = wing;
    this.ghost.update(this.pose);
    this.ghost.root.visible = t <= dur;
    const ahead = sampleRec(man, Math.min(t + 0.25, dur));
    const setG = (id, v) => { $(id).style.setProperty('--v', v.toFixed(3)); };
    const inp = f.input || {};
    setG('g-l', ahead.bL); setG('g-r', ahead.bR);
    $('g-a').style.bottom = `calc(${(ahead.bar * 100).toFixed(1)}% - 3px)`;
    $('g-l').classList.toggle('ok', Math.abs(inp.bL - ahead.bL) < 0.12);
    $('g-r').classList.toggle('ok', Math.abs(inp.bR - ahead.bR) < 0.12);
    $('g-a').classList.toggle('ok', Math.abs((inp.bar || 0) - ahead.bar) < 0.15);
    // promemoria per peso, bretelle e orecchie
    const todo = [];
    if (Math.abs(ahead.ws) > 0.3) todo.push(`peso ${ahead.ws > 0 ? 'a destra' : 'a sinistra'}${Math.abs((inp.ws || 0) - ahead.ws) < 0.35 ? ' ✓' : ''}`);
    if (ahead.aL > 0.3) todo.push('A sinistra giù' + ((inp.aL || 0) > 0.3 ? ' ✓' : ''));
    if (ahead.aR > 0.3) todo.push('A destra giù' + ((inp.aR || 0) > 0.3 ? ' ✓' : ''));
    if (ahead.bB > 0.3) todo.push('B giù' + ((inp.bB || 0) > 0.5 ? ' ✓' : ''));
    if (ahead.earsOn !== (f.earsOn ? 1 : 0)) todo.push(ahead.earsOn ? 'orecchie dentro (O)' : 'orecchie fuori (O)');
    $('sc-todo').textContent = todo.join(' · ');
    // frasi brevi dello spartito
    while (tr.sayIdx < man.says.length && man.says[tr.sayIdx].t <= t) {
      const sy = man.says[tr.sayIdx++];
      if (sy.cue) this.narr.say(sy.cue, false);
    }
    const ph = man.phases.filter((p) => p.t <= t + 1e-6).pop();
    $('sc-phase').textContent = ph ? ph.label : '';
    this.score.draw(t, tr.frames);
    this.readout(f);
    this.trailsFor(this.view);
    if (t > dur + 1.5) this.endTrial('end');
    else if (f.agl < 120) this.endTrial('low');
  }

  // prima e dopo la manovra si vola davvero: verso la zona, a prendere quota, o a terra
  updateTransfer(f) {
    const tr = this.trial;
    const d = Math.hypot(f.x - ZONE.x, f.y - ZONE.y), need = this.needAlt(), agl = Math.round(f.agl);
    const inZ = d < ZONE.r, ok = inZ && f.agl >= need;
    const brg = (Math.atan2(ZONE.x - f.x, ZONE.y - f.y) / DEG + 360) % 360;
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
    $('sc-zone').innerHTML = inZ
      ? (ok ? `Sopra la zona, <b>${agl} m</b> sul mare: quando sei pronto, <b>Inizia</b> (tasto I)` : `Sopra la zona ma basso: <b>${agl} m</b>, ne servono ${need}`)
      : `Zona manovre a <b>${(d / 1000).toFixed(1)} km</b> verso ${dirs[Math.round(brg / 45) % 8]} · quota sul suolo <b>${agl} m</b> (sul mare ne servono ${need})`;
    $('sc-go').disabled = !ok;
    if (ok && !tr.told.ok) { tr.told.ok = true; this.narr.say('Sei sopra la zona e hai quota. Guarda sotto e intorno, poi, quando sei pronto, inizia la manovra.', false); }
    if (inZ && !ok && !tr.told.low) { tr.told.low = true; this.narr.say(`Sei sopra la zona, ma ti servono ${need} metri. Torna verso il costone a prendere una termica.`, false); }
    if (!inZ) tr.told.ok = false;
    $('sc-phase').textContent = tr.phase === 'libero' ? 'volo libero' : 'trasferimento';
  }

  endTrial(reason) {
    const tr = this.trial;
    if (!tr || tr.phase !== 'manovra') return;
    const L = this.lesson;
    const f = this.ctx.flight();
    const evs = f.events.filter((e) => e.t >= tr.t0 - 0.01);
    const rec = { lesson: L.id, wing: f.wing.id, frames: tr.frames, events: evs, marks: tr.marks, phases: [], says: [] };
    const st = recStats(rec, L);
    const checks = L.goal(st);
    // aderenza allo spartito sui comandi chiave (solo dove lo spartito o il pilota usano quel comando)
    const keys = L.keys || ['bL', 'bR'];
    const acc = keys.map(() => ({ e: 0, n: 0 }));
    for (const fr of tr.frames) {
      if (fr.t > this.score.dur) break;
      const g = sampleRec(this.man, fr.t);
      keys.forEach((k, i) => {
        const a = k === 'ears' ? fr.earsOn : fr[k] || 0, b = k === 'ears' ? g.earsOn : g[k] || 0;
        if (Math.max(Math.abs(a), Math.abs(b)) < 0.06) return;
        acc[i].e += Math.min(1, Math.abs(a - b) / (k === 'ws' ? 2 : 1)); acc[i].n++;
      });
    }
    const used = acc.filter((x) => x.n > 0);
    const adh = used.length ? Math.round(100 * used.reduce((sum, x) => sum + (1 - Math.min(1, x.e / x.n / 0.45)), 0) / used.length) : 0;
    const allOk = checks.every((c) => c.ok);
    const why = reason === 'low' ? 'Troppo vicino all\'acqua: prova interrotta.' : reason === 'landed' ? 'Sei arrivato in acqua.' : reason === 'stop' ? 'Prova interrotta.' : '';
    const good = allOk && reason === 'end';
    $('sr-title').textContent = good ? `${L.title}: riuscita` : `${L.title}: da rivedere`;
    $('sr-title').className = good ? 'verdict top' : 'verdict warn';
    $('sr-list-items').innerHTML = (why ? `<div class="ko">${why}</div>` : '')
      + checks.map((c) => `<div class="${c.ok ? 'ok' : 'ko'}">${c.ok ? '✓' : '✗'} ${c.text}</div>`).join('')
      + `<div class="${adh > 75 ? 'ok' : 'ko'}">Aderenza allo spartito: ${adh}%</div>`
      + `<div>${Math.round(f.agl)} m sul mare, ${Math.round(Math.hypot(f.x - ZONE.x, f.y - ZONE.y))} m dal centro della zona</div>`;
    // dopo la manovra si continua a volare: di nuovo da qui se c'e' quota, altrimenti si torna a terra
    tr.phase = 'libero'; tr.told = {};
    this.ghostRemove();
    this.ctx.coach.school = null;
    $('sc-todo').textContent = '';
    this.setTransfer(true);
    const again = this.inZone(f) && f.agl >= this.needAlt() && reason !== 'landed';
    $('sr-again').textContent = again ? 'Riprova da qui' : 'Riprova dal decollo';
    $('sr-fly').classList.toggle('hidden', reason === 'landed');
    $('sc-result').classList.remove('hidden');
    this.ctx.pauseTrial(true);
    this.narr.say(good ? 'Bene, manovra riuscita.' : checks.filter((c) => !c.ok).map((c) => c.text).join('. ') || 'Prova interrotta.', false);
  }

  retry() {
    $('sc-result').classList.add('hidden');
    const f = this.ctx.flight();
    if (this.trial && this.inZone(f) && f.agl >= this.needAlt() && f.state === 'flying') { this.ctx.pauseTrial(false); this.beginManeuver(); }
    else this.startTrial();
  }

  keepFlying() {
    $('sc-result').classList.add('hidden');
    this.ctx.pauseTrial(false);
  }

  // atterrato fuori dalla manovra: la prova finisce e resta il resoconto del volo
  leaveForLanding() {
    this.ghostRemove();
    this.ctx.coach.school = null;
    this.trial = null;
    this.narr.cancel();
    $('school').classList.add('hidden');
    $('school').classList.remove('transfer');
    this.active = false;
    this.showTrails(false); this.trailUser.line.visible = false;
    this.fov(false); this.viewOffset(false);
    this.boat.visible = false;
    document.body.classList.remove('sctrial');
  }

  stopTrialFlight() {
    this.ghostRemove();
    this.ctx.coach.school = null;
    this.trial = null;
    this.trailUser.line.visible = false;
    $('sc-todo').textContent = '';
    $('school').classList.remove('transfer');
    document.querySelectorAll('.cbar .ghost').forEach((g) => g.classList.add('hidden'));
    this.ctx.endTrialFlight();
    this.syncButtons();
  }
}
