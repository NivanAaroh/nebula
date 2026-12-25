const C = 'neb-v7';

const FILES = [
  './',
  'style.css',
  'app.js',
  'sync.js',
  'google.js',
  'config.js',
  'site.webmanifest'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(C).then(c =>
      // 'reload' skips the browser's HTTP cache, so old copies aren't re-saved
      c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))
    )
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;

  if (
    r.method !== 'GET' ||
    new URL(r.url).origin !== location.origin ||
    new URL(r.url).pathname.startsWith('/api/')
  ) return;

  // Serve from cache at once, refresh in the background.
  const net = fetch(r).then(res => {
    const copy = res.clone();

    if (res.ok) {
      e.waitUntil(
        caches.open(C).then(c => c.put(r, copy))
      );
    }

    return res;
  });

  e.respondWith(
    caches.match(r, { ignoreSearch: true }).then(hit => {
      if (hit) {
        e.waitUntil(net.catch(() => {}));
        return hit;
      }

      return net;
    })
  );
});

self.addEventListener('activate', e =>
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  )
);