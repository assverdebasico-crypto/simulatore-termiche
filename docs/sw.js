// Service worker: rete prima per il sito (aggiornamenti immediati), cache come riserva per l'uso offline.
// Le tile satellitari vanno prima in cache: cambiano di rado e cosi' il secondo avvio e' rapido.
const CACHE = 'termiche-v4';
const TILES = 'termiche-tiles-v1';
const KEEP = [CACHE, TILES, 'termiche-osm-v1'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => !KEEP.includes(k)).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/arcgisonline\.com$/.test(url.hostname) && url.pathname.includes('/tile/')) {
    e.respondWith(caches.open(TILES).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
