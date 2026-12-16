// Finestra "Giornata": parametri meteo continui, preset, emagramma e andamento orario della volabilita'.
import { PRESETS, DEFAULT_DAY, DRY, DEW, flyability, seaTempFor } from './day.js';
import { compass, hhmm, fmt, clamp } from './util.js';

const $ = (id) => document.getElementById(id);

const GROUPS = [
  ['Temperature', [
    ['tmax', 'T massima al suolo', 0, 40, 0.5, '°C'],
    ['amp', 'Escursione giorno-notte', 2, 16, 0.5, '°C'],
    ['td', 'Rugiada al suolo (Td)', -12, 24, 0.5, '°C'],
    ['t1500', 'T a 1500 m', -12, 26, 0.5, '°C'],
    ['lapse', 'Gradiente fino all\'inversione', 0.4, 1.0, 0.01, '°C/100 m'],
    ['lapseUp', 'Gradiente sopra l\'inversione', 0.4, 1.0, 0.01, '°C/100 m'],
  ]],
  ['Inversione', [
    ['invBase', 'Quota della base', 300, 5500, 50, 'm'],
    ['invThick', 'Spessore', 0, 800, 25, 'm'],
    ['invDT', 'Intensità', 0, 8, 0.5, '°C'],
  ]],
  ['Vento', [
    ['w0kmh', 'Al suolo', 0, 50, 1, 'km/h', 'w0dir'],
    ['w1kmh', 'A 1000 m', 0, 60, 1, 'km/h', 'w1dir'],
    ['w2kmh', 'A 2500 m', 0, 80, 1, 'km/h', 'w2dir'],
  ]],
  ['Cielo e mare', [
    ['veilAm', 'Velature al mattino', 0, 1, 0.05, '%'],
    ['veilPm', 'Velature al pomeriggio', 0, 1, 0.05, '%'],
    ['tsea', 'T del mare', 10, 30, 0.5, '°C'],
  ]],
  ['Evoluzione nella giornata', [
    ['dTd', 'Umidità (Td) per ora', -1, 1, 0.05, '°C/h'],
    ['dT1500', 'T in quota per ora', -1, 1, 0.05, '°C/h'],
  ]],
];

function fmtVal(v, unit) {
  if (unit === '%') return Math.round(v * 100) + ' %';
  if (unit === '°C/100 m') return v.toFixed(2) + ' ' + unit;
  if (unit === '°C/h') return (v > 0 ? '+' : '') + v.toFixed(2) + ' ' + unit;
  return (Math.abs(v) < 10 && v % 1 ? v.toFixed(1) : String(Math.round(v))) + ' ' + unit;
}

export class DayPanel {
  constructor(day, ctx) {
    this.day = day;
    this.ctx = ctx;   // { sunElev(minutes), minutes(), doy(), sites, onApply(changed), onClose() }
    this.el = $('daypanel');
    this.inputs = {};
    this.minutesView = 750;
    this.dirty = false;
    this.build();
  }

