// Terreno: caricamento delle heightmap, interrogazioni di quota, costruzione delle mesh.
import * as THREE from 'three';
import { clamp, periodicNoise, fbmNoise } from './util.js';
import { SAT_GLSL_DECL, bindSatUniforms } from './satellite.js';

export const LC = { SEA: 0, BEACH: 1, TOWN: 2, CROP: 3, GRASS: 4, SCRUB: 5, WOOD: 6, ROCK: 7, GRAVEL: 8, ROAD: 9, RAIL: 10, PITCH: 11 };
export const LC_NAMES = ['mare', 'spiaggia', 'paese', 'coltivi', 'prato', 'macchia', 'bosco', 'roccia', 'greto', 'strada', 'ferrovia', 'decollo'];

export class Heightfield {
  constructor(g, u16) {
    this.nx = g.nx; this.ny = g.ny; this.dx = g.dx; this.x0 = g.x0; this.y0 = g.y0;
    this.x1 = g.x0 + (g.nx - 1) * g.dx; this.y1 = g.y0 + (g.ny - 1) * g.dx;
    const h = new Float32Array(u16.length);
    for (let i = 0; i < u16.length; i++) h[i] = u16[i] * 0.1 - 500;
    this.h = h;
    let mn = Infinity, mx = -Infinity;
    for (let i = 0; i < h.length; i++) { if (h[i] < mn) mn = h[i]; if (h[i] > mx) mx = h[i]; }
    this.min = mn; this.max = mx;
  }
  inside(x, y, m = 0) {
    return x >= this.x0 + m && x <= this.x1 - m && y >= this.y0 + m && y <= this.y1 - m;
  }
  at(i, j) {
    i = clamp(i, 0, this.nx - 1); j = clamp(j, 0, this.ny - 1);
    return this.h[j * this.nx + i];
  }
  height(x, y) {
    let fx = (x - this.x0) / this.dx, fy = (y - this.y0) / this.dx;
    fx = clamp(fx, 0, this.nx - 1.0001); fy = clamp(fy, 0, this.ny - 1.0001);
    const i = fx | 0, j = fy | 0, tx = fx - i, ty = fy - j;
    const k = j * this.nx + i, h = this.h, n = this.nx;
    return (h[k] * (1 - tx) + h[k + 1] * tx) * (1 - ty) + (h[k + n] * (1 - tx) + h[k + n + 1] * tx) * ty;
  }
}

export class Terrain {
  constructor(meta, near, far, landcover) {
    this.meta = meta;
    this.near = near;
    this.far = far;
    this.landcover = landcover;
  }
  height(x, y) {
    return this.near.inside(x, y) ? this.near.height(x, y) : this.far.height(x, y);
  }
  // gradiente (dh/dx, dh/dy) e pendenza in gradi
  grad(x, y, d = 15) {
    const gx = (this.height(x + d, y) - this.height(x - d, y)) / (2 * d);
    const gy = (this.height(x, y + d) - this.height(x, y - d)) / (2 * d);
    return [gx, gy];
  }
  slopeDeg(x, y) {
    const [gx, gy] = this.grad(x, y);
    return Math.atan(Math.hypot(gx, gy)) * 57.2958;
  }
  normal(x, y, out) {
    const [gx, gy] = this.grad(x, y);
    out.set(-gx, 1, gy).normalize(); // in three.js: X est, Y su, Z -nord
    return out;
  }
  landClass(x, y) {
    const n = this.near;
    if (!n.inside(x, y)) return this.height(x, y) < 0 ? LC.SEA : -1;
    const i = Math.round((x - n.x0) / n.dx), j = Math.round((y - n.y0) / n.dx);
    return this.landcover[j * n.nx + i];
  }
  isSea(x, y) {
    return this.height(x, y) < 0.05;
  }
  // primo punto in cui il raggio (origine o, direzione d, coordinate locali) incontra il terreno
  raycast(ox, oy, oz, dx, dy, dz, maxDist = 6000, step = 6) {
    let t = 0, px = ox, py = oy, pz = oz, ph = this.height(ox, oy);
    if (oz < ph) return null;
    while (t < maxDist) {
      const s = Math.max(step, (pz - ph) * 0.4);
      t += s;
      const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t;
      const h = Math.max(this.height(x, y), 0);
      if (z <= h) {
        // bisezione
        let a = t - s, b = t;
        for (let k = 0; k < 8; k++) {
          const m = (a + b) / 2;
          const zm = oz + dz * m, hm = Math.max(this.height(ox + dx * m, oy + dy * m), 0);
          if (zm <= hm) b = m; else a = m;
        }
        return { t: b, x: ox + dx * b, y: oy + dy * b, z: oz + dz * b };
      }
      px = x; py = y; pz = z; ph = h;
    }
    return null;
  }
}

