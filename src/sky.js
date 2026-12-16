// Cielo (modello di Preetham), luce del sole con ombre, ambiente e foschia.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { sunPosition, sunVector, localToUTC, romeOffset } from './sun.js';
import { smoothstep, clamp, DEG } from './util.js';

export class SkySystem {
  constructor(renderer, scene, opts) {
    this.renderer = renderer;
    this.scene = scene;
    this.lat = opts.lat; this.lon = opts.lon;
    this.center = opts.center;         // centro dell'area per la camera delle ombre (three.js)
    this.shadowRadius = opts.shadowRadius;

    this.sky = new Sky();
    this.sky.scale.setScalar(300000);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    const u = this.sky.material.uniforms;
    u.turbidity.value = 3.2; u.rayleigh.value = 1.25; u.mieCoefficient.value = 0.0045; u.mieDirectionalG.value = 0.86;
    u.cloudCoverage.value = 0.0;
    scene.add(this.sky);

    // cielo per l'ambiente (senza disco solare)
    this.envScene = new THREE.Scene();
    this.envSky = new Sky();
    this.envSky.scale.setScalar(300000);
    const ue = this.envSky.material.uniforms;
    for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) ue[k].value = u[k].value;
    ue.cloudCoverage.value = 0.0;
    ue.showSunDisc.value = 0;
    this.envScene.add(this.envSky);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envRT = null;

    this.sun = new THREE.DirectionalLight(0xffffff, 4);
    this.sun.castShadow = true;
    const s = this.sun.shadow;
    s.mapSize.set(opts.shadowSize, opts.shadowSize);
    const r = this.shadowRadius;
    s.camera.left = -r; s.camera.right = r; s.camera.top = r; s.camera.bottom = -r;
    s.camera.near = 100; s.camera.far = 80000;
    s.bias = -0.0004;
    s.normalBias = 6;
    s.radius = 2;
    this.sun.target.position.copy(this.center);
    scene.add(this.sun); scene.add(this.sun.target);

    this.hemi = new THREE.HemisphereLight(0xbfd6ff, 0x6b6150, 0.25);
    scene.add(this.hemi);

    scene.fog = new THREE.FogExp2(0xaabbcc, 2.2e-5);
    this.visibility = 60000;

    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.lastEnvDir = new THREE.Vector3(0, -1, 0);
    this.elevation = 45; this.azimuth = 180;
    this.veil = 0;

    // campionamento del colore dell'orizzonte per la foschia
    this.fogRT = new THREE.WebGLRenderTarget(32, 16, { type: THREE.UnsignedByteType });
    this.fogCam = new THREE.PerspectiveCamera(70, 2, 1, 1e6);
    this.fogBuf = new Uint8Array(32 * 16 * 4);
    this.fogTimer = 0;
    this.fogColor = new THREE.Color(0xaabbcc);
  }

  setVisibility(meters) {
    this.visibility = meters;
    this.scene.fog.density = Math.sqrt(-Math.log(0.03)) / meters;
  }

  setTime(utc) {
    const p = sunPosition(utc, this.lat, this.lon);
    this.elevation = p.elevation; this.azimuth = p.azimuth;
    sunVector(p.elevation, p.azimuth, this.sunDir);
    this.sky.material.uniforms.sunPosition.value.copy(this.sunDir);
    this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir);

    // luce: colore per massa d'aria (Kasten-Young), intensita' che si spegne al tramonto
    const el = Math.max(p.elevation, -2);
    const am = 1 / (Math.sin(Math.max(el, 0.5) * DEG) + 0.50572 * Math.pow(Math.max(el, 0.5) + 6.07995, -1.6364));
    const k = [0.045, 0.085, 0.19];
    const T = k.map((kk) => Math.exp(-kk * am));
    const mx = Math.max(...T);
    this.sun.color.setRGB(T[0] / mx, T[1] / mx, T[2] / mx);
    const fade = smoothstep(-1.5, 4, p.elevation);
    this.sun.intensity = 7.2 * fade * (0.3 + 0.7 * T[1]) * (1 - 0.55 * this.veil);
    this.hemi.intensity = 0.04 + 0.10 * smoothstep(-6, 25, p.elevation);
    this.scene.environmentIntensity = 0.15 + 0.45 * smoothstep(-6, 18, p.elevation);
    this.sun.position.copy(this.center).addScaledVector(this.sunDir, 40000);
    this.sun.target.position.copy(this.center);
    this.sun.target.updateMatrixWorld();
    this.sun.shadow.needsUpdate = true;
    this.renderer.shadowMap.needsUpdate = true;

    if (this.sunDir.angleTo(this.lastEnvDir) > 0.6 * DEG || !this.envRT) this.updateEnv();
  }

  // velature d'alta quota: nel cielo e sull'intensita' del sole
  setVeil(v, timeSec) {
    const changed = Math.abs(v - this.veil) > 0.02;
    this.veil = v;
    for (const sk of [this.sky, this.envSky]) {
      const u = sk.material.uniforms;
      u.cloudCoverage.value = v > 0.02 ? 0.25 + 0.6 * v : 0;
      u.cloudDensity.value = 0.18 + 0.45 * v;
      u.cloudElevation.value = 0.15;
      u.cloudScale.value = 0.00012;
      u.time.value = timeSec;
    }
    return changed;
  }

  updateEnv() {
    if (this.envRT) this.envRT.dispose();
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 1, 1e6);
    this.scene.environment = this.envRT.texture;
    this.lastEnvDir.copy(this.sunDir);
  }

  // colore della foschia = cielo all'orizzonte nella direzione in cui si guarda
  update(dt, camera) {
    this.sky.position.copy(camera.position);
    this.fogTimer -= dt;
    if (this.fogTimer > 0) return;
    this.fogTimer = 0.4;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    dir.y = 0;
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, -1);
    dir.normalize();
    this.fogCam.position.set(0, 0, 0);
    this.fogCam.lookAt(dir.x, 0.05, dir.z);
    const prevRT = this.renderer.getRenderTarget();
    const prevSM = this.renderer.shadowMap.autoUpdate;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.setRenderTarget(this.fogRT);
    this.renderer.render(this.envScene, this.fogCam);
    this.renderer.setRenderTarget(prevRT);
    this.renderer.shadowMap.autoUpdate = prevSM;
    if (this.fogPending) return;
    this.fogPending = true;
    this.renderer.readRenderTargetPixelsAsync(this.fogRT, 0, 0, 32, 16, this.fogBuf)
      .then(() => { this.fogPending = false; this.applyFog(); })
      .catch(() => { this.fogPending = false; });
  }

  applyFog() {
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = 7; y <= 9; y++) {
      for (let x = 4; x < 28; x++) {
        const i = (y * 32 + x) * 4;
        r += this.fogBuf[i] / 255;
        g += this.fogBuf[i + 1] / 255;
        b += this.fogBuf[i + 2] / 255;
        n++;
      }
    }
    r /= n; g /= n; b /= n;
    if (!Number.isFinite(r + g + b)) return;
    // il cielo e' piu' luminoso del terreno lontano: attenuo un po'
    const f = 0.82;
    this.fogColor.setRGB(clamp(r * f, 0, 4), clamp(g * f, 0, 4), clamp(b * f, 0, 4));
    this.scene.fog.color.lerp(this.fogColor, 0.6);
  }

  dispose() {
    if (this.envRT) this.envRT.dispose();
    this.pmrem.dispose();
    this.fogRT.dispose();
  }
}

export { localToUTC, romeOffset };
