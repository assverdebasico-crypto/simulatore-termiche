// Comandi: tastiera (PC) e tasti a sfioramento (telefono). Freni progressivi: tenere = virata piu' stretta.

const LEFT = ['ArrowLeft', 'KeyA'];
const RIGHT = ['ArrowRight', 'KeyD'];
const BOTH = ['ArrowDown', 'KeyS'];
const BAR = ['ArrowUp', 'KeyW', 'Space'];
const ACTIONS = {
  KeyC: 'camera', KeyV: 'camera', KeyM: 'map', KeyP: 'pause', Escape: 'pause', KeyR: 'restart',
  KeyK: 'sound', KeyL: 'labels', KeyG: 'day', KeyT: 'timeFwd', KeyY: 'timeBack', KeyN: 'minimap', KeyH: 'help',
};

export class Input {
  constructor() {
    this.down = new Set();
    this.touch = { l: false, r: false, bar: false };
    this.state = { bL: 0, bR: 0, bar: 0 };
    this.handlers = {};
    this.enabled = true;
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      const code = e.code;
      if ([...LEFT, ...RIGHT, ...BOTH, ...BAR].includes(code)) e.preventDefault();
      if (!e.repeat && ACTIONS[code]) this.fire(ACTIONS[code], e);
      this.down.add(code);
    });
    window.addEventListener('keyup', (e) => this.down.delete(e.code));
    window.addEventListener('blur', () => { this.down.clear(); this.touch.l = this.touch.r = this.touch.bar = false; });
  }

  on(action, fn) { (this.handlers[action] ||= []).push(fn); }
  fire(action, e) { (this.handlers[action] || []).forEach((f) => f(e)); }

  // collega i tasti a sfioramento (elementi DOM) ai freni e all'acceleratore
  bindTouch(el, which) {
    const set = (v) => { this.touch[which] = v; el.classList.toggle('active', v); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); set(true); });
    const up = (e) => { e.preventDefault(); set(false); };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', () => set(false));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  isDown(list) { return list.some((c) => this.down.has(c)); }

  update(dt) {
    const s = this.state;
    if (!this.enabled) { s.bL = Math.max(0, s.bL - dt * 3); s.bR = Math.max(0, s.bR - dt * 3); s.bar = Math.max(0, s.bar - dt * 3); return s; }
    const both = this.isDown(BOTH);
    const l = both || this.isDown(LEFT) || this.touch.l;
    const r = both || this.isDown(RIGHT) || this.touch.r;
    const bar = this.isDown(BAR) || this.touch.bar;
    const ramp = (v, on, up = 0.8, dn = 2.4) => {
      if (on) return Math.min(1, (v < 0.16 ? 0.16 : v) + up * dt);
      return Math.max(0, v - dn * dt);
    };
    s.bL = ramp(s.bL, l);
    s.bR = ramp(s.bR, r);
    s.bar = ramp(s.bar, bar, 1.1, 2.5);
    return s;
  }
}
