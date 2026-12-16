// Edifici 3D da OpenStreetMap, scaricati dal browser (Overpass) e conservati in locale.
// I tetti prendono il colore dalle immagini satellitari quando sono attive.
import * as THREE from 'three';
import { CORE, SAT_GLSL_DECL, bindSatUniforms } from './satellite.js';

const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];
const CACHE_NAME = 'termiche-osm-v1';
const CACHE_KEY = 'osm-buildings-v1.json';
const MAX_AGE = 45 * 86400e3;

function hash(n) {
  n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15;
  return (n >>> 0) / 4294967296;
}

function parseHeight(tags, id) {
  const num = (s) => { const v = parseFloat(String(s).replace(',', '.')); return Number.isFinite(v) ? v : null; };
  if (tags.height) { const h = num(tags.height); if (h && h > 1.5 && h < 120) return h; }
  if (tags['building:levels']) { const l = num(tags['building:levels']); if (l && l > 0 && l < 40) return l * 3.1 + 1.0; }
  const r = hash(id);
  switch (tags.building) {
    case 'garage': case 'garages': case 'shed': case 'roof': case 'hut': case 'carport': case 'kiosk': case 'cabin': return 2.6 + r;
    case 'apartments': return (3 + Math.floor(r * 3)) * 3.1 + 1;
    case 'hotel': return (3 + Math.floor(r * 4)) * 3.2 + 1;
    case 'church': case 'cathedral': case 'chapel': return 11 + r * 8;
    case 'commercial': case 'retail': case 'office': return (2 + Math.floor(r * 2)) * 3.2 + 1;
    case 'industrial': case 'warehouse': case 'farm_auxiliary': case 'barn': return 6 + r * 4;
    case 'school': case 'public': case 'civic': return 8 + r * 4;
    case 'ruins': return 3 + r * 2;
    default: return (1 + Math.floor(r * 2.6)) * 3.1 + 0.8; // casa siciliana: 1-3 piani
  }
}

function toLocal(origin, geom) {
  const ring = [];
  for (const p of geom) ring.push(+(((p.lon - origin.lon) * origin.kx).toFixed(1)), +(((p.lat - origin.lat) * origin.ky).toFixed(1)));
  // chiusura: tolgo il punto ripetuto
  if (ring.length >= 4 && ring[0] === ring[ring.length - 2] && ring[1] === ring[ring.length - 1]) ring.length -= 2;
  return ring;
}

function area(r) {
  let a = 0;
  for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += (r[j] + r[i]) * (r[j + 1] - r[i + 1]);
  return a / 2; // >0 = orario
}

export function parseOverpass(json, origin) {
  const out = [];
  for (const e of json.elements || []) {
    const tags = e.tags || {};
    if (!tags.building || tags.building === 'no') continue;
    const rings = [];
    if (e.type === 'way' && e.geometry) rings.push(e.geometry);
    else if (e.type === 'relation' && e.members) for (const m of e.members) if (m.role === 'outer' && m.geometry) rings.push(m.geometry);
    for (const g of rings) {
      const ring = toLocal(origin, g);
      if (ring.length < 6) continue;
      if (Math.abs(area(ring)) < 12) continue;
      out.push({ h: +parseHeight(tags, e.id).toFixed(1), id: e.id, ring });
    }
  }
  return out;
}

export async function loadBuildings(origin, onStatus) {
  // 1) copia locale
  try {
    const c = await caches.open(CACHE_NAME);
    const r = await c.match(CACHE_KEY);
    if (r) {
      const j = await r.json();
      if (Date.now() - j.t < MAX_AGE && j.list && j.list.length) return { list: j.list, from: 'cache' };
    }
  } catch { /* nessuna cache disponibile */ }
  // 2) Overpass
  const s = origin.lat + CORE.y0 / origin.ky, n = origin.lat + CORE.y1 / origin.ky;
  const w = origin.lon + CORE.x0 / origin.kx, e = origin.lon + CORE.x1 / origin.kx;
  const bb = `${s.toFixed(5)},${w.toFixed(5)},${n.toFixed(5)},${e.toFixed(5)}`;
  const q = `[out:json][timeout:90];(way["building"](${bb});relation["building"](${bb}););out geom qt;`;
  for (const ep of ENDPOINTS) {
    try {
      onStatus && onStatus('scarico gli edifici da OpenStreetMap…');
      const ctl = new AbortController();
      const to = setTimeout(() => ctl.abort(), 70000);
      const r = await fetch(ep, { method: 'POST', body: 'data=' + encodeURIComponent(q), headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, signal: ctl.signal });
      clearTimeout(to);
      if (!r.ok) continue;
      const json = await r.json();
      const list = parseOverpass(json, origin);
      if (!list.length) continue;
      try {
        const c = await caches.open(CACHE_NAME);
        await c.put(CACHE_KEY, new Response(JSON.stringify({ t: Date.now(), list }), { headers: { 'Content-Type': 'application/json' } }));
      } catch { /* niente */ }
      return { list, from: ep };
    } catch { /* provo il server successivo */ }
  }
  return { list: [], from: null };
}

