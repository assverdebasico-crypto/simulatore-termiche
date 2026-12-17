// Mappa 2D: minimappa sempre visibile e mappa a tutto schermo (tasto M).

export class MapView {
  constructor(img, terrain, sites, features) {
    this.img = img;
    this.hf = terrain.near;
    this.sites = sites;
    this.features = features;
    this.mini = document.getElementById('minimap');
    this.fullWrap = document.getElementById('map-full');
    this.full = document.getElementById('map-canvas');
    this.fullOn = false;
    this.miniOn = true;
    this.miniRadius = 3200;
    const near = (p) => this.hf.inside(p.x, p.y, 200);
    this.places = (features.places || []).filter(near);
    this.peaks = (features.peaks || []).filter((p) => near(p) && p.ele && p.ele > 500).sort((a, b) => b.ele - a.ele).slice(0, 14);
  }

  toggleFull(on = !this.fullOn) {
    this.fullOn = on;
    this.fullWrap.classList.toggle('hidden', !on);
    return on;
  }

  toggleMini(on = !this.miniOn) {
    this.miniOn = on;
    this.mini.classList.toggle('hidden', !on);
  }

  // trasformazione mondo -> pixel immagine
  imgXY(x, y) {
    const hf = this.hf, W = this.img.width, H = this.img.height;
    return [((x - hf.x0) / (hf.x1 - hf.x0)) * W, ((hf.y1 - y) / (hf.y1 - hf.y0)) * H];
  }

  drawClouds(ctx, toScreen, clouds, pxPerM) {
    if (!clouds) return;
    for (const c of clouds) {
      if (c.a < 0.08) continue;
      const [sx, sy] = toScreen(c.x, c.y);
      ctx.fillStyle = `rgba(255,255,255,${0.22 * c.a})`;
      ctx.beginPath(); ctx.arc(sx, sy, Math.max(2, c.R * pxPerM), 0, Math.PI * 2); ctx.fill();
    }
  }

