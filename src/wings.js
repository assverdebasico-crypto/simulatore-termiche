// Vele selezionabili, ciascuna con la sua polare e il suo comportamento.
// Velocita' in km/h nei dati, m/s nei calcoli.

const KMH = 1 / 3.6;

export const WINGS = {
  ena: {
    id: 'ena', label: 'EN-A', name: 'EN-A scuola/intermedia',
    vmin: 24 * KMH, vms: 31 * KMH, vtrim: 37 * KMH, vmax: 48 * KMH,
    wbrake: 1.80, wmin: 1.10, wmax: 2.05,
    bankMax: 48, tauBank: 1.2, tauSpeed: 1.8, flatYaw: 0.20, stallTime: 2.0, pitchDamp: 1.6,
    span: 11.0, rootChord: 2.85, tipChord: 0.95, arcDeg: 50, lines: 7.2, cells: 38,
    // dinamica (modello a pendolo) e comportamento negli inconvenienti
    dyn: {
      m: 95, mw: 12, S: 26, a: 3.4, alpha0: -0.03, alphaTrim: 8.5, barDeg: 6, brakeDeg: 4,
      SCdp: 0.45, CD0: 0.03, Ki: 0.07, bStall: 0.85, brakeExp: 1.25,
      Cq: 1300, Ix: 1.25, rollW: 1.55, rollZ: 0.32, wsBank: 10, sepT: 0.55, kd: 0.5, surgeCol: 0.35,
      marginA: 11.2, marginF: 10.8, colYaw: 1.3, colBank: 60, hold: 0.7, tauOpen: 0.9, tauFront: 0.6, cravP: 0,
      frontToAsym: 0.15, bSpinTrim: 0.97, bSpinSlowDrop: 0.27, spinT: 0.65, spinRate: 1.9, spinExit: 0.6,
      spiralLock: 0, surge: 1.0, recover: 0.9, earsTau: 1.0,
      rollTau: 2.6, rollEnMax: 1.45, spiralIn: 0.45, spiralTau: 2.6, spiralOut: 2.2, unloadDeg: 16, bstSlow: 0.6, SCb: 27, bstOpen: 0.55,
    },
    colors: [0xf2f4f7, 0x1f6fc9, 0xf2f4f7, 0xf2c230],
    pilotColor: 0x2c3440,
  },
  enc: {
    id: 'enc', label: 'EN-C', name: 'EN-C sportiva',
    vmin: 25 * KMH, vms: 33 * KMH, vtrim: 39 * KMH, vmax: 57 * KMH,
    wbrake: 1.85, wmin: 1.00, wmax: 2.35,
    bankMax: 56, tauBank: 0.75, tauSpeed: 1.4, flatYaw: 0.10, stallTime: 1.2, pitchDamp: 1.1,
    span: 12.2, rootChord: 2.45, tipChord: 0.65, arcDeg: 44, lines: 7.5, cells: 52,
    dyn: {
      m: 95, mw: 10, S: 22.5, a: 3.6, alpha0: -0.03, alphaTrim: 8.0, barDeg: 7.5, brakeDeg: 4,
      SCdp: 0.36, CD0: 0.026, Ki: 0.06, bStall: 0.78, brakeExp: 1.25,
      Cq: 650, Ix: 1.2, rollW: 1.8, rollZ: 0.26, wsBank: 14, sepT: 0.32, kd: 0.32, surgeCol: 0.8,
      marginA: 10, marginF: 9.5, colYaw: 2.3, colBank: 85, hold: 1.6, tauOpen: 2.0, tauFront: 1.0, cravP: 0.3,
      frontToAsym: 0.4, bSpinTrim: 0.9, bSpinSlowDrop: 0.3, spinT: 0.35, spinRate: 2.7, spinExit: 0.9,
      spiralLock: 0.97, surge: 1.6, recover: 1.3, earsTau: 1.6,
      rollTau: 2.4, rollEnMax: 1.5, spiralIn: 0.5, spiralTau: 2.0, spiralOut: 2.4, unloadDeg: 16, bstSlow: 0.5, SCb: 23, bstOpen: 0.45,
    },
    colors: [0xd62f2f, 0xf5f5f5, 0x1d1d21, 0xd62f2f],
    pilotColor: 0x22262c,
  },
};

