const CACHE = 'hok-v3';
const STATIC = ['/', '/index.html', '/manifest.json', '/icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(STATIC)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);

  // External APIs (Sefaria, Hebcal, fonts): network-first, cache fallback
  if (url.origin !== self.location.origin) {
    e.respondWith(
      fetch(request)
        .then(r => {
          if (r.ok) {
            const clone = r.clone();
            caches.open(CACHE).then(c => c.put(request, clone));
          }
          return r;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // App shell: cache-first, network fallback
  e.respondWith(
    caches.match(request).then(cached =>
      cached ||
      fetch(request).then(r => {
        if (r.ok) {
          const clone = r.clone();
          caches.open(CACHE).then(c => c.put(request, clone));
        }
        return r;
      })
    )
  );
});