async function fetchBin(url, onProgress) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('Impossibile caricare ' + url);
  const txt = (await r.text()).trim();
  const bin = atob(txt);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  onProgress && onProgress();
  return u8.buffer;
}

export async function loadTerrain(base, onProgress) {
  const meta = await (await fetch(base + 'terrain.json')).json();
  const [nb, fb, lb] = await Promise.all([
    fetchBin(base + meta.near.file, onProgress),
    fetchBin(base + meta.far.file, onProgress),
    fetchBin(base + meta.near.landcover, onProgress),
  ]);
  const near = new Heightfield(meta.near, new Uint16Array(nb));
  const far = new Heightfield(meta.far, new Uint16Array(fb));
  return new Terrain(meta, near, far, new Uint8Array(lb));
}

// ---------------------------------------------------------------- texture di dettaglio
export function makeDetailTexture(renderer) {
  const S = 256;
  const a = fbmNoise(S, 8, 3, 11), b = fbmNoise(S, 16, 3, 23), c = fbmNoise(S, 32, 2, 37);
  const data = new Uint8Array(S * S * 4);
  for (let i = 0; i < S * S; i++) {
    data[i * 4] = a[i] * 255; data[i * 4 + 1] = b[i] * 255; data[i * 4 + 2] = c[i] * 255; data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  t.needsUpdate = true;
  return t;
}

// iniezione GLSL comune: dettaglio procedurale, secchezza stagionale, neve
function patchTerrainMaterial(mat, shared, sat, layers) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = shared.uDetail;
    sh.uniforms.uDryness = shared.uDryness;
    sh.uniforms.uSnowLine = shared.uSnowLine;
    sh.uniforms.uWake = shared.uWake;
    sh.uniforms.uWakeBox = shared.uWakeBox;
    if (sat) bindSatUniforms(sh, sat, layers);
    else sh.uniforms.uSatMix = { value: 0 };
    // composizione degli strati satellitari, elencati dal piu' grossolano al piu' fine
    const satCode = sat ? layers.map((n, i) => i === 0
      ? `vec4 sc = sat_${n}(sp);`
      : `{ vec4 s2 = sat_${n}(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a); }`).join('\n') : 'vec4 sc = vec4(0.0);';
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying float vNUp;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNUp = normalize(mat3(modelMatrix) * objectNormal).y;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos; varying float vNUp;
        uniform sampler2D uDetail; uniform float uDryness; uniform float uSnowLine; uniform float uSatMix;
        uniform sampler2D uWake; uniform vec4 uWakeBox;
        ${sat ? SAT_GLSL_DECL(layers) : ''}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        {
          vec2 sp = vec2(vWPos.x, -vWPos.z);
          ${satCode}
          float sm = uSatMix * sc.a;
          float dist = length(vWPos - cameraPosition);
          vec3 n1 = texture2D(uDetail, vWPos.xz / 41.0).rgb;
          vec3 n2 = texture2D(uDetail, vWPos.xz / 9.7).rgb;
          float fine = 1.0 - smoothstep(150.0, 1800.0, dist);
          float d = (n1.r - 0.5) * 0.22 + ((n2.g - 0.5) * 0.24 + (n2.b - 0.5) * 0.16) * fine;
          vec3 c = diffuseColor.rgb;
          // le foto hanno gia' le loro ombre: le schiarisco un poco e tolgo il dettaglio procedurale
          vec3 satc = sc.rgb * 1.12;
          c = mix(c, satc, sm);
          c *= 1.0 + d * (1.0 - 0.75 * sm);
          float veg = smoothstep(0.004, 0.03, c.g - max(c.r * 0.93, c.b * 1.05));
          float lum = dot(c, vec3(0.40, 0.48, 0.12));
          vec3 dry = vec3(lum * 1.32, lum * 1.08, lum * 0.62);
          c = mix(c, dry, uDryness * veg * (0.55 + 0.45 * n1.g) * (1.0 - sm));
          float snow = smoothstep(uSnowLine - 120.0, uSnowLine + 180.0, vWPos.y + (n1.b - 0.5) * 420.0)
                     * smoothstep(0.55, 0.85, vNUp);
          c = mix(c, vec3(0.80, 0.82, 0.86), snow);
          if (uWakeBox.w > 0.5) {
            vec2 wu = (sp - uWakeBox.xy) / uWakeBox.z;
            if (wu.x > 0.0 && wu.y > 0.0 && wu.x < 1.0 && wu.y < 1.0) {
              float wv = texture2D(uWake, wu).r * 2.5;   // m/s
              vec2 eb = smoothstep(vec2(0.0), vec2(0.08), wu) * smoothstep(vec2(1.0), vec2(0.92), wu);
              float a = smoothstep(0.35, 1.6, wv) * eb.x * eb.y;
              vec3 tint = mix(vec3(1.0, 0.85, 0.15), vec3(1.0, 0.12, 0.08), smoothstep(0.8, 1.8, wv));
              c = mix(c, tint * 0.9, a * 0.7);
            }
          }
          diffuseColor.rgb = c;
        }`);
  };
  mat.customProgramCacheKey = () => 'terrain-v3-' + (sat ? layers.join('-') : 'nosat');
}

// ---------------------------------------------------------------- mesh vicina (a blocchi, con "gonne")
export function buildNearMesh(terrain, texture, shared, stride = 1, chunk = 96, sat = null) {
  const hf = terrain.near;
  const nxs = Math.floor((hf.nx - 1) / stride) + 1;
  const nys = Math.floor((hf.ny - 1) / stride) + 1;
  const ex = hf.x1 - hf.x0, ey = hf.y1 - hf.y0;
  const mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.97, metalness: 0.0 });
  patchTerrainMaterial(mat, shared, sat, ['near', 'core']);
  const group = new THREE.Group();
  group.name = 'terreno-vicino';
  const SKIRT = 120;
  for (let cj = 0; cj < nys - 1; cj += chunk) {
    for (let ci = 0; ci < nxs - 1; ci += chunk) {
      const ni = Math.min(chunk, nxs - 1 - ci) + 1;
      const nj = Math.min(chunk, nys - 1 - cj) + 1;
      const edges = { s: cj === 0, n: cj + nj - 1 === nys - 1, w: ci === 0, e: ci + ni - 1 === nxs - 1 };
      let nSkirt = 0;
      if (edges.s) nSkirt += ni; if (edges.n) nSkirt += ni; if (edges.w) nSkirt += nj; if (edges.e) nSkirt += nj;
      const nv = ni * nj + nSkirt * 2;
      const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
      const idx = [];
      const gd = stride;
      let v = 0;
      const putVertex = (I, J, drop) => {
        const gi = Math.min(I * stride, hf.nx - 1), gj = Math.min(J * stride, hf.ny - 1);
        const x = hf.x0 + gi * hf.dx, y = hf.y0 + gj * hf.dx;
        const h = hf.h[gj * hf.nx + gi];
        pos[v * 3] = x; pos[v * 3 + 1] = h - drop; pos[v * 3 + 2] = -y;
        const hx = (hf.at(gi + gd, gj) - hf.at(gi - gd, gj)) / (2 * gd * hf.dx);
        const hy = (hf.at(gi, gj + gd) - hf.at(gi, gj - gd)) / (2 * gd * hf.dx);
        const l = Math.hypot(hx, 1, hy);
        nor[v * 3] = -hx / l; nor[v * 3 + 1] = 1 / l; nor[v * 3 + 2] = hy / l;
        uv[v * 2] = (x - hf.x0) / ex; uv[v * 2 + 1] = (y - hf.y0) / ey;
        return v++;
      };
      for (let j = 0; j < nj; j++) for (let i = 0; i < ni; i++) putVertex(ci + i, cj + j, 0);
      for (let j = 0; j < nj - 1; j++) {
        for (let i = 0; i < ni - 1; i++) {
          const a = j * ni + i, b = a + 1, c = a + ni, d = c + 1;
          // diagonale alternata per ridurre l'effetto a righe
          if ((i + j + ci + cj) & 1) idx.push(a, b, d, a, d, c);
          else idx.push(a, b, c, b, d, c);
        }
      }
      const skirt = (list) => {
        const top = [], bot = [];
        for (const [i, j] of list) { top.push(j * ni + i); bot.push(putVertex(ci + i, cj + j, SKIRT)); }
        for (let k = 0; k < top.length - 1; k++) {
          idx.push(top[k], bot[k], top[k + 1], top[k + 1], bot[k], bot[k + 1]);
          idx.push(top[k], top[k + 1], bot[k], top[k + 1], bot[k + 1], bot[k]);
        }
      };
      if (edges.s) skirt([...Array(ni).keys()].map((i) => [i, 0]));
      if (edges.n) skirt([...Array(ni).keys()].map((i) => [i, nj - 1]));
      if (edges.w) skirt([...Array(nj).keys()].map((j) => [0, j]));
      if (edges.e) skirt([...Array(nj).keys()].map((j) => [ni - 1, j]));
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, v * 3), 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor.subarray(0, v * 3), 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv.subarray(0, v * 2), 2));
      geo.setIndex(idx);
      geo.computeBoundingSphere();
      geo.computeBoundingBox();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
  return { group, material: mat };
}

// ---------------------------------------------------------------- mesh lontana (Etna, Peloritani, Calabria)
export function buildFarMesh(terrain, texture, shared, sat = null) {
  const hf = terrain.far, near = terrain.near;
  const ex = hf.x1 - hf.x0, ey = hf.y1 - hf.y0;
  const nv = hf.nx * hf.ny;
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
  const inner = (x, y, m) => near.inside(x, y, m);
  for (let j = 0; j < hf.ny; j++) {
    for (let i = 0; i < hf.nx; i++) {
      const k = j * hf.nx + i;
      const x = hf.x0 + i * hf.dx, y = hf.y0 + j * hf.dx;
      let h = hf.h[k];
      if (inner(x, y, -1)) h -= 45;
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = -y;
      const hx = (hf.at(i + 1, j) - hf.at(i - 1, j)) / (2 * hf.dx);
      const hy = (hf.at(i, j + 1) - hf.at(i, j - 1)) / (2 * hf.dx);
      const l = Math.hypot(hx, 1, hy);
      nor[k * 3] = -hx / l; nor[k * 3 + 1] = 1 / l; nor[k * 3 + 2] = hy / l;
      uv[k * 2] = (x - hf.x0) / ex; uv[k * 2 + 1] = (y - hf.y0) / ey;
    }
  }
  const idx = [];
  for (let j = 0; j < hf.ny - 1; j++) {
    for (let i = 0; i < hf.nx - 1; i++) {
      const x = hf.x0 + i * hf.dx, y = hf.y0 + j * hf.dx;
      // salta i quad interamente dentro l'area dettagliata
      if (inner(x, y, 300) && inner(x + hf.dx, y + hf.dx, 300)) continue;
      const a = j * hf.nx + i, b = a + 1, c = a + hf.nx, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  const mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 1.0, metalness: 0.0 });
  patchTerrainMaterial(mat, shared, sat, ['far']);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'terreno-lontano';
  mesh.receiveShadow = false;
  mesh.castShadow = false;
  return { mesh, material: mat };
}

// texture di profondita' del mare (per colore e trasparenza dell'acqua)
export function makeDepthTexture(terrain) {
  const hf = terrain.near;
  const data = new Uint8Array(hf.nx * hf.ny);
  for (let k = 0; k < data.length; k++) {
    const d = -hf.h[k];
    data[k] = d <= 0 ? 0 : Math.min(255, Math.round((d / 60) * 255));
  }
  const t = new THREE.DataTexture(data, hf.nx, hf.ny, THREE.RedFormat, THREE.UnsignedByteType);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.needsUpdate = true;
  return t;
}

export function loadTexture(url, renderer, srgb = true) {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(url, (t) => {
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      resolve(t);
    }, undefined, reject);
  });
}
