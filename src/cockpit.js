// Strumento di volo a cristalli liquidi, in basso al centro: vario con media e guadagno, assistente
// termica (gli ultimi 45 s attorno al pilota, con prua in alto, punti pieni dove si saliva, vento e
// direzione dell'atterraggio), quota, suolo, velocita', efficienza, base; in fondo la riga di stato.
import { compass, fmt, fmtSigned } from './util.js';

const $ = (id) => document.getElementById(id);
const INK = '#121611';
const HIST = 45;

export class Cockpit {
  constructor() {
    this.ta = $('ck-ta');
    this.hist = [];
    this.trk = [];
    this.gainStart = null;
    this.trkT = -1;
  }

  show() { /* lo strumento fa parte dell'HUD */ }

  reset() { this.hist = []; this.trk = []; this.gainStart = null; this.trkT = -1; }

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
    $('ck-avg').textContent = 'media ' + fmtSigned(avg, 1);
    $('ck-gain').textContent = gain > 5 ? 'guadagno +' + fmt(gain, 0) + ' m' : '';

    // traccia per l'assistente termica
    if (t < this.trkT) this.trk = [];
    const lp = this.trk[this.trk.length - 1];
    if (lp && Math.hypot(f.x - lp.x, f.y - lp.y) > 200 + 60 * Math.max(0, t - lp.t)) this.trk = [];   // salto (riavvolgi, scuola)
    if (t - this.trkT >= 0.5) {
      this.trkT = t;
      this.trk.push({ x: f.x, y: f.y, w: f.vario, t });
      while (this.trk.length && t - this.trk[0].t > HIST) this.trk.shift();
    }

    // dati
    const gs = Math.hypot(f.vx, f.vy) * 3.6;
    $('ck-gs').textContent = fmt(gs, 0);
    const gl = f.vz < -0.05 ? gs / 3.6 / -f.vz : Infinity;
    $('ck-eff').textContent = Number.isFinite(gl) && gl < 99 ? gl.toFixed(1) : '∞';
    const need = $('ck-need');
    const nv = Number.isFinite(nav.need) && nav.need < 99 ? nav.need : null;
    need.textContent = nv === null ? '' : 'serve ' + nv.toFixed(1);
    need.className = nv !== null && nv > Math.max(4, (Number.isFinite(gl) ? gl : 9) * 0.85) ? 'warn' : '';
    const ref = diag.cu ? diag.lcl : diag.zi;
    $('ck-basek').textContent = diag.cu ? 'base' : 'plafond';
    $('ck-base').textContent = ref > 150 ? fmt(ref, 0) : '–';
    $('ck-dbase').textContent = ref > 150 ? (f.z > ref ? '+' + fmt(f.z - ref, 0) : '−' + fmt(ref - f.z, 0)) : '';

    // riga di stato: vento, atterraggio, aria
    const wk = Math.hypot(wind.u, wind.v) * 3.6;
    const from = (Math.atan2(-wind.u, -wind.v) * 180 / Math.PI + 360) % 360;
    const gk = Math.hypot(ground.u, ground.v) * 3.6;
    const gfrom = (Math.atan2(-ground.u, -ground.v) * 180 / Math.PI + 360) % 360;
    $('ck-wind').textContent = (wk < 1 ? 'vento calmo' : `vento ${fmt(wk, 0)} da ${compass(from)}`)
      + ` · campo ${gk < 1 ? 'calmo' : fmt(gk, 0) + ' ' + compass(gfrom)}`;
    $('ck-lz').textContent = 'atterr. ' + (nav.d >= 1000 ? (nav.d / 1000).toFixed(1) + ' km' : fmt(nav.d, 0) + ' m');
    const tu = f.air.turb || 0;
    this.turbAvg = (this.turbAvg || 0) + (tu - (this.turbAvg || 0)) * 0.12;
    const T = this.turbAvg;
    const lvl = T < 0.35 ? 0 : T < 0.8 ? 1 : T < 1.5 ? 2 : 3;
    const src = f.air.wakeKind === 2 ? 'scia di edifici' : f.air.wakeKind === 1 ? 'scia di alberi' : f.air.wakeKind === 3 ? 'scia del paese'
      : (f.air.rotor || 0) > 0.5 ? 'rotore' : '';
    $('ck-turb').textContent = (lvl ? ['', 'aria mossa', 'turbolenza', 'turbolenza forte'][lvl] : 'aria liscia') + (src && lvl ? ' · ' + src : '');

