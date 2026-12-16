// Vola tutte le dimostrazioni della scuola manovre e ne stampa i numeri (node tools/schooltest.mjs [lezione])
const root = new URL('..', import.meta.url).pathname;
const { LESSONS } = await import(root + 'src/lessons.js');
const { simulate } = await import(root + 'src/schoolsim.js');
const withTo = process.argv.includes('-d');
const terrain = { height: () => -50, landClass: () => 0, slopeDeg: () => 0 };
const sites = { landings: [{ x: 0, y: 0, h: 0, name: 'lz' }] };
const only = process.argv[2];
const verbose = process.argv.includes('-v');
for (const L of LESSONS) {
  if (only && only !== L.id) continue;
  for (const v of [null, ...(L.variants || [])]) {
    const t0 = Date.now();
    const r = simulate(L, v, withTo ? { terrain, sites, takeoff: { x: -3421, y: -1042, h: 791, heading: 85, name: 'Monte Veneretta' } } : { terrain, sites });
    const s = r.stats;
    console.log(`\n== ${L.title}${v ? ' — se ' + v.title : ''} (${r.wing}, ${Date.now() - t0} ms)`);
    console.log(`  incl. max ${s.maxBank.toFixed(0)}°, discesa max ${s.maxSink.toFixed(1)} m/s, g ${s.minG.toFixed(2)}…${s.maxG.toFixed(2)}, abbattuta ${s.minPitch.toFixed(0)}°, rotta ${s.maxTurn.toFixed(0)}°, quota persa ${s.zLost.toFixed(0)} m, fine ${r.frames.at(-1).mode}`);
    console.log('  eventi:', r.events.map((e) => `${e.type}${e.why ? '(' + e.why + ')' : ''}@${e.t.toFixed(1)}`).join(' ') || '–', '| segni:', r.marks.filter((m) => !['ears'].includes(m.type)).map((m) => m.type + '@' + m.t.toFixed(1)).join(' '));
    console.log('  fasi:', r.phases.map((p) => `${p.t.toFixed(1)} ${p.label}`).join(' · '));
    if (verbose) r.says.forEach((x) => console.log(`   ${x.t.toFixed(1)}  ${x.text}`));
    const g = L.goal(s);
    console.log('  obiettivi:', g.map((x) => (x.ok ? '✓ ' : '✗ ') + x.text).join(' | '));
  }
}
