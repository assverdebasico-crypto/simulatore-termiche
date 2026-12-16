// Cockpit in basso al centro: vento (direzione e intensita', in volo e al suolo), vario medio,
// distanza dalla base, velocita' ed efficienza, atterraggio.
import { compass, fmt, fmtSigned } from './util.js';

const $ = (id) => document.getElementById(id);

export class Cockpit {
  constructor() {
    this.el = $('cockpit');
    this.rose = $('ck-rose');
    this.hist = [];
    this.gainStart = null;
  }

  show(on) { this.el.classList.toggle('hidden', !on); }

  reset() { this.hist = []; this.gainStart = null; }

  // da chiamare ad ogni aggiornamento HUD (circa 10 Hz)
  update(f, wind, ground, diag, nav, t) {
    // vario medio 20 s e guadagno della termica in corso
    this.hist.push([t, f.z]);
    while (this.hist.length && t - this.hist[0][0] > 20) this.hist.shift();
    const h0 = this.hist[0];
    let avg = this.hist.length > 5 ? (f.z - h0[1]) / Math.max(1, t - h0[0]) : 0;
    if (Math.abs(avg) > 15) { this.hist = [[t, f.z]]; avg = 0; }
    if (avg > 0.25 && this.gainStart === null) this.gainStart = f.z;
    if (avg < -0.4) this.gainStart = null;
    const gain = this.gainStart === null ? 0 : f.z - this.gainStart;

    const wk = Math.hypot(wind.u, wind.v) * 3.6;
    const from = (Math.atan2(-wind.u, -wind.v) * 180 / Math.PI + 360) % 360;
    const gk = Math.hypot(ground.u, ground.v) * 3.6;
    const gfrom = (Math.atan2(-ground.u, -ground.v) * 180 / Math.PI + 360) % 360;
    $('ck-wind').textContent = wk < 1 ? 'calma' : fmt(wk, 0) + ' km/h';
    $('ck-wfrom').textContent = wk < 1 ? '' : 'da ' + compass(from) + ' · ' + fmt(from, 0) + '°';
    $('ck-gwind').textContent = 'al campo ' + (gk < 1 ? 'calma' : fmt(gk, 0) + ' da ' + compass(gfrom));
    const av = $('ck-avg');
    av.textContent = fmtSigned(avg, 1);
    av.className = avg > 0.2 ? 'up' : avg < -1.8 ? 'down' : '';
    $('ck-gain').textContent = gain > 5 ? 'guadagno +' + fmt(gain, 0) + ' m' : 'm/s su 20 s';
    if (diag.cu) {
      $('ck-basek').textContent = 'base cumuli';
      $('ck-base').textContent = fmt(diag.lcl, 0) + ' m';
    } else {
      $('ck-basek').textContent = 'plafond termico';
      $('ck-base').textContent = diag.zi > 150 ? fmt(diag.zi, 0) + ' m' : '–';
    }
    const ref = diag.cu ? diag.lcl : diag.zi;
    $('ck-dbase').textContent = ref > 150 ? (f.z > ref ? 'sopra di ' + fmt(f.z - ref, 0) + ' m' : 'mancano ' + fmt(ref - f.z, 0) + ' m') : 'nessuna termica';
    const gs = Math.hypot(f.vx, f.vy) * 3.6;
    $('ck-gs').textContent = fmt(gs, 0) + ' km/h';
    const gl = f.vz < -0.05 ? gs / 3.6 / -f.vz : Infinity;
    $('ck-as').textContent = 'aria ' + fmt(f.V * 3.6, 0) + ' · eff ' + (Number.isFinite(gl) && gl < 99 ? gl.toFixed(1) : '∞');
    $('ck-lz').textContent = nav.d >= 1000 ? (nav.d / 1000).toFixed(1) + ' km' : fmt(nav.d, 0) + ' m';
    const need = $('ck-need');
    need.textContent = 'serve ' + (Number.isFinite(nav.need) && nav.need < 99 ? nav.need.toFixed(1) : '–');
    need.className = nav.need > Math.max(4, (Number.isFinite(gl) ? gl : 9) * 0.85) ? 'warn' : '';
    const hd = (f.psi * 180 / Math.PI + 360) % 360;
    $('ck-lzarrow').style.transform = `rotate(${nav.bearing - hd}deg)`;
    this.drawRose(hd, wind, wk, ground, gk);
    // turbolenza (deviazione standard delle raffiche, media sugli ultimi secondi)
    const tu = f.air.turb || 0;
    this.turbAvg = (this.turbAvg || 0) + (tu - (this.turbAvg || 0)) * 0.12;
    const T = this.turbAvg;
    const lvl = T < 0.35 ? 0 : T < 0.8 ? 1 : T < 1.5 ? 2 : 3;
    const tb = $('ck-turb');
    tb.textContent = ['calma', 'leggera', 'turbolenta', 'molto turbol.'][lvl];
    tb.className = lvl ? 't' + lvl : '';
    const src = f.air.wakeKind === 2 ? 'scia di edifici' : f.air.wakeKind === 1 ? 'scia di alberi' : f.air.wakeKind === 3 ? 'scia del paese'
      : (f.air.rotor || 0) > 0.5 ? 'rotore sottovento' : lvl ? 'raffiche' : 'aria liscia';
    $('ck-turbw').textContent = src;
  }