  drawOverlays(ctx, toScreen, f, scale, opts = {}) {
    // linee elettriche
    ctx.lineWidth = Math.max(1, 1.4 * scale);
    for (const ln of this.features.lines || []) {
      ctx.strokeStyle = ln.kind === 'hv' ? 'rgba(255,70,60,0.9)' : 'rgba(255,140,60,0.8)';
      ctx.setLineDash(ln.kind === 'hv' ? [] : [4, 3]);
      ctx.beginPath();
      ln.pts.forEach((p, i) => { const [sx, sy] = toScreen(p[0], p[1]); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); });
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // atterraggi
    for (const lz of this.sites.landings) {
      if (!lz.polygon) continue;
      ctx.fillStyle = 'rgba(80,255,140,0.35)';
      ctx.strokeStyle = 'rgba(80,255,140,0.95)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      lz.polygon.forEach((p, i) => { const [sx, sy] = toScreen(p[0], p[1]); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); });
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // zona delle manovre sul mare (scuola)
    if (this.zone) {
      const z = this.zone, [cx, cy] = toScreen(z.x, z.y), [ex] = toScreen(z.x + z.r, z.y);
      ctx.strokeStyle = 'rgba(120,230,255,0.95)'; ctx.fillStyle = 'rgba(120,230,255,0.15)'; ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, Math.abs(ex - cx)), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      if (opts.labels) this.label(ctx, cx + 8, cy, 'zona manovre', '#9fe8ff');
    }
    // decolli
    for (const to of this.sites.takeoffs) {
      const [sx, sy] = toScreen(to.x, to.y);
      ctx.fillStyle = '#ffd25a'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(sx, sy - 7); ctx.lineTo(sx + 6, sy + 5); ctx.lineTo(sx - 6, sy + 5); ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (opts.labels) this.label(ctx, sx + 8, sy + 4, to.name + ' ' + Math.round(to.h) + ' m', '#ffd25a');
    }
    // traccia
    if (f && f.track && f.track.length > 1) {
      ctx.lineWidth = 2.2;
      for (let i = 1; i < f.track.length; i++) {
        const a = f.track[i - 1], b = f.track[i];
        const v = b.vz;
        ctx.strokeStyle = v > 0.2 ? 'rgba(90,255,120,0.95)' : v < -2 ? 'rgba(255,90,90,0.9)' : 'rgba(255,255,255,0.85)';
        const [x1, y1] = toScreen(a.x, a.y), [x2, y2] = toScreen(b.x, b.y);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      const [lx, ly] = toScreen(f.track[f.track.length - 1].x, f.track[f.track.length - 1].y);
      const [cx, cy] = toScreen(f.x, f.y);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(cx, cy); ctx.stroke();
    }
    // vela
    if (f && f.state !== 'idle') {
      const [sx, sy] = toScreen(f.x, f.y);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(f.psi);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(7, 8); ctx.lineTo(0, 4); ctx.lineTo(-7, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  label(ctx, x, y, text, color = '#fff') {
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.75)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  windArrow(ctx, x, y, wind) {
    if (!wind || wind.kmh < 0.5) {
      this.label(ctx, x - 16, y + 4, 'calma', '#cfe');
      return;
    }
    const a = ((wind.from + 180) * Math.PI) / 180;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.strokeStyle = '#cfe'; ctx.fillStyle = '#cfe'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(5, -6); ctx.lineTo(-5, -6); ctx.closePath(); ctx.fill();
    ctx.restore();
    this.label(ctx, x + 12, y + 4, Math.round(wind.kmh) + ' km/h', '#cfe');
  }

  drawMini(f, wind, clouds) {
    if (!this.miniOn || !this.img) return;
    const c = this.mini, dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    if (c.width !== W * dpr) { c.width = W * dpr; c.height = H * dpr; }
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const R = this.miniRadius;
    const cx = f.x, cy = f.y;
    const s = W / (2 * R); // pixel per metro
    const toScreen = (x, y) => [W / 2 + (x - cx) * s, H / 2 - (y - cy) * s];
    const [ix0, iy0] = this.imgXY(cx - R, cy + R);
    const [ix1, iy1] = this.imgXY(cx + R, cy - R);
    ctx.fillStyle = '#123'; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(this.img, ix0, iy0, ix1 - ix0, iy1 - iy0, 0, 0, W, H);
    this.drawClouds(ctx, toScreen, clouds, s);
    this.drawOverlays(ctx, toScreen, f, 1);
    // mappa rotonda col nord in alto: il vento e' gia' nello strumento
    ctx.fillStyle = 'rgba(8,19,28,0.75)'; ctx.beginPath(); ctx.arc(W / 2, 11, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '800 10px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('N', W / 2, 11.5);
    ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
  }

  drawFull(f, wind, clouds) {
    if (!this.fullOn || !this.img) return;
    const c = this.full, dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0b1622'; ctx.fillRect(0, 0, W, H);
    const iw = this.img.width, ih = this.img.height;
    const sc = Math.min(W / iw, H / ih);
    const ox = (W - iw * sc) / 2, oy = (H - ih * sc) / 2;
    ctx.drawImage(this.img, ox, oy, iw * sc, ih * sc);
    const toScreen = (x, y) => { const [px, py] = this.imgXY(x, y); return [ox + px * sc, oy + py * sc]; };
    ctx.save();
    ctx.beginPath(); ctx.rect(ox, oy, iw * sc, ih * sc); ctx.clip();
    for (const p of this.places) {
      const [sx, sy] = toScreen(p.x, p.y);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, 6.3); ctx.fill();
      this.label(ctx, sx + 5, sy - 4, p.name);
    }
    for (const p of this.peaks) {
      const [sx, sy] = toScreen(p.x, p.y);
      ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.moveTo(sx, sy - 4); ctx.lineTo(sx + 4, sy + 3); ctx.lineTo(sx - 4, sy + 3); ctx.fill();
      this.label(ctx, sx + 6, sy + 4, p.name + ' ' + Math.round(p.ele), '#ffe9b0');
    }
    this.drawClouds(ctx, toScreen, clouds, (iw * sc) / (this.hf.x1 - this.hf.x0));
    this.drawOverlays(ctx, toScreen, f, 1.3, { labels: true });
    ctx.restore();
    // scala
    const [a1] = toScreen(0, 0), [a2] = toScreen(2000, 0);
    const L = a2 - a1;
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(16, H - 40, L + 20, 26);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(26, H - 22); ctx.lineTo(26 + L, H - 22); ctx.stroke();
    this.label(ctx, 26, H - 27, '2 km');
    this.windArrow(ctx, W - 60, 40, wind);
    this.label(ctx, W - 64, 76, 'N ↑');
  }
}
