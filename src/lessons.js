// Scuola manovre: gli "spartiti" delle manovre e degli inconvenienti.
// Ogni lezione ha un pilota (una funzione che, istante per istante, decide i comandi guardando la vela,
// come farebbe un istruttore che vola) e le sue varianti "cosa succede se...". La dimostrazione e' volata
// dal motore di volo vero: quello che si vede, e i comandi dello spartito, sono il risultato di quel volo.
import { DEG } from './util.js';
import { tabAt } from './wings.js';

const ramp = (t, t0, t1, a, b) => (t <= t0 ? a : t >= t1 ? b : a + ((b - a) * (t - t0)) / (t1 - t0));
const th0 = (f) => tabAt(f.wing.dyn, 'th', 0);
// colpo di freno simmetrico quando la vela passa davanti (abbattuta), rilasciato quando si ferma
const brakeSurge = (f, k = 0.4) => (f.pitch < th0(f) - 7 * DEG && f.q < -0.12 ? k : 0);
const m = (z) => Math.round(z);

export const GROUPS = [
  { id: 'manovre', label: 'Manovre' },
  { id: 'inconvenienti', label: 'Inconvenienti' },
];

// I canali dello spartito (nell'ordine in cui compaiono)
export const CHANNELS = [
  { id: 'bL', label: 'freno sx', kind: 'brake' },
  { id: 'bR', label: 'freno dx', kind: 'brake' },
  { id: 'ws', label: 'peso', kind: 'center' },
  { id: 'bar', label: 'acceleratore', kind: 'bar' },
  { id: 'aL', label: 'A sx', kind: 'riser' },
  { id: 'aR', label: 'A dx', kind: 'riser' },
  { id: 'bB', label: 'B', kind: 'riser' },
  { id: 'ears', label: 'orecchie', kind: 'toggle' },
];