  drawRose(hd, wind, wk, ground, gk) {
    const c = this.rose, dpr = window.devicePixelRatio || 1;
    const S = c.clientWidth || 88;
    if (c.width !== Math.round(S * dpr)) { c.width = Math.round(S * dpr); c.height = Math.round(S * dpr); }
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S, S);
    const R = S / 2 - 4, cx = S / 2, cy = S / 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    // rosa ruotata: in alto c'e' la prua
    const rot = -hd * Math.PI / 180;
    ctx.font = '700 10px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [['N', 0], ['E', 90], ['S', 180], ['O', 270]].forEach(([l, a]) => {
      const r = (a * Math.PI) / 180 + rot;
      ctx.fillStyle = l === 'N' ? '#ffd25a' : 'rgba(255,255,255,0.7)';
      ctx.fillText(l, cx + Math.sin(r) * (R - 9), cy - Math.cos(r) * (R - 9));
    });
    for (let a = 0; a < 360; a += 30) {
      const r = (a * Math.PI) / 180 + rot;
      ctx.beginPath();
      ctx.moveTo(cx + Math.sin(r) * R, cy - Math.cos(r) * R);
      ctx.lineTo(cx + Math.sin(r) * (R - 4), cy - Math.cos(r) * (R - 4));
      ctx.stroke();
    }
    // freccia del vento (verso cui va l'aria), lunga in proporzione all'intensita'
    const arrow = (w, k, color, width) => {
      if (k < 1) return;
      const to = Math.atan2(w.u, w.v) + rot;
      const L = Math.min(R - 12, 8 + k * 0.9);
      const dx = Math.sin(to), dy = -Math.cos(to);
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(cx - dx * L, cy - dy * L); ctx.lineTo(cx + dx * L, cy + dy * L); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + dx * (L + 5), cy + dy * (L + 5));
      ctx.lineTo(cx + dx * L - dy * 5, cy + dy * L + dx * 5);
      ctx.lineTo(cx + dx * L + dy * 5, cy + dy * L - dx * 5);
      ctx.closePath(); ctx.fill();
    };
    arrow(ground, gk, 'rgba(120,220,255,0.8)', 2);
    arrow(wind, wk, '#ffffff', 3);
    // vela al centro
    ctx.fillStyle = '#ffd25a';
    ctx.beginPath(); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx + 5, cy + 5); ctx.lineTo(cx, cy + 2); ctx.lineTo(cx - 5, cy + 5); ctx.closePath(); ctx.fill();
  }
}
