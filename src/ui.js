// Menu iniziale, pausa e resoconto del volo.
import { WINGS, drawPolar, bestGlide, trimSink } from './wings.js';
import { sunTimes, sunPosition, localToUTC } from './sun.js';
import { hhmm, compass, fmt } from './util.js';
import { LC_NAMES } from './terrain.js';
import { Voice } from './voice.js';

const $ = (id) => document.getElementById(id);

const LAUNCHES = {
  gallodoro: [{ label: 'E', hd: 100 }, { label: 'NE', hd: 70 }, { label: 'SE', hd: 130 }],
  veneretta: [{ label: 'E', hd: 85 }, { label: 'NE', hd: 62 }, { label: 'SO', hd: 220 }],
};

function chips(container, items, value, onPick) {
  container.innerHTML = '';
  for (const it of items) {
    const b = document.createElement('button');
    b.className = 'chip' + (it.value === value ? ' on' : '');
    b.innerHTML = it.html;
    b.onclick = () => {
      [...container.children].forEach((c) => c.classList.remove('on'));
      b.classList.add('on');
      onPick(it.value);
    };
    container.appendChild(b);
  }
}

export function romeToday() {
  try {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome' }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export class Menu {
  constructor(sites, origin, quality, onChange, onStart, onQuality) {
    this.sites = sites;
    this.origin = origin;
    this.onChange = onChange;
    this.cfg = {
      takeoff: sites.takeoffs[0].id,
      launch: 0,
      wing: 'ena',
      date: romeToday(),
      minutes: 12 * 60 + 30,
      windFrom: 90,
      windKmh: 0,
      quality,
      terrain: 'sat',
      turb: 'real',
      fov: 100,
      incidents: 'real',
      coach: 'voce',
      ctl: 'dita',
    };
    try {
      const saved = JSON.parse(localStorage.getItem('termiche.cfg') || 'null');
      if (saved) Object.assign(this.cfg, saved, { quality });
    } catch { /* ignore */ }
    this.buildTakeoffs();
    this.buildWing();
    this.buildTime();
    chips($('m-q'), ['alta', 'media', 'bassa'].map((q) => ({ value: q, html: q })), quality, (q) => onQuality(q));
    chips($('m-terrain'), [{ value: 'sat', html: 'satellite' }, { value: 'draw', html: 'disegnato' }], this.cfg.terrain,
      (v) => { this.cfg.terrain = v; this.save(); onChange('terrain'); });
    chips($('m-turb'), [{ value: 'off', html: 'spenta' }, { value: 'real', html: 'realistica' }, { value: 'forte', html: 'forte' }], this.cfg.turb,
      (v) => { this.cfg.turb = v; this.save(); onChange('turb'); });
    chips($('m-inc'), [{ value: 'off', html: 'no' }, { value: 'real', html: 'realistici' }, { value: 'severi', html: 'severi' }], this.cfg.incidents,
      (v) => { this.cfg.incidents = v; this.save(); onChange('incidents'); });
    chips($('m-ctl'), [{ value: 'dita', html: 'dita ai lati' }, { value: 'tilt', html: 'telefono come volante' }], this.cfg.ctl,
      (v) => { this.cfg.ctl = v; this.save(); onChange('ctl'); });
    chips($('m-coach'), [{ value: 'voce', html: 'a voce' }, { value: 'testo', html: 'solo testo' }, { value: 'off', html: 'spento' }], this.cfg.coach,
      (v) => { this.cfg.coach = v; this.save(); onChange('coach'); });
    // voce dell'istruttore: le voci migliori (naturali, neurali) per prime
    Voice.init();
    const vsel = $('m-voice');
    Voice.onList((list) => {
      vsel.innerHTML = list.length ? list.map((v) => `<option value="${v.voiceURI}">${v.name.replace(/Microsoft |Google /, '').replace(/\s*\(.*?\)\s*/g, ' ').trim()}${/natural|neural|online|google/i.test(v.name) ? ' · naturale' : ''}</option>`).join('') : '<option>nessuna voce italiana</option>';
      if (Voice.chosen) vsel.value = Voice.chosen.voiceURI;
      $('m-vnote').textContent = !list.length ? 'Questo browser non ha voci italiane: l\'istruttore parla solo per iscritto.'
        : Voice.natural() ? '' : 'Le voci di questo dispositivo sono un po\' meccaniche. Più naturali: Edge (voci «Online Natural») o Chrome («Google italiano»); su iPhone e Mac si può scaricare una voce italiana «avanzata» nelle impostazioni di accessibilità.';
    });
    vsel.onchange = () => { Voice.choose(vsel.value); Voice.speak('Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.'); };
    $('m-vtest').onclick = () => Voice.speak('Ciao, sono il tuo istruttore. Tieni la vela in pressione e guarda sempre dove vai.');
    const fov = $('m-fov');
    fov.value = this.cfg.fov;
    $('m-fovlbl').textContent = this.cfg.fov + '°';
    fov.oninput = () => { this.cfg.fov = +fov.value; $('m-fovlbl').textContent = fov.value + '°'; onChange('fov'); };
    fov.onchange = () => this.save();
    $('m-go').onclick = () => { this.save(); onStart(this.cfg); };
  }

  save() {
    const { takeoff, launch, wing, minutes, date, terrain, turb, fov, incidents, coach, ctl } = this.cfg;
    localStorage.setItem('termiche.cfg', JSON.stringify({ takeoff, launch, wing, minutes, date, terrain, turb, fov, incidents, coach, ctl }));
  }

  setWorldNote(html) { $('m-world').innerHTML = html; }

  get takeoff() { return this.sites.takeoffs.find((t) => t.id === this.cfg.takeoff); }
  get heading() { return LAUNCHES[this.cfg.takeoff][this.cfg.launch]?.hd ?? this.takeoff.heading; }

  buildTakeoffs() {
    chips($('m-to'), this.sites.takeoffs.map((t) => ({ value: t.id, html: `${t.name}<small>${Math.round(t.h)} m</small>` })),
      this.cfg.takeoff, (v) => { this.cfg.takeoff = v; this.cfg.launch = 0; this.buildLaunch(); this.onChange('takeoff'); });
    this.buildLaunch();
  }

  buildLaunch() {
    const list = LAUNCHES[this.cfg.takeoff];
    if (this.cfg.launch >= list.length) this.cfg.launch = 0;
    chips($('m-dir'), list.map((l, i) => ({ value: i, html: 'decollo ' + l.label })), this.cfg.launch,
      (v) => { this.cfg.launch = v; this.onChange('launch'); });
  }

  buildWing() {
    const show = () => {
      const w = WINGS[this.cfg.wing];
      drawPolar($('m-polar'), w);
      const bg = bestGlide(w);
      $('m-wingnote').textContent = `trim ${Math.round(w.vtrim * 3.6)} km/h · caduta min ${w.wmin.toFixed(2)} m/s · ` +
        `max ${Math.round(w.vmax * 3.6)} km/h · efficienza ${bg.ld.toFixed(1)} (trim ${(w.vtrim / trimSink(w)).toFixed(1)})`;
    };
    chips($('m-wing'), Object.values(WINGS).map((w) => ({ value: w.id, html: `${w.label}<small>${w.name.replace(w.label, '').trim()}</small>` })),
      this.cfg.wing, (v) => { this.cfg.wing = v; show(); this.onChange('wing'); });
    requestAnimationFrame(show);
  }

  buildTime() {
    const d = $('m-date'), t = $('m-time');
    d.value = this.cfg.date;
    const refresh = (fromDate) => {
      const st = sunTimes(this.cfg.date, this.origin.lat, this.origin.lon);
      const lo = Math.max(0, (st.rise ?? 360) - 30), hi = Math.min(1439, (st.set ?? 1200) + 30);
      t.min = String(lo); t.max = String(hi);
      if (fromDate) this.cfg.minutes = Math.min(Math.max(this.cfg.minutes, lo), hi);
      t.value = String(this.cfg.minutes);
      $('m-timelbl').textContent = hhmm(this.cfg.minutes);
      const sp = sunPosition(localToUTC(this.cfg.date, this.cfg.minutes), this.origin.lat, this.origin.lon);
      $('m-sun').textContent = `alba ${hhmm(st.rise ?? 0)} · tramonto ${hhmm(st.set ?? 0)} · sole ${sp.elevation.toFixed(0)}° alto, da ${compass(sp.azimuth)} (${sp.azimuth.toFixed(0)}°)`;
    };
    d.onchange = () => { if (d.value) { this.cfg.date = d.value; refresh(true); this.onChange('time'); } };
    t.oninput = () => { this.cfg.minutes = Number(t.value); refresh(false); this.onChange('time'); };
    refresh(true);
    this.refreshTime = refresh;
  }

  setDaySummary(html) { $('m-daysum').innerHTML = html; }

  show(on) { $('menu').classList.toggle('hidden', !on); }
}

export function showPause(on) { $('pause').classList.toggle('hidden', !on); }

export function showDebrief(f, terrain, cfg, onAgain, onMenu) {
  const r = f.result;
  const el = $('debrief');
  $('d-verdict').textContent = r.verdict;
  $('d-verdict').className = 'verdict ' + r.grade;
  const mm = Math.floor(r.time / 60), ss = Math.round(r.time % 60);
  const where = r.inLZ ? r.inLZ : (r.cls >= 0 ? LC_NAMES[r.cls] : 'fuori area') + ` · ${fmt(r.nearestD, 0)} m dal campo`;
  const stats = [
    ['Durata', `${mm}:${String(ss).padStart(2, '0')}`],
    ['Distanza percorsa', (f.stats.dist / 1000).toFixed(2) + ' km'],
    ['Quota massima', fmt(f.stats.maxZ, 0) + ' m'],
    ['Dislivello', fmt(f.stats.startZ - f.z, 0) + ' m'],
    ['Contatto', `${r.vzImpact.toFixed(1)} m/s vert · ${(r.vg * 3.6).toFixed(0)} km/h suolo`],
    ['Dove', where],
    ['Dal bersaglio', fmt(r.dTarget, 0) + ' m'],
    ['Vela', WINGS[cfg.wing].label],
  ];
  $('d-stats').innerHTML = stats.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
  // eventi in volo: cosa e' successo e come e' andata la reazione
  const ev = (r.events || []).filter((e) => e.type !== 'emergenza' || true);
  const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`;
  const sideTxt = (s) => (s < 0 ? ' a sinistra' : s > 0 ? ' a destra' : '');
  const lines = ev.map((e) => {
    const lost = e.dz !== undefined ? `, ${Math.max(0, -e.dz).toFixed(0)} m persi` : '';
    const turn = e.dpsi !== undefined ? Math.abs(e.dpsi) * 180 / Math.PI : 0;
    let txt = '', cls = '';
    if (e.type === 'chiusura') {
      txt = `Chiusura${sideTxt(e.side)} del ${Math.round(e.k * 100)}%` + (e.why === 'indotta' ? ' (con la A)' : e.why === 'scarico' ? ' (ala esterna scarica)' : '') + (e.dur ? `, riaperta in ${e.dur.toFixed(1)} s` : '') + lost
        + (e.dpsi !== undefined ? `, rotta cambiata di ${turn.toFixed(0)}°` : '');
      cls = turn < 45 ? 'ok' : 'ko';
      txt += turn < 45 ? ' — direzione tenuta bene' : ' — contrasta prima e di più col freno del lato aperto';
    } else if (e.type === 'frontale') { txt = 'Frontale' + (e.dur ? `, riaperta in ${e.dur.toFixed(1)} s` : '') + lost; cls = 'ko'; }
    else if (e.type === 'stallo') { txt = 'Stallo' + (e.dur ? `, durato ${e.dur.toFixed(1)} s` : '') + lost + ' — troppo freno o termica presa coi freni giù'; cls = 'ko'; }
    else if (e.type === 'vite') { txt = `Vite negativa${sideTxt(e.side)}` + (e.dur ? `, durata ${e.dur.toFixed(1)} s` : '') + lost + ' — un freno solo troppo giù o troppo in fretta'; cls = 'ko'; }
    else if (e.type === 'paracadutale') { txt = 'Stallo paracadutale — uscita lasciando del tutto i freni e con l\'acceleratore'; cls = 'ko'; }
    else if (e.type === 'stalloB') { txt = 'Stallo in B' + (e.dur ? `, tenuto ${e.dur.toFixed(0)} s` : '') + lost; cls = 'ok'; }
    else if (e.type === 'emergenza') { txt = 'Emergenza lanciata'; cls = 'ko'; }
    else return '';
    return `<div class="${cls}"><b>${mmss(e.t)}</b>${txt}</div>`;
  }).filter(Boolean);
  $('d-events').innerHTML = lines.length ? lines.join('') : '<div class="ok">Nessun inconveniente: vela sempre in controllo.</div>';
  const extra = [];
  if (f.stats.maxG > 1.8) extra.push(['G massimi', f.stats.maxG.toFixed(1) + ' g']);
  if (extra.length) $('d-stats').innerHTML += extra.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
  el.classList.remove('hidden');
  drawProfile($('d-profile'), f, terrain);
  $('d-again').onclick = onAgain;
  $('d-menu').onclick = onMenu;
}

export function hideDebrief() { $('debrief').classList.add('hidden'); }

function drawProfile(canvas, f, terrain) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 420, H = canvas.clientHeight || 130;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const tr = f.track;
  if (tr.length < 2) return;
  const T = tr[tr.length - 1].t || 1;
  let zmax = 0;
  const ground = tr.map((p) => Math.max(terrain.height(p.x, p.y), 0));
  tr.forEach((p) => { zmax = Math.max(zmax, p.z); });
  zmax = Math.ceil((zmax + 50) / 100) * 100;
  const X = (t) => 30 + (t / T) * (W - 40), Y = (z) => H - 18 - (z / zmax) * (H - 30);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = '10px system-ui';
  for (let z = 0; z <= zmax; z += zmax > 600 ? 200 : 100) {
    ctx.beginPath(); ctx.moveTo(30, Y(z)); ctx.lineTo(W - 10, Y(z)); ctx.stroke();
    ctx.fillText(String(z), 2, Y(z) + 3);
  }
  ctx.fillStyle = 'rgba(150,120,80,0.6)';
  ctx.beginPath(); ctx.moveTo(X(0), Y(0));
  tr.forEach((p, i) => ctx.lineTo(X(p.t), Y(ground[i])));
  ctx.lineTo(X(T), Y(0)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#34d1bf'; ctx.lineWidth = 2;
  ctx.beginPath();
  tr.forEach((p, i) => (i ? ctx.lineTo(X(p.t), Y(p.z)) : ctx.moveTo(X(p.t), Y(p.z))));
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillText('quota e terreno sotto la traccia', 34, 12);
}
