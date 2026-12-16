// Simulatore di volo in termica — Letojanni, Gallodoro, Monte Veneretta.
// Tappa 2: termiche, cumuli, brezza, giornata impostabile, cockpit.
import * as THREE from 'three';
import { loadTerrain, buildNearMesh, buildFarMesh, makeDetailTexture, makeDepthTexture, loadTexture } from './terrain.js';
import { SkySystem } from './sky.js';
import { createSea } from './sea.js';
import { PowerLines } from './powerlines.js';
import { Atmosphere } from './atmosphere.js';
import { Day, DEFAULT_DAY, seaTempFor, flyability } from './day.js';
import { Flight } from './flight.js';
import { GliderMesh, GliderShadow } from './glidermesh.js';
import { CameraRig, MODE_LABEL } from './camera.js';
import { Input } from './input.js';
import { VarioAudio } from './vario.js';
import { Hud } from './hud.js';
import { Cockpit } from './cockpit.js';
import { MapView } from './map.js';
import { CloudRenderer } from './clouds.js';
import { DayPanel } from './daypanel.js';
import { WindSock, makeTarget, PlaceLabels } from './props.js';
import { Menu, showPause, showDebrief, hideDebrief } from './ui.js';
import { WINGS } from './wings.js';
import { localToUTC, seasonParams, dayOfYear, sunPosition } from './sun.js';
import { compass, hhmm, DEG } from './util.js';

const VERSION = 'tappa 2 · v2.0';
const QUALITY = {
  alta: { stride: 1, tex: '4k', shadow: 4096, pr: 2 },
  media: { stride: 1, tex: '2k', shadow: 2048, pr: 1.5 },
  bassa: { stride: 2, tex: '2k', shadow: 2048, pr: 1 },
};
const $ = (id) => document.getElementById(id);

function setProgress(f, msg) {
  $('lbarfill').style.width = Math.round(f * 100) + '%';
  if (msg) $('lmsg').textContent = msg;
}

function hasClipControl() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    const ok = !!(gl && gl.getExtension('EXT_clip_control'));
    const lose = gl && gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return ok;
  } catch {
    return false;
  }
}

function loadImage(url) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
}

function loadDay(doy) {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('termiche.day') || 'null'); } catch { /* niente */ }
  return new Day({ ...DEFAULT_DAY, tsea: seaTempFor(doy), ...(saved || {}) });
}

