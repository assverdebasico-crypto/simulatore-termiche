// Strumenti in sovraimpressione: quota, vario, velocita', prua, atterraggio, freni.
import { fmt, fmtSigned, hhmm, clamp } from './util.js';

const $ = (id) => document.getElementById(id);

// guanto che stringe la maniglia del freno (visto dal pilota): il cordino entra dall'alto nel girello,
// la maniglia sporge ai lati del pugno, sotto c'e' il polsino. Il sinistro e' lo specchio del destro.
export function gloveSVG(side) {
  const flip = side === 'L' ? ' transform="translate(60 0) scale(-1 1)"' : '';
  const fingers = [14, 22.5, 31, 39.5].map((x, i) => `<rect x="${x}" y="${16 + (i === 0 ? 2 : i === 3 ? 1.5 : 0)}" width="8.6" height="${27 - (i === 0 ? 3 : 0)}" rx="4.3" fill="url(#gf)" stroke="#111419" stroke-width="1"/>`
    + `<path d="M${x + 1.6} ${28 + (i === 0 ? 1 : 0)} h5.4" stroke="#0e1115" stroke-width="1" opacity="0.7"/>`).join('');
  return `<svg viewBox="0 0 60 70" aria-hidden="true"><defs>
  <linearGradient id="gf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#20252c"/><stop offset="0.45" stop-color="#4a525d"/><stop offset="1" stop-color="#22272e"/></linearGradient>
  <linearGradient id="gc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8611a"/><stop offset="0.5" stop-color="#f39a3d"/><stop offset="1" stop-color="#b8611a"/></linearGradient>
  <linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a4f"/><stop offset="1" stop-color="#b93a16"/></linearGradient>
  </defs><g${flip}>
  <circle cx="30" cy="8.5" r="4" fill="none" stroke="#d5d8dd" stroke-width="2.2"/>
  <rect x="27.3" y="10.5" width="5.4" height="8" rx="2" fill="#8d939c"/>
  <rect x="2.5" y="24" width="55" height="11" rx="5.5" fill="url(#gt)" stroke="#7d2a10" stroke-width="1.1"/>
  <path d="M15 43 L45 43 L48.5 66 Q30 70 11.5 66 Z" fill="url(#gc)" stroke="#7d4510" stroke-width="1.1"/>
  <rect x="13.5" y="52" width="33" height="6.5" rx="2" fill="#262a30"/>
  <path d="M15 55.2 h30" stroke="#5d646e" stroke-width="0.8" stroke-dasharray="1.6 1.6"/>
  <rect x="13" y="30" width="35" height="16" rx="7" fill="#262b32"/>
  ${fingers}
  <path d="M46.5 21 Q54 25 52 36 Q50 43 43 43 Q38 42.5 39 38 Q44 35 44 28 Z" fill="url(#gf)" stroke="#111419" stroke-width="1.1"/>
  <path d="M47.5 25 Q50.5 29 49 35" fill="none" stroke="#6b7480" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
</g></svg>`;
}

export class Hud {
  constructor() {
    this.el = $('hud');
    this.alt = $('h-alt'); this.agl = $('h-agl');
    this.vario = $('h-vario'); this.vbar = $('h-vbar'); this.vbox = $('h-vbox');
    this.time = $('h-time'); this.sun = $('h-sun'); this.cam = $('h-cam');
    this.ctrls = $('ctrls');
    this.lh = $('c-lh'); this.rh = $('c-rh'); this.af = $('c-af');
    this.lh.innerHTML = gloveSVG('L'); this.rh.innerHTML = gloveSVG('R');
    $('g-l').innerHTML = gloveSVG('L'); $('g-r').innerHTML = gloveSVG('R');
    this.lbox = $('c-left'); this.rbox = $('c-right');
    this.lp = $('c-lp'); this.rp = $('c-rp'); this.ap = $('c-ap');
    this.speedEl = $('h-speed');
    this.toastEl = $('toast');
    this.toastTimer = 0;
  }

  show(on) { this.el.classList.toggle('hidden', !on); this.ctrls.classList.toggle('hidden', !on); }

  // barre dei comandi: aggiornate ad ogni fotogramma
  controls(inp) {
    this.lbox.style.setProperty('--v', inp.bL.toFixed(3));
    this.rbox.style.setProperty('--v', inp.bR.toFixed(3));
    this.af.style.height = inp.bar * 100 + '%';
    this.lp.textContent = Math.round(inp.bL * 100) + '%';
    this.rp.textContent = Math.round(inp.bR * 100) + '%';
    this.ap.textContent = Math.round(inp.bar * 100) + '%';
  }

  setSpeed(k) {
    this.speedEl.textContent = '×' + k;
    this.speedEl.classList.toggle('fast', k > 1);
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