  build() {
    const pr = $('dp-presets');
    pr.innerHTML = Object.entries(PRESETS).map(([k, v]) => `<button class="chip" data-p="${k}">${v.label}</button>`).join('');
    pr.querySelectorAll('button').forEach((b) => b.onclick = () => {
      const p = PRESETS[b.dataset.p].p;
      this.day.set({ ...DEFAULT_DAY, tsea: this.day.p.tsea, ...p });
      this.sync(); this.changed();
    });
    const form = $('dp-form');
    form.innerHTML = GROUPS.map(([g, items]) => `<fieldset><legend>${g}</legend>${items.map(([k, label, mn, mx, st, unit, dirKey]) => `
      <label class="dp-row"><span>${label}</span>
        ${dirKey ? `<select data-dir="${dirKey}">${[...Array(16).keys()].map((i) => `<option value="${i * 22.5}">${compass(i * 22.5)}</option>`).join('')}</select>` : ''}
        <input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${st}">
        <b data-v="${k}"></b></label>`).join('')}</fieldset>`).join('') +
      `<fieldset><legend>Brezza di mare</legend><label class="dp-row"><span>Brezza attiva</span><input type="checkbox" id="dp-breeze"><b></b></label></fieldset>`;
    form.querySelectorAll('input[type=range]').forEach((inp) => {
      this.inputs[inp.dataset.k] = inp;
      inp.oninput = () => { this.day.set({ [inp.dataset.k]: Number(inp.value) }); this.showVal(inp.dataset.k); this.changed(); };
    });
    form.querySelectorAll('select[data-dir]').forEach((sel) => {
      this.inputs[sel.dataset.dir] = sel;
      sel.onchange = () => { this.day.set({ [sel.dataset.dir]: Number(sel.value) }); this.changed(); };
    });
    $('dp-breeze').onchange = (e) => { this.day.set({ breeze: e.target.checked ? 1 : 0 }); this.changed(); };
    $('dp-hour').oninput = (e) => { this.minutesView = Number(e.target.value); this.draw(); };
    $('dp-close').onclick = () => this.close();
    $('dp-reset').onclick = () => { this.day.set({ ...DEFAULT_DAY, tsea: seaTempFor(this.ctx.doy()) }); this.sync(); this.changed(); };
    window.addEventListener('resize', () => { if (this.isOpen()) this.draw(); });
  }

  units(k) {
    for (const [, items] of GROUPS) for (const it of items) if (it[0] === k) return it[5];
    return '';
  }

  showVal(k) {
    const el = this.el.querySelector(`[data-v="${k}"]`);
    if (el) el.textContent = fmtVal(this.day.p[k], this.units(k));
  }

  sync() {
    for (const [k, inp] of Object.entries(this.inputs)) {
      if (inp.tagName === 'SELECT') {
        const v = Math.round(((this.day.p[k] % 360) + 360) % 360 / 22.5) * 22.5 % 360;
        inp.value = String(v);
      } else { inp.value = String(this.day.p[k]); this.showVal(k); }
    }
    $('dp-breeze').checked = !!this.day.p.breeze;
  }

  changed() {
    this.dirty = true;
    this.draw();
    this.ctx.onApply(false);
  }

  isOpen() { return !this.el.classList.contains('hidden'); }

  open() {
    this.minutesView = Math.round(this.ctx.minutes());
    const hr = $('dp-hour');
    hr.value = String(clamp(this.minutesView, 480, 1140));
    this.dirty = false;
    this.sync();
    this.el.classList.remove('hidden');
    requestAnimationFrame(() => this.draw());
  }

  close() {
    this.el.classList.add('hidden');
    this.ctx.onClose(this.dirty);
  }

  draw() {
    const m = this.minutesView;
    const d = this.day.diag(m, this.ctx.sunElev(m));
    const br = this.day.breeze(m, this.ctx.doy());
    const brk = br.k * br.max * 3.6;
    const fy = flyability(d, this.day, brk);
    $('dp-hourlbl').textContent = hhmm(m);
    const base = d.cu ? `base cumuli <b>${fmt(d.lcl, 0)} m</b> · spessore nube <b>${fmt(d.depth, 0)} m</b>` : `plafond <b>${d.zi > 150 ? fmt(d.zi, 0) + ' m' : '–'}</b> · cumuli non si formano (base teorica ${fmt(d.lcl, 0)} m)`;
    $('dp-sum').innerHTML = `<div class="dp-verdict">${fy.verdict}: ${fy.term}${fy.climb > 0.3 ? ` (~${fy.climb.toFixed(1)} m/s nei nuclei)` : ''}</div>
      <div>${d.sky}</div>
      <div>al suolo ${d.Ts.toFixed(1)} °C, bolla ${d.T0.toFixed(1)} °C, rugiada ${d.Td.toFixed(1)} °C · ${base}</div>
      <div>vento a 1000 m ${Math.round(this.day.p.w1kmh)} km/h da ${compass(this.day.p.w1dir)} · brezza al campo ${Math.round(brk)} km/h</div>
      ${fy.notes.length ? `<div class="dp-notes">${fy.notes.join(' · ')}</div>` : ''}`;
    this.drawEmagram(d, m);
    this.drawDay();
  }

