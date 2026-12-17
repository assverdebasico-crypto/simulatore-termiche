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
import { Satellite } from './satellite.js';
import { ObstacleField, WakeOverlay } from './turbulence.js';
import { loadBuildings, buildBuildingMeshes } from './buildings.js';
import { Instructor } from './instructor.js';
import { School, ZONE } from './school.js';

const VERSION = 'tappa 3¾ · v3.6';
const INC = { off: 0, real: 1, severi: 1.5 };
const SPEEDS = [1, 2, 4, 8, 16, 32];
const TURB = { off: 0, real: 1, forte: 1.6 };
const FOVS = [80, 100, 125, 150];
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
  const shared = {
    uDetail: { value: makeDetailTexture(renderer) }, uDryness: { value: 0 }, uSnowLine: { value: 1800 },
    uWake: { value: null }, uWakeBox: { value: new THREE.Vector4(0, 0, 1, 0) },
  };
  const sat = new Satellite(renderer, sites.origin);
  const near = buildNearMesh(terrain, nearTex, shared, Q.stride, 96, sat);
  scene.add(near.group);
  const far = buildFarMesh(terrain, farTex, shared, sat);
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
  const st = { mode: 'menu', paused: false, date: '', minutes: 750, t: 0, sunTimer: 0, warnTimer: 0, shadowTimer: 0, fps: 60, panelPaused: false, speed: 1 };
  const obstacles = new ObstacleField(terrain);
  let day = null, atmo = null, flight = null, menu = null, dayPanel = null, school = null;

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
    if (what === 'terrain') applyTerrain();
    if (what === 'turb') atmo.turbScale = TURB[c.turb] ?? 1;
    if (what === 'incidents') flight.incidents = INC[c.incidents] ?? 1;
    if (what === 'coach') coach.setMode(c.coach);
    if (what === 'fov') rig.setHFov(c.fov);
    if (what === 'ctl') {
      input.enableTilt(c.ctl === 'tilt').then((ok) => {
        if (!ok && c.ctl === 'tilt') {
          c.ctl = 'dita'; menu.save();
          [...$('m-ctl').children].forEach((b, i) => b.classList.toggle('on', i === 0));
          menu.setWorldNote('Questo telefono non dà accesso al sensore di inclinazione: restano le dita ai lati.');
        }
      });
    }
  };

  // ------------------------------------------------------------ satellite ed edifici (dal browser)
  const world = { sat: '', bld: '' };
  const worldNote = () => menu && menu.setWorldNote([world.sat, world.bld].filter(Boolean).join('<br>'));
  const applyTerrain = () => {
    const want = menu.cfg.terrain === 'sat';
    if (!want) { sat.mix.value = 0; $('satcredit').classList.add('hidden'); world.sat = 'Terreno disegnato dai dati di copertura del suolo.'; worldNote(); return; }
    if (sat.status === 'ready') { sat.mix.value = 1; $('satcredit').classList.remove('hidden'); world.sat = 'Immagini satellitari attive.'; worldNote(); return; }
    if (sat.status === 'loading') return;
    world.sat = 'Scarico le immagini satellitari…'; worldNote();
    sat.load(terrain, qName, (n, tot) => { world.sat = `Scarico le immagini satellitari… ${Math.round((n / tot) * 100)}%`; worldNote(); })
      .then((ok) => {
        if (ok && menu.cfg.terrain === 'sat') {
          sat.mix.value = 1;
          $('satcredit').classList.remove('hidden');
          world.sat = 'Immagini satellitari attive' + (sat.failed ? ` (${sat.failed} riquadri mancanti)` : '') + '.';
          renderer.shadowMap.needsUpdate = true;
        } else if (!ok) {
          sat.status = 'idle';
          world.sat = 'Immagini satellitari non raggiungibili ora: uso il terreno disegnato.';
        }
        worldNote();
      });
  };
  const loadCity = () => {
    world.bld = 'Scarico gli edifici di OpenStreetMap…'; worldNote();
    loadBuildings(sites.origin).then(({ list, from }) => {
      if (!list.length) { world.bld = 'Edifici non disponibili ora: paesi come rugosità media.'; worldNote(); return; }
      obstacles.setBuildings(list);
      const g = buildBuildingMeshes(list, terrain, sat);
      scene.add(g);
      renderer.shadowMap.needsUpdate = true;
      world.bld = `${list.length.toLocaleString('it-IT')} edifici 3D con le loro scie` + (from === 'cache' ? ' (copia locale).' : '.');
      worldNote();
    }).catch(() => { world.bld = 'Edifici non disponibili ora.'; worldNote(); });
  };

  const setQuality = (q) => {
    localStorage.setItem('termiche.q', q);
    menu.save();
    location.reload();
  };

  const setSpeed = (k, quiet) => {
    st.speed = k;
    hud.setSpeed(k);
    if (!quiet) hud.toast(k === 1 ? 'velocità normale' : `tempo ×${k}`, 'info', 900);
  };
  const stepSpeed = (d) => {
    if (st.mode !== 'flight' || school.inManeuver()) return;
    const i = Math.max(0, Math.min(SPEEDS.length - 1, SPEEDS.indexOf(st.speed) + d));
    if (d > 0 && flight.agl < 60) { hud.toast('Sotto 60 m dal suolo il tempo resta normale', 'warn', 1400); return; }
    setSpeed(SPEEDS[i]);
  };
  const rewind = () => {
    if (st.mode !== 'flight' && st.mode !== 'landed') return;
    const t0 = flight.t;
    if (!flight.rewind(10)) return;
    st.minutes -= (t0 - flight.t) / 60;
    if (st.mode === 'landed') {
      st.mode = 'flight'; hideDebrief(); input.enabled = true; vario.setPaused(false);
    }
    if (st.paused) setPause(false);
    setSpeed(1, true);
    cockpit.reset();
    coach.reset();
    rig.snap();
    hud.toast('⟲ indietro di ' + Math.round(t0 - flight.t) + ' s', 'info', 1200);
  };

  const startFlight = (cfg) => {
    if (school && school.active) school.exit(true);
    if (isTouch && cfg.ctl === 'tilt' && !input.tilt.on) input.enableTilt(true);
    st.trial = null; st.trialDone = false; flight.atmo = atmo;
    vario.start();
    setSpeed(1, true);
    st.date = cfg.date; st.minutes = cfg.minutes;
    prewarm();
    const wing = WINGS[cfg.wing];
    ensureGlider(wing);
    flight.reset(wing, menu.takeoff, menu.heading);
    flight.incidents = INC[menu.cfg.incidents] ?? 1;
    flight.seed = (Date.now() % 2147483646) + 1;
    coach.reset();
    coach.setMode(menu.cfg.coach);
    // zona di stallo delle barre: dipende dalla corsa dei freni della vela
    hud.setStall(wing.dyn.bStall);
    input.recenterTilt();
    cockpit.reset();
    rig.mode = 'dietro'; rig.yawOff = 0; rig.pitchOff = 0; rig.snap();
    menu.show(false);
    hideDebrief();
    showPause(false);
    map.toggleFull(false);
    hud.show(true);
    cockpit.show(true);
    $('help').classList.add('hidden');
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
    flightHint();
  };
  // come si comanda la vela: lo si ricorda nei primi voli, poi basta
  const flightHint = () => {
    let n = 0;
    try { n = +(localStorage.getItem('termiche.hints') || 0); } catch { /* niente */ }
    if (n >= 4) return;
    try { localStorage.setItem('termiche.hints', String(n + 1)); } catch { /* niente */ }
    const tilt = input.tilt.on;
    setTimeout(() => {
      if (st.mode !== 'flight') return;
      hud.hint(tilt ? 'gira il telefono come un volante per virare, verso di te per frenare'
        : isTouch ? 'dito ai lati e giù per frenare, verso il bordo per spostare il peso · pedalina in basso per accelerare'
          : 'frecce o A D per i freni, W per l\'acceleratore · oppure trascina col mouse ai lati', 7000);
    }, 3200);
  };

  const toMenu = () => {
    if (school && school.active) { school.exit(); return; }
    st.mode = 'menu'; st.paused = false; st.trial = null; st.trialDone = false;
    flight.atmo = atmo; map.zone = null;
    coach.reset();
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
  input.on('map', () => { if (st.mode !== 'menu' && st.mode !== 'school' && !school.inManeuver()) map.toggleFull(); });
  input.on('minimap', () => { if (st.mode !== 'menu') map.toggleMini(); });
  input.on('pause', () => {
    if (dayPanel.isOpen()) { dayPanel.close(); return; }
    if (map.fullOn) { map.toggleFull(false); return; }
    if (st.trialDone) return;
    if (st.mode === 'flight') setPause(!st.paused);
  });
  input.on('day', () => { if (st.mode === 'school' || school.inManeuver()) return; if (dayPanel.isOpen()) dayPanel.close(); else openDay(); });
  input.on('restart', () => {
    if (st.trial) school.startTrial();
    else if (st.mode !== 'menu' && st.mode !== 'school') startFlight(menu.cfg);
  });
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
  input.bindZone($('z-l'), 'bL', -1);
  input.bindZone($('z-r'), 'bR', 1);
  input.bindPedal($('c-acc'), hud.pilot);
  input.onTouchUse = () => hud.hideHint();
  input.on('rewind', rewind);
  input.on('faster', () => stepSpeed(1));
  input.on('slower', () => stepSpeed(-1));
  input.on('speed1', () => { if (st.mode === 'flight' && !school.inManeuver()) setSpeed(1); });
  input.on('lookReset', () => rig.resetLook());
  input.on('fov', () => {
    const i = (FOVS.indexOf(menu.cfg.fov) + 1) % FOVS.length;
    menu.cfg.fov = FOVS[i < 0 ? 1 : i]; rig.setHFov(menu.cfg.fov); menu.save();
    $('m-fov').value = menu.cfg.fov; $('m-fovlbl').textContent = menu.cfg.fov + '°';
    hud.toast('campo visivo ' + menu.cfg.fov + '°', 'info', 1000);
  });
  input.on('help', () => $('help').classList.toggle('hidden'));
  $('help-close').onclick = () => $('help').classList.add('hidden');
  input.on('wakes', () => {
    const on = wakes.toggle();
    hud.toast(on ? 'zone turbolente a 8 m dal suolo: gialle moderate, rosse forti' : 'zone turbolente nascoste', 'info', 2200);
  });
  $('h-rew').onclick = rewind; $('t-rew').onclick = rewind; $('d-rew').onclick = rewind;
  // un solo tasto per il tempo: ogni tocco raddoppia (fino a ×16), poi torna a ×1; tocco lungo = ×1
  {
    const sb = $('h-speed');
    let pressT = 0, longT = 0, wasLong = false;
    sb.addEventListener('pointerdown', () => {
      pressT = performance.now(); wasLong = false;
      clearTimeout(longT);
      longT = setTimeout(() => { wasLong = true; if (st.mode === 'flight') setSpeed(1); }, 550);
    });
    sb.addEventListener('pointerup', () => clearTimeout(longT));
    sb.addEventListener('pointerleave', () => clearTimeout(longT));
    sb.onclick = () => {
      if (wasLong || st.mode !== 'flight') return;
      if (st.speed >= 16) setSpeed(1); else stepSpeed(1);
    };
  }
  $('t-pause').onclick = () => setPause(!st.paused);
  $('t-cam').onclick = () => hud.toast(MODE_LABEL[rig.cycle()], 'info', 1200);
  $('t-map').onclick = () => map.toggleFull();
  $('h-day').onclick = () => openDay();
  $('m-day').onclick = () => openDay();
  $('map-full').onclick = () => map.toggleFull(false);
  $('p-resume').onclick = () => setPause(false);
  $('p-restart').onclick = () => (st.trial ? school.startTrial() : startFlight(menu.cfg));
  $('p-menu').onclick = toMenu;
  $('d-map').onclick = () => map.toggleFull(true);

  menu = new Menu(sites, sites.origin, qName, onMenuChange, startFlight, setQuality);
  st.date = menu.cfg.date; st.minutes = menu.cfg.minutes;
  day = loadDay(dayOfYear(st.date));
  atmo = new Atmosphere(terrain, day);
  atmo.obstacles = obstacles;
  atmo.turbScale = TURB[menu.cfg.turb] ?? 1;
  flight = new Flight(terrain, atmo, sites, lines);
  flight.obstacles = obstacles;
  const wakes = new WakeOverlay(atmo, shared);
  rig.setHFov(menu.cfg.fov);

  const coach = new Instructor($('coach'));
  coach.attach(flight);
  flight.on('collapse', () => vario.flap());
  flight.on('frontal', () => vario.flap());
  let jTime = 0;
  input.on('ears', () => { if (st.mode === 'flight') flight.toggleEars(); });
  input.on('reserve', () => {
    if (st.mode !== 'flight' || flight.reserve) return;
    const now = performance.now();
    if (now - jTime < 2000) flight.throwReserve();
    else { jTime = now; hud.toast('Premi di nuovo J per lanciare l\'emergenza', 'warn', 1200); }
  });
  $('t-ears').onclick = () => { if (st.mode === 'flight') flight.toggleEars(); };
  $('t-res').onclick = () => input.fire('reserve');
  flight.on('landed', (r) => {
    if (st.trial) {
      if (school.inManeuver()) { school.endTrial('landed'); return; }
      school.leaveForLanding(); st.trial = null; map.zone = null;
    }
    st.mode = 'landed';
    coach.hide();
    vario.setPaused(true);
    input.enabled = false;
    hud.toast(r.verdict, r.grade === 'top' ? 'good' : r.grade === 'ok' ? 'info' : r.grade === 'warn' ? 'warn' : 'bad', 3500);
    setTimeout(() => {
      if (st.mode !== 'landed') return;
      showDebrief(flight, terrain, menu.cfg, () => startFlight(menu.cfg), toMenu);
    }, 1800);
  });

  // ------------------------------------------------------------ scuola manovre
  const showFlightUi = (on) => { hud.show(on); cockpit.show(on); map.toggleMini(on); };
  school = new School({
    scene, camera, renderer, rig, terrain, sites, sky, coach, vario, input, isTouch,
    glider: () => glider, shadow: () => gshadow, flight: () => flight,
    ensureWing: (w) => ensureGlider(w),
    userFov: () => menu.cfg.fov,
    onOpenList: () => { menu.show(false); },
    onCloseList: () => { menu.show(true); },
    onEnter: () => {
      st.mode = 'school'; st.paused = false; st.trial = null; st.trialDone = false;
      menu.show(false); hideDebrief(); showPause(false); map.toggleFull(false); showFlightUi(false);
      $('touch').classList.add('hidden'); $('labels').classList.add('hidden');
      input.enabled = false; vario.start(); vario.setPaused(false); setSpeed(1, true);
      coach.reset(); coach.hide();
    },
    onExit: () => {
      document.body.classList.remove('scdemo');
      st.trial = null; st.trialDone = false; flight.atmo = atmo;
      $('labels').classList.remove('hidden');
      ensureGlider(WINGS[menu.cfg.wing]);
      toMenu();
    },
    takeoff: () => ({ site: menu.takeoff, heading: menu.heading }),
    // la prova guidata si vola dal decollo scelto nel menu, con la giornata vera
    startTrialFlight: (L, wing) => {
      st.trial = L; st.trialDone = false; flight.atmo = atmo;
      vario.start(); setSpeed(1, true);
      st.date = menu.cfg.date; st.minutes = menu.cfg.minutes;
      prewarm();
      ensureGlider(wing);
      flight.reset(wing, menu.takeoff, menu.heading);
      flight.incidents = INC[menu.cfg.incidents] ?? 1;
      flight.seed = (Date.now() % 2147483646) + 1;
      coach.reset(); coach.setMode(menu.cfg.coach);
      hud.setStall(wing.dyn.bStall); input.recenterTilt();
      cockpit.reset(); rig.mode = 'dietro'; rig.yawOff = 0; rig.pitchOff = 0; rig.dist = 24; rig.snap();
      hideDebrief(); showPause(false); map.toggleFull(false);
      $('touch').classList.toggle('hidden', !isTouch);
      $('labels').classList.remove('hidden');
      st.mode = 'flight'; st.paused = false; st.t = 0;
      input.enabled = true; vario.setPaused(false);
      map.zone = ZONE;
      return flight;
    },
    // durante il trasferimento la strumentazione di volo; durante la manovra solo comandi e spartito
    setTrialHud: (transfer) => {
      document.body.classList.remove('scdemo');
      hud.show(transfer); cockpit.show(transfer); map.toggleMini(transfer);
      hud.ctrls.classList.remove('hidden');
      if (!transfer) setSpeed(1, true);
    },
    endTrialFlight: () => {
      st.trial = null; st.trialDone = false; flight.atmo = atmo;
      setSpeed(1, true); input.enabled = false; showFlightUi(false); hud.ctrls.classList.add('hidden'); $('touch').classList.add('hidden');
      st.mode = 'school'; st.paused = false; coach.hide();
    },
    setGhost: (g) => hud.setGhost(g),
    showPilot: (inp, stall) => {
      if (!inp) { document.body.classList.remove('scdemo'); hud.ctrls.classList.add('hidden'); return; }
      if (!document.body.classList.contains('scdemo')) { document.body.classList.add('scdemo'); hud.setStall(stall); hud.setGhost(null); }
      hud.ctrls.classList.remove('hidden');
      hud.controls(inp, inp.ears);
    },
    pauseTrial: (on) => { st.trialDone = on; st.paused = on; vario.setPaused(on); input.enabled = !on; },
    setTrialSpeed: (k) => { st.speed = k; },
  });
  $('m-school').onclick = () => { vario.start(); school.openList(); };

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
    rig.setHFov(rig.hfov);
  });
  applyTerrain();
  loadCity();

  // ------------------------------------------------------------ ciclo principale
  renderer.shadowMap.needsUpdate = true;
  let coachTimer = 0;
  let last = performance.now(), hudTimer = 0, mapTimer = 0, fpsAcc = 0, fpsN = 0;
  const wTmp = { u: 0, v: 0 };
  const frame = (now) => {
    const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
    last = now;
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 1) { st.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
    const inp = input.update(dt);
    const running = !(st.mode === 'flight' && st.paused) && !dayPanel.isOpen();
    if (running) st.t += dt;
    // tempo accelerato solo in volo, e mai vicino al suolo
    if (st.speed > 1 && (st.mode !== 'flight' || flight.agl < 60)) { setSpeed(1, st.mode !== 'flight'); if (st.mode === 'flight') hud.toast('Vicino al suolo: velocità normale', 'warn', 1500); }
    const sdt = dt * (st.mode === 'flight' ? st.speed : 1);

    if (running) {
      atmo.update(sdt);
      st.shadowTimer -= dt;
      if (st.shadowTimer <= 0) { st.shadowTimer = 1.0; renderer.shadowMap.needsUpdate = true; }
    }
    if (st.mode === 'flight' && running) {
      if (school.inManeuver() && st.trial.trialInput) Object.assign(inp, st.trial.trialInput);
      flight.step(sdt, inp);
      if (st.trial) school.updateTrial(flight);
      st.minutes += sdt / 60;
      st.sunTimer += sdt;
      if (st.sunTimer > 10) { st.sunTimer = 0; applyTime(); }
      st.warnTimer -= dt;
      if (st.warnTimer < 0 && flight.state === 'flying' && !school.inManeuver()) {
        st.warnTimer = 0.5;
        const d = lines.nearestDistance(flight.x, flight.y, flight.z + 4);
        if (d < 70) { hud.toast('Attenzione: cavi elettrici vicini!', 'bad', 1400); st.warnTimer = 2.5; }
        else if (flight.inCloud > 0.3) { hud.toast('Sei dentro la nube: esci subito', 'bad', 1500); st.warnTimer = 2.5; }
        else if (flight.air.suck > 0.5 && atmo.diag.cu && flight.z > atmo.diag.lcl - 250) { hud.toast('Risucchio sotto la base: allontanati dalla nube', 'warn', 1500); st.warnTimer = 4; }
        else if (flight.air.turb > 1.1 && flight.agl < 70 && flight.air.wakeKind) {
          hud.toast(flight.air.wakeKind === 2 ? 'Scia turbolenta sottovento agli edifici: vela in pressione, niente virate strette' : 'Aria turbolenta sottovento agli alberi: tieni la vela', 'warn', 1800);
          st.warnTimer = 5;
        } else if ((flight.air.rotor || 0) > 0.9) { hud.toast('Rotore di sottovento: allontanati dalla cresta', 'warn', 1800); st.warnTimer = 6; }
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
    } else if (st.mode === 'school') {
      school.updateDemo(dt);
    } else {
      glider.update(flight);
      gshadow.update(flight, terrain, sky.sunDir);
      if (st.mode === 'landed') rig.orbitLanded(flight, st.t, dt, glider);
      else {
        rig.applyLook(input.look, dt);
        if (!school.trialCamera(flight, glider, dt)) rig.follow(flight, glider, dt);
      }
    }
    // comandi a schermo (guanti sulle maniglie)
    if (st.mode === 'flight') hud.controls(flight.input || inp, flight.earsOn);
    wakes.update(st.mode === 'menu' || st.mode === 'school' ? menu.takeoff.x : flight.x, st.mode === 'menu' || st.mode === 'school' ? menu.takeoff.y : flight.y);

    sky.update(dt, camera);
    sea.uniforms.uTime.value += dt;
    cloudsR.update(atmo.field.clouds, camera, sky, scene);
    // dentro una nube: tutto bianco
    const cp = camera.position;
    const dens = atmo.cloudDensity(cp.x, -cp.z, cp.y);
    $('cloudfog').style.opacity = st.mode === 'school' || school.inManeuver() ? '0' : String(Math.min(0.97, dens * 1.2));
    for (const s of socks) s.update(dt, atmo.surfaceWind(s.x, s.y));
    labels.update(camera, window.innerWidth, window.innerHeight);

    if (st.mode === 'flight' || st.mode === 'landed') {
      hudTimer -= dt; mapTimer -= dt;
      if (hudTimer <= 0 && flight.state !== 'idle') {
        hudTimer = 0.1;
        hud.update(flight, flight.navInfo(), st.minutes, sunInfo(), `${MODE_LABEL[rig.mode]} · ${Math.round(st.fps)} fps`);
        atmo.windAt(flight.x, flight.y, flight.z, wTmp);
        cockpit.update(flight, wTmp, atmo.surfaceWind(lz.x, lz.y), atmo.diag, flight.navInfo(), flight.t);
        vario.setRate(flight.state === 'flying' ? flight.vario : 0);
        vario.setFlight(flight.state === 'flying' ? flight.V : 0, flight.wing.vtrim, flight.mode);
        coachTimer -= 0.1;
        if (coachTimer <= 0) { coachTimer = 0.25; coach.update(flight, flight.air); }
        // stato della vela sotto al vario
        const chip = $('h-wing');
        const md = flight.mode;
        const lab = {
          prestallo: ['vela lenta', 'warn'], orecchie: ['orecchie', 'info'], spirale: [`spirale ${flight.n.toFixed(1)} g`, 'bad'],
          chiusura: [`chiusura ${flight.kL > flight.kR ? 'sx' : 'dx'} ${Math.round(Math.max(flight.kL, flight.kR) * 100)}%`, 'bad'],
          cravatta: [`cravatta ${flight.cravL ? 'sx' : 'dx'}`, 'bad'], frontale: ['frontale', 'bad'], stallo: ['stallo', 'bad'],
          paracadutale: ['stallo paracadutale', 'bad'], vite: [`vite ${flight.spin < 0 ? 'sx' : 'dx'}`, 'bad'], emergenza: [flight.reserve === 2 ? 'emergenza aperta' : 'emergenza…', 'bad'],
        }[md];
        if (lab) { chip.textContent = lab[0]; chip.className = 'wst on' + (lab[1] === 'bad' ? ' blink' : ''); }
        else if (flight.n > 1.6) { chip.textContent = flight.n.toFixed(1) + ' g'; chip.className = 'wst on'; }
        else { chip.textContent = flight.earsOn ? 'orecchie' : ''; chip.className = 'wst'; }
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
    if (st.mode === 'school' || school.inManeuver()) school.renderPips(renderer, scene);
    requestAnimationFrame(frame);
  };
  $('loading').classList.add('hidden');
  menu.show(true);
  requestAnimationFrame(frame);

  if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname.endsWith('github.io')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  window.__sim = {
    renderer, scene, camera, terrain, sky, rig, st, menu, startFlight, applyTime, input, prewarm, sat, obstacles, wakes, rewind, setSpeed, school,
    get flight() { return flight; }, get atmo() { return atmo; }, get day() { return day; }, get dayPanel() { return dayPanel; },
  };
}

main().catch((e) => {
  console.error(e);
  $('lmsg').textContent = 'Errore: ' + e.message;
});
