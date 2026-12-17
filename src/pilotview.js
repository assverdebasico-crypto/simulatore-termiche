// Pilota a specchio e pedalina.
// Il pilota e' disegnato da dietro, come lo vede la camera: le braccia sono i freni (mani alte in cima,
// poi spalle, petto, fianchi), il busto si inclina col peso, le mani vanno alle bretelle A e B e alle
// linee delle orecchie quando servono. Sotto c'e' la pedalina dell'acceleratore a due gradini.
// In prova guidata gli stessi disegni mostrano, tratteggiati, braccia e piedi dell'istruttore.

const W0 = 132, H0 = 150;          // spazio di disegno del pilota
const P0 = [132, 70];              // spazio di disegno della pedalina
const lerp = (a, b, t) => a + (b - a) * t;
const c01 = (v) => Math.min(1, Math.max(0, v || 0));
const INK = '#eaf4f6', ACC = '#34d1bf', WARM = '#ff8f6b', BAD = '#ff6b62', OK = '#5ae38a';

// dove sta la mano per una corsa del freno b (0 mani alte, 1 fondo corsa): alte, spalle, petto, fianchi, fondo
const PATH = [[30, 14], [33, 46], [31, 70], [33, 94], [27, 120]];
function brakeHand(sx, b) {
  const t = c01(b) * (PATH.length - 1);
  const i = Math.min(PATH.length - 2, Math.floor(t)), f = t - i;
  return [66 + sx * lerp(PATH[i][0], PATH[i + 1][0], f), lerp(PATH[i][1], PATH[i + 1][1], f)];
}
const ZONES = [[0.25, 'spalle'], [0.5, 'petto'], [0.75, 'fianchi']];

// posa del pilota dai comandi
function poseOf(inp) {
  const ws = Math.max(-1, Math.min(1, inp.ws || 0));
  const ears = !!inp.ears;
  const hand = (sx) => {
    const b = sx < 0 ? inp.bL : inp.bR, a = sx < 0 ? inp.aL : inp.aR;
    const h = brakeHand(sx, b);
    let grip = 'freno';
    if ((inp.bB || 0) > 0.08) { const k = c01(inp.bB); return { p: [66 + sx * lerp(30, 35, k), lerp(24, 84, k)], grip: 'B', b }; }
    if ((a || 0) > 0.08) { const k = c01(a); return { p: [66 + sx * lerp(31, 34, k), lerp(12, 52, k)], grip: 'A', b }; }
    if (ears && b < 0.35) { grip = 'orecchie'; h[0] = 66 + sx * 46; h[1] = Math.max(h[1], 34); }
    return { p: h, grip, b };
  };
  return { ws, ears, L: hand(-1), R: hand(1), bar: c01(inp.bar) };
}

// braccio a due segmenti: spalla -> gomito -> mano, col gomito verso l'esterno
function elbow(s, h, sx, L1 = 25, L2 = 27) {
  const dx = h[0] - s[0], dy = h[1] - s[1];
  const d = Math.min(L1 + L2 - 0.5, Math.max(4, Math.hypot(dx, dy)));
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const ux = dx / d, uy = dy / d;
  const mx = s[0] + ux * a, my = s[1] + uy * a;
  // due soluzioni: si sceglie quella col gomito verso l'esterno
  const e1 = [mx - uy * hh, my + ux * hh], e2 = [mx + uy * hh, my - ux * hh];
  // gomito verso l'esterno e piuttosto in basso, come viene naturale
  const sc = (e) => (e[0] - 66) * sx + 0.8 * e[1];
  return sc(e1) > sc(e2) ? e1 : e2;
}

function setup(c, w0, h0) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = c.clientWidth || w0, H = c.clientHeight || h0;
  if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
  const ctx = c.getContext('2d');
  const k = Math.min(W / w0, H / h0);
  ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (W - w0 * k) / 2, dpr * (H - h0 * k) / 2);
  ctx.clearRect(-50, -50, w0 + 100, h0 + 100);
  return ctx;
}

export class PilotView {
  constructor(bodyCanvas, pedalCanvas) {
    this.c = bodyCanvas; this.pc = pedalCanvas;
    this.stall = 0.85;       // corsa a cui stalla la vela in uso
    this.ghost = null;       // comandi dell'istruttore (prova guidata)
    this.locked = false;     // pedalina agganciata
    this.key = '';
  }

  setStall(b) { this.stall = b; this.key = ''; }
  setGhost(g) { this.ghost = g; }