    const hd = f.psi;
    this.drawTA(f, hd, wind, wk, nav);
  }

  // assistente termica: tutto ruotato con la prua in alto
  drawTA(f, hd, wind, wk, nav) {
    const c = this.ta, dpr = Math.min(2, window.devicePixelRatio || 1);
    const S = c.clientWidth || 118;
    if (c.width !== Math.round(S * dpr)) { c.width = Math.round(S * dpr); c.height = Math.round(S * dpr); }
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S, S);
    const R = S / 2 - 2, cx = S / 2, cy = S / 2;
    ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.5, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    const c0 = Math.cos(hd), s0 = Math.sin(hd);
    // da mondo (x est, y nord) a schermo con la prua in alto
    const toS = (dx, dy, k) => [cx + (dx * c0 - dy * s0) * k, cy - (dx * s0 + dy * c0) * k];
    // scala: la traccia deve stare nel cerchio (almeno 120 m di raggio)
    let m = 120;
    for (const p of this.trk) m = Math.max(m, Math.hypot(p.x - f.x, p.y - f.y));
    const k = (R - 6) / Math.min(m, 900);
    // traccia: puntini dove si scendeva, pallini pieni dove si saliva (piu' grandi se si saliva di piu')
    for (const p of this.trk) {
      const [x, y] = toS(p.x - f.x, p.y - f.y, k);
      if (Math.hypot(x - cx, y - cy) > R - 3) continue;
      if (p.w > 0.2) { ctx.beginPath(); ctx.arc(x, y, Math.min(5, 1.6 + p.w * 0.9), 0, Math.PI * 2); ctx.fill(); }
      else { ctx.fillRect(x - 0.7, y - 0.7, 1.4, 1.4); }
    }
    // pilota al centro
    ctx.beginPath(); ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 5, cy + 5); ctx.lineTo(cx, cy + 2); ctx.lineTo(cx - 5, cy + 5); ctx.closePath(); ctx.fill();
    // nord sul bordo
    const nAng = -hd;
    ctx.font = '800 10px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const nx = cx + Math.sin(nAng) * (R - 7), ny = cy - Math.cos(nAng) * (R - 7);
    ctx.fillStyle = '#d5dacd'; ctx.beginPath(); ctx.arc(nx, ny, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.fillText('N', nx, ny + 0.5);
    // atterraggio: triangolo pieno sul bordo
    const la = (nav.bearing * Math.PI / 180) - hd;
    const lx = cx + Math.sin(la) * R, ly = cy - Math.cos(la) * R;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(la);
    ctx.beginPath(); ctx.moveTo(0, -1); ctx.lineTo(6, 9); ctx.lineTo(-6, 9); ctx.closePath(); ctx.fill();
    ctx.restore();
    // vento: freccia verso cui va l'aria, piu' lunga se piu' forte
    if (wk >= 1) {
      const to = Math.atan2(wind.u, wind.v) - hd;
      const L = Math.min(R * 0.42, 6 + wk * 0.7);
      const dx = Math.sin(to), dy = -Math.cos(to);
      const bx = cx + dx * R * 0.55, by = cy + dy * R * 0.55;   // sul cerchio interno, fuori dal centro
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx - dx * L, by - dy * L); ctx.lineTo(bx + dx * L * 0.4, by + dy * L * 0.4); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + dx * (L * 0.4 + 6), by + dy * (L * 0.4 + 6));
      ctx.lineTo(bx + dx * L * 0.4 - dy * 4, by + dy * L * 0.4 + dx * 4);
      ctx.lineTo(bx + dx * L * 0.4 + dy * 4, by + dy * L * 0.4 - dx * 4);
      ctx.closePath(); ctx.fill();
    }
    // scala in basso
    // scala del cerchio tratteggiato, nell'angolo fuori dal cerchio
    ctx.font = '700 8.5px system-ui'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(Math.round(Math.min(m, 900) * 0.5 / 10) * 10 + ' m', S - 1, S - 1);
  }
}
