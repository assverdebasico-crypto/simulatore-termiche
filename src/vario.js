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
    this.timer = setInterval(() => this.tick(), 25);
  }

  setRate(v) { this.rate = v; }
  setEnabled(on) { this.enabled = on; if (!on) this.silence(); }
  setPaused(p) { this.paused = p; if (p) this.silence(); }

  silence() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(t);
    this.gain.gain.setTargetAtTime(0, t, 0.01);
    this.mode = 'off';
  }

  tick() {
    if (!this.ctx || !this.enabled || this.paused) return;
    const now = this.ctx.currentTime;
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