const WALLS = [[0.86, 0.80, 0.68], [0.90, 0.86, 0.78], [0.80, 0.70, 0.55], [0.93, 0.91, 0.86], [0.78, 0.64, 0.50], [0.84, 0.76, 0.62]].map((c) => c.map((v) => v * 0.6));
const ROOFS = [[0.60, 0.35, 0.25], [0.64, 0.62, 0.58], [0.55, 0.52, 0.48], [0.66, 0.42, 0.30]].map((c) => c.map((v) => v * 0.7));

// costruisce le mesh (a blocchi di 1 km) e restituisce il gruppo
export function buildBuildingMeshes(list, terrain, sat) {
  const group = new THREE.Group();
  group.name = 'edifici';
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
  const layers = ['near', 'core'];
  mat.onBeforeCompile = (sh) => {
    bindSatUniforms(sh, sat, layers);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aRoof;\nvarying float vRoof;\nvarying vec3 vWPos2;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoof = aRoof;\nvWPos2 = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying float vRoof; varying vec3 vWPos2; uniform float uSatMix;\n${SAT_GLSL_DECL(layers)}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec2 sp = vec2(vWPos2.x, -vWPos2.z);
          vec4 sc = sat_near(sp);
          vec4 s2 = sat_core(sp); sc.rgb = mix(sc.rgb, s2.rgb, s2.a); sc.a = max(sc.a, s2.a);
          float m = uSatMix * sc.a;
          // tetto: colore dalla foto; muri: intonaco appena tinto dal colore della zona
          vec3 roof = sc.rgb * 1.15;
          vec3 wall = diffuseColor.rgb * mix(vec3(1.0), 0.75 + 0.5 * sc.rgb / max(0.2, dot(sc.rgb, vec3(0.333))), 0.35);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, roof, vRoof), m);
        }`);
  };
  mat.customProgramCacheKey = () => 'buildings-v1';

  const cells = new Map();
  const key = (x, y) => `${Math.floor(x / 1000)},${Math.floor(y / 1000)}`;
  for (const b of list) {
    const k = key(b.ring[0], b.ring[1]);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(b);
  }
  let tris = 0;
  for (const [, arr] of cells) {
    const pos = [], nor = [], col = [], roof = [], idx = [];
    for (const b of arr) {
      let r = b.ring;
      if (area(r) > 0) { const rr = []; for (let q = r.length - 2; q >= 0; q -= 2) rr.push(r[q], r[q + 1]); r = rr; } // antiorario
      const n = r.length / 2;
      let gmin = Infinity, gsum = 0;
      for (let q = 0; q < n; q++) { const g = Math.max(terrain.height(r[q * 2], r[q * 2 + 1]), 0); gmin = Math.min(gmin, g); gsum += g; }
      const base = gmin - 1.2, top = gsum / n + b.h;
      const hr = hash(b.id * 7 + 3);
      const wc = WALLS[Math.floor(hr * WALLS.length)];
      const rc = ROOFS[Math.floor(hash(b.id * 13 + 1) * ROOFS.length)];
      // muri
      for (let q = 0; q < n; q++) {
        const ax = r[q * 2], ay = r[q * 2 + 1], bx = r[((q + 1) % n) * 2], by = r[((q + 1) % n) * 2 + 1];
        const ex = bx - ax, ey = by - ay, l = Math.hypot(ex, ey) || 1;
        const nx = ey / l, ny = -ex / l; // normale esterna (anello antiorario)
        const v0 = pos.length / 3;
        const shade = 0.92 + 0.08 * nx;
        pos.push(ax, base, -ay, bx, base, -by, bx, top, -by, ax, top, -ay);
        for (let s = 0; s < 4; s++) nor.push(nx, 0, -ny);
        for (let s = 0; s < 4; s++) { const f = (s < 2 ? 0.78 : 1) * shade; col.push(wc[0] * f, wc[1] * f, wc[2] * f); roof.push(0); }
        idx.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3);
      }
      // tetto piano
      const contour = [];
      for (let q = 0; q < n; q++) contour.push(new THREE.Vector2(r[q * 2], r[q * 2 + 1]));
      const tri = THREE.ShapeUtils.triangulateShape(contour, []);
      const v0 = pos.length / 3;
      for (let q = 0; q < n; q++) {
        pos.push(r[q * 2], top, -r[q * 2 + 1]); nor.push(0, 1, 0); col.push(rc[0], rc[1], rc[2]); roof.push(1);
      }
      for (const t of tri) {
        const a = contour[t[0]], b = contour[t[1]], c = contour[t[2]];
        const cr = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
        if (cr > 0) idx.push(v0 + t[0], v0 + t[1], v0 + t[2]); else idx.push(v0 + t[0], v0 + t[2], v0 + t[1]);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setAttribute('aRoof', new THREE.Float32BufferAttribute(roof, 1));
    geo.setIndex(idx);
    geo.computeBoundingSphere();
    tris += idx.length / 3;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    group.add(mesh);
  }
  group.userData.tris = tris;
  return group;
}
