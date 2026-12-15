// Strumenti in sovraimpressione: quota, vario, velocita', prua, atterraggio, freni.
import { fmt, fmtSigned, compass, hhmm, clamp } from './util.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = $('hud');
    this.alt = $('h-alt'); this.agl = $('h-agl');
    this.vario = $('h-vario'); this.vbar = $('h-vbar'); this.vbox = $('h-vbox');
    this.gs = $('h-gs'); this.as = $('h-as'); this.hdg = $('h-hdg'); this.glide = $('h-glide');
    this.lz = $('h-lz'); this.lzneed = $('h-lzneed'); this.lzarrow = $('h-lzarrow');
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
    const gs = Math.hypot(f.vx, f.vy) * 3.6;
    this.gs.textContent = fmt(gs, 0);
    this.as.textContent = fmt(f.V * 3.6, 0);
    const hd = ((f.psi * 180) / Math.PI + 360) % 360;
    this.hdg.textContent = fmt(hd, 0) + '° ' + compass(hd);
    const gl = f.vz < -0.05 ? gs / 3.6 / -f.vz : Infinity;
    this.glide.textContent = Number.isFinite(gl) && gl < 99 ? gl.toFixed(1) : '∞';
    this.lz.textContent = nav.d >= 1000 ? (nav.d / 1000).toFixed(1) + ' km' : fmt(nav.d, 0) + ' m';
    this.lzneed.textContent = Number.isFinite(nav.need) && nav.need < 99 ? nav.need.toFixed(1) : '–';
    this.lzneed.classList.toggle('warn', nav.need > Math.max(4, nav.glideNow * 0.85));
    const rel = nav.bearing - hd;
    this.lzarrow.style.transform = `rotate(${rel}deg)`;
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
