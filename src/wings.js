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
    colors: [0xf2f4f7, 0x1f6fc9, 0xf2f4f7, 0xf2c230],
    pilotColor: 0x2c3440,
  },
  enc: {
    id: 'enc', label: 'EN-C', name: 'EN-C sportiva',
    vmin: 25 * KMH, vms: 33 * KMH, vtrim: 39 * KMH, vmax: 57 * KMH,
    wbrake: 1.85, wmin: 1.00, wmax: 2.35,
    bankMax: 56, tauBank: 0.75, tauSpeed: 1.4, flatYaw: 0.10, stallTime: 1.2, pitchDamp: 1.1,
    span: 12.2, rootChord: 2.45, tipChord: 0.65, arcDeg: 44, lines: 7.5, cells: 52,
    colors: [0xd62f2f, 0xf5f5f5, 0x1d1d21, 0xd62f2f],
    pilotColor: 0x22262c,
  },
};

// coefficienti delle due parabole della polare (lato frenato e lato accelerato)
for (const w of Object.values(WINGS)) {
  w.kL = (w.wbrake - w.wmin) / (w.vms - w.vmin) ** 2;
  w.kR = (w.wmax - w.wmin) / (w.vmax - w.vms) ** 2;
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
  ctx.strokeStyle = '#ffd25a';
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
