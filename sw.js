// Lets the app open with no signal. Online it always loads the newest version first.
// The build fills in the version and the list of app files, so each release starts clean and the old files go away.
const CACHE = 'our-budget-9fc15dd670';
const FONTS = 'our-budget-fonts';
const FILES = ['assets/Activity-DbujyIaL.js', 'assets/CheckIn-C1dl3ZLD.js', 'assets/Groceries-BXnjaQkf.js', 'assets/History-CmW-LjrY.js', 'assets/People-LC5PJRns.js', 'assets/Recap-DLmY1hf_.js', 'assets/Receipts-DMVP9bR8.js', 'assets/Review-C9pUnOKv.js', 'assets/Settings-Bk53V05G.js', 'assets/Sims-WrkT7DL5.js', 'assets/Summary-TUmmPbZI.js', 'assets/grain-DzT2QQ7G.png', 'assets/index-Bds40Q9f.css', 'assets/index-BjcxgU1d.js', 'assets/summary-_ciPz7rt.js'];
const SHELL = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([...SHELL, ...FILES].map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return; // data requests to the budget service go straight through
  const url = new URL(req.url);
  const font = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  if (url.searchParams.has('check')) return; // looking for a new version: never saved
  if (req.mode === 'navigate') {
    // Newest page when online (gives up after 4 s on a weak signal), saved page otherwise.
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))]);
        if (res.ok) c.put('./', res.clone());
        return res;
      } catch {
        return (await c.match('./')) || fetch(req);
      }
    })());
    return;
  }
  // App scripts and styles have the version in their name, so a saved copy never goes stale.
  if (url.origin === location.origin && url.pathname.includes('/assets/')) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    })());
    return;
  }
  // Icons, manifest and fonts: saved copy first, refreshed in the background.
  e.respondWith((async () => {
    const c = await caches.open(font ? FONTS : CACHE);
    const hit = await c.match(req);
    const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })());
});
