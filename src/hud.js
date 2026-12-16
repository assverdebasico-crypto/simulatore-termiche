// Strumenti in sovraimpressione: quota, vario, velocita', prua, atterraggio, freni.
import { fmt, fmtSigned, hhmm, clamp } from './util.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = $('hud');
    this.alt = $('h-alt'); this.agl = $('h-agl');
    this.vario = $('h-vario'); this.vbar = $('h-vbar'); this.vbox = $('h-vbox');
    this.time = $('h-time'); this.sun = $('h-sun'); this.cam = $('h-cam');
    this.ctrls = $('ctrls');
    this.lf = $('c-lf'); this.rf = $('c-rf'); this.af = $('c-af');
    this.lp = $('c-lp'); this.rp = $('c-rp'); this.ap = $('c-ap');
    this.speedEl = $('h-speed');
    this.retH = $('ret-head'); this.retT = $('ret-track');
    this.toastEl = $('toast');
    this.toastTimer = 0;
  }

  show(on) { this.el.classList.toggle('hidden', !on); this.ctrls.classList.toggle('hidden', !on); }

  // barre dei comandi: aggiornate ad ogni fotogramma
  controls(inp) {
    this.lf.style.height = inp.bL * 100 + '%';
    this.rf.style.height = inp.bR * 100 + '%';
    this.af.style.height = inp.bar * 100 + '%';
    this.lp.textContent = Math.round(inp.bL * 100) + '%';
    this.rp.textContent = Math.round(inp.bR * 100) + '%';
    this.ap.textContent = Math.round(inp.bar * 100) + '%';
  }

  setSpeed(k) {
    this.speedEl.textContent = '×' + k;
    this.speedEl.classList.toggle('fast', k > 1);
  }

  // mirini: posizioni in pixel (o null se fuori vista)
  reticles(h, t) {
    const put = (el, p) => {
      if (!p) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      el.style.transform = `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px)` + (el === this.retT ? ' rotate(45deg)' : '');
    };
    put(this.retH, h); put(this.retT, t);
  }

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
  }

  toast(msg, kind = 'info', ms = 2600) {
    this.toastEl.textContent = msg;
    this.toastEl.className = 'toast show ' + kind;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toastEl.className = 'toast'; }, ms);
  }
}