export const LESSONS = [
  // ------------------------------------------------------------------ spirale picchiata
  {
    id: 'spirale', group: 'manovre', title: 'Spirale picchiata', wing: 'ena', dur: 44, view: 'dietro',
    short: 'Ingresso progressivo, tenuta col freno esterno, uscita in due giri e risalita.',
    keys: ['bL', 'bR', 'ws'],
    mute: ['spiral', 'surge', 'back', 'stallExit'],
    variants: [
      { id: 'colpo', title: 'rilasci di colpo', opt: { abrupt: true } },
      { id: 'esterno', title: 'tieni più freno esterno', opt: { outer: 0.22 } },
      { id: 'enc', title: 'con una EN-C', wing: 'enc', opt: { enc: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.08, bR: 0.08, ws: 0 };
      const hold = 0.7, outer = o.outer ?? 0.12;
      if (t < 3) {
        S.phase('preparazione');
        S.say('p0', 'Spirale picchiata. Prima di entrare guarda sotto e intorno: perderai centinaia di metri in pochi secondi.', 'Guarda sotto, poi entra.');
      } else if (t < 7) {
        S.phase('ingresso');
        S.say('p1', 'Peso a destra e freno destro progressivo: entra in una virata stretta.', 'Peso a destra, freno destro progressivo.');
        c.ws = ramp(t, 3, 4.5, 0, 1); c.bR = ramp(t, 3, 7, 0.15, 0.45);
      } else if (t < 10) {
        S.phase('ingaggio');
        S.say('p2', 'Continua a tirare: la vela accelera, il muso va giù e il pilota viene spinto fuori. Ecco l\'ingaggio.', 'Tira ancora: la vela ingaggia.');
        c.ws = 1; c.bR = ramp(t, 7, 10, 0.45, hold); c.bL = ramp(t, 7, 10, 0.08, outer);
      } else if (t < 20) {
        S.phase('tenuta');
        c.ws = 1; c.bR = hold; c.bL = outer;
        if (o.enc) S.say('p3c', 'Con la EN-C la spirale è più rapida e più ripida.', 'Tieni.');
        else if (o.outer) { if (t > 14) S.say('p3o', () => `Con più freno esterno la spirale resta dolce: ${Math.round(-f.vz)} metri al secondo invece di quindici. Il freno esterno è il regolatore.`, 'Più esterno: meno spirale.'); }
        else S.say('p3', 'Spirale piena. Il freno esterno è il regolatore: un filo di esterno tiene la vela gonfia e ti permette di dosare la discesa.', 'Tieni, un filo di esterno.');
        if (t > 15 && !o.outer) S.say('p3b', () => `Stai scendendo a ${Math.round(-f.vz)} metri al secondo con ${f.n.toFixed(1)} g: è il modo più rapido per perdere quota.`, '');
      } else if (o.enc && t < 30 && !S.v.flat) {
        S.phase(t < 25 ? 'mani su' : 'contrasta');
        if (t < 25) {
          S.say('p4c', 'Ora alzo le mani del tutto... ma la EN-C resta in spirale da sola: è la spirale stabile.', 'Mani su: resta in spirale.');
          c.bR = ramp(t, 20, 21, hold, 0.08); c.bL = ramp(t, 20, 21, outer, 0.08); c.ws = ramp(t, 20, 21.5, 1, 0);
        } else {
          S.say('p5c', 'Per uscire devi contrastare: peso fuori e freno esterno, progressivo, finché la vela si raddrizza.', 'Contrasta: freno esterno.');
          c.ws = -0.6; c.bR = 0.08; c.bL = ramp(t, 25, 27, 0.08, 0.45);
          if (Math.abs(f.phi) < 30 * DEG) S.v.flat = true;
        }
      } else {
        const v = S.v;
        v.gmax = Math.max(v.gmax || 0, f.n);
        const exitEnd = o.abrupt ? 20.5 : 28;
        if (!o.enc && t < exitEnd) {
          if (o.abrupt) { c.bR = ramp(t, 20, 20.5, hold, 0.08); c.bL = 0.08; c.ws = ramp(t, 20, 20.5, 1, 0); }
          else { c.bR = ramp(t, 20, 28, hold, 0.08); c.bL = ramp(t, 20, 28, outer, 0.08); c.ws = ramp(t, 20, 26, 1, 0); }
        } else c.bL = c.bR = 0.08 + (o.abrupt ? 0 : brakeSurge(f));
        // fasi decise dalla vela: risalita, abbattuta, volo dritto
        if (!v.rise && f.vz > 0.8) v.rise = t;
        if (v.rise && !v.surge && f.pitch < th0(f) - 2 * DEG && f.q < 0) v.surge = t;
        if (v.surge && !v.level && t > v.surge + 3.5) v.level = t;
        if (!v.rise && t > 31) v.level = v.level || t;
        S.phase(v.level ? 'volo dritto' : v.surge ? 'abbattuta' : v.rise ? 'risalita' : 'uscita');
        if (!v.rise) {
          if (o.abrupt) S.say('p4a', 'Rilascio tutto di colpo...', 'Rilascia.');
          else if (!o.enc) S.say('p4', 'Uscita: rilascia piano il freno interno e il peso, in un giro o due. Mai di colpo.', 'Rilascia piano, in due giri.');
        } else if (!v.surge) {
          if (o.abrupt) S.say('p5a', () => `Tutta l'energia della spirale diventa risalita, dopo un picco di ${v.gmax.toFixed(1)} g: la vela resta indietro, poi ti passa davanti con forza.`, '');
          else S.say('p5', 'La vela risale e resta indietro: è l\'energia della spirale. Aspetta; quando ti passa davanti, fermala con i freni.', 'Aspetta, poi frena l\'abbattuta.');
        } else if (!v.level) S.say('p5b', o.abrupt ? 'Abbattuta non frenata.' : 'Ora: un colpo di freni per fermare l\'abbattuta.', 'Frena l\'abbattuta.');
        else S.say('p6', () => `Fatto: ${m(S.z0 - f.z)} metri persi in ${Math.round(t - 3)} secondi.`, '');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.maxSink > 8, text: r.maxSink > 8 ? `Spirale ingaggiata: ${r.maxSink.toFixed(0)} m/s di discesa` : 'La spirale non è ingaggiata: più freno interno e peso dentro' },
        { ok: r.maxG < 3.6, text: r.maxG < 3.6 ? `Carico sopportabile: ${r.maxG.toFixed(1)} g al massimo` : `${r.maxG.toFixed(1)} g: hai stretto o rilasciato troppo di colpo` },
        { ok: !r.bad.length, text: r.bad.length ? `Inconvenienti: ${r.bad.join(', ')}` : 'Nessuna chiusura né abbattuta pericolosa' },
      ];
    },
  },

  // ------------------------------------------------------------------ wingover
  {
    id: 'wingover', group: 'manovre', title: 'Wingover', wing: 'ena', dur: 34, view: 'dietro',
    short: 'Virate alterne a ritmo di pendolo, freno esterno in cima, fino a 80° e oltre.',
    keys: ['bL', 'bR', 'ws'],
    mute: ['spiral', 'surge', 'back', 'low'],
    variants: [
      { id: 'presto', title: 'inverti troppo presto', opt: { early: true } },
      { id: 'esterno', title: 'in cima non freni l\'esterno', opt: { noOuter: true } },
      { id: 'enc', title: 'con una EN-C, oltre i 90°', wing: 'enc', opt: { enc: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.08, bR: 0.08, ws: 0 };
      const v = S.v;
      if (v.k === undefined) { v.k = 0; v.side = 1; v.lastP = 0; v.peak = 0; v.peaks = []; }
      const N = o.enc ? 9 : 9;
      const B = o.enc ? [0.32, 0.4, 0.46, 0.5, 0.53, 0.55, 0.55, 0.55] : o.noOuter ? [0.4, 0.5, 0.6, 0.68, 0.72, 0.72, 0.72] : [0.4, 0.5, 0.6, 0.66, 0.7, 0.7, 0.7, 0.7, 0.7];
      if (t < 3) {
        S.phase('preparazione');
        S.say('w0', 'Wingover: virate alterne sempre più ampie, a ritmo del pendolo. Come spingere un\'altalena.', 'Virate alterne, a ritmo.');
        return c;
      }
      if (v.k >= N) {
        S.phase('uscita');
        S.say('w9', 'Per uscire smetti di spingere: quando la vela torna in basso, un po\' di freno su entrambi i lati e il pendolo si spegne.', 'Smetti di spingere, frena un po\'.');
        const ap0 = Math.abs(f.phi);
        c.bL = c.bR = ap0 > 15 * DEG ? 0.3 : 0.12 + brakeSurge(f, 0.3);
        // ancora in alto: l'esterno resta frenato finche' il pendolo non ridiscende
        if (ap0 > 55 * DEG && !o.noOuter) { if (f.phi > 0) { c.bL = 0.45; c.bR = 0.12; } else { c.bR = 0.45; c.bL = 0.12; } }
        v.mb = Math.max(v.mb || 0, Math.abs(f.phi) / DEG);
        if (t > v.tExit + 7) S.say('w10', () => (o.early ? `Senza ritmo l'energia non entra: al massimo ${Math.round(v.mb)} gradi, contro i novanta del ritmo giusto.` : `Inclinazione massima ${Math.round(v.mb)} gradi.`), '');
        return c;
      }
      const ap = Math.abs(f.phi);
      v.mb = Math.max(v.mb || 0, ap / DEG);
      // inversione: in cima, quando il pendolo si ferma (o troppo presto nella variante)
      const top = Math.sign(f.p) !== Math.sign(v.lastP) && Math.sign(f.phi) === v.side && ap > 12 * DEG;
      const early = o.early && Math.sign(f.phi) === v.side && ap > Math.max(20 * DEG, 0.55 * v.peak) && Math.abs(f.p) > 0.4;
      v.peak = Math.max(v.peak, Math.sign(f.phi) === v.side ? ap : 0);
      if (v.k === 0 || top || early) {
        if (v.k > 0) v.peaks.push(v.peak / DEG);
        v.peak = 0;
        v.side = v.k === 0 ? 1 : -v.side;
        v.k++;
        if (v.k >= N) { v.tExit = t; return c; }
      }
      v.lastP = f.p;
      const inner = B[Math.min(v.k - 1, B.length - 1)];
      // freno esterno quando la vela sale verso la cima dell'oscillazione
      const outerB = !o.noOuter && Math.sign(f.phi) === v.side && ap > 58 * DEG ? (o.enc ? 0.45 : 0.35) : 0.05;
      if (v.side > 0) { c.bR = inner; c.bL = outerB; c.ws = 1; } else { c.bL = inner; c.bR = outerB; c.ws = -1; }
      if (v.k <= 2) {
        S.phase('primi pendoli');
        S.say('w1', 'Prima virata a destra, poi a sinistra: piccole, per sentire il pendolo.', 'Destra, poi sinistra.');
      } else if (v.k <= 4) {
        S.phase('costruisci');
        if (o.early) S.say('w2e', 'Qui inverto prima che il pendolo arrivi in cima: spingo contro l\'oscillazione.', '');
        else S.say('w2', 'Inverti sempre in cima, quando il pendolo si ferma. Ogni spinta aggiunge energia: l\'inclinazione cresce.', 'Inverti in cima.');
      } else {
        S.phase('wingover pieno');
        if (o.noOuter) S.say('w3n', 'Ora in cima non freno l\'esterno...', '');
        else if (o.early) S.say('w3e', 'Spingo forte, ma sempre nel momento sbagliato.', '');
        else if (o.enc) S.say('w3c', 'Con la EN-C, più reattiva, si va oltre i novanta gradi: il pilota sale sopra la vela. Qui la precisione del freno esterno è tutto.', 'Esterno in cima.');
        else S.say('w3', 'Oltre i settanta gradi, in cima l\'ala esterna si scarica: un po\' di freno esterno la tiene in pressione.', 'Frena l\'esterno in cima.');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.maxBank > 60, text: r.maxBank > 60 ? `Inclinazione massima ${r.maxBank.toFixed(0)}°` : `Solo ${r.maxBank.toFixed(0)}°: inverti in cima, a ritmo` },
        { ok: !r.bad.length, text: r.bad.length ? `Inconvenienti: ${r.bad.join(', ')}` : 'Ala esterna sempre in pressione' },
      ];
    },
  },

  // ------------------------------------------------------------------ orecchie
  {
    id: 'orecchie', group: 'manovre', title: 'Orecchie', wing: 'ena', dur: 32, view: 'dietro',
    short: 'Punte chiuse per scendere: con l\'acceleratore, dirigere col peso, uscire.',
    keys: ['ears', 'bar', 'ws'],
    mute: ['ears', 'surge'],
    variants: [
      { id: 'freni', title: 'freni con le orecchie dentro', opt: { brakes: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05, ws: 0, bar: 0, ears: false };
      if (t < 3) {
        S.phase('preparazione');
        S.say('e0', 'Orecchie: servono a scendere senza perdere la vela. Le bretelle A esterne si tirano giù, le punte si chiudono.', 'Prendi le A esterne.');
      } else if (t < 10) {
        S.phase('orecchie dentro'); c.ears = true;
        S.say('e1', 'Orecchie dentro. Scendi di più, la vela vola ancora ma più lenta: la si dirige solo col peso.', 'Orecchie dentro.');
      } else if (t < 16 && !o.brakes) {
        S.phase('acceleratore'); c.ears = true; c.bar = ramp(t, 10, 11, 0, 0.7);
        S.say('e2', 'Aggiungi l\'acceleratore: la vela riprende velocità, scendi ancora di più e sei lontano dallo stallo.', 'Acceleratore.');
      } else if (t < 16 && o.brakes) {
        S.phase(f.sep ? 'stallo' : 'freni'); c.ears = true; c.bL = c.bR = ramp(t, 10, 12.5, 0.05, 0.55);
        S.say('e2b', 'Ora freno con le orecchie dentro: la vela, già lenta e più piccola, si avvicina allo stallo.', '');
        if (f.sep) S.say('e2c', 'Stallo: con le orecchie dentro la vela stalla molto prima. Non si frena mai con le orecchie: mani su.', '');
      } else if (t < 22) {
        S.phase('direzione'); c.ears = true; c.bar = o.brakes ? 0 : 0.7; c.ws = t < 19 ? ramp(t, 16, 17, 0, 1) : ramp(t, 19, 20, 1, -1);
        S.say('e3', 'Per girare sposta il peso: prima a destra, poi a sinistra. Niente freni.', 'Dirigi col peso.');
      } else if (t < 27) {
        S.phase('uscita'); c.bar = ramp(t, 22, 22.6, 0.7, 0); c.ears = t < 23.5;
        S.say('e4', 'Per uscire: prima togli l\'acceleratore, poi lascia le orecchie. Si riaprono da sole; se restano chiuse, un colpo di freno.', 'Via l\'acceleratore, poi lascia le orecchie.');
      } else {
        S.phase('volo dritto');
        S.say('e5', () => `Con le orecchie hai perso ${m(S.z0 - f.z)} metri restando sempre in volo.`, '');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.earsT > 8, text: r.earsT > 8 ? `Orecchie dentro per ${r.earsT.toFixed(0)} s` : 'Tieni le orecchie dentro più a lungo' },
        { ok: !r.bad.length, text: r.bad.length ? `Inconvenienti: ${r.bad.join(', ')}` : 'Nessuno stallo: bene' },
      ];
    },
  },

  // ------------------------------------------------------------------ stallo in B
  {
    id: 'stalloB', group: 'manovre', title: 'Stallo in B', wing: 'ena', dur: 30, view: 'lato',
    short: 'Bretelle B giù insieme: discesa verticale a 8 m/s, rilascio deciso.',
    keys: ['bB', 'bL', 'bR'],
    mute: ['bstall', 'bstallExit', 'surge', 'stallExit'],
    variants: [
      { id: 'lento', title: 'rilasci le B piano', opt: { slow: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05, ws: 0, bB: 0, bar: 0 };
      const rel = o.slow ? 2.6 : 0.4;
      if (t < 3) {
        S.phase('preparazione');
        S.say('b0', 'Stallo in B. Prendi le bretelle B sotto i maillon, con i freni in mano.', 'Prendi le B.');
      } else if (t < 5.5) {
        S.phase('ingresso'); c.bB = ramp(t, 3, 4.3, 0, 1);
        S.say('b1', 'Tirale giù insieme, decise, fino al petto. Il profilo si spezza: la vela va un po\' indietro e si ferma.', 'Giù insieme, decise.');
      } else if (t < 14) {
        S.phase('tenuta'); c.bB = 1;
        S.say('b2', 'Tieni le B ferme e simmetriche. La vela è sopra la testa, scendi quasi dritto a otto metri al secondo.', 'Tieni ferme e simmetriche.');
      } else if (t < 14 + rel + 0.2) {
        S.phase('rilascio'); c.bB = ramp(t, 14, 14 + rel, 1, 0);
        if (o.slow) S.say('b3s', 'Ora le rilascio piano, esitando...', '');
        else S.say('b3', 'Per uscire rilasciale insieme, in un colpo solo, senza esitare.', 'Rilascia insieme, deciso.');
      } else if (f.deepLock || f.sep) {
        S.phase('paracadutale');
        S.say('b4s', 'La vela è aperta ma non riparte: stallo paracadutale. Niente fruscio, si scende dritti a cinque metri al secondo.', '');
        if (t > 22) { c.bar = 1; S.say('b5s', 'Spingi l\'acceleratore: la vela riprende velocità e riparte.', ''); }
      } else {
        S.v.tr = S.v.tr ?? t;
        S.phase(t < S.v.tr + 6 ? 'ripartenza' : 'volo dritto');
        c.bL = c.bR = 0.05 + brakeSurge(f);
        S.say('b4', 'La vela riparte con una piccola abbattuta: un colpo di freno e via.', 'Frena l\'abbattuta.');
        if (t > S.v.tr + 6) S.say('b5', () => `Stallo in B: ${m(S.z0 - f.z)} metri persi.`, '');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.bstT > 5, text: r.bstT > 5 ? `Stallo in B tenuto ${r.bstT.toFixed(0)} s` : 'Tieni le B giù più a lungo, ferme' },
        { ok: !r.ev.includes('paracadutale'), text: r.ev.includes('paracadutale') ? 'Rilascio troppo lento: stallo paracadutale' : 'Rilascio deciso, la vela è ripartita' },
      ];
    },
  },

  // ------------------------------------------------------------------ chiusura asimmetrica
  {
    id: 'chiusura', group: 'inconvenienti', title: 'Chiusura asimmetrica', wing: 'ena', dur: 22, view: 'dietro',
    short: 'Metà ala chiusa con la A: tieni la direzione con peso e freno dosato.',
    keys: ['aL', 'bR', 'ws', 'bL'],
    mute: ['collapse', 'reopen', 'counter', 'overbrake'],
    variants: [
      { id: 'niente', title: 'non reagisci', opt: { none: true } },
      { id: 'troppo', title: 'freni troppo il lato aperto', opt: { over: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05, ws: 0, aL: 0 };
      if (t < 3) {
        S.phase('preparazione');
        S.say('c0', 'Chiusura asimmetrica. In un corso SIV la si provoca tirando giù di colpo la bretella A: qui la sinistra.', 'Prendi la A sinistra.');
      } else if (t < 5.6) {
        S.phase('chiusura'); c.aL = 0.6;
        S.say('c1', 'Metà ala si chiude: la vela gira verso il lato chiuso e si inclina.', '');
      }
      if (t >= 3.15 && t < 12) {
        if (!o.none && (f.kL > 0.05 || t < 6)) {
          S.phase(t < 5.6 ? 'chiusura' : 'riapertura');
          c.ws = 0.9; c.bR = o.over ? ramp(t, 3.2, 3.8, 0.05, 0.85) : 0.4;
          if (o.over) S.say('c2o', 'Ora freno a fondo il lato aperto...', '');
          else S.say('c2', 'Tieni la direzione: peso a destra e freno destro dosato, quanto basta per non girare. Non a fondo.', 'Peso a destra, freno destro dosato.');
          if (t > 5.8 && !o.over) {
            S.say('c3', 'Lascia la A. Una pompata lunga sul lato chiuso aiuta la riapertura.', 'Pompa a sinistra.');
            c.bL = t > 6 && t < 7 ? ramp(t, 6, 6.5, 0.05, 0.6) : 0.05;
            if (t > 6.5) c.bL = ramp(t, 6.5, 7, 0.6, 0.05);
          }
        } else if (o.none && t > 5.6) S.phase('riapertura');
        else if (!o.none) S.phase('volo dritto');
        if (o.none) S.say('c2n', 'Senza reazione la vela gira forte verso il lato chiuso.', '');
        if (f.spin) S.say('c4o', 'Il lato aperto è andato in vite: con mezza ala chiusa il freno dell\'altro lato va dosato.', '');
      } else if (t >= 12) {
        S.phase('volo dritto');
        S.say('c5', () => `Rotta cambiata al massimo di ${Math.round(S.maxTurn() / DEG)} gradi.`, '');
      }
      if (f.spin) { c.bR = 0.05; c.bL = 0.05; }
      return c;
    },
    goal(r) {
      return [
        { ok: r.maxTurn < 70, text: r.maxTurn < 70 ? `Direzione tenuta: rotta cambiata di ${r.maxTurn.toFixed(0)}°` : `Rotta cambiata di ${r.maxTurn.toFixed(0)}°: contrasta prima con peso e freno` },
        { ok: !r.ev.includes('vite'), text: r.ev.includes('vite') ? 'Vite: troppo freno sul lato aperto' : 'Nessuna vite' },
      ];
    },
  },

  // ------------------------------------------------------------------ frontale
  {
    id: 'frontale', group: 'inconvenienti', title: 'Frontale', wing: 'ena', dur: 20, view: 'lato',
    short: 'Bordo d\'entrata chiuso: mani alte, un colpo simmetrico, abbattuta frenata.',
    keys: ['aL', 'aR', 'bL', 'bR'],
    mute: ['frontal', 'reopen', 'surge', 'stall', 'stallExit'],
    variants: [
      { id: 'freni', title: 'freni a fondo durante la frontale', opt: { brakes: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05, aL: 0, aR: 0 };
      if (t < 3) {
        S.phase('preparazione');
        S.say('f0', 'Frontale. La si provoca tirando giù insieme le due bretelle A.', 'Prendi le due A.');
      } else if (t < 4.4) {
        S.phase('frontale'); c.aL = c.aR = 0.8;
        S.say('f1', 'Il bordo d\'entrata si chiude, la vela perde portanza e cade indietro; tu vai avanti.', '');
      } else if (f.kF > 0.05 || t < 5) {
        S.phase('riapertura');
        if (o.brakes) { c.bL = c.bR = ramp(t, 4.4, 5, 0.05, 0.95); S.say('f2b', 'Ora freno a fondo, per "aiutarla"...', ''); }
        else { c.bL = c.bR = 0.3; S.say('f2', 'Lascia le A, mani quasi alte: un colpo simmetrico e leggero di freno aiuta la riapertura.', 'Lascia le A, colpo leggero.'); }
      } else if (o.brakes && t < 10) {
        S.phase(f.sep ? 'stallo' : 'riapertura');
        c.bL = c.bR = t < 8 ? 0.95 : ramp(t, 8, 9, 0.95, 0.05);
        if (f.sep) S.say('f3b', 'Vela riaperta ma ferma: frenandola a fondo l\'hai mandata in stallo. Ora devo alzare le mani e gestire l\'abbattuta.', '');
      } else {
        S.phase(t < 12 ? 'abbattuta' : 'volo dritto');
        c.bL = c.bR = 0.05 + brakeSurge(f);
        S.say('f3', 'Riaperta: la vela torna sopra e ti passa davanti. Frena l\'abbattuta, poi mani su.', 'Frena l\'abbattuta.');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: !r.ev.includes('stallo'), text: r.ev.includes('stallo') ? 'Stallo: troppo freno durante la frontale' : 'Riaperta senza stallo' },
        { ok: r.minPitch > -32, text: r.minPitch > -32 ? 'Abbattuta contenuta' : `Abbattuta di ${(-r.minPitch).toFixed(0)}°: frenala` },
      ];
    },
  },

  // ------------------------------------------------------------------ stallo
  {
    id: 'stallo', group: 'inconvenienti', title: 'Stallo', wing: 'ena', dur: 26, view: 'lato',
    short: 'Freni a fondo, stallo tenuto, uscita lenta e simmetrica, abbattuta frenata.',
    keys: ['bL', 'bR'],
    mute: ['stall', 'stallExit', 'prestall', 'surge', 'back', 'frontal'],
    variants: [
      { id: 'colpo', title: 'alzi le mani di colpo', opt: { abrupt: true } },
      { id: 'asimm', title: 'rilasci un lato prima', opt: { asym: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05 };
      const v = S.v;
      if (t < 3) {
        S.phase('preparazione');
        S.say('s0', 'Stallo completo. Avvolgi i freni una volta, e preparati a tenerli giù a lungo.', 'Avvolgi i freni.');
        return c;
      }
      if (v.tStall === undefined && !f.sep) {
        S.phase('frenata'); c.bL = c.bR = ramp(t, 3, 7.5, 0.1, 1);
        S.say('s1', 'Freni giù progressivi, fino ai fianchi e oltre. La vela rallenta, il fruscio si spegne...', 'Freni giù, progressivi.');
        return c;
      }
      if (v.tStall === undefined) v.tStall = t;
      const ts = t - v.tStall;
      if (ts < 5) {
        S.phase('stallo'); c.bL = c.bR = 1;
        S.say('s2', 'Stallo: la vela va indietro di colpo. Tieni i freni giù a fondo, mani bloccate, e aspetta che si stabilizzi sopra di te.', 'Tieni giù, fermo.');
      } else if (ts < (o.abrupt ? 5.3 : 7)) {
        S.phase('uscita');
        if (o.abrupt) { c.bL = c.bR = 0.05; S.say('s3a', 'Alzo le mani di colpo...', ''); }
        else if (o.asym) { c.bL = ramp(ts, 5, 5.6, 1, 0.05); c.bR = ramp(ts, 5, 7, 1, 0.05); S.say('s3s', 'Rilascio prima il sinistro, il destro resta giù...', ''); }
        else {
          c.bL = c.bR = ts < 6 ? ramp(ts, 5, 6, 1, 0.5) : ramp(ts, 6, 7, 0.5, 0.05);
          S.say('s3', 'Per uscire alza le mani insieme e lentamente: fino a metà, poi del tutto.', 'Su insieme, lentamente.');
        }
      } else {
        S.phase(ts < 12 ? 'abbattuta' : 'volo dritto');
        if (o.asym && ts < 9) c.bR = 0.05;
        c.bL = c.bR = 0.05 + (o.abrupt ? 0 : brakeSurge(f, 0.45));
        if (o.abrupt) S.say('s4a', 'La vela riparte e ti passa davanti con forza: senza frenare l\'abbattuta il bordo d\'entrata può chiudersi.', '');
        else if (o.asym) S.say('s4s', 'Rilasciando asimmetrico una metà riparte prima dell\'altra: la vela gira e può entrare in vite.', '');
        else S.say('s4', 'La vela riparte e ti passa davanti: un colpo deciso di freni per fermarla, poi rilascia.', 'Frena l\'abbattuta.');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.stallT > 2.5, text: r.stallT > 2.5 ? `Stallo tenuto ${r.stallT.toFixed(0)} s` : 'Tieni lo stallo finché la vela è sopra di te' },
        { ok: !r.bad.length, text: r.bad.length ? `Inconvenienti: ${r.bad.join(', ')}` : 'Uscita pulita' },
        { ok: r.minPitch > -35, text: r.minPitch > -35 ? 'Abbattuta frenata' : `Abbattuta di ${(-r.minPitch).toFixed(0)}°: frenala` },
      ];
    },
  },

  // ------------------------------------------------------------------ stallo paracadutale
  {
    id: 'paracadutale', group: 'inconvenienti', title: 'Stallo paracadutale', wing: 'ena', dur: 30, view: 'lato',
    short: 'Vela aperta ma ferma: riconoscerlo e uscire con l\'acceleratore.',
    keys: ['bB', 'bar', 'bL', 'bR'],
    mute: ['bstall', 'deep', 'stallExit', 'surge'],
    variants: [
      { id: 'freni', title: 'tiri i freni per aiutarla', opt: { brakes: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05, bB: 0, bar: 0 };
      if (t < 3) {
        S.phase('preparazione');
        S.say('d0', 'Stallo paracadutale: la vela è aperta ma senza velocità. Succede con vele vecchie o bagnate, o rilasciando piano uno stallo in B. Qui lo provoco così.', '');
      } else if (t < 12) {
        S.phase('stallo in B'); c.bB = t < 9 ? ramp(t, 3, 4.3, 0, 1) : ramp(t, 9, 11.6, 1, 0);
        if (t > 9) S.say('d1', 'Rilascio le B lentamente...', '');
      } else if (t < 18) {
        S.phase('paracadutale');
        S.say('d2', 'Eccolo: la vela sopra la testa, gonfia, ma niente fruscio e niente velocità. Il vario segna cinque metri al secondo in giù.', 'Riconoscilo: niente fruscio.');
        if (o.brakes && t > 14) { c.bL = c.bR = 0.5; S.say('d3b', 'Se freni per "aiutarla" non fai che tenerla ferma: è ancora più stallata.', ''); }
      } else if (f.sep) {
        S.phase('uscita'); c.bar = 1;
        if (o.brakes && t < 22) {
          c.bL = c.bR = 0.5;
          S.say('d4b', 'Spingo l\'acceleratore ma tengo i freni: la vela resta ferma. Con i freni tirati l\'acceleratore non serve.', '');
        } else S.say('d4', 'Mani alte e spingi l\'acceleratore: la vela riprende velocità e riparte. In alternativa, spingi in avanti le A.', 'Mani su, acceleratore.');
      } else {
        S.phase(t < 24 ? 'abbattuta' : 'volo dritto');
        c.bL = c.bR = 0.05 + brakeSurge(f);
        S.say('d5', 'Ripartita: frena l\'abbattuta. E se ti succede sotto i cento metri, non fare niente: resta in posizione di atterraggio.', 'Frena l\'abbattuta.');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.ev.includes('paracadutale'), text: r.ev.includes('paracadutale') ? 'Stallo paracadutale riconosciuto' : 'Non sei entrato in paracadutale: rilascia le B più piano' },
        { ok: r.endOk, text: r.endOk ? 'Ne sei uscito con l\'acceleratore' : 'Sei rimasto in stallo: spingi l\'acceleratore a mani alte' },
      ];
    },
  },

  // ------------------------------------------------------------------ vite negativa
  {
    id: 'vite', group: 'inconvenienti', title: 'Vite negativa', wing: 'ena', dur: 22, view: 'dietro',
    short: 'Un freno solo, lento e a fondo: la vela ruota all\'indietro. Mani su subito.',
    keys: ['bL', 'bR'],
    mute: ['spin', 'spin2', 'spinExit', 'surge', 'prestall'],
    variants: [
      { id: 'tieni', title: 'tieni giù il freno', opt: { hold: true } },
      { id: 'due', title: 'tiri anche l\'altro freno', opt: { both: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05 };
      const v = S.v;
      if (t < 3) {
        S.phase('preparazione');
        S.say('v0', 'Vite negativa. Nasce a velocità bassa, quando un freno solo viene tirato troppo e troppo in fretta.', '');
        return c;
      }
      if (v.tSpin === undefined && !f.spin) {
        S.phase('rallenta'); c.bL = c.bR = ramp(t, 3, 5, 0.05, 0.45);
        if (t > 5.5) c.bR = ramp(t, 5.5, 6, 0.45, 1);
        S.say('v1', 'Rallento con tutti e due i freni, poi tiro di colpo il destro a fondo.', '');
        return c;
      }
      if (v.tSpin === undefined) v.tSpin = t;
      const ts = t - v.tSpin;
      const hold = o.hold ? 3.5 : o.both ? 1.2 : 0.6;
      if (ts < hold) {
        S.phase('vite'); c.bL = o.both && ts > 0.6 ? 1 : 0.45; c.bR = 1;
        S.say('v2', 'Vite: l\'ala destra va indietro e la vela ruota su se stessa, il pilota resta sotto.', '');
        if (o.hold && ts > 1.5) S.say('v2h', 'Tenendo il freno la vela continua a girare: ogni giro decine di metri.', '');
        if (o.both && ts > 0.6) S.say('v2b', 'Tirando anche l\'altro freno la vite diventa uno stallo completo.', '');
      } else if (f.spin || f.sep || ts < hold + 1.2) {
        S.phase('uscita');
        c.bL = c.bR = f.sep && ts < hold + 3 ? 1 : 0.05;
        if (f.sep && ts > hold + 3) c.bL = c.bR = ramp(ts, hold + 3, hold + 5, 1, 0.05);
        S.say('v3', 'Rilascia subito: mani su. La vela smette di girare e riparte in avanti.', 'Mani su, subito.');
      } else {
        S.phase(ts < hold + 6 ? 'abbattuta' : 'volo dritto');
        c.bL = c.bR = 0.05 + brakeSurge(f);
        S.say('v4', 'Ora frena l\'abbattuta, poi riprendi la rotta.', 'Frena l\'abbattuta.');
      }
      return c;
    },
    goal(r) {
      return [
        { ok: r.spinT < 1.8, text: r.spinT < 1.8 ? `Vite fermata in ${r.spinT.toFixed(1)} s` : `${r.spinT.toFixed(1)} s in vite: mani su subito` },
        { ok: r.minPitch > -40, text: r.minPitch > -40 ? 'Abbattuta controllata' : 'Abbattuta forte: frenala' },
      ];
    },
  },

  // ------------------------------------------------------------------ cravatta
  {
    id: 'cravatta', group: 'inconvenienti', title: 'Cravatta', wing: 'enc', dur: 24, view: 'dietro',
    short: 'Punta incastrata nei cordini (EN-C): direzione, pompate lunghe, e se gira, emergenza.',
    keys: ['aL', 'bL', 'bR', 'ws'],
    mute: ['collapse', 'cravOpen', 'reopen', 'counter', 'overbrake'],
    trialInput: { crav: true },
    variants: [
      { id: 'niente', title: 'non pompi', opt: { noPump: true } },
    ],
    pilot(f, t, S, o) {
      const c = { bL: 0.05, bR: 0.05, ws: 0, aL: 0, crav: true };
      if (t < 3) {
        S.phase('preparazione');
        S.say('k0', 'Cravatta: dopo una grande chiusura la punta resta incastrata nei cordini. Capita di più sulle vele sportive come questa EN-C.', '');
        return c;
      }
      if (t < 4.2) { c.aL = 0.75; S.phase('chiusura'); }
      if (f.cravL || f.kL > 0.05) {
        if (t > 3.15) {
          S.phase(f.cravL ? 'cravatta' : 'riapertura');
          c.ws = 1; c.bR = 0.32;
          S.say('k1', 'La punta è nei cordini: la vela gira verso sinistra. Peso a destra e freno destro, deciso ma senza esagerare: rischi la vite.', 'Peso a destra, freno destro.');
        }
        if (t > 5.5 && f.cravL && !o.noPump) {
          const ph = (t - 5.5) % 1.5;
          c.bL = ph < 0.6 ? ramp(ph, 0, 0.5, 0.05, 0.95) : ramp(ph, 0.6, 1.0, 0.95, 0.05);
          S.say('k2', 'Pompa il freno sinistro: lungo, a fondo, e rilascia del tutto. Più volte.', 'Pompa a sinistra, lungo.');
        }
        if (o.noPump && t > 9) S.say('k2n', 'Senza pompare la cravatta resta: la vela continua a girare. Se non si libera e sei basso, emergenza.', '');
      } else if (t > 4.5) {
        S.phase('volo dritto');
        c.bL = c.bR = 0.05 + brakeSurge(f);
        S.say('k3', 'Liberata. Riprendi la rotta con dolcezza. Se non si fosse liberata: tira il cordino dello stabilo, e se gira e sei basso, emergenza.', 'Liberata.');
      }
      if (f.spin) { c.bR = 0.05; }
      return c;
    },
    goal(r) {
      return [
        { ok: r.ev.includes('cravatta liberata'), text: r.ev.includes('cravatta liberata') ? 'Cravatta liberata pompando' : 'Cravatta non liberata: pompe lunghe e a fondo' },
        { ok: !r.ev.includes('vite'), text: r.ev.includes('vite') ? 'Vite: troppo freno sul lato aperto' : 'Nessuna vite' },
      ];
    },
  },
];

export const lessonById = (id) => LESSONS.find((l) => l.id === id);
