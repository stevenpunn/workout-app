// Opens instantly from the saved copy, and fetches any update for the next launch.
const CACHE = 'workouts-v1';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = caches.open(CACHE).then(async c => {
    const r = await fetch(e.request, { cache: 'no-cache' });
    if (r.ok) await c.put(e.request, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fresh));
});