  draw(inp) {
    const g = this.ghost;
    const key = [inp.bL, inp.bR, inp.bar, inp.ws, inp.aL, inp.aR, inp.bB, inp.ears ? 1 : 0, this.locked ? 1 : 0].map((v) => Math.round((v || 0) * 200)).join(',')
      + (g ? '|' + [g.bL, g.bR, g.bar, g.ws, g.aL, g.aR, g.bB, g.ears ? 1 : 0].map((v) => Math.round((v || 0) * 200)).join(',') : '');
    if (key === this.key) return;
    this.key = key;
    this.drawBody(inp, g);
    this.drawPedal(inp, g);
  }

  drawBody(inp, g) {
    const ctx = setup(this.c, W0, H0);
    const P = poseOf(inp);
    // scala della corsa: tacche a lato del percorso delle mani, zona di stallo in rosso
    for (const sx of [-1, 1]) {
      ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(234,244,246,0.28)';
      ctx.beginPath();
      for (let b = 0; b <= 1.001; b += 0.05) { const [x, y] = brakeHand(sx, b); const X = x + sx * 13; b ? ctx.lineTo(X, y) : ctx.moveTo(X, y); }
      ctx.stroke();
      for (const [b] of ZONES) { const [x, y] = brakeHand(sx, b); ctx.beginPath(); ctx.moveTo(x + sx * 10, y); ctx.lineTo(x + sx * 16, y); ctx.stroke(); }
      ctx.strokeStyle = BAD; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let b = this.stall; b <= 1.001; b += 0.02) { const [x, y] = brakeHand(sx, b); const X = x + sx * 13; b === this.stall ? ctx.moveTo(X, y) : ctx.lineTo(X, y); }
      ctx.stroke();
    }
    if (g) this.figure(ctx, poseOf(g), true, inp);
    this.figure(ctx, P, false);
    // percentuali dei freni negli angoli in alto, solo se frenate
    ctx.font = '800 11px system-ui'; ctx.textBaseline = 'top';
    for (const [sx, H] of [[-1, P.L], [1, P.R]]) {
      if (H.b < 0.03 || H.grip !== 'freno') continue;
      ctx.textAlign = sx < 0 ? 'left' : 'right';
      ctx.fillStyle = H.b >= this.stall ? BAD : H.b > this.stall - 0.12 ? WARM : INK;
      ctx.fillText(Math.round(H.b * 100) + '%', sx < 0 ? 10 : W0 - 10, 5);
    }
  }

  // il pilota (o il suo fantasma)
  figure(ctx, P, ghost, user) {
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (ghost) { ctx.globalAlpha = 0.8; ctx.setLineDash([4, 3]); }
    const tilt = P.ws * 0.15;
    const seat = [66 + P.ws * 4, 112];
    const rot = (p) => { const dx = p[0] - seat[0], dy = p[1] - seat[1], c = Math.cos(tilt), s = Math.sin(tilt); return [seat[0] + dx * c - dy * s, seat[1] + dx * s + dy * c]; };
    const shL = rot([48 + P.ws * 4, 56]), shR = rot([84 + P.ws * 4, 56]);
    const head = rot([66 + P.ws * 4, 36]);
    const carL = [40 + P.ws * 3, 60], carR = [92 + P.ws * 3, 60];
    // bretelle: dai moschettoni verso la vela
    if (!ghost) {
      ctx.strokeStyle = 'rgba(234,244,246,0.55)'; ctx.lineWidth = 2;
      const rL = P.L.grip === 'A' || P.L.grip === 'B' ? P.L.p : [36, 6];
      const rR = P.R.grip === 'A' || P.R.grip === 'B' ? P.R.p : [96, 6];
      ctx.beginPath(); ctx.moveTo(carL[0], carL[1]); ctx.lineTo(rL[0], rL[1]); ctx.lineTo(34, -4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(carR[0], carR[1]); ctx.lineTo(rR[0], rR[1]); ctx.lineTo(98, -4); ctx.stroke();
      // orecchie: le linee esterne tirate in giu'
      if (P.ears) {
        ctx.strokeStyle = WARM; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(P.L.p[0], P.L.p[1]); ctx.lineTo(8, -4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(P.R.p[0], P.R.p[1]); ctx.lineTo(124, -4); ctx.stroke();
      }
      // cordini dei freni: dalla carrucola alla maniglia
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1;
      for (const [x, H] of [[34, P.L], [98, P.R]]) { ctx.beginPath(); ctx.moveTo(x, 8); ctx.lineTo(H.p[0], H.p[1] - 3); ctx.stroke(); }
      // imbrago visto da dietro: schienale arrotondato, cosciali, protezione dorsale
      const hg = ctx.createLinearGradient(seat[0] - 30, 0, seat[0] + 30, 0);
      hg.addColorStop(0, '#16222b'); hg.addColorStop(0.5, '#2a3b47'); hg.addColorStop(1, '#16222b');
      ctx.fillStyle = hg; ctx.strokeStyle = 'rgba(234,244,246,0.45)'; ctx.lineWidth = 1.2;
      const X = (x) => x + P.ws * 4;
      ctx.beginPath();
      ctx.moveTo(...rot([X(45), 64]));
      ctx.bezierCurveTo(...rot([X(46), 52]), ...rot([X(86), 52]), ...rot([X(87), 64]));
      ctx.bezierCurveTo(...rot([X(95), 82]), ...rot([X(97), 104]), ...rot([X(90), 116]));
      ctx.bezierCurveTo(...rot([X(80), 124]), ...rot([X(52), 124]), ...rot([X(42), 116]));
      ctx.bezierCurveTo(...rot([X(35), 104]), ...rot([X(37), 82]), ...rot([X(45), 64]));
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // protezione dorsale color acqua
      const pg = ctx.createLinearGradient(0, 70, 0, 112);
      pg.addColorStop(0, 'rgba(52,209,191,0.85)'); pg.addColorStop(1, 'rgba(52,209,191,0.35)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(...rot([X(57), 70])); ctx.lineTo(...rot([X(75), 70]));
      ctx.quadraticCurveTo(...rot([X(80), 92]), ...rot([X(76), 112]));
      ctx.lineTo(...rot([X(56), 112]));
      ctx.quadraticCurveTo(...rot([X(52), 92]), ...rot([X(57), 70]));
      ctx.closePath(); ctx.fill();
      // spallacci verso i moschettoni
      ctx.strokeStyle = 'rgba(234,244,246,0.4)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(...rot([X(50), 60])); ctx.lineTo(carL[0], carL[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(...rot([X(82), 60])); ctx.lineTo(carR[0], carR[1]); ctx.stroke();
      ctx.fillStyle = '#c9d3d8';
      for (const c of [carL, carR]) { ctx.beginPath(); ctx.arc(c[0], c[1], 2.6, 0, Math.PI * 2); ctx.fill(); }
      // ginocchia verso la pedalina: piu' distese quando si spinge
      ctx.strokeStyle = '#22313b'; ctx.lineWidth = 8;
      const kx = 6 + P.bar * 4;
      ctx.beginPath(); ctx.moveTo(seat[0] - 13, 118); ctx.lineTo(seat[0] - kx - 10, 150); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(seat[0] + 13, 118); ctx.lineTo(seat[0] + kx + 10, 150); ctx.stroke();
      // casco da dietro, con la luce dall'alto
      const cg = ctx.createRadialGradient(head[0] - 3, head[1] - 4, 2, head[0], head[1], 12);
      cg.addColorStop(0, '#9ff3e8'); cg.addColorStop(1, '#1fa595');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(head[0], head[1], 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(3,32,28,0.5)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(head[0], head[1] + 1, 8.5, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    }
    // braccia e guanti
    for (const [sx, sh, H] of [[-1, shL, P.L], [1, shR, P.R]]) {
      const e = elbow(sh, H.p, sx);
      let col = INK;
      if (H.grip === 'freno' && H.b >= this.stall) col = BAD;
      else if (H.grip === 'freno' && H.b > this.stall - 0.12) col = WARM;
      else if (H.grip !== 'freno') col = WARM;
      if (ghost) {
        const u = sx < 0 ? user.bL : user.bR;
        const near = H.grip === 'freno' ? Math.abs((u || 0) - H.b) < 0.12 : true;
        col = near ? OK : ACC;
        ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...e); ctx.lineTo(...H.p); ctx.stroke();
        ctx.beginPath(); ctx.arc(H.p[0], H.p[1], 7.5, 0, Math.PI * 2); ctx.stroke();
        if (near) { ctx.fillStyle = 'rgba(90,227,138,0.35)'; ctx.fill(); }
        continue;
      }
      ctx.strokeStyle = '#2f4250'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...e); ctx.lineTo(...H.p); ctx.stroke();
      ctx.strokeStyle = 'rgba(234,244,246,0.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...e); ctx.lineTo(...H.p); ctx.stroke();
      // maniglia del freno (arancio) sotto il pugno, poi il guanto
      if (H.grip !== 'A' && H.grip !== 'B') {
        ctx.fillStyle = '#ff8f6b';
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(H.p[0] - 8.5, H.p[1] + 1, 17, 4.5, 2.2); else ctx.rect(H.p[0] - 8.5, H.p[1] + 1, 17, 4.5); ctx.fill();
      }
      const gg = ctx.createRadialGradient(H.p[0] - 2, H.p[1] - 3, 1, H.p[0], H.p[1], 8);
      gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, col === INK ? '#9fb0b8' : col);
      ctx.fillStyle = col === INK ? gg : col;
      ctx.beginPath(); ctx.ellipse(H.p[0], H.p[1], 6.5, 7, 0, 0, Math.PI * 2); ctx.fill();
      // nocche e pollice
      ctx.strokeStyle = 'rgba(11,24,32,0.45)'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(H.p[0], H.p[1] - 1, 4.2, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      ctx.fillStyle = 'rgba(11,24,32,0.25)';
      ctx.beginPath(); ctx.ellipse(H.p[0] - sx * 4.6, H.p[1] + 1.5, 2, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0b1820'; ctx.font = '800 7px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (H.grip === 'A' || H.grip === 'B') ctx.fillText(H.grip, H.p[0], H.p[1] + 0.5);
    }
    ctx.restore();
  }

  // pedalina a due gradini: si spinge in su; i piedi salgono con la spinta
  drawPedal(inp, g) {
    const ctx = setup(this.pc, P0[0], P0[1]);
    const v = c01(inp.bar);
    const x0 = 12, x1 = 102, yb = 44, ytop = 7;
    const yOf = (k) => lerp(yb, ytop, k);
    // corsa con i due gradini
    ctx.fillStyle = 'rgba(234,244,246,0.08)'; ctx.fillRect(x0, ytop, x1 - x0, yb - ytop);
    ctx.fillStyle = 'rgba(52,209,191,0.28)'; ctx.fillRect(x0, yOf(v), x1 - x0, yb - yOf(v));
    ctx.strokeStyle = 'rgba(234,244,246,0.3)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(x0, yOf(0.5)); ctx.lineTo(x1, yOf(0.5)); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = '700 8.5px system-ui'; ctx.fillStyle = 'rgba(234,244,246,0.55)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('1°', x1 + 4, yOf(0.5)); ctx.fillText('2°', x1 + 4, yOf(1) + 3);
    // cordini dell'acceleratore che salgono alle bretelle
    const rung = (k, col, w, dash) => {
      const y = yOf(k);
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash(dash ? [3, 3] : []);
      ctx.beginPath(); ctx.moveTo(x0 + 6, y); ctx.lineTo(x0 + 2, 0); ctx.moveTo(x1 - 6, y); ctx.lineTo(x1 - 2, 0); ctx.stroke();
      ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0 + 6, y); ctx.lineTo(x1 - 6, y); ctx.stroke();
      ctx.setLineDash([]);
      return y;
    };
    if (g) {
      const near = Math.abs(v - c01(g.bar)) < 0.15;
      const y = rung(c01(g.bar), near ? OK : ACC, 2, true);
      ctx.strokeStyle = near ? OK : ACC; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.5;
      for (const fx of [42, 72]) { ctx.beginPath(); ctx.ellipse(fx, y + 5.5, 9, 4.5, 0, 0, Math.PI * 2); ctx.stroke(); }
      ctx.setLineDash([]);
    }
    const y = rung(v, v > 0.02 ? INK : 'rgba(234,244,246,0.6)', 4, false);
    // piedi: sotto la barra se non si spinge, sopra quando la si spinge
    ctx.fillStyle = v > 0.02 ? ACC : '#2f4250'; ctx.strokeStyle = 'rgba(234,244,246,0.5)'; ctx.lineWidth = 1;
    for (const fx of [42, 72]) { ctx.beginPath(); ctx.ellipse(fx, y + 5.5, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    // valore e aggancio
    ctx.font = '800 11px system-ui'; ctx.textAlign = 'left'; ctx.fillStyle = v > 0.02 ? INK : 'rgba(234,244,246,0.55)';
    ctx.fillText(v > 0.02 ? 'acc. ' + Math.round(v * 100) + '%' + (this.locked ? ' fermo' : '') : this.locked ? 'acc. fermo' : 'acceleratore', x0, 62);
    this.drawLock(ctx);
  }

  // lucchetto dell'aggancio, in alto a destra
  drawLock(ctx) {
    const x = 121, y = 56;
    ctx.strokeStyle = this.locked ? ACC : 'rgba(234,244,246,0.5)'; ctx.fillStyle = this.locked ? ACC : 'rgba(234,244,246,0.12)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y - 2, 3.6, Math.PI, this.locked ? 0 : -0.5); ctx.stroke();
    ctx.fillRect(x - 5, y, 10, 8);
  }
}
