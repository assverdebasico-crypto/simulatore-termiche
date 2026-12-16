// Resa dei cumuli: sbuffi a billboard istanziati con base piatta, luce del sole, foschia,
// piu' sagome invisibili che proiettano ombre vere sul terreno.
import * as THREE from 'three';
import { fbmNoise, clamp } from './util.js';

const MAXP = 5000;
const MAXC = 160;

function puffTexture() {
  const S = 128;
  const n = fbmNoise(S, 4, 4, 91);
  const data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (x + 0.5) / S * 2 - 1, dy = (y + 0.5) / S * 2 - 1;
    const r = Math.sqrt(dx * dx + dy * dy);
    const nn = n[y * S + x];
    let a = clamp(1 - r * (0.85 + 0.45 * (1 - nn)), 0, 1);
    a = Math.pow(a, 0.8) * (0.55 + 0.6 * nn);
    const i = (y * S + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = 255;
    data[i + 3] = clamp(a, 0, 1) * 255;
  }
  const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
}

export class CloudRenderer {
  constructor(scene) {
    const quad = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = quad.index;
    geo.setAttribute('position', quad.attributes.position);
    geo.setAttribute('uv', quad.attributes.uv);
    this.aCenter = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 3), 3);
    this.aInfo = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 4), 4); // size, shade, alpha, base
    this.aCenter.setUsage(THREE.DynamicDrawUsage); this.aInfo.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aCenter', this.aCenter);
    geo.setAttribute('aInfo', this.aInfo);
    geo.instanceCount = 0;
    this.geo = geo;
    this.uniforms = {
      uTex: { value: puffTexture() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: new THREE.Color(1, 1, 1) },
      uSunI: { value: 5 },
      uAmb: { value: new THREE.Color(0.55, 0.62, 0.72) },
      uFogCol: { value: new THREE.Color(0.7, 0.75, 0.8) },
      uFogD: { value: 2e-5 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true, depthWrite: false,
      vertexShader: `
        attribute vec3 aCenter; attribute vec4 aInfo;
        varying vec2 vUv; varying float vShade; varying float vAlpha; varying float vBase; varying vec3 vW; varying float vLit; varying float vDist;
        uniform vec3 uSunDir;
        #include <common>
        #include <logdepthbuf_pars_vertex>
        void main() {
          vUv = uv; vShade = aInfo.y; vAlpha = aInfo.z; vBase = aInfo.w;
          vec4 mv = viewMatrix * vec4(aCenter, 1.0);
          mv.xy += position.xy * aInfo.x;
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vW = aCenter + (right * position.x + up * position.y) * aInfo.x;
          vLit = 0.5 + 0.5 * dot(normalize(vec3(position.x, position.y, 0.35) * mat3(viewMatrix)), uSunDir);
          vDist = length(mv.xyz);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }`,
      fragmentShader: `
        uniform sampler2D uTex; uniform vec3 uSunCol; uniform float uSunI; uniform vec3 uAmb; uniform vec3 uFogCol; uniform float uFogD;
        varying vec2 vUv; varying float vShade; varying float vAlpha; varying float vBase; varying vec3 vW; varying float vLit; varying float vDist;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        void main() {
          #include <logdepthbuf_fragment>
          float a = texture2D(uTex, vUv).a * vAlpha;
          a *= smoothstep(vBase - 12.0, vBase + 30.0, vW.y);
          if (a < 0.01) discard;
          float h = clamp(vShade, 0.0, 1.0);
          float alb = mix(0.55, 0.97, smoothstep(0.0, 0.6, h));
          vec3 col = alb * (uSunCol * uSunI * (0.42 + 0.78 * vLit) / 3.14159 + uAmb * 0.6);
          float fog = 1.0 - exp(-pow(uFogD * vDist, 2.0));
          col = mix(col, uFogCol, fog * 0.92);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    scene.add(this.mesh);
    // sagome per le ombre
    const pg = new THREE.SphereGeometry(1, 14, 8);
    const pm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    this.proxy = new THREE.InstancedMesh(pg, pm, MAXC);
    this.proxy.castShadow = true; this.proxy.receiveShadow = false; this.proxy.frustumCulled = false;
    this.proxy.count = 0;
    scene.add(this.proxy);
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.sc = new THREE.Vector3(); this.ps = new THREE.Vector3();
    this.layouts = new Map();
    this.order = [];
    this.tmp = new THREE.Vector3();
    this.frame = 0;
  }

  layout(c) {
    let L = this.layouts.get(c.seed);
    if (L) return L;
    const r = rng(c.seed);
    const n = Math.round(22 + 26 * r());
    L = [];
    for (let i = 0; i < n; i++) {
      const ang = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.95;
      const dome = Math.pow(Math.max(0, 1 - rr * rr), 0.65);
      L.push({ x: Math.cos(ang) * rr, z: Math.sin(ang) * rr, y: r() * dome, s: 0.32 + 0.3 * r(), base: rr });
    }
    // sbuffi di base per chiudere il fondo piatto
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + r(), rr = 0.25 + 0.55 * r();
      L.push({ x: Math.cos(ang) * rr, z: Math.sin(ang) * rr, y: 0.02, s: 0.38 + 0.2 * r(), base: rr });
    }
    this.layouts.set(c.seed, L);
    return L;
  }

  update(clouds, camera, sky, scene) {
    const u = this.uniforms;
    u.uSunDir.value.copy(sky.sunDir);
    u.uSunCol.value.copy(sky.sun.color);
    u.uSunI.value = sky.sun.intensity;
    u.uFogCol.value.copy(scene.fog.color);
    u.uFogD.value = scene.fog.density;
    u.uAmb.value.setRGB(0.5, 0.58, 0.7).multiplyScalar(0.4 + scene.environmentIntensity);
    const puffs = [];
    const cam = camera.position;
    for (const c of clouds) {
      if (c.a <= 0.01) continue;
      const L = this.layout(c);
      const R = c.R, H = c.H;
      const cx = c.x, cz = -c.y;
      const alpha = clamp(c.a, 0, 1) * (0.55 + 0.45 * Math.min(1, c.g * 2));
      // nubi giovani: sfilacciate e trasparenti; morenti: rade
      const keep = Math.max(0.35, Math.min(1, c.g * 2.2)) * (c.a < 0.6 ? 0.6 + 0.4 * c.a : 1);
      const n = Math.ceil(L.length * keep);
      for (let i = 0; i < n && puffs.length < MAXP; i++) {
        const p = L[i];
        const size = (p.s * R * 0.95 + 40) * (0.6 + 0.4 * Math.min(1, c.g * 1.5));
        const y = c.base + size * 0.32 + p.y * Math.max(0, H - size * 0.4);
        puffs.push([cx + p.x * R, y, cz + p.z * R, size * 1.9, (y - c.base) / Math.max(H, 60), alpha * (0.75 + 0.25 * p.base), c.base]);
      }
    }
    // ordinamento dal piu' lontano (trasparenze corrette)
    for (const p of puffs) p[7] = (p[0] - cam.x) ** 2 + (p[1] - cam.y) ** 2 + (p[2] - cam.z) ** 2;
    puffs.sort((a, b) => b[7] - a[7]);
    const C = this.aCenter.array, I = this.aInfo.array;
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      C[i * 3] = p[0]; C[i * 3 + 1] = p[1]; C[i * 3 + 2] = p[2];
      I[i * 4] = p[3]; I[i * 4 + 1] = p[4]; I[i * 4 + 2] = p[5]; I[i * 4 + 3] = p[6];
    }
    this.geo.instanceCount = puffs.length;
    this.aCenter.needsUpdate = true;
    this.aInfo.needsUpdate = true;
    // ombre
    let k = 0;
    for (const c of clouds) {
      if (k >= MAXC) break;
      if (c.a < 0.15) continue;
      const s = Math.max(0.2, c.a);
      this.ps.set(c.x, c.base + c.H * 0.35, -c.y);
      this.sc.set(c.R * 0.82 * s, Math.max(30, c.H * 0.45), c.R * 0.82 * s);
      this.m4.compose(this.ps, this.q, this.sc);
      this.proxy.setMatrixAt(k++, this.m4);
    }
    this.proxy.count = k;
    this.proxy.instanceMatrix.needsUpdate = true;
    if (this.layouts.size > 600) this.layouts.clear();
  }
}