  drawEmagram(d, m) {
    const c = $('dp-emagram'), dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const zTop = clamp(Math.max(4000, (d.cloudTop || 0) + 600), 4000, 10000);
    const day = this.day;
    const tHi = Math.ceil((d.T0 + 4) / 5) * 5, tLo = Math.floor((day.envT(zTop, m) - 4) / 5) * 5;
    const pad = { l: 38, r: 10, t: 10, b: 22 };
    const X = (T) => pad.l + ((T - tLo) / (tHi - tLo)) * (W - pad.l - pad.r);
    const Y = (z) => H - pad.b - (z / zTop) * (H - pad.t - pad.b);
    g.font = '10px system-ui'; g.lineWidth = 1;
    // griglia
    g.strokeStyle = 'rgba(255,255,255,0.08)'; g.fillStyle = 'rgba(255,255,255,0.5)';
    for (let T = tLo; T <= tHi; T += 5) { g.beginPath(); g.moveTo(X(T), Y(0)); g.lineTo(X(T), Y(zTop)); g.stroke(); g.fillText(T + '°', X(T) - 7, H - 7); }
    const dz = zTop > 6000 ? 1000 : 500;
    for (let z = 0; z <= zTop; z += dz) { g.beginPath(); g.moveTo(pad.l, Y(z)); g.lineTo(W - pad.r, Y(z)); g.stroke(); g.fillText(String(z), 2, Y(z) + 3); }
    // adiabatiche secche di riferimento
    g.strokeStyle = 'rgba(255,190,120,0.12)';
    for (let T = tLo; T <= tHi + 40; T += 5) { g.beginPath(); g.moveTo(X(T), Y(0)); g.lineTo(X(T - DRY * zTop / 100), Y(zTop)); g.stroke(); }
    // quote dei decolli
    g.setLineDash([2, 4]); g.strokeStyle = 'rgba(255,210,90,0.45)'; g.fillStyle = 'rgba(255,210,90,0.8)';
    for (const to of this.ctx.sites.takeoffs) { g.beginPath(); g.moveTo(pad.l, Y(to.h)); g.lineTo(W - pad.r, Y(to.h)); g.stroke(); g.fillText(to.name, W - pad.r - 92, Y(to.h) - 3); }
    g.setLineDash([]);
    // inversione
    if (day.p.invDT > 0 && day.p.invThick > 0) {
      g.fillStyle = 'rgba(255,120,60,0.12)';
      g.fillRect(pad.l, Y(day.p.invBase + day.p.invThick), W - pad.l - pad.r, Y(day.p.invBase) - Y(day.p.invBase + day.p.invThick));
    }
    // nube
    if (d.cu) {
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.fillRect(pad.l, Y(d.cloudTop), W - pad.l - pad.r, Y(d.lcl) - Y(d.cloudTop));
    }
    // curva di stato
    g.strokeStyle = '#ff6b5f'; g.lineWidth = 2.2;
    g.beginPath();
    for (let z = 0; z <= zTop; z += 25) { const x = X(day.envT(z, m)), y = Y(z); z ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    // rugiada della bolla
    g.strokeStyle = '#6fb6ff'; g.setLineDash([5, 4]); g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(X(d.Td), Y(0)); g.lineTo(X(d.Td - DEW * d.lcl / 100), Y(d.lcl)); g.stroke();
    // percorso della bolla
    g.setLineDash([]); g.strokeStyle = '#ffd25a'; g.lineWidth = 2;
    g.beginPath();
    const zEnd = d.cu ? d.cloudTop : d.zi;
    for (let z = 0; z <= Math.min(zTop, zEnd + 1); z += 25) { const x = X(d.Tp(z)), y = Y(z); z ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    // linee di plafond e base
    const mark = (z, label, color) => {
      g.strokeStyle = color; g.fillStyle = color; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(pad.l, Y(z)); g.lineTo(W - pad.r, Y(z)); g.stroke();
      g.font = '600 11px system-ui'; g.fillText(label, pad.l + 4, Y(z) - 4); g.font = '10px system-ui';
    };
    if (d.cu) { mark(d.lcl, 'base ' + Math.round(d.lcl) + ' m', '#ffffff'); mark(d.cloudTop, 'cima ' + Math.round(d.cloudTop) + ' m', 'rgba(255,255,255,0.6)'); }
    else if (d.zi > 150) mark(d.zi, 'plafond ' + Math.round(d.zi) + ' m', '#9fe7ff');
    g.fillStyle = 'rgba(255,255,255,0.6)';
    g.fillText('— curva di stato   — bolla (+1,5 °C)   - - rugiada', pad.l + 4, pad.t + 10);
  }

  drawDay() {
    const c = $('dp-daychart'), dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const fc = this.day.forecast(this.ctx.sunElev, 8, 18);
    const zMax = clamp(Math.max(2500, ...fc.map((f) => (f.cu ? Math.min(f.cloudTop, 6000) : f.zi) + 300)), 2500, 6500);
    const pad = { l: 38, r: 10, t: 14, b: 20 };
    const X = (h) => pad.l + ((h - 8) / 10) * (W - pad.l - pad.r);
    const Y = (z) => H - pad.b - (z / zMax) * (H - pad.t - pad.b);
    g.font = '10px system-ui'; g.fillStyle = 'rgba(255,255,255,0.5)'; g.strokeStyle = 'rgba(255,255,255,0.08)';
    for (let z = 0; z <= zMax; z += 1000) { g.beginPath(); g.moveTo(pad.l, Y(z)); g.lineTo(W - pad.r, Y(z)); g.stroke(); g.fillText(String(z), 2, Y(z) + 3); }
    for (let h = 8; h <= 18; h += 2) g.fillText(h + 'h', X(h) - 6, H - 6);
    const bw = (W - pad.l - pad.r) / fc.length * 0.8;
    for (const f of fc) {
      const x = X(f.h) - bw / 2;
      const t = clamp(f.wstar * 1.15 / 3.2, 0, 1);
      if (f.zi > 150 && f.wstar > 0.35) {
        g.fillStyle = `rgba(${Math.round(60 + 195 * t)}, ${Math.round(170 + 40 * (1 - t))}, ${Math.round(255 - 180 * t)}, 0.55)`;
        g.fillRect(x, Y(f.zi), bw, Y(0) - Y(f.zi));
      }
      if (f.cu) {
        g.fillStyle = f.depth > 3500 ? 'rgba(180,180,200,0.9)' : 'rgba(255,255,255,0.75)';
        g.fillRect(x, Y(Math.min(f.cloudTop, zMax)), bw, Y(f.lcl) - Y(Math.min(f.cloudTop, zMax)));
      }
    }
    // brezza
    g.strokeStyle = '#7cf2c8'; g.lineWidth = 1.6; g.beginPath();
    fc.forEach((f, i) => { const y = H - pad.b - (f.br * 3.6 / 30) * (H - pad.t - pad.b) * 0.35; i ? g.lineTo(X(f.h), y) : g.moveTo(X(f.h), y); });
    g.stroke();
    // ora attuale
    const xm = X(this.minutesView / 60);
    g.strokeStyle = '#ffd25a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xm, pad.t); g.lineTo(xm, H - pad.b); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.65)';
    g.fillText('plafond e forza della termica (colore) · nubi in bianco · brezza in verde', pad.l + 4, pad.t - 3);
  }
}
