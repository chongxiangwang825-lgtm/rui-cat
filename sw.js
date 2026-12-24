const CACHE_NAME = 'rui-cat-pwa-v17';
const CORE_ASSETS = [
  './',
  './index.html',
  './tailwind.css',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './sprites/boyfriend.webp',
  './sprites/liuliu.webp',
  './sprites/babao.webp',
  './sprites/xiaoman.webp',
  './sprites/stardew/promo_thumb.webp',
  './stardew_cottage.js?v=17',
  './sprites/stardew/map_interior.webp',
  './sprites/stardew/map_farm.webp',
  './sprites/stardew/map_interior_portrait.webp',
  './sprites/stardew/map_farm_portrait.webp',
  './sprites/stardew/px_butler.webp',
  './sprites/stardew/px_maid.webp',
  './sprites/stardew/px_default.webp',
  './sprites/stardew/px_pajama.webp',
  './sprites/stardew/px_sweater.webp',
  './sprites/stardew/px_farmer.webp',
  './sprites/stardew/px_liuliu.webp',
  './sprites/stardew/px_babao.webp',
  './sprites/stardew/px_xiaoman.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
            .then((cache) => Promise.all(CORE_ASSETS.map((u) =>
        cache.add(new Request(u, { cache: 'reload' })).catch(() => {})
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function refreshShellInBackground() {
  return fetch('./index.html', { cache: 'no-cache' })
    .then((res) => {
      if (res && res.status === 200) {
        const c1 = res.clone();
        const c2 = res.clone();
        return caches.open(CACHE_NAME).then((cache) =>
          Promise.all([cache.put('./index.html', c1), cache.put('./', c2)])
        );
      }
    })
    .catch(() => {});
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // CRITICAL for iOS Safari <audio>: never hijack HTTP Range requests with a 200 cached response!
  if (req.headers.has('range')) return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHtmlNav = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');

  if (isHtmlNav) {
    // Explicit cache-busting query (?v=...) tries fresh network first with a fast 2.2s timeout fallback to cache
    if (url.search && url.search.length > 1) {
      event.respondWith(
        new Promise((resolve) => {
          let settled = false;
          const finish = (res) => {
            if (!settled && res) {
              settled = true;
              resolve(res);
            }
          };
          const timer = setTimeout(() => {
            caches.match('./index.html').then((cached) => { if (cached) finish(cached); });
          }, 2200);

          fetch(req, { cache: 'no-cache' })
            .then((res) => {
              clearTimeout(timer);
              if (res && res.status === 200) {
                const c1 = res.clone();
                const c2 = res.clone();
                caches.open(CACHE_NAME).then((cache) => {
                  cache.put('./index.html', c1);
                  cache.put('./', c2);
                });
              }
              finish(res);
            })
            .catch(() => {
              clearTimeout(timer);
              caches.match('./index.html').then((cached) => finish(cached));
            });
        })
      );
      return;
    }

    // Standard Home Screen PWA cold launch: INSTANT cache hit (<5ms) + silent background revalidation!
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match('./index.html').then((cached) => {
          const bgUpdate = refreshShellInBackground();
          if (cached) {
            event.waitUntil(bgUpdate);
            return cached;
          }
          return fetch('./index.html', { cache: 'no-cache' })
            .then((res) => {
              if (res && res.status === 200) {
                cache.put('./index.html', res.clone());
                cache.put('./', res.clone());
              }
              return res;
            })
            .catch(() => caches.match(req));
        })
      )
    );
    return;
  }

  // v17: retry requests (?r=) from the engine's image loader always hit the network, never a stale/bad cache entry
  if (url.searchParams.has('r') && /\.(webp|png|jpg)$/.test(url.pathname)) {
    event.respondWith(fetch(req, { cache: 'reload' }));
    return;
  }

  // Cache-first for CSS, WebP sprites, icons, manifest, and full audio files
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
