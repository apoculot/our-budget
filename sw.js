// Lets the app open with no signal. Online it always loads the newest version first.
// The build fills in the version and the list of app files, so each release starts clean and the old files go away.
const CACHE = 'our-budget-fa559c306d';
const FONTS = 'our-budget-fonts';
const FILES = ['assets/Activity-474UjOCD.js', 'assets/CheckIn-BQBA_-VP.js', 'assets/Groceries-BcE8olJA.js', 'assets/History-CFMAXG71.js', 'assets/People-uoAR7MrJ.js', 'assets/Recap-C6-MyG3G.js', 'assets/Receipts-B7DfycOH.js', 'assets/Review-DjCORoKm.js', 'assets/Settings-Crts9jhz.js', 'assets/Sims-CYi5RbwL.js', 'assets/Summary-CoUR38QI.js', 'assets/grain-DzT2QQ7G.png', 'assets/index-BiKhOSlY.css', 'assets/index-D0nV0o2r.js', 'assets/summary-_-SCLkcb.js'];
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
