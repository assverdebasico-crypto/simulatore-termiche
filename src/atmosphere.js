// Atmosfera. Tappa 1: solo vento sinottico con profilo logaritmico vicino al suolo.
// Le tappe successive aggiungono termiche, brezza, dinamica e turbolenza dietro la stessa interfaccia.
import { DEG } from './util.js';

export class Atmosphere {
  constructor(terrain) {
    this.terrain = terrain;
    this.windFrom = 90;   // direzione di provenienza (gradi)
    this.windKmh = 0;     // intensita' a 10 m dal suolo
  }

  setWind(fromDeg, kmh) {
    this.windFrom = fromDeg;
    this.windKmh = kmh;
  }

  windAt(x, y, z, out) {
    const hg = this.terrain.height(x, y);
    const sea = hg < 0.05;
    const agl = Math.max(z - Math.max(hg, 0), 0.5);
    const z0 = sea ? 0.0005 : 0.25;            // rugosita': mare liscio, collina con macchia
    const f = Math.min(1.3, Math.log(agl / z0 + 1) / Math.log(10 / z0 + 1));
    const U = (this.windKmh / 3.6) * f;
    const a = (this.windFrom + 180) * DEG;      // direzione verso cui va l'aria
    out.u = U * Math.sin(a);
    out.v = U * Math.cos(a);
    return out;
  }

  airAt(x, y, z, t, out) {
    this.windAt(x, y, z, out);
    out.w = 0;
    return out;
  }

  // vento al suolo nel punto (per la manica a vento)
  surfaceWind(x, y) {
    const o = { u: 0, v: 0 };
    this.windAt(x, y, Math.max(this.terrain.height(x, y), 0) + 6, o);
    return o;
  }
}
