// Variometro sonoro (Web Audio): bip in salita, tono continuo in forte discesa.

export class VarioAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.rate = 0;
    this.lift = 0.12;      // soglia di salita (m/s)
    this.sinkAlarm = -2.5; // soglia del tono di discesa (m/s)
    this.mode = 'off';
    this.nextBeep = 0;
    this.paused = false;
  }

  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.osc = ctx.createOscillator();
    this.osc.type = 'square';
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 2400;
    this.gain = ctx.createGain();
    this.gain.gain.value = 0;
    this.osc.connect(this.filter).connect(this.gain).connect(ctx.destination);
    this.osc.start();
    // fruscio del vento: rumore filtrato, piu' forte e acuto con la velocita'. Quando la vela rallenta
    // verso lo stallo il fruscio si spegne: e' uno dei segnali che il pilota sente davvero.
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0;
    for (let i = 0; i < len; i++) { b0 = 0.97 * b0 + 0.03 * (Math.random() * 2 - 1); d[i] = b0 * 6; }
    this.noise = ctx.createBufferSource();
    this.noise.buffer = buf; this.noise.loop = true;
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 500; this.windF.Q.value = 0.6;
    this.windG = ctx.createGain(); this.windG.gain.value = 0;
    this.noise.connect(this.windF).connect(this.windG).connect(ctx.destination);
    this.noise.start();
    // allarmi (stallo, spirale) su un secondo oscillatore
    this.aOsc = ctx.createOscillator(); this.aOsc.type = 'triangle';
    this.aG = ctx.createGain(); this.aG.gain.value = 0;
    this.aOsc.connect(this.aG).connect(ctx.destination);
    this.aOsc.start();
    this.alarm = 'none'; this.nextAlarm = 0;
    this.timer = setInterval(() => this.tick(), 25);
  }

  // stato della vela per fruscio e allarmi: V aria (m/s), velocita' di riferimento, modo
  setFlight(V, vref, mode) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const on = this.enabled && !this.paused && this.windOn !== false;
    const r = Math.max(0, (V - 4) / Math.max(4, vref));
    this.windG.gain.setTargetAtTime(on ? Math.min(0.11, 0.045 * r * r) : 0, now, 0.15);
    this.windF.frequency.setTargetAtTime(300 + 55 * V, now, 0.2);
    const al = mode === 'stallo' || mode === 'paracadutale' || mode === 'prestallo' || mode === 'vite' ? 'stall' : mode === 'spirale' ? 'spiral' : 'none';
    if (al !== this.alarm) { this.alarm = al; this.nextAlarm = now; if (al === 'none') { this.aG.gain.cancelScheduledValues(now); this.aG.gain.setTargetAtTime(0, now, 0.02); } }
  }

  // breve rumore di tessuto che sbatte (chiusura)
  flap() {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx, now = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise.buffer;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, now);
    for (let k = 0; k < 4; k++) { g.gain.linearRampToValueAtTime(0.25, now + k * 0.09 + 0.02); g.gain.linearRampToValueAtTime(0.03, now + k * 0.09 + 0.08); }
    g.gain.linearRampToValueAtTime(0, now + 0.45);
    src.connect(lp).connect(g).connect(ctx.destination);
    src.start(now, Math.random()); src.stop(now + 0.5);
  }

  tickAlarm(now) {
    if (this.alarm === 'none' || !this.enabled || this.paused) return;
    const g = this.aG.gain, f = this.aOsc.frequency;
    while (this.nextAlarm < now + 0.15) {
      const t0 = this.nextAlarm;
      if (this.alarm === 'stall') {
        // allarme morbido, due toni bassi
        f.setValueAtTime(330, t0); g.setValueAtTime(0.06, t0); g.setValueAtTime(0, t0 + 0.14);
        f.setValueAtTime(262, t0 + 0.2); g.setValueAtTime(0.06, t0 + 0.2); g.setValueAtTime(0, t0 + 0.34);
        this.nextAlarm += 0.75;
      } else {
        // spirale: tre note discendenti ogni secondo
        [880, 660, 494].forEach((fr, k) => { f.setValueAtTime(fr, t0 + k * 0.16); g.setValueAtTime(0.06, t0 + k * 0.16); g.setValueAtTime(0, t0 + k * 0.16 + 0.12); });
        this.nextAlarm += 1.0;
      }
    }
  }

  setRate(v) { this.rate = v; }
  setEnabled(on) { this.enabled = on; if (!on) this.silence(); }
  setPaused(p) { this.paused = p; if (p) this.silence(); }

  silence() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(t);
    this.gain.gain.setTargetAtTime(0, t, 0.01);
    if (this.windG) { this.windG.gain.setTargetAtTime(0, t, 0.05); this.aG.gain.cancelScheduledValues(t); this.aG.gain.setTargetAtTime(0, t, 0.02); this.alarm = 'none'; }
    this.mode = 'off';
  }

  tick() {
    if (!this.ctx || !this.enabled || this.paused) return;
    const now = this.ctx.currentTime;
    this.tickAlarm(now);
    const v = this.rate;
    const g = this.gain.gain, f = this.osc.frequency;
    if (v > this.lift) {
      if (this.mode !== 'lift') {
        g.cancelScheduledValues(now);
        g.setValueAtTime(0, now);
        this.nextBeep = now + 0.02;
        this.mode = 'lift';
      }
      const freq = Math.min(1750, 640 + 175 * v);
      const period = Math.max(0.1, Math.min(0.42, 0.44 - 0.065 * v));
      while (this.nextBeep < now + 0.12) {
        const t0 = this.nextBeep;
        f.setValueAtTime(freq, t0);
        g.setValueAtTime(0.11, t0);
        g.setValueAtTime(0, t0 + period * 0.52);
        this.nextBeep += period;
      }
    } else if (v < this.sinkAlarm) {
      if (this.mode !== 'sink') {
        g.cancelScheduledValues(now);
        this.mode = 'sink';
      }
      f.setTargetAtTime(Math.max(180, 430 + 38 * (v - this.sinkAlarm)), now, 0.05);
      g.setTargetAtTime(0.07, now, 0.03);
    } else if (this.mode !== 'off') {
      this.silence();
    }
  }
}
