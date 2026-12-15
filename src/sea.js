// Mare: onde procedurali, colore e trasparenza secondo la profondita', schiuma a riva.
import * as THREE from 'three';
import { fbmNoise } from './util.js';

function makeWaveNormalMap(renderer) {
  const S = 256;
  const h = fbmNoise(S, 8, 4, 5);
  const data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const hx = h[y * S + ((x + 1) % S)] - h[y * S + ((x - 1 + S) % S)];
      const hy = h[((y + 1) % S) * S + x] - h[((y - 1 + S) % S) * S + x];
      const nx = -hx * 6, ny = -hy * 6, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const i = (y * S + x) * 4;
      data[i] = (nx / l * 0.5 + 0.5) * 255;
      data[i + 1] = (ny / l * 0.5 + 0.5) * 255;
      data[i + 2] = (nz / l * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  t.needsUpdate = true;
  return t;
}

export function createSea(renderer, terrain, depthTex) {
  const hf = terrain.near;
  const geo = new THREE.PlaneGeometry(400000, 400000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const uniforms = {
    uTime: { value: 0 },
    uWaves: { value: makeWaveNormalMap(renderer) },
    uDepth: { value: depthTex },
    uDepthRect: { value: new THREE.Vector4(hf.x0, hf.y0, hf.x1 - hf.x0, hf.y1 - hf.y0) },
    uWaveAmp: { value: 0.55 },
  };
  const mat = new THREE.MeshStandardMaterial({
    color: 0x06324a, roughness: 0.055, metalness: 0.0, transparent: true, envMapIntensity: 1.0,
  });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSeaPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeaPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vSeaPos;
        uniform float uTime; uniform float uWaveAmp;
        uniform sampler2D uWaves; uniform sampler2D uDepth; uniform vec4 uDepthRect;
        float seaDepth(vec2 xz) {
          vec2 uv = vec2((xz.x - uDepthRect.x) / uDepthRect.z, (-xz.y - uDepthRect.y) / uDepthRect.w);
          if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 80.0;
          return texture2D(uDepth, uv).r * 60.0;
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float dep = seaDepth(vSeaPos.xz);
        float shallow = exp(-dep / 4.0);
        vec3 deepC = vec3(0.006, 0.040, 0.085);
        vec3 midC = vec3(0.012, 0.120, 0.180);
        vec3 turq = vec3(0.050, 0.330, 0.360);
        vec3 wc = mix(deepC, midC, exp(-dep / 22.0));
        wc = mix(wc, turq, shallow);
        float foamN = texture2D(uWaves, vSeaPos.xz / 23.0 + vec2(uTime * 0.02, 0.0)).r;
        float foam = smoothstep(1.4, 0.15, dep) * smoothstep(0.35, 0.75, foamN + 0.25 * sin(uTime * 1.2 + vSeaPos.x * 0.07 + vSeaPos.z * 0.05));
        diffuseColor.rgb = mix(wc, vec3(0.85, 0.88, 0.90), foam * 0.75);
        diffuseColor.a = mix(0.985, 0.30, shallow);
        diffuseColor.a = max(diffuseColor.a, foam * 0.9);`)
      .replace('#include <normal_fragment_maps>', `
        {
          float dist = length(vSeaPos - cameraPosition);
          float amp = uWaveAmp / (1.0 + dist / 1800.0);
          vec2 p = vSeaPos.xz;
          vec3 n1 = texture2D(uWaves, p / 41.0 + uTime * vec2(0.011, 0.006)).xyz * 2.0 - 1.0;
          vec3 n2 = texture2D(uWaves, p / 13.0 - uTime * vec2(0.015, -0.010)).xyz * 2.0 - 1.0;
          vec3 n3 = texture2D(uWaves, p / 170.0 + uTime * vec2(0.003, 0.0021)).xyz * 2.0 - 1.0;
          vec2 slope = (n1.xy * 0.55 + n2.xy * 0.35 + n3.xy * 0.6) * amp;
          vec3 nW = normalize(vec3(slope.x, 1.0, slope.y));
          normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
        }`)
      .replace('#include <opaque_fragment>', `
        {
          float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float f2 = pow(1.0 - ndv, 5.0);
          diffuseColor.a = mix(diffuseColor.a, 1.0, clamp(f2 * 1.2, 0.0, 1.0));
        }
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'sea-v1';
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'mare';
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
