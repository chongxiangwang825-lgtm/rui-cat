const CACHE_NAME = 'rui-cat-pwa-v38';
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
  './sprites/lxh_luye.webp',
  './sprites/lxh_xiaohei.webp',
  './sprites/lxh_wuxian.webp',
  './sprites/lxh_nezha.webp',
  './sprites/lxh_fengxi.webp',
  './sprites/st_dustin_dart.webp',
  './sprites/st_max.webp',
  './sprites/st_eleven.webp',
  './sprites/st_steve.webp',
  './sprites/anim/boyfriend_run0.webp',
  './sprites/anim/boyfriend_run1.webp',
  './sprites/anim/boyfriend_run2.webp',
  './sprites/anim/boyfriend_run3.webp',
  './sprites/anim/boyfriend_jump.webp',
  './sprites/anim/boyfriend_slide.webp',
  './sprites/anim/liuliu_run0.webp',
  './sprites/anim/liuliu_run1.webp',
  './sprites/anim/liuliu_run2.webp',
  './sprites/anim/liuliu_run3.webp',
  './sprites/anim/liuliu_jump.webp',
  './sprites/anim/liuliu_slide.webp',
  './sprites/anim/babao_run0.webp',
  './sprites/anim/babao_run1.webp',
  './sprites/anim/babao_run2.webp',
  './sprites/anim/babao_run3.webp',
  './sprites/anim/babao_jump.webp',
  './sprites/anim/babao_slide.webp',
  './sprites/anim/xiaoman_run0.webp',
  './sprites/anim/xiaoman_run1.webp',
  './sprites/anim/xiaoman_run2.webp',
  './sprites/anim/xiaoman_run3.webp',
  './sprites/anim/xiaoman_jump.webp',
  './sprites/anim/xiaoman_slide.webp',
  './sprites/anim/xiaoman_fly0.webp',
  './sprites/anim/xiaoman_fly1.webp',
  './sprites/stardew/promo_thumb.webp',
  './stardew_cottage.js?v=38',
  './sprites/stardew/map_interior.webp',
  './sprites/stardew/map_farm.webp',
  './sprites/stardew/map_interior_portrait.webp',
  './sprites/stardew/map_farm_portrait.webp',
  './sprites/stardew/map_nezha_yard_spring.webp?v=32',
  './sprites/stardew/map_nezha_yard_summer.webp?v=32',
  './sprites/stardew/map_nezha_yard_autumn.webp?v=32',
  './sprites/stardew/map_nezha_yard_winter.webp?v=32',
  './sprites/stardew/map_kitchen.webp?v=33',
  './sprites/stardew/kitchen_dining_chairs.webp?v=33',
  './sprites/stardew/kitchen_dining_table.webp?v=33',
  './sprites/stardew/map_park_spring.webp?v=34',
  './sprites/stardew/map_park_summer.webp?v=34',
  './sprites/stardew/map_park_autumn.webp?v=34',
  './sprites/stardew/map_park_winter.webp?v=34',
  './sprites/stardew/map_snack_spring.webp?v=36',
  './sprites/stardew/map_snack_summer.webp?v=36',
  './sprites/stardew/map_snack_autumn.webp?v=36',
  './sprites/stardew/map_snack_winter.webp?v=36',
  './sprites/stardew/px_park_cow_walk.webp?v=35',
  './sprites/stardew/px_park_cow_sit.webp?v=35',
  './sprites/stardew/px_park_cow_nap.webp?v=35',
  './sprites/stardew/px_park_cow_arch.webp?v=35',
  './sprites/stardew/px_park_orange_walk.webp?v=35',
  './sprites/stardew/px_park_orange_sit.webp?v=35',
  './sprites/stardew/px_park_orange_nap.webp?v=35',
  './sprites/stardew/px_park_orange_arch.webp?v=35',
  './sprites/stardew/px_shop_beagle.webp?v=38',
  './sprites/stardew/px_shop_beagle_walk.webp?v=38',
  './sprites/stardew/px_shop_hajimi.webp?v=38',
  './sprites/stardew/px_shop_spongebob.webp?v=38',
  './sprites/stardew/px_shop_patrick.webp?v=38',
  './sprites/stardew/logo_mcdonalds.webp?v=36',
  './sprites/stardew/logo_mixue.webp?v=36',
  './sprites/stardew/px_butler.webp',
  './sprites/stardew/px_maid.webp',
  './sprites/stardew/px_default.webp',
  './sprites/stardew/px_pajama.webp',
  './sprites/stardew/px_sweater.webp',
  './sprites/stardew/px_farmer.webp',
  './sprites/stardew/px_rui_butler.webp?v=27',
  './sprites/stardew/px_rui_maid.webp?v=27',
  './sprites/stardew/px_rui_default.webp?v=27',
  './sprites/stardew/px_rui_pajama.webp?v=27',
  './sprites/stardew/px_rui_sweater.webp?v=27',
  './sprites/stardew/px_rui_farmer.webp?v=27',
  './sprites/cottage/rui_butler.webp?v=27',
  './sprites/cottage/rui_maid.webp?v=27',
  './sprites/cottage/rui_default.webp?v=27',
  './sprites/cottage/rui_pajama.webp?v=27',
  './sprites/cottage/rui_sweater.webp?v=27',
  './sprites/cottage/rui_farmer.webp?v=27',
  './sprites/stardew/px_liuliu.webp',
  './sprites/stardew/px_babao.webp',
  './sprites/stardew/px_xiaoman.webp',
  './sprites/stardew/px_luye.webp?v=30',
  './sprites/stardew/px_xiaohei_boy.webp?v=30',
  './sprites/stardew/px_xiaohei_cat.webp?v=30',
  './sprites/stardew/px_xiaohei_beast.webp?v=30',
  './sprites/stardew/px_nezha.webp?v=30',
  './sprites/stardew/px_wuxian.webp?v=30',
  './sprites/stardew/m/a1.webp',
  './sprites/stardew/m/b1.webp',
  './sprites/stardew/m/a2.webp',
  './sprites/stardew/m/b2.webp',
  './sprites/stardew/m/a3.webp',
  './sprites/stardew/m/b3.webp',
  './sprites/stardew/m/a4.webp',
  './sprites/stardew/m/b4.webp',
  './sprites/stardew/m/n5.webp',
  './laowu.mp3?v=34',
  './lanlianha.mp3?v=36'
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
