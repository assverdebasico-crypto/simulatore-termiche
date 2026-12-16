// Immagini satellitari (Esri World Imagery) caricate dal browser e mappate sul terreno.
// Le tile sono in proiezione Web Mercator: la conversione verso le coordinate locali
// (x est, y nord) e' lineare in x e quasi lineare in y, quindi basta un polinomio di 2° grado
// calcolato qui e valutato nello shader a partire dalla posizione del frammento.
import * as THREE from 'three';

export const SAT_URLS = [
  (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,
  (z, x, y) => `https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,
];
export const SAT_CREDIT = 'Immagini satellitari © Esri, Maxar, Earthstar Geographics e la comunità GIS';

// riquadro centrale (decolli, atterraggio, paesi) a risoluzione piu' alta
export const CORE = { x0: -5600, x1: 2600, y0: -3900, y1: 4900 };

const lonToX = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const latToY = (lat, z) => {
  const r = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z;
};

function makeEmpty() {
  const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1, THREE.RGBAFormat);
  t.needsUpdate = true;
  return t;
}

// uniform di uno strato satellitare: texture + coefficienti di mappatura
export function satLayerUniforms() {
  return { tex: { value: makeEmpty() }, u: { value: new THREE.Vector2(0, 0) }, v: { value: new THREE.Vector3(0, 0, 0) }, on: { value: 0 } };
}

export class Satellite {
  constructor(renderer, origin) {
    this.renderer = renderer;
    this.o = origin;
    this.mix = { value: 0 };          // 0 = terreno disegnato, 1 = satellite
    this.layers = {};
    this.status = 'idle';
    this.loaded = 0; this.total = 0; this.failed = 0;
  }

  layer(name) { return (this.layers[name] ||= satLayerUniforms()); }

  // piano di tile per un riquadro locale
  plan(box, z) {
    const o = this.o;
    const lon0 = o.lon + box.x0 / o.kx, lon1 = o.lon + box.x1 / o.kx;
    const lat0 = o.lat + box.y0 / o.ky, lat1 = o.lat + box.y1 / o.ky;
    const tx0 = Math.floor(lonToX(lon0, z)), tx1 = Math.floor(lonToX(lon1, z));
    const ty0 = Math.floor(latToY(lat1, z)), ty1 = Math.floor(latToY(lat0, z)); // y cresce verso sud
    const nx = tx1 - tx0 + 1, ny = ty1 - ty0 + 1;
    // u = (X - tx0)/nx con X lineare in x locale
    const xA = lonToX(o.lon, z), xB = lonToX(o.lon + 1 / o.kx, z) - xA;
    const uA = (xA - tx0) / nx, uB = xB / nx;
    // v = 1 - (Y - ty0)/ny (flipY), approssimato con un polinomio di 2° grado in y locale
    const vAt = (y) => 1 - (latToY(o.lat + y / o.ky, z) - ty0) / ny;
    const ya = box.y0, yb = (box.y0 + box.y1) / 2, yc = box.y1;
    const fa = vAt(ya), fb = vAt(yb), fc = vAt(yc);
    // interpolazione di Lagrange -> coefficienti c0 + c1 y + c2 y^2
    const da = (ya - yb) * (ya - yc), db = (yb - ya) * (yb - yc), dc = (yc - ya) * (yc - yb);
    const c2 = fa / da + fb / db + fc / dc;
    const c1 = -(fa * (yb + yc)) / da - (fb * (ya + yc)) / db - (fc * (ya + yb)) / dc;
    const c0 = (fa * yb * yc) / da + (fb * ya * yc) / db + (fc * ya * yb) / dc;
    return { z, tx0, ty0, nx, ny, uA, uB, c0, c1, c2 };
  }

  async loadLayer(name, box, z, maxPx, onTile) {
    const p = this.plan(box, z);
    const L = this.layer(name);
    let scale = 1;
    const need = Math.max(p.nx, p.ny) * 256;
    if (need > maxPx) scale = maxPx / need;
    const ts = Math.floor(256 * scale);
    const cv = document.createElement('canvas');
    cv.width = p.nx * ts; cv.height = p.ny * ts;
    const ctx = cv.getContext('2d');
    const jobs = [];
    for (let j = 0; j < p.ny; j++) for (let i = 0; i < p.nx; i++) jobs.push([i, j]);
    this.total += jobs.length;
    let ok = 0;
    const one = async ([i, j]) => {
      for (const url of SAT_URLS) {
        try {
          const img = await loadImg(url(z, p.tx0 + i, p.ty0 + j));
          ctx.drawImage(img, i * ts, j * ts, ts, ts);
          ok++;
          break;
        } catch { /* provo l'altro server */ }
      }
      this.loaded++;
      onTile && onTile(this.loaded, this.total);
    };
    // 8 richieste in parallelo
    let k = 0;
    const worker = async () => { while (k < jobs.length) await one(jobs[k++]); };
    await Promise.all(Array.from({ length: 8 }, worker));
    this.failed += jobs.length - ok;
    if (ok === 0) return false;
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    t.needsUpdate = true;
    L.tex.value = t;
    L.u.value.set(p.uA, p.uB);
    L.v.value.set(p.c0, p.c1, p.c2);
    L.on.value = 1;
    L.canvas = cv;
    return true;
  }

  // carica gli strati secondo la qualita' grafica: 'alta' | 'media' | 'bassa'
  async load(terrain, quality, onProgress) {
    if (this.status === 'loading' || this.status === 'ready') return this.status === 'ready';
    this.status = 'loading';
    const n = terrain.near, f = terrain.far;
    const maxTex = Math.min(this.renderer.capabilities.maxTextureSize, 8192);
    const nearBox = { x0: n.x0, x1: n.x1, y0: n.y0, y1: n.y1 };
    const farBox = { x0: f.x0, x1: f.x1, y0: f.y0, y1: f.y1 };
    const zCore = quality === 'alta' ? 16 : quality === 'media' ? 15 : 0;
    const res = await Promise.all([
      this.loadLayer('near', nearBox, 14, maxTex, onProgress),
      this.loadLayer('far', farBox, quality === 'alta' ? 12 : 11, maxTex, onProgress),
    ]);
    if (!res[0]) { this.status = 'failed'; return false; }
    if (zCore) await this.loadLayer('core', CORE, zCore, maxTex, onProgress);
    this.status = 'ready';
    return true;
  }
}

function loadImg(url) {
  return new Promise((res, rej) => {
    const i = new Image();
    i.crossOrigin = 'anonymous';
    i.decoding = 'async';
    const to = setTimeout(() => rej(new Error('timeout')), 15000);
    i.onload = () => { clearTimeout(to); res(i); };
    i.onerror = () => { clearTimeout(to); rej(new Error('tile')); };
    i.src = url;
  });
}

// GLSL: campionamento di uno strato (prefisso) dalla posizione mondo
export const SAT_GLSL_DECL = (names) => names.map((n) => `
  uniform sampler2D uSat_${n}; uniform vec2 uSatU_${n}; uniform vec3 uSatV_${n}; uniform float uSatOn_${n};
  vec4 sat_${n}(vec2 p) {
    vec2 uv = vec2(uSatU_${n}.x + uSatU_${n}.y * p.x, uSatV_${n}.x + p.y * (uSatV_${n}.y + uSatV_${n}.z * p.y));
    vec2 e = smoothstep(vec2(0.0), vec2(0.012), uv) * smoothstep(vec2(1.0), vec2(0.988), uv);
    vec4 c = texture2D(uSat_${n}, clamp(uv, 0.0, 1.0));
    c.a *= e.x * e.y * uSatOn_${n};
    return c;
  }`).join('\n');

export function bindSatUniforms(sh, sat, names) {
  for (const n of names) {
    const L = sat.layer(n);
    sh.uniforms['uSat_' + n] = L.tex;
    sh.uniforms['uSatU_' + n] = L.u;
    sh.uniforms['uSatV_' + n] = L.v;
    sh.uniforms['uSatOn_' + n] = L.on;
  }
  sh.uniforms.uSatMix = sat.mix;
}
