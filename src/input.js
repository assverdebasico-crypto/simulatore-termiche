// Comandi: tastiera, dita (o mouse) ai lati dello schermo, pedalina, inclinazione del telefono, gamepad.
// Tastiera: freni progressivi (tenere = virata piu' stretta). Ai lati dello schermo: si appoggia il dito
// dove capita e si trascina in giu' per frenare, verso il bordo per spostare anche il peso; lasciando,
// le mani tornano su. Pedalina in basso a sinistra: si spinge in su, col lucchetto resta dov'e'.
// Inclinazione (facoltativa): il telefono come un volante. Gamepad: grilletti = freni.

const LEFT = ['ArrowLeft', 'KeyA'];
const RIGHT = ['ArrowRight', 'KeyD'];
const BOTH = ['ArrowDown', 'KeyS'];
const BAR = ['ArrowUp', 'KeyW', 'Space'];
const A_L = ['Comma'];        // bretella A sinistra (chiusura indotta)
const A_R = ['Period'];       // bretella A destra
const B_B = ['KeyZ'];         // bretelle B (stallo in B)
const LOOK_L = ['KeyQ'];
const LOOK_R = ['KeyE'];
const ACTIONS = {
  KeyC: 'camera', KeyV: 'camera', KeyM: 'map', KeyP: 'pause', Escape: 'pause', KeyR: 'restart',
  KeyK: 'sound', KeyL: 'labels', KeyG: 'day', KeyT: 'timeFwd', KeyY: 'timeBack', KeyN: 'minimap', KeyH: 'help',
  KeyB: 'rewind', Backspace: 'rewind', Equal: 'faster', NumpadAdd: 'faster', BracketRight: 'faster',
  Minus: 'slower', NumpadSubtract: 'slower', BracketLeft: 'slower', Digit1: 'speed1', Numpad1: 'speed1',
  KeyF: 'fov', KeyX: 'lookReset', KeyU: 'wakes', KeyO: 'ears', KeyJ: 'reserve',
};
// gamepad standard: pulsante -> azione
const PAD_ACTIONS = { 1: 'rewind', 2: 'ears', 3: 'camera', 8: 'map', 9: 'pause', 12: 'faster', 13: 'slower', 10: 'lookReset' };

