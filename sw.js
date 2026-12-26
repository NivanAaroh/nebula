const CACHE_NAME = 'neb-v10';

const FILES = [
  './',
  'style.css',
  'app.js',
  'sync.js',
  'google.js',
  'config.js',
  'site.webmanifest' // Change to 'favicon/site.webmanifest' if that's where it lives
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))
    )
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  if (
    req.method !== 'GET' ||
    url.origin !== location.origin ||
    url.pathname.startsWith('/api/')
  ) {
    return;
  }

  // Cache-key on pathname so query strings don't fragment entries,
  // while still keeping the original request for background refresh.
  const cacheKey = new Request(url.pathname, { method: 'GET' });

  const refresh = fetch(req)
    .then(async res => {
      if (res.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(cacheKey, res.clone());
      }
      return res;
    })
    .catch(() => null);

  event.respondWith(
    caches.match(cacheKey).then(async hit => {
      if (hit) {
        event.waitUntil(refresh);
        return hit;
      }

      const netRes = await refresh;
      if (netRes) return netRes;

      return new Response('Offline', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});