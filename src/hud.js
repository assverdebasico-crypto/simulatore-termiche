// Strumenti in sovraimpressione: lo strumento di volo (vario, quota, suolo), il pilota a specchio e la
// pedalina, la barra del tempo in alto a destra, gli avvisi.
import { fmt, fmtSigned, hhmm, clamp } from './util.js';
import { PilotView } from './pilotview.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = $('hud');
    this.alt = $('h-alt'); this.agl = $('h-agl');
    this.vario = $('h-vario'); this.vbar = $('h-vbar');
    this.time = $('h-time'); this.sun = $('h-sun'); this.cam = $('h-cam');
    this.ctrls = $('ctrls');
    this.pilot = new PilotView($('body'), $('pedal'));
    this.speedEl = $('h-speed');
    this.toastEl = $('toast');
    this.toastTimer = 0;
    this.hintTimer = 0;
  }

  show(on) { this.el.classList.toggle('hidden', !on); this.ctrls.classList.toggle('hidden', !on); }

  // pilota a specchio e pedalina: ridisegnati solo quando cambia qualcosa
  controls(inp, ears) {
    this.pilot.draw({ bL: inp.bL, bR: inp.bR, bar: inp.bar, ws: inp.ws, aL: inp.aL, aR: inp.aR, bB: inp.bB, ears });
  }

  setStall(b) { this.pilot.setStall(b); }
  setGhost(g) { this.pilot.setGhost(g); }

  // suggerimento sui comandi, all'inizio del volo
  hint(text, ms = 6000) {
    const h = $('zhint');
    h.textContent = text;
    h.classList.add('show');
    clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => h.classList.remove('show'), ms);
  }
  hideHint() { clearTimeout(this.hintTimer); $('zhint').classList.remove('show'); }

  setSpeed(k) {
    this.speedEl.textContent = '×' + k;
    this.speedEl.classList.toggle('fast', k > 1);
  }

  update(f, nav, clock, sunInfo, camLabel) {
    this.alt.textContent = fmt(f.z, 0);
    this.agl.textContent = fmt(Math.max(0, f.agl ?? 0), 0);
    const v = f.vario;
    this.vario.textContent = fmtSigned(v, 1);
    const h = clamp(Math.abs(v) / 5, 0, 1) * 50;
    this.vbar.style.height = h + '%';
    this.vbar.style.bottom = v >= 0 ? '50%' : 50 - h + '%';
    this.vbar.classList.toggle('neg', v < 0);
    this.time.textContent = hhmm(clock);
    this.sun.textContent = sunInfo;
    this.cam.textContent = camLabel;
  }

  toast(msg, kind = 'info', ms = 2600) {
    this.toastEl.textContent = msg;
    this.toastEl.className = 'toast show ' + kind;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toastEl.className = 'toast'; }, ms);
  }
}