export class Input {
  constructor() {
    this.down = new Set();
    this.analog = { bL: 0, bR: 0, bar: 0, aL: 0, aR: 0, bB: 0 };     // dita, pedalina e tasti a schermo
    this.zoneWs = { l: 0, r: 0 };                // peso spostato trascinando verso il bordo
    this.tilt = { on: false, steer: 0, pitch: 0, ref: null, bL: 0, bR: 0, bar: 0, ws: 0 };
    this.onTouchUse = null;
    this.pad = { bL: 0, bR: 0, bar: 0, lookX: 0, lookY: 0, ws: 0, active: false };
    this.wsKb = 0;
    this.padPrev = [];
    this.state = { bL: 0, bR: 0, bar: 0, ws: 0, aL: 0, aR: 0, bB: 0 };
    this.look = { yaw: 0, pitch: 0 };            // velocita' di rotazione dello sguardo (rad/s)
    this.handlers = {};
    this.enabled = true;
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) return;
      const code = e.code;
      if ([...LEFT, ...RIGHT, ...BOTH, ...BAR, 'Backspace'].includes(code)) e.preventDefault();
      if (!e.repeat && ACTIONS[code]) this.fire(ACTIONS[code], e);
      this.down.add(code);
    });
    window.addEventListener('keyup', (e) => this.down.delete(e.code));
    window.addEventListener('blur', () => { this.down.clear(); for (const k of Object.keys(this.analog)) if (k !== 'bar' || !this.pedalLock) this.analog[k] = 0; this.zoneWs.l = this.zoneWs.r = 0; });
  }

  on(action, fn) { (this.handlers[action] ||= []).push(fn); }
  fire(action, e) { (this.handlers[action] || []).forEach((f) => f(e)); }

  // barra a schermo: il valore segue il puntatore lungo la barra (vert. verso il basso o verso l'alto)
  bindBar(el, which, dir = 'down') {
    const track = el.querySelector('.track') || el;
    const valueAt = (e) => {
      const r = track.getBoundingClientRect();
      const f = dir === 'down' ? (e.clientY - r.top) / r.height : (r.bottom - e.clientY) / r.height;
      return Math.min(1, Math.max(0, f));
    };
    let id = null;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      id = e.pointerId; el.setPointerCapture(id);
      this.analog[which] = Math.max(0.05, valueAt(e));
      el.classList.add('active');
    });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) this.analog[which] = valueAt(e); });
    const up = (e) => { if (e.pointerId !== id) return; id = null; this.analog[which] = 0; el.classList.remove('active'); };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // zona del freno ai lati dello schermo: la corsa parte da dove si appoggia il dito
  bindZone(el, which, sx) {
    const guide = el.querySelector('.bguide'), knob = guide && guide.querySelector('b');
    let id = null, top = 0, x0 = 0, range = 200, r = null;
    const set = (e) => {
      const v = Math.min(1, Math.max(0, (e.clientY - top) / range));
      this.analog[which] = v;
      const out = (x0 - e.clientX) * -sx - 14;            // verso il bordo, oltre una piccola tolleranza
      this.zoneWs[sx < 0 ? 'l' : 'r'] = sx * Math.min(1, Math.max(0, out / 55));
      if (knob) { knob.style.top = (v * range) + 'px'; knob.style.left = (e.clientX - x0) + 'px'; }
    };
    el.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      e.preventDefault(); e.stopPropagation();
      id = e.pointerId; el.setPointerCapture(id);
      r = el.getBoundingClientRect();
      range = Math.max(130, Math.min(320, window.innerHeight * 0.46));
      top = Math.max(r.top - 30, Math.min(e.clientY - 3, r.bottom - range - 4));
      x0 = e.clientX;
      if (guide) { guide.style.left = (x0 - r.left) + 'px'; guide.style.top = (top - r.top) + 'px'; guide.style.height = range + 'px'; }
      el.classList.add('active');
      set(e);
      if (this.onTouchUse) this.onTouchUse('zone');
    });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(e); });
    const up = (e) => {
      if (e.pointerId !== id) return;
      id = null; this.analog[which] = 0; this.zoneWs[sx < 0 ? 'l' : 'r'] = 0; el.classList.remove('active');
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // pedalina dell'acceleratore: si spinge in su; il lucchetto (in basso a destra) la tiene dov'e'
  bindPedal(el, view) {
    let id = null, y0 = 0, v0 = 0;
    const range = () => Math.max(80, Math.min(170, window.innerHeight * 0.24));
    el.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      e.preventDefault(); e.stopPropagation();
      const r = el.getBoundingClientRect();
      if (e.clientX > r.right - r.width * 0.22 && e.clientY > r.top + r.height * 0.55) {
        this.pedalLock = view.locked = !view.locked;
        if (!view.locked) this.analog.bar = 0;
        view.key = '';
        return;
      }
      id = e.pointerId; el.setPointerCapture(id);
      y0 = e.clientY; v0 = view.locked ? this.analog.bar : 0;
      el.classList.add('active');
      if (this.onTouchUse) this.onTouchUse('pedal');
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      this.analog.bar = Math.min(1, Math.max(0, v0 + (y0 - e.clientY) / range()));
    });
    const up = (e) => {
      if (e.pointerId !== id) return;
      id = null; el.classList.remove('active');
      if (!view.locked) this.analog.bar = 0;
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.pedalLock = view.locked = true;
      this.analog.bar = Math.min(1, Math.max(0, this.analog.bar - e.deltaY / 600));
      view.key = '';
    }, { passive: false });
  }

  releasePedal(view) { this.pedalLock = false; if (view) { view.locked = false; view.key = ''; } this.analog.bar = 0; }

  // ------------------------------------------------------------ telefono come volante
  // Si usa il vettore di gravita' nel piano dello schermo, rispetto a come si teneva il telefono
  // all'inizio del volo: girarlo come un volante frena da quella parte (e sposta un po' il peso),
  // inclinarlo verso di se' frena con tutte e due, inclinarlo via spinge l'acceleratore.
  // Va chiamata da un tocco: su iPhone il permesso si chiede solo cosi'.
  async enableTilt(on) {
    const T = this.tilt;
    if (!on) { T.on = false; T.ref = null; T.bL = T.bR = T.bar = T.ws = 0; return true; }
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        const p = await DeviceMotionEvent.requestPermission();
        if (p !== 'granted') return false;
      }
    } catch { return false; }
    if (!this.motionBound) {
      this.motionBound = true;
      window.addEventListener('devicemotion', (e) => this.onMotion(e));
    }
    T.on = true; T.ref = null;
    return typeof DeviceMotionEvent !== 'undefined';
  }

  recenterTilt() { this.tilt.ref = null; }

  onMotion(e) {
    const T = this.tilt;
    const g = e.accelerationIncludingGravity;
    if (!T.on || !g || g.x === null) return;
    const ang = ((screen.orientation && screen.orientation.angle) ?? window.orientation ?? 0) * Math.PI / 180;
    // assi dello schermo nelle coordinate del telefono
    const ux = Math.sin(ang), uy = Math.cos(ang);            // in alto sullo schermo
    const rx = Math.cos(ang), ry = -Math.sin(ang);           // a destra sullo schermo
    let up = g.x * ux + g.y * uy, right = g.x * rx + g.y * ry, z = g.z || 0;
    if (!T.ref) {
      // stesso verso su Android e iPhone: la gravita' "in su" e' positiva
      const s = up < 0 ? -1 : 1;
      T.sign = s;
      T.ref = { roll: Math.atan2(right * s, up * s), pitch: Math.atan2(z * s, Math.hypot(up, right)) };
    }
    const s = T.sign;
    up *= s; right *= s; z *= s;
    const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    const steer = wrap(Math.atan2(right, up) - T.ref.roll) * 180 / Math.PI;      // + = volante a sinistra
    const pitch = (Math.atan2(z, Math.hypot(up, right)) - T.ref.pitch) * 180 / Math.PI;   // + = cima via da se'
    T.steer += (steer - T.steer) * 0.35; T.pitch += (pitch - T.pitch) * 0.35;
    const k = (v, d0, d1) => Math.min(1, Math.max(0, (Math.abs(v) - d0) / (d1 - d0)));
    const turn = k(T.steer, 3, 32) * 0.8;
    const sym = T.pitch < 0 ? k(T.pitch, 6, 30) * 0.75 : 0;
    T.bL = Math.min(1, sym + (T.steer > 0 ? turn : 0));
    T.bR = Math.min(1, sym + (T.steer < 0 ? turn : 0));
    T.ws = (T.steer > 0 ? -1 : 1) * k(T.steer, 3, 32) * 0.6;
    T.bar = T.pitch > 0 ? k(T.pitch, 9, 28) : 0;
  }

  isDown(list) { return list.some((c) => this.down.has(c)); }

  pollPad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = [...pads].find((p) => p && p.connected);
    const P = this.pad;
    if (!gp) { P.active = false; P.bL = P.bR = P.bar = P.lookX = P.lookY = P.ws = 0; return; }
    const b = (i) => (gp.buttons[i] ? gp.buttons[i].value : 0);
    const dz = (v) => (Math.abs(v) < 0.12 ? 0 : v);
    P.bL = b(6); P.bR = b(7);
    P.bar = Math.max(b(0), b(5), Math.max(0, -dz(gp.axes[1] || 0)));
    P.lookX = dz(gp.axes[2] || 0); P.lookY = dz(gp.axes[3] || 0);
    P.ws = dz(gp.axes[0] || 0);
    // freno sinistro/destro anche dal grilletto superiore sinistro tenuto (virata progressiva)
    if (b(4) > 0.5) P.bL = Math.max(P.bL, 0.5);
    P.active = P.bL + P.bR + P.bar > 0.02 || P.active;
    gp.buttons.forEach((btn, i) => {
      const pressed = btn.pressed;
      if (pressed && !this.padPrev[i] && PAD_ACTIONS[i]) this.fire(PAD_ACTIONS[i]);
      this.padPrev[i] = pressed;
    });
  }

  update(dt) {
    dt = Math.max(0, Math.min(dt, 0.1));
    const s = this.state;
    this.pollPad();
    const L = this.look;
    L.yaw = (this.isDown(LOOK_R) ? 1.6 : 0) - (this.isDown(LOOK_L) ? 1.6 : 0) + this.pad.lookX * 2.2;
    L.pitch = this.pad.lookY * 1.4;
    if (!this.enabled) {
      for (const k of ['bL', 'bR', 'bar', 'aL', 'aR', 'bB']) s[k] = Math.max(0, s[k] - dt * 3);
      s.ws = 0; return s;
    }
    // Shift + frecce: spostamento del peso nell'imbrago invece dei freni
    const shift = this.down.has('ShiftLeft') || this.down.has('ShiftRight');
    const both = this.isDown(BOTH);
    const l = both || (!shift && this.isDown(LEFT));
    const r = both || (!shift && this.isDown(RIGHT));
    const wsT = shift ? (this.isDown(RIGHT) ? 1 : 0) - (this.isDown(LEFT) ? 1 : 0) : 0;
    this.wsKb += Math.max(-dt * 2.5, Math.min(dt * 2.5, wsT - this.wsKb));
    const tw = this.tilt.on ? this.tilt.ws : 0;
    const zw = this.zoneWs.l + this.zoneWs.r;
    s.ws = [this.pad.ws, this.wsKb, zw, tw].reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
    const bar = this.isDown(BAR);
    const ramp = (v, on, up = 0.8, dn = 2.4) => {
      if (on) return Math.min(1, (v < 0.16 ? 0.16 : v) + up * dt);
      return Math.max(0, v - dn * dt);
    };
    // la tastiera rampa; barre a schermo e gamepad sono analogici: vince il valore piu' alto
    this.kb = this.kb || { bL: 0, bR: 0, bar: 0 };
    const kb = this.kb;
    kb.bL = ramp(kb.bL, l);
    kb.bR = ramp(kb.bR, r);
    kb.bar = ramp(kb.bar, bar, 1.1, 2.5);
    const A = this.analog, P = this.pad;
    // le mani sui comandi seguono il comando, con un piccolo ritardo
    const follow = (cur, tgt) => Math.min(1, Math.max(0, cur + (tgt - cur) * (1 - Math.exp(-dt / 0.08))));
    const T = this.tilt.on ? this.tilt : { bL: 0, bR: 0, bar: 0 };
    s.bL = follow(s.bL, Math.max(kb.bL, A.bL, P.bL, T.bL));
    s.bR = follow(s.bR, Math.max(kb.bR, A.bR, P.bR, T.bR));
    s.bar = follow(s.bar, Math.max(kb.bar, A.bar, P.bar, T.bar));
    // bretelle: le A si tirano di colpo (a meta'), le B si portano giu' in un secondo
    kb.aL = ramp(kb.aL || 0, this.isDown(A_L), 3, 4); kb.aR = ramp(kb.aR || 0, this.isDown(A_R), 3, 4);
    kb.bB = ramp(kb.bB || 0, this.isDown(B_B), 1.2, 3);
    s.aL = follow(s.aL, Math.max(Math.min(kb.aL, 0.65), A.aL));
    s.aR = follow(s.aR, Math.max(Math.min(kb.aR, 0.65), A.aR));
    s.bB = follow(s.bB, Math.max(kb.bB, A.bB));
    return s;
  }
}
