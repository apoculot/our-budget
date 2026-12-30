// Lets the app open with no signal. Online it always loads the newest version first.
// The build fills in the version and the list of app files, so each release starts clean and the old files go away.
const CACHE = 'our-budget-3969857bfb';
const FONTS = 'our-budget-fonts';
const PICS = 'our-budget-pics-1'; // the item pictures stay through new versions; change the number when one is redrawn
const FILES = ['assets/Activity-BzA_0VfR.js', 'assets/CheckIn-DbUCCTRL.js', 'assets/Groceries-D2PUZtZE.js', 'assets/History-Dky3Iy4e.js', 'assets/People-_IxxD65d.js', 'assets/Recap-DGOC3Elr.js', 'assets/Receipts-Cop_sY0c.js', 'assets/Review-_15hRHIN.js', 'assets/Settings-C5ySB2WA.js', 'assets/Sims-qfdIaX5Z.js', 'assets/Summary-CJWxCTJ7.js', 'assets/audio-fallback-VMEUVCTE-CqifS_-b.js', 'assets/grain-4T7xDI24.png', 'assets/index-BVF7BnxL.css', 'assets/index-CVkn4WN9.js', 'assets/summary-BuOJi2DO.js'];
const PICFILES = ['pics/1f17f.webp', 'pics/1f339.webp', 'pics/1f34c.webp', 'pics/1f34e.webp', 'pics/1f354.webp', 'pics/1f355.webp', 'pics/1f357.webp', 'pics/1f35a.webp', 'pics/1f35c.webp', 'pics/1f35e.webp', 'pics/1f35f.webp', 'pics/1f366.webp', 'pics/1f372.webp', 'pics/1f37a.webp', 'pics/1f37c.webp', 'pics/1f37d.webp', 'pics/1f381.webp', 'pics/1f382.webp', 'pics/1f384.webp', 'pics/1f389.webp', 'pics/1f392.webp', 'pics/1f393.webp', 'pics/1f3a7.webp', 'pics/1f3ac.webp', 'pics/1f3ae.webp', 'pics/1f3b5.webp', 'pics/1f3cb.webp', 'pics/1f3cd.webp', 'pics/1f3d6.webp', 'pics/1f3e0.webp', 'pics/1f3e1.webp', 'pics/1f3e2.webp', 'pics/1f3e5.webp', 'pics/1f3e6.webp', 'pics/1f41f.webp', 'pics/1f420.webp', 'pics/1f426.webp', 'pics/1f431.webp', 'pics/1f436.webp', 'pics/1f437.webp', 'pics/1f43e.webp', 'pics/1f453.webp', 'pics/1f455.webp', 'pics/1f457.webp', 'pics/1f45f.webp', 'pics/1f464.webp', 'pics/1f468.webp', 'pics/1f469.webp', 'pics/1f46a.webp', 'pics/1f474.webp', 'pics/1f475.webp', 'pics/1f476.webp', 'pics/1f484.webp', 'pics/1f485.webp', 'pics/1f487.webp', 'pics/1f489.webp', 'pics/1f48a.webp', 'pics/1f48d.webp', 'pics/1f491.webp', 'pics/1f49d.webp', 'pics/1f4a1.webp', 'pics/1f4a7.webp', 'pics/1f4b0.webp', 'pics/1f4b3.webp', 'pics/1f4b5.webp', 'pics/1f4b8.webp', 'pics/1f4bb.webp', 'pics/1f4bc.webp', 'pics/1f4c4.webp', 'pics/1f4c5.webp', 'pics/1f4c8.webp', 'pics/1f4da.webp', 'pics/1f4e6.webp', 'pics/1f4f1.webp', 'pics/1f4f6.webp', 'pics/1f4f8.webp', 'pics/1f4fa.webp', 'pics/1f511.webp', 'pics/1f512.webp', 'pics/1f525.webp', 'pics/1f527.webp', 'pics/1f5a8.webp', 'pics/1f5d1.webp', 'pics/1f5fa.webp', 'pics/1f64f.webp', 'pics/1f686.webp', 'pics/1f68c.webp', 'pics/1f695.webp', 'pics/1f697.webp', 'pics/1f699.webp', 'pics/1f6a2.webp', 'pics/1f6b2.webp', 'pics/1f6bf.webp', 'pics/1f6cb.webp', 'pics/1f6cd.webp', 'pics/1f6cf.webp', 'pics/1f6d2.webp', 'pics/1f6dc.webp', 'pics/1f6de.webp', 'pics/1f6e0.webp', 'pics/1f6e1.webp', 'pics/1f6f5.webp', 'pics/1f6fa.webp', 'pics/1f916.webp', 'pics/1f91d.webp', 'pics/1f95a.webp', 'pics/1f964.webp', 'pics/1f966.webp', 'pics/1f969.webp', 'pics/1f9b7.webp', 'pics/1f9cb.webp', 'pics/1f9d2.webp', 'pics/1f9d8.webp', 'pics/1f9e7.webp', 'pics/1f9f3.webp', 'pics/1f9f4.webp', 'pics/1f9f8.webp', 'pics/1f9f9.webp', 'pics/1f9fa.webp', 'pics/1f9fc.webp', 'pics/1f9fe.webp', 'pics/1fa79.webp', 'pics/1fa7a.webp', 'pics/1fa99.webp', 'pics/1fab4.webp', 'pics/231a.webp', 'pics/260e.webp', 'pics/2615.webp', 'pics/26a1.webp', 'pics/26bd.webp', 'pics/26ea.webp', 'pics/26fd.webp', 'pics/2702.webp', 'pics/2708.webp', 'pics/270f.webp', 'pics/2728.webp', 'pics/2764.webp', 'pics/2b50.webp', 'pics/m-1f389.webp', 'pics/m-1f437.webp'];
const SHELL = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([...SHELL, ...FILES].map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
  // Not waited for: a picture that fails to load must not hold back the new version.
  caches.open(PICS).then(async (c) => { for (const u of PICFILES) if (!(await c.match(u))) await c.add(u).catch(() => {}); }).catch(() => {});
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== FONTS && k !== PICS).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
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
  if (url.origin === location.origin && (url.pathname.includes('/assets/') || url.pathname.includes('/pics/'))) {
    e.respondWith((async () => {
      const c = await caches.open(url.pathname.includes('/pics/') ? PICS : CACHE);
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
