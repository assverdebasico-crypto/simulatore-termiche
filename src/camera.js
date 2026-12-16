// Telecamere: da dietro la vela, dal pilota, libera; anteprima orbitale nel menu.
import * as THREE from 'three';
import { clamp, wrapPi, damp } from './util.js';

const MODES = ['dietro', 'pilota', 'libera'];
export const MODE_LABEL = { dietro: 'vista da dietro', pilota: 'vista pilota', libera: 'vista libera' };

export class CameraRig {
  constructor(camera, dom, terrain) {
    this.camera = camera;
    this.terrain = terrain;
    this.mode = 'dietro';
    this.yawOff = 0; this.pitchOff = 0;
    this.dist = 24;
    this.heading = 0;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.inited = false;
    this.dragging = false;
    this.idle = 0;
    this.hfov = 100;
    this.dragId = null;
    dom.addEventListener('pointerdown', (e) => {
      if (this.dragging) return;
      this.dragging = true; this.dragId = e.pointerId; this.lx = e.clientX; this.ly = e.clientY; dom.setPointerCapture(e.pointerId);
    });
    dom.addEventListener('pointermove', (e) => {
      if (!this.dragging || e.pointerId !== this.dragId) return;
      const dx = e.clientX - this.lx, dy = e.clientY - this.ly;
      this.lx = e.clientX; this.ly = e.clientY;
      this.yawOff -= dx * 0.005;
      this.pitchOff = clamp(this.pitchOff + dy * 0.004, -0.6, 1.2);
      this.idle = 0;
    });
    let lastTap = 0;
    const end = (e) => {
      if (e.pointerId !== this.dragId) return;
      this.dragging = false; this.dragId = null;
      // doppio tocco: sguardo avanti
      if (e.pointerType === 'touch') { const n = performance.now(); if (n - lastTap < 300) this.resetLook(); lastTap = n; }
    };
    dom.addEventListener('pointerup', end);
    dom.addEventListener('pointercancel', end);
    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.dist = clamp(this.dist * (e.deltaY > 0 ? 1.12 : 1 / 1.12), 8, 400);
    }, { passive: false });
    dom.addEventListener('dblclick', () => this.resetLook());
  }

  resetLook() { this.yawOff = 0; this.pitchOff = this.mode === 'libera' ? 0.25 : 0; if (this.mode !== 'libera') this.dist = 24; }

  // campo visivo orizzontale in gradi (il verticale dipende dalle proporzioni dello schermo)
  setHFov(deg) {
    this.hfov = deg;
    const cam = this.camera;
    const a = cam.aspect || 1.6;
    cam.fov = clamp((2 * Math.atan(Math.tan((deg * Math.PI) / 360) / a) * 180) / Math.PI, 30, 120);
    cam.updateProjectionMatrix();
  }

  applyLook(look, dt) {
    if (!look.yaw && !look.pitch) return;
    this.yawOff = wrapPi(this.yawOff + look.yaw * dt);
    this.pitchOff = clamp(this.pitchOff + look.pitch * dt, -0.6, 1.2);
    this.idle = 0;
  }

  cycle() {
    this.mode = MODES[(MODES.indexOf(this.mode) + 1) % MODES.length];
    if (this.mode === 'libera') { this.yawOff = 0.0; this.pitchOff = 0.25; this.dist = Math.max(this.dist, 40); }
    else { this.yawOff = 0; this.pitchOff = 0; }
    return this.mode;
  }

  snap() { this.inited = false; }

  keepAboveGround(p) {
    const hx = p.x, hy = -p.z;
    const g = Math.max(this.terrain.height(hx, hy), 0) + 2.0;
    if (p.y < g) p.y = g;
  }

  follow(f, glider, dt) {
    this.heading = this.inited ? this.heading + wrapPi(f.psi - this.heading) * (1 - Math.exp(-dt / 0.55)) : f.psi;
    this.idle += dt;
    if (!this.dragging && this.mode === 'dietro' && this.idle > 2.5) {
      this.yawOff = damp(this.yawOff, 0, 0.8, dt);
      this.pitchOff = damp(this.pitchOff, 0, 0.8, dt);
    }
    const P = new THREE.Vector3(f.x, f.z + 1, -f.y);
    const cam = this.camera;
    glider.setPov(this.mode === 'pilota');
    if (this.mode === 'pilota') {
      glider.att.updateMatrixWorld(true);
      const head = new THREE.Vector3(0, 0.74, -0.2).applyMatrix4(glider.att.matrixWorld);
      const yaw = f.psi + this.yawOff;
      const pitch = -0.12 - this.pitchOff;
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
      cam.position.copy(head);
      cam.up.set(Math.sin(f.phi * 0.5) * Math.cos(yaw), Math.cos(f.phi * 0.5), Math.sin(f.phi * 0.5) * Math.sin(yaw));
      cam.lookAt(head.clone().add(dir));
      cam.up.set(0, 1, 0);
      this.inited = true;
      return;
    }
    const lines = f.wing ? f.wing.lines : 7;
    const T = P.clone().add(new THREE.Vector3(0, lines * 0.42 + (f.reserve === 2 ? 5 : 0), 0));
    let yaw, pitch;
    if (this.mode === 'libera') { yaw = this.heading + this.yawOff; pitch = 0.2 + this.pitchOff; }
    else { yaw = this.heading + this.yawOff; pitch = 0.13 + this.pitchOff; }
    const fwd = new THREE.Vector3(Math.sin(yaw), 0, -Math.cos(yaw));
    const d = this.dist * (f.reserve === 2 ? 1.5 : 1);
    const desired = T.clone().addScaledVector(fwd, -d * Math.cos(pitch)).add(new THREE.Vector3(0, d * Math.sin(pitch), 0));
    this.keepAboveGround(desired);
    if (!this.inited) { this.pos.copy(desired); this.inited = true; }
    else this.pos.lerp(desired, 1 - Math.exp(-dt / 0.12));
    this.keepAboveGround(this.pos);
    cam.position.copy(this.pos);
    const look = T.clone().addScaledVector(fwd, this.mode === 'dietro' ? 7 : 0);
    cam.lookAt(look);
  }

  // anteprima nel menu: orbita lenta attorno al decollo
  preview(center, t, dt) {
    const a = t * 0.05;
    const R = 520, H = 170;
    const desired = new THREE.Vector3(center.x + Math.sin(a) * R, center.z + H, -center.y + Math.cos(a) * R);
    this.keepAboveGround(desired);
    if (!this.inited) { this.pos.copy(desired); this.inited = true; }
    else this.pos.lerp(desired, 1 - Math.exp(-dt / 0.8));
    this.camera.position.copy(this.pos);
    this.camera.lookAt(center.x, center.z - 40, -center.y);
  }

  // dopo l'atterraggio: giro lento attorno al pilota
  orbitLanded(f, t, dt, glider) {
    if (glider) glider.setPov(false);
    const a = t * 0.12;
    const R = 38, H = 14;
    const desired = new THREE.Vector3(f.x + Math.sin(a) * R, f.z + H, -f.y + Math.cos(a) * R);
    this.keepAboveGround(desired);
    this.pos.lerp(desired, 1 - Math.exp(-dt / 0.6));
    this.camera.position.copy(this.pos);
    this.camera.lookAt(f.x, f.z + 2, -f.y);
  }
}