// coefficienti delle due parabole della polare (lato frenato e lato accelerato)
for (const w of Object.values(WINGS)) {
  w.kL = (w.wbrake - w.wmin) / (w.vms - w.vmin) ** 2;
  w.kR = (w.wmax - w.wmin) / (w.vmax - w.vms) ** 2;
}

// ---------------------------------------------------------------- taratura del modello a pendolo
// Il comando e' un numero solo c: -1 acceleratore a fondo, 0 mani alte, +1 freni a fondo.
// Per ogni c si conosce dalla polare la velocita' e la caduta in volo stabile; da li' si ricavano
// le forze, l'assetto di equilibrio del pendolo (la forza totale deve passare per il baricentro)
// e i termini di portanza e resistenza che fanno coincidere il volo stabile con la polare.
// Fuori dall'equilibrio (raffiche, manovre, stallo) la dinamica e' quella fisica.
export const RHO0 = 1.225;
export function rhoAt(z) { return RHO0 * Math.pow(Math.max(0.2, 1 - 2.2558e-5 * z), 4.2559); }

export function brakeSpeed(w, b) {
  const D = w.dyn;
  if (b <= D.bStall) return w.vtrim - (w.vtrim - w.vmin) * Math.pow(b / D.bStall, D.brakeExp);
  return w.vmin;
}

function calibrate(w) {
  const D = w.dyn;
  const G = 9.81;
  D.hp = (D.mw / D.m) * w.lines;          // pilota -> baricentro
  D.hw = w.lines - D.hp;                  // baricentro -> vela
  D.I = ((D.m - D.mw) * D.hp * D.hp + D.mw * D.hw * D.hw) * D.Ix;
  D.chord = D.S / w.span;
  D.halfSpan = w.span / 2;
  D.swingL = D.swingL ?? 0.3 * w.lines;
  D.appTau = D.appTau ?? 0.4;   // braccio del pendolo laterale per la tensione dei cordini
  const N = 41;
  const tab = { c: [], V: [], gam: [], th: [], thR: [], alpha: [], dCL: [], dCD: [] };
  const mg = D.m * G;
  const eq = (c) => {
    let V;
    if (c < 0) V = w.vtrim + -c * (w.vmax - w.vtrim);
    else V = brakeSpeed(w, Math.min(c, D.bStall));
    const sink = sinkRate(w, V);
    const gam = -Math.asin(Math.min(0.9, sink / V));
    const qd = 0.5 * RHO0 * V * V;
    const Dp = qd * D.SCdp;
    const L = mg * Math.cos(gam);
    const Dw = Math.max(0.004 * qd * D.S, mg * Math.sin(-gam) - Dp);
    // forze nel piano (avanti, su)
    const vh = [Math.cos(gam), Math.sin(gam)], lf = [-Math.sin(gam), Math.cos(gam)];
    const Fw = [L * lf[0] - Dw * vh[0], L * lf[1] - Dw * vh[1]];
    const Fp = [-Dp * vh[0], -Dp * vh[1]];
    const Q = [D.hw * Fw[0] - D.hp * Fp[0], D.hw * Fw[1] - D.hp * Fp[1]];
    const th = Math.atan2(-Q[0], Q[1]);
    return { V, gam, th, CLreq: L / (qd * D.S), CDreq: Dw / (qd * D.S) };
  };
  const e0 = eq(0);
  D.thRig0 = D.alphaTrim * Math.PI / 180 - e0.th + e0.gam;
  const DEGR = Math.PI / 180;
  for (let i = 0; i < N; i++) {
    const c = -1 + (2 * i) / (N - 1);
    const e = eq(c);
    // oltre il punto di stallo la vela ruota indietro molto di piu' (il bordo d'uscita e' tutto giu')
    const over = c > D.bStall ? (c - D.bStall) / (1 - D.bStall) : 0;
    const thR = D.thRig0 + (c < 0 ? c * D.barDeg : Math.min(c, 1) * D.brakeDeg + over * 4) * DEGR;
    const alpha = e.th + thR - e.gam;
    let dCL = e.CLreq - D.a * (alpha - D.alpha0);
    let dCD = e.CDreq - (D.CD0 + D.Ki * e.CLreq * e.CLreq);
    if (c > D.bStall) {
      // oltre il punto di stallo non c'e' equilibrio: estrapolo appena
      const j = tab.c.findIndex((cc) => cc >= D.bStall - 1e-9);
      const k = j >= 0 ? j : tab.c.length - 1;
      dCL = tab.dCL[k];
      dCD = tab.dCD[k] + over * 0.12;
    }
    tab.c.push(c); tab.V.push(e.V); tab.gam.push(e.gam); tab.th.push(e.th); tab.thR.push(thR);
    tab.alpha.push(alpha); tab.dCL.push(dCL); tab.dCD.push(dCD);
  }
  D.tab = tab;
  D.CLmax = (2 * mg) / (RHO0 * D.S * (0.965 * w.vmin) ** 2);
  D.alphaEq0 = tab.alpha[(N - 1) / 2];
  D.alphaColA = D.alphaEq0 - D.marginA * DEGR;
  D.alphaColF = D.alphaEq0 - D.marginF * DEGR;
}

