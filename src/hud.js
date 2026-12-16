// Strumenti in sovraimpressione: quota, vario, velocita', prua, atterraggio, freni.
import { fmt, fmtSigned, hhmm, clamp } from './util.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = $('hud');
    this.alt = $('h-alt'); this.agl = $('h-agl');
    this.vario = $('h-vario'); this.vbar = $('h-vbar'); this.vbox = $('h-vbox');
    this.time = $('h-time'); this.sun = $('h-sun'); this.cam = $('h-cam');
    this.bl = $('h-bl'); this.br = $('h-br'); this.bar = $('h-bar');
    this.toastEl = $('toast');
    this.toastTimer = 0;
  }

  show(on) { this.el.classList.toggle('hidden', !on); }

  update(f, nav, clock, sunInfo, camLabel) {
    this.alt.textContent = fmt(f.z, 0);
    this.agl.textContent = fmt(Math.max(0, f.agl ?? 0), 0);
    const v = f.vario;
    this.vario.textContent = fmtSigned(v, 1);
    this.vbox.classList.toggle('up', v > 0.15);
    this.vbox.classList.toggle('down', v < -1.6);
    const h = clamp(Math.abs(v) / 5, 0, 1) * 50;
    this.vbar.style.height = h + '%';
    this.vbar.style.bottom = v >= 0 ? '50%' : 50 - h + '%';
    this.vbar.classList.toggle('neg', v < 0);
    this.time.textContent = hhmm(clock);
    this.sun.textContent = sunInfo;
    this.cam.textContent = camLabel;
    this.bl.style.height = f.input.bL * 100 + '%';
    this.br.style.height = f.input.bR * 100 + '%';
    this.bar.style.width = f.input.bar * 100 + '%';
  }

  toast(msg, kind = 'info', ms = 2600) {
    this.toastEl.textContent = msg;
    this.toastEl.className = 'toast show ' + kind;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toastEl.className = 'toast'; }, ms);
  }
}
