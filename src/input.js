// Comandi: tastiera, mouse e dita sulle barre dei freni, gamepad.
// Tastiera: freni progressivi (tenere = virata piu' stretta). Barre a lato dello schermo: si trascinano
// verso il basso col mouse o col dito, e rilasciandole si torna a mani alte. Gamepad: grilletti = freni.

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
    this.analog = { bL: 0, bR: 0, bar: 0, aL: 0, aR: 0, bB: 0 };     // barre e tasti a schermo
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
    window.addEventListener('blur', () => { this.down.clear(); for (const k of Object.keys(this.analog)) this.analog[k] = 0; });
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
    s.ws = Math.abs(this.pad.ws) > Math.abs(this.wsKb) ? this.pad.ws : this.wsKb;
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
    s.bL = follow(s.bL, Math.max(kb.bL, A.bL, P.bL));
    s.bR = follow(s.bR, Math.max(kb.bR, A.bR, P.bR));
    s.bar = follow(s.bar, Math.max(kb.bar, A.bar, P.bar));
    // bretelle: le A si tirano di colpo (a meta'), le B si portano giu' in un secondo
    kb.aL = ramp(kb.aL || 0, this.isDown(A_L), 3, 4); kb.aR = ramp(kb.aR || 0, this.isDown(A_R), 3, 4);
    kb.bB = ramp(kb.bB || 0, this.isDown(B_B), 1.2, 3);
    s.aL = follow(s.aL, Math.max(Math.min(kb.aL, 0.65), A.aL));
    s.aR = follow(s.aR, Math.max(Math.min(kb.aR, 0.65), A.aR));
    s.bB = follow(s.bB, Math.max(kb.bB, A.bB));
    return s;
  }
}