async function main() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  let qName = localStorage.getItem('termiche.q');
  if (!QUALITY[qName]) qName = isTouch ? 'media' : 'alta';
  const Q = QUALITY[qName];
  document.body.classList.toggle('touch', isTouch);
  $('version').textContent = VERSION;

  const canvas = $('view');
  const clip = hasClipControl();
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: true, powerPreference: 'high-performance',
    reversedDepthBuffer: clip, logarithmicDepthBuffer: !clip,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.3, 260000);

  // ------------------------------------------------------------ dati
  const BASE = 'data/';
  let done = 0;
  const tick = () => setProgress(Math.min(0.9, ++done / 8));
  setProgress(0.02, 'Carico il modello del terreno…');
  const [terrain, sites, features] = await Promise.all([
    loadTerrain(BASE, tick),
    fetch(BASE + 'sites.json').then((r) => r.json()),
    fetch(BASE + 'features.json').then((r) => r.json()),
  ]);
  tick();
  setProgress(done / 8, 'Carico le texture…');
  const meta = terrain.meta;
  const [nearTex, farTex, mapImg] = await Promise.all([
    loadTexture(BASE + (Q.tex === '4k' ? meta.near.tex4k : meta.near.tex2k), renderer),
    loadTexture(BASE + meta.far.tex, renderer),
    loadImage(BASE + meta.near.map),
  ]);
  tick(); tick();
  setProgress(0.92, 'Costruisco la scena e la giornata…');
  await new Promise((r) => setTimeout(r, 20));

  // ------------------------------------------------------------ scena
  const shared = { uDetail: { value: makeDetailTexture(renderer) }, uDryness: { value: 0 }, uSnowLine: { value: 1800 } };
  const near = buildNearMesh(terrain, nearTex, shared, Q.stride);
  scene.add(near.group);
  const far = buildFarMesh(terrain, farTex, shared);
  scene.add(far.mesh);
  const sea = createSea(renderer, terrain, makeDepthTexture(terrain));
  scene.add(sea.mesh);
  const nf = terrain.near;
  const center = new THREE.Vector3((nf.x0 + nf.x1) / 2, 0, -(nf.y0 + nf.y1) / 2);
  const sky = new SkySystem(renderer, scene, {
    lat: sites.origin.lat, lon: sites.origin.lon, center,
    shadowRadius: Math.hypot(nf.x1 - nf.x0, nf.y1 - nf.y0) / 2 + 200, shadowSize: Q.shadow,
  });
  const lines = new PowerLines(terrain, features);
  scene.add(lines.group);
  const cloudsR = new CloudRenderer(scene);

  const lz = sites.landings[0];
  const socks = [new WindSock(lz.x + 30, lz.y + 18, terrain), ...sites.takeoffs.map((t) => new WindSock(t.x - 14, t.y + 12, terrain))];
  socks.forEach((s) => scene.add(s.group));
  scene.add(makeTarget(lz.x, lz.y, terrain));
  const labels = new PlaceLabels($('labels'), (features.places || []).filter((p) => nf.inside(p.x, p.y, 100)), terrain);

  let glider = null, gshadow = null, gliderWing = null;
  const ensureGlider = (wing) => {
    if (gliderWing === wing.id) return;
    if (glider) { scene.remove(glider.root); glider.dispose(); scene.remove(gshadow.mesh); }
    glider = new GliderMesh(wing);
    gshadow = new GliderShadow(wing);
    scene.add(glider.root, gshadow.mesh);
    gliderWing = wing.id;
  };

  const rig = new CameraRig(camera, canvas, terrain);
  const input = new Input();
  const vario = new VarioAudio();
  const hud = new Hud();
  const cockpit = new Cockpit();
  const map = new MapView(mapImg, terrain, sites, features);

  // ------------------------------------------------------------ stato, tempo, giornata
  const st = { mode: 'menu', paused: false, date: '', minutes: 750, t: 0, sunTimer: 0, warnTimer: 0, shadowTimer: 0, fps: 60, panelPaused: false };
  let day = null, atmo = null, flight = null, menu = null, dayPanel = null;

  const sunAtFor = (date) => (m) => {
    const p = sunPosition(localToUTC(date, m), sites.origin.lat, sites.origin.lon);
    const el = p.elevation * DEG, az = p.azimuth * DEG;
    return { sun: [Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), Math.sin(el)], elev: p.elevation };
  };

  const applyTime = () => {
    const utc = localToUTC(st.date, st.minutes);
    sky.setTime(utc);
    const doy = dayOfYear(st.date);
    const sp = seasonParams(doy);
    shared.uDryness.value = sp.dryness;
    shared.uSnowLine.value = sp.snowLine;
    // visibilita': piu' limpida d'inverno, foschia con l'umidita'
    const vis = (60 + 22 * Math.cos((2 * Math.PI * (doy - 20)) / 365)) * 1000 * (1.15 - 0.03 * Math.max(0, day.tdAt(st.minutes) - 8));
    sky.setVisibility(Math.max(15000, vis));
    if (sky.setVeil(day.veilAt(st.minutes), st.t)) sky.setTime(utc);
    const s = sky.sunDir;
    atmo.setTime(st.minutes, [s.x, -s.z, s.y], sky.elevation, doy, sp.dryness);
  };

  const refreshDaySummary = () => {
    const d = day.diag(st.minutes, sky.elevation);
    const br = day.breeze(st.minutes, dayOfYear(st.date));
    const fy = flyability(d, day, br.k * br.max * 3.6);
    const base = d.cu ? `base ${Math.round(d.lcl)} m` : d.zi > 150 ? `plafond ${Math.round(d.zi)} m` : 'nessun plafond';
    menu.setDaySummary(`<b>${fy.verdict}</b> alle ${hhmm(st.minutes)}: ${d.sky}, ${base}, ${fy.term}.`);
  };

  const prewarm = () => {
    applyTime();
    atmo.prewarm(st.minutes, sunAtFor(st.date), 35);
    applyTime();
    renderer.shadowMap.needsUpdate = true;
    refreshDaySummary();
  };

  const sunInfo = () => `sole ${sky.elevation.toFixed(0)}° ${compass(sky.azimuth)}`;

  const onMenuChange = (what) => {
    const c = menu.cfg;
    if (what === 'time') {
      const dateChanged = st.date !== c.date;
      st.date = c.date; st.minutes = c.minutes;
      if (dateChanged) day.set({ tsea: seaTempFor(dayOfYear(c.date)) });
      applyTime();
      clearTimeout(st.prewarmT);
      st.prewarmT = setTimeout(prewarm, 350);
    }
    if (what === 'wing') ensureGlider(WINGS[c.wing]);
    if (what === 'takeoff') rig.snap();
  };

  const setQuality = (q) => {
    localStorage.setItem('termiche.q', q);
    menu.save();
    location.reload();
  };

  const startFlight = (cfg) => {
    vario.start();
    st.date = cfg.date; st.minutes = cfg.minutes;
    prewarm();
    const wing = WINGS[cfg.wing];
    ensureGlider(wing);
    flight.reset(wing, menu.takeoff, menu.heading);
    cockpit.reset();
    rig.mode = 'dietro'; rig.yawOff = 0; rig.pitchOff = 0; rig.snap();
    menu.show(false);
    hideDebrief();
    showPause(false);
    map.toggleFull(false);
    hud.show(true);
    cockpit.show(true);
    map.toggleMini(true);
    $('touch').classList.toggle('hidden', !isTouch);
    st.mode = 'flight'; st.paused = false; st.t = 0;
    vario.setPaused(false);
    input.enabled = true;
    if (isTouch) {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {});
      if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
    }
    hud.toast(`${menu.takeoff.name} · ${wing.label} · decollo verso ${compass(menu.heading)}`, 'info', 3000);
  };

  const toMenu = () => {
    st.mode = 'menu'; st.paused = false;
    hideDebrief(); showPause(false); map.toggleFull(false);
    hud.show(false); cockpit.show(false); map.toggleMini(false);
    $('touch').classList.add('hidden');
    vario.setPaused(true);
    menu.show(true);
    rig.snap();
    st.date = menu.cfg.date; st.minutes = menu.cfg.minutes; applyTime();
    refreshDaySummary();
  };

  const setPause = (p) => {
    if (st.mode !== 'flight') return;
    st.paused = p;
    showPause(p);
    vario.setPaused(p);
  };

  // ------------------------------------------------------------ comandi
  const openDay = () => {
    if (st.mode === 'flight' && !st.paused) { st.paused = true; st.panelPaused = true; vario.setPaused(true); }
    dayPanel.open();
  };
  input.on('camera', () => { if (st.mode === 'flight') hud.toast(MODE_LABEL[rig.cycle()], 'info', 1200); });
  input.on('map', () => { if (st.mode !== 'menu') map.toggleFull(); });
  input.on('minimap', () => { if (st.mode !== 'menu') map.toggleMini(); });
  input.on('pause', () => {
    if (dayPanel.isOpen()) { dayPanel.close(); return; }
    if (map.fullOn) { map.toggleFull(false); return; }
    if (st.mode === 'flight') setPause(!st.paused);
  });
  input.on('day', () => { if (dayPanel.isOpen()) dayPanel.close(); else openDay(); });
  input.on('restart', () => { if (st.mode !== 'menu') startFlight(menu.cfg); });
  input.on('sound', () => { vario.setEnabled(!vario.enabled); hud.toast(vario.enabled ? 'vario sonoro acceso' : 'vario sonoro spento', 'info', 1200); });
  input.on('labels', () => hud.toast(labels.toggle() ? 'nomi dei paesi visibili' : 'nomi dei paesi nascosti', 'info', 1200));
  const shiftTime = (m) => {
    st.minutes = Math.min(1439, Math.max(0, st.minutes + m));
    if (st.mode === 'menu') { menu.cfg.minutes = st.minutes; menu.refreshTime(false); }
    applyTime();
    // la giornata si porta all'ora nuova: termiche e nubi si riassestano
    atmo.prewarm(st.minutes, sunAtFor(st.date), 12);
    applyTime();
    refreshDaySummary();
    hud.toast('ora ' + hhmm(st.minutes), 'info', 1000);
  };
  input.on('timeFwd', () => shiftTime(15));
  input.on('timeBack', () => shiftTime(-15));
  input.bindTouch($('t-left'), 'l');
  input.bindTouch($('t-right'), 'r');
  input.bindTouch($('t-bar'), 'bar');
  $('t-pause').onclick = () => setPause(!st.paused);
  $('t-cam').onclick = () => hud.toast(MODE_LABEL[rig.cycle()], 'info', 1200);
  $('t-map').onclick = () => map.toggleFull();
  $('h-day').onclick = () => openDay();
  $('m-day').onclick = () => openDay();
  $('map-full').onclick = () => map.toggleFull(false);
  $('p-resume').onclick = () => setPause(false);
  $('p-restart').onclick = () => startFlight(menu.cfg);
  $('p-menu').onclick = toMenu;
  $('d-map').onclick = () => map.toggleFull(true);

  menu = new Menu(sites, sites.origin, qName, onMenuChange, startFlight, setQuality);
  st.date = menu.cfg.date; st.minutes = menu.cfg.minutes;
  day = loadDay(dayOfYear(st.date));
  atmo = new Atmosphere(terrain, day);
  flight = new Flight(terrain, atmo, sites, lines);

  flight.on('stall', () => hud.toast('STALLO! Alza le mani', 'bad', 2500));
  flight.on('stallExit', () => hud.toast('Uscita dallo stallo: attento all\'abbattuta', 'warn', 2200));
  flight.on('landed', (r) => {
    st.mode = 'landed';
    vario.setPaused(true);
    input.enabled = false;
    hud.toast(r.verdict, r.grade === 'top' ? 'good' : r.grade === 'ok' ? 'info' : r.grade === 'warn' ? 'warn' : 'bad', 3500);
    setTimeout(() => {
      if (st.mode !== 'landed') return;
      showDebrief(flight, terrain, menu.cfg, () => startFlight(menu.cfg), toMenu);
    }, 1800);
  });

  dayPanel = new DayPanel(day, {
    sites,
    minutes: () => st.minutes,
    doy: () => dayOfYear(st.date),
    sunElev: (m) => sunAtFor(st.date)(m).elev,
    onApply: () => { atmo.refreshDiag(); applyTime(); },
    onClose: (dirty) => {
      try { localStorage.setItem('termiche.day', JSON.stringify(day.p)); } catch { /* niente */ }
      if (dirty) prewarm();
      refreshDaySummary();
      if (st.panelPaused) { st.panelPaused = false; st.paused = false; vario.setPaused(false); }
    },
  });

  ensureGlider(WINGS[menu.cfg.wing]);
  prewarm();

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  // ------------------------------------------------------------ ciclo principale
  renderer.shadowMap.needsUpdate = true;
  let last = performance.now(), hudTimer = 0, mapTimer = 0, fpsAcc = 0, fpsN = 0;
  const wTmp = { u: 0, v: 0 };
  const frame = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 1) { st.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
    const inp = input.update(dt);
    const running = !(st.mode === 'flight' && st.paused) && !dayPanel.isOpen();
    if (running) st.t += dt;

    if (running) {
      atmo.update(dt);
      st.shadowTimer -= dt;
      if (st.shadowTimer <= 0) { st.shadowTimer = 1.0; renderer.shadowMap.needsUpdate = true; }
    }
    if (st.mode === 'flight' && running) {
      flight.step(dt, inp);
      st.minutes += dt / 60;
      st.sunTimer += dt;
      if (st.sunTimer > 10) { st.sunTimer = 0; applyTime(); }
      st.warnTimer -= dt;
      if (st.warnTimer < 0 && flight.state === 'flying') {
        st.warnTimer = 0.5;
        const d = lines.nearestDistance(flight.x, flight.y, flight.z + 4);
        if (d < 70) { hud.toast('Attenzione: cavi elettrici vicini!', 'bad', 1400); st.warnTimer = 2.5; }
        else if (flight.inCloud > 0.3) { hud.toast('Sei dentro la nube: esci subito', 'bad', 1500); st.warnTimer = 2.5; }
        else if (flight.air.suck > 0.5 && atmo.diag.cu && flight.z > atmo.diag.lcl - 250) { hud.toast('Risucchio sotto la base: allontanati dalla nube', 'warn', 1500); st.warnTimer = 4; }
      }
    }

    if (st.mode === 'menu') {
      const to = menu.takeoff;
      rig.preview({ x: to.x, y: to.y, z: to.h }, st.t, dt);
      if (glider) {
        glider.setPov(false);
        glider.root.visible = true;
        const hd = menu.heading * DEG;
        const fake = { x: to.x + Math.sin(hd) * 60, y: to.y + Math.cos(hd) * 60, z: to.h + 25, psi: hd, phi: 0.25 * Math.sin(st.t * 0.4), pitch: 0, input: { bL: 0, bR: 0, bar: 0 } };
        glider.update(fake);
        gshadow.update(fake, terrain, sky.sunDir);
      }
    } else {
      glider.update(flight);
      gshadow.update(flight, terrain, sky.sunDir);
      if (st.mode === 'landed') rig.orbitLanded(flight, st.t, dt, glider);
      else rig.follow(flight, glider, dt);
    }

    sky.update(dt, camera);
    sea.uniforms.uTime.value += dt;
    cloudsR.update(atmo.field.clouds, camera, sky, scene);
    // dentro una nube: tutto bianco
    const cp = camera.position;
    const dens = atmo.cloudDensity(cp.x, -cp.z, cp.y);
    $('cloudfog').style.opacity = String(Math.min(0.97, dens * 1.2));
    for (const s of socks) s.update(dt, atmo.surfaceWind(s.x, s.y));
    labels.update(camera, window.innerWidth, window.innerHeight);

    if (st.mode !== 'menu') {
      hudTimer -= dt; mapTimer -= dt;
      if (hudTimer <= 0 && flight.state !== 'idle') {
        hudTimer = 0.1;
        hud.update(flight, flight.navInfo(), st.minutes, sunInfo(), `${MODE_LABEL[rig.mode]} · ${Math.round(st.fps)} fps`);
        atmo.windAt(flight.x, flight.y, flight.z, wTmp);
        cockpit.update(flight, wTmp, atmo.surfaceWind(lz.x, lz.y), atmo.diag, flight.navInfo(), st.t);
        vario.setRate(flight.state === 'flying' ? flight.vario : 0);
      }
      if (mapTimer <= 0) {
        mapTimer = 0.25;
        atmo.windAt(flight.x, flight.y, flight.z, wTmp);
        const wk = Math.hypot(wTmp.u, wTmp.v) * 3.6;
        const wInfo = { from: (Math.atan2(-wTmp.u, -wTmp.v) / DEG + 360) % 360, kmh: wk };
        map.drawMini(flight, wInfo, atmo.field.clouds);
        map.drawFull(flight, wInfo, atmo.field.clouds);
      }
    }
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  };
  $('loading').classList.add('hidden');
  menu.show(true);
  requestAnimationFrame(frame);

  if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname.endsWith('github.io')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  window.__sim = {
    renderer, scene, camera, terrain, sky, rig, st, menu, startFlight, applyTime, input, prewarm,
    get flight() { return flight; }, get atmo() { return atmo; }, get day() { return day; }, get dayPanel() { return dayPanel; },
  };
}

main().catch((e) => {
  console.error(e);
  $('lmsg').textContent = 'Errore: ' + e.message;
});
