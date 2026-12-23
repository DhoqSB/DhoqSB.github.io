// Offline support: network first, falling back to anything saved in the cache.
const C = 'rb-v3', KEEP = [C, 'sw-notes']; // sw-notes: the signed-in user's own copy of the notes
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => !KEEP.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // everything the app needs is now same-origin
  // Cache our own static assets (scripts, fonts, maths, data) so the app works offline.
  const cacheable = u.pathname.includes('/data/') || u.pathname.startsWith('/js/') || u.pathname.startsWith('/fonts/')
    || /\.(?:js|css|woff2?|ttf|json)$/.test(u.pathname);
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && cacheable) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })
    .then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
