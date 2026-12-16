// Voce dell'istruttore: sceglie la voce italiana piu' naturale disponibile nel browser (le voci "Natural",
// "Online" e quelle di Google sono neurali; quelle locali "compatte" suonano robotiche) e parla a frasi
// brevi, con le pause al posto giusto. La voce scelta dal pilota viene ricordata.
const KEY = 'termiche.voice';
const has = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function score(v) {
  const n = v.name.toLowerCase();
  let s = 0;
  if (/natural|neural|online/.test(n)) s += 100;
  if (/google/.test(n)) s += 80;
  if (/premium|enhanced|avanzat|siri/.test(n)) s += 70;
  if (/alice|federica|emma|paola|luca|isabella|elsa|diego|giuseppe|benigno|calogero|cataldo|fabiola|fiamma|gianni|imelda|irma|lisandro|palmira|pierina|rinaldo/.test(n)) s += 20;
  if (/compact|espeak|eloquence/.test(n)) s -= 60;
  if (!v.localService) s += 10;
  return s;
}

export const Voice = {
  list: [],
  chosen: null,
  ready: false,
  listeners: [],

  init() {
    if (!has()) return;
    const load = () => {
      const all = speechSynthesis.getVoices();
      this.list = all.filter((v) => /^it/i.test(v.lang)).sort((a, b) => score(b) - score(a));
      let pref = null;
      try { pref = localStorage.getItem(KEY); } catch { /* niente */ }
      this.chosen = this.list.find((v) => v.voiceURI === pref) || this.list[0] || null;
      this.ready = true;
      this.listeners.forEach((f) => f(this.list));
    };
    load();
    speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', load) : (speechSynthesis.onvoiceschanged = load);
  },

  onList(f) { this.listeners.push(f); if (this.ready) f(this.list); },

  choose(uri) {
    this.chosen = this.list.find((v) => v.voiceURI === uri) || this.chosen;
    try { localStorage.setItem(KEY, this.chosen ? this.chosen.voiceURI : ''); } catch { /* niente */ }
  },

  natural() { return !!this.chosen && score(this.chosen) >= 80; },

  cancel() { if (has()) speechSynthesis.cancel(); },

  // parla un testo a frasi brevi; onend quando ha finito tutto
  speak(text, { urgent = false, onend = null } = {}) {
    if (!has()) { if (onend) onend(); return; }
    speechSynthesis.cancel();
    const clean = text.replace(/\.\.\./g, '…').replace(/—/g, ', ').replace(/\s+/g, ' ').trim();
    // spezza alle fine frase e ai due punti: le voci leggono meglio pezzi corti
    const parts = clean.split(/(?<=[.!?…:;])\s+/).map((p) => p.replace(/[:;]$/, ',').trim()).filter(Boolean);
    const nat = this.natural();
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = 'it-IT';
      if (this.chosen) u.voice = this.chosen;
      // le voci neurali vanno bene a velocita' normale; quelle locali un filo piu' lente e piu' calde
      u.rate = urgent ? (nat ? 1.12 : 1.05) : nat ? 1.0 : 0.94;
      u.pitch = nat ? 1 : 0.96;
      if (i === parts.length - 1 && onend) { u.onend = onend; u.onerror = onend; }
      speechSynthesis.speak(u);
    });
  },

  speaking() { return has() && (speechSynthesis.speaking || speechSynthesis.pending); },
};