// interpolazione lineare nella tabella di taratura
export function tabAt(D, name, c) {
  const t = D.tab, n = t.c.length;
  const f = ((Math.max(-1, Math.min(1, c)) + 1) / 2) * (n - 1);
  const i = Math.min(n - 2, Math.floor(f)), u = f - i;
  return t[name][i] * (1 - u) + t[name][i + 1] * u;
}

// tasso di caduta (m/s, positivo verso il basso) in volo rettilineo alla velocita' v (m/s)
export function sinkRate(w, v) {
  if (v >= w.vms) return w.wmin + w.kR * (v - w.vms) ** 2;
  const d = w.vms - v;
  let s = w.wmin + w.kL * d * d;
  // sotto la velocita' minima la caduta esplode (stallo)
  if (v < w.vmin) s += (w.vmin - v) * 1.6;
  return s;
}

export function trimSink(w) {
  return sinkRate(w, w.vtrim);
}

export function bestGlide(w) {
  let best = { v: w.vtrim, ld: 0 };
  for (let v = w.vmin; v <= w.vmax; v += 0.02) {
    const ld = v / sinkRate(w, v);
    if (ld > best.ld) best = { v, ld };
  }
  return best;
}

// disegna la polare in un canvas (per il menu)
export function drawPolar(canvas, w) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 260, H = canvas.clientHeight || 120;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const vx0 = 20, vx1 = 60, sy1 = 2.6;
  const pad = { l: 28, r: 8, t: 8, b: 20 };
  const X = (kmh) => pad.l + ((kmh - vx0) / (vx1 - vx0)) * (W - pad.l - pad.r);
  const Y = (s) => pad.t + (s / sy1) * (H - pad.t - pad.b);
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1;
  ctx.font = '10px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let k = 20; k <= 60; k += 10) {
    ctx.beginPath(); ctx.moveTo(X(k), pad.t); ctx.lineTo(X(k), H - pad.b); ctx.stroke();
    ctx.fillText(String(k), X(k) - 6, H - 6);
  }
  for (let s = 0; s <= 2.5; s += 0.5) {
    ctx.beginPath(); ctx.moveTo(pad.l, Y(s)); ctx.lineTo(W - pad.r, Y(s)); ctx.stroke();
    ctx.fillText(s.toFixed(1), 2, Y(s) + 3);
  }
  // tangente di massima efficienza dall'origine
  const bg = bestGlide(w);
  ctx.strokeStyle = 'rgba(120,200,255,0.5)';
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(X(vx0), Y((vx0 / 3.6) / bg.ld));
  ctx.lineTo(X(vx1), Y((vx1 / 3.6) / bg.ld));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#34d1bf';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let v = w.vmin; v <= w.vmax + 1e-6; v += 0.05) {
    const x = X(v * 3.6), y = Y(sinkRate(w, v));
    if (v === w.vmin) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const dot = (v, label) => {
    const x = X(v * 3.6), y = Y(sinkRate(w, v));
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillText(label, x + 4, y - 4);
  };
  dot(w.vms, 'min');
  dot(w.vtrim, 'trim');
  dot(w.vmax, 'max');
}

for (const w of Object.values(WINGS)) calibrate(w);
