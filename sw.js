
const C = 'neb-v5';

self.addEventListener('install', e =>
  e.waitUntil(
    caches.open(C).then(c =>
      c.addAll([
        './',
        'style.css',
        'app.js',
        'sync.js',
        'google.js',
        'config.js',
        'site.webmanifest'
      ])
    )
  )
);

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
    caches.keys().then(k =>
      Promise.all(
        k.filter(x => x !== C).map(x => caches.delete(x))
      )
    )
  )
);
