// Istruttore: osserva la vela e il pilota e dice cosa fare, a voce (sintesi vocale in italiano) e per iscritto.
// Ogni messaggio ha una priorita' e un tempo minimo prima di essere ripetuto.
import { DEG } from './util.js';
import { tabAt } from './wings.js';
import { Voice } from './voice.js';

// "clic" della radio prima di ogni messaggio: un soffio di rumore filtrato, appena udibile
let actx = null, noiseBuf = null;
function radioClick() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    if (!noiseBuf) {
      noiseBuf = actx.createBuffer(1, Math.round(actx.sampleRate * 0.16), actx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.5);
    }
    const src = actx.createBufferSource(); src.buffer = noiseBuf;
    const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 1.4;
    const g = actx.createGain(); g.gain.value = 0.06;
    src.connect(bp).connect(g).connect(actx.destination);
    src.start();
  } catch { /* niente audio */ }
}

const sideName = (s) => (s < 0 ? 'sinistra' : 'destra');
const brakeName = (s) => (s < 0 ? 'sinistro' : 'destro');

export class Instructor {
  constructor(el) {
    this.el = el;
    this.mode = 'voce';          // 'voce' | 'testo' | 'off'
    this.callouts = true;        // avvisi in finale di atterraggio
    this.last = {};
    this.cur = null;
    this.timer = 0;
    this.voice = null;
    this.colStart = null;
    this.flags = {};
    this.school = null;          // prova guidata: { mute: Set di messaggi da tacere }
    Voice.init();
  }

  setMode(m) { this.mode = m; if (m !== 'voce') Voice.cancel(); if (m === 'off') this.hide(); }

  reset() { this.last = {}; this.cur = null; this.flags = {}; this.colStart = null; this.hide(); Voice.cancel(); }

  hide() { this.el.classList.remove('show'); }

  say(key, text, prio = 5, cooldown = 6, kind = 'warn') {
    if (this.mode === 'off') return;
    if (this.school && this.school.mute.has(key)) return;
    const now = performance.now() / 1000;
    if (this.last[key] && now - this.last[key] < cooldown) return;
    if (this.cur && this.cur.until > now && this.cur.prio > prio) return;
    this.last[key] = now;
    this.cur = { key, prio, until: now + Math.max(2.2, text.length * 0.065) };
    this.el.textContent = text;
    this.el.className = 'coach show ' + kind;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.hide(), (this.cur.until - now) * 1000 + 600);
    if (this.mode === 'voce') {
      if (!Voice.speaking() || prio >= 7) radioClick();
      // i messaggi urgenti interrompono quello in corso; gli altri aspettano che finisca
      if (prio >= 7 || !Voice.speaking()) Voice.speak(text, { urgent: prio >= 8 });
    }
  }

  // collega gli eventi della vela
  attach(f) {
    f.on('stall', () => this.say('stall', 'Stallo! Alza le mani, piano e insieme. Poi frena l\'abbattuta.', 9, 4, 'bad'));
    f.on('stallExit', () => this.say('stallExit', 'La vela riparte: frena per fermare l\'abbattuta!', 8, 3, 'warn'));
    f.on('deepstall', (d) => this.say('deep', d && d.lock ? 'Stallo paracadutale: la vela non riparte da sola. Mani alte e spingi l\'acceleratore!' : 'Stallo paracadutale: alza del tutto le mani, spingi l\'acceleratore.', 9, 5, 'bad'));
    f.on('spin', (s) => this.say('spin', `Vite! Rilascia il freno ${brakeName(s)}!`, 10, 2.5, 'bad'));
    f.on('spinExit', () => this.say('spinExit', 'Fuori dalla vite: un colpo di freni per fermare l\'abbattuta.', 8, 3, 'warn'));
    f.on('collapse', (c) => {
      this.colStart = { t: f.t, psi: f.psi, side: c.side };
      const big = c.k > 0.45 ? ` poi pompa il ${brakeName(c.side)}` : '';
      const txt = c.cravat
        ? `Cravatta a ${sideName(c.side)}! Tieni la direzione e pompa a fondo il freno ${brakeName(c.side)}.`
        : c.why === 'scarico'
          ? `Ala esterna scarica, chiusa a ${sideName(c.side)}! Tieni la direzione; in cima frena l'esterno.`
          : `Chiusura a ${sideName(c.side)}! Tieni la direzione col freno ${brakeName(-c.side)} e sposta il peso a ${sideName(-c.side)},${big}.`;
      this.say('collapse', txt.replace(',.', '.'), 9, 2, 'bad');
    });
    f.on('bstall', () => this.say('bstall', 'Stallo in B: tieni le B ferme e simmetriche. Per uscire rilasciale insieme, decise.', 7, 6, 'info'));
    f.on('bstallExit', () => this.say('bstallExit', 'Vela ripartita: un colpo di freno se abbatte.', 6, 4, 'ok'));
    f.on('frontal', () => this.say('frontal', 'Frontale! Non frenare a fondo: un colpo deciso e simmetrico la aiuta a riaprirsi.', 9, 3, 'bad'));
    f.on('reopen', (s) => { if (s) this.say('reopen', 'Riaperta. Riprendi la rotta con dolcezza.', 4, 4, 'ok'); this.colStart = null; });
    f.on('cravatOpen', () => this.say('cravOpen', 'Cravatta liberata.', 5, 4, 'ok'));
    f.on('ears', (on) => this.say('ears', on ? 'Orecchie dentro: scendi di più, dirigi col peso.' : 'Orecchie fuori: lasciale riaprire, poi un colpo di freno se serve.', 5, 2, 'info'));
    f.on('reserve', (st) => this.say('reserve' + st, st === 1 ? 'Emergenza lanciata!' : 'Emergenza aperta: gambe unite, preparati a rotolare.', 10, 1, 'bad'));
  }

  // regole continue, chiamate qualche volta al secondo
  update(f, air) {
    if (this.mode === 'off' || f.state !== 'flying') return;
    const inp = f.input, D = f.wing.dyn;
    const bSym = (inp.bL + inp.bR) / 2;
    const th0 = tabAt(D, 'th', 0);
    const fl = this.flags;
    const m = f.mode;
    // nella prova guidata parla lo spartito: qui restano solo gli avvisi di sicurezza
    if (this.school) {
      const bad0 = m === 'vite' || m === 'cravatta' || m === 'paracadutale' || (m === 'stallo' && f.agl < 200);
      fl.badT = bad0 ? (fl.badT || 0) + 0.25 : 0;
      if (fl.badT > 9 && f.agl < 450 && !f.reserve) this.say('throw', 'Non ne stai uscendo e sei basso: lancia l\'emergenza! Tasto J.', 10, 8, 'bad');
      return;
    }
    // emergenza consigliata se l'inconveniente non si risolve ed e' basso
    const bad = m === 'vite' || m === 'cravatta' || m === 'paracadutale' || (m === 'stallo' && f.agl < 200);
    fl.badT = bad ? (fl.badT || 0) + 0.25 : 0;
    if (fl.badT > 7 && f.agl < 450 && !f.reserve) this.say('throw', 'Non ne stai uscendo e sei basso: lancia l\'emergenza! Tasto J.', 10, 8, 'bad');
    if (m === 'vite' && (f.spin < 0 ? inp.bL : inp.bR) > 0.35) this.say('spin2', `Molla il freno ${brakeName(f.spin)}!`, 10, 2.5, 'bad');
    if (m === 'stallo' || m === 'vite' || m === 'emergenza' || m === 'paracadutale') return;
    if (m === 'chiusura' || m === 'cravatta') {
      const s = f.kL > f.kR ? -1 : 1;
      const open = s < 0 ? inp.bR : inp.bL;
      if (open > 0.72) this.say('overbrake', `Non frenare troppo il ${brakeName(-s)}: rischi la vite!`, 9, 3, 'bad');
      else if (this.colStart) {
        const turned = Math.abs(((f.psi - this.colStart.psi + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
        if (turned > 70 * DEG) this.say('counter', `Stai girando: contrasta di più col ${brakeName(-s)}.`, 8, 3, 'warn');
      }
      return;
    }
    if (m === 'spirale') {
      this.say('spiral', `Spirale a ${f.n.toFixed(1)} g: rilascia piano il freno interno${f.wing.dyn.spiralLock ? ', e se non esce contrasta' : ''}.`, 8, 6, 'bad');
      return;
    }
    // abbattuta: vela che passa davanti
    if (f.pitch < th0 - 15 * DEG && f.q < -0.35 && bSym < 0.2) this.say('surge', 'La vela ti passa davanti: frena!', 8, 4, 'warn');
    else if (f.pitch > th0 + 12 * DEG && bSym > 0.3) this.say('back', 'Vela dietro: alza le mani, lasciala ripartire.', 6, 7, 'warn');
    if (m === 'prestallo') { fl.preT = (fl.preT || 0) + 0.25; if (fl.preT > 0.6) this.say('prestall', 'Troppo freno: la vela rallenta, alza un po\' le mani.', 7, 6, 'warn'); }
    else fl.preT = 0;
    const turb = air.turb || 0;
    if (inp.bar > 0.3 && turb > 0.9) this.say('bar', 'Aria turbolenta: togli l\'acceleratore.', 6, 15, 'warn');
    fl.handsT = turb > 0.9 && bSym < 0.06 ? (fl.handsT || 0) + 0.25 : 0;
    if (fl.handsT > 4) this.say('active', 'Turbolenza: tieni un filo di pressione sui freni, pilotaggio attivo.', 4, 25, 'info');
    if (f.agl < 40 && Math.abs(f.phi) > 30 * DEG) this.say('low', 'Troppo basso per virare così: livella!', 8, 6, 'bad');
    // finale di atterraggio
    if (this.callouts) {
      const a = f.agl, pa = fl.prevAgl ?? a;
      fl.prevAgl = a;
      const straight = Math.abs(f.phi) < 20 * DEG && f.vz < -0.3;
      if (straight && pa > 10 && a <= 10) this.say('c10', 'Dieci metri: mani su, prendi velocità.', 6, 20, 'info');
      if (straight && pa > 3 && a <= 3) this.say('c3', 'Tre metri: frena progressivamente.', 7, 20, 'info');
      if (straight && pa > 1.3 && a <= 1.3) this.say('c1', 'A fondo!', 8, 20, 'info');
    }
  }
}
