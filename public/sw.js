// WordsMaster PWA Service Worker
const CACHE_NAME = 'wordsmaster-cache-v3';
const PRECACHE_URLS = [
  '/',
  '/games/',
  '/games/words/',
  '/games/math/',
  '/games/words/standalone.html',
  '/games/math/standalone.html',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png'
];

const BYPASS_PATHS = new Set([
  '/games/fruitwave/game.js',
  '/rss.xml',
  '/llms.txt',
  '/robots.txt',
  '/sitemap.xml',
  '/sitemap-index.xml',
  '/sitemap-0.xml'
]);

function isImmutableAsset(pathname) {
  return (
    pathname.startsWith('/_astro/') ||
    pathname.startsWith('/games/fruitwave/vendor/')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn('[SW] Pre-caching warning:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept cross-origin requests (analytics, comments, CDNs, etc.)
  if (url.origin !== self.location.origin) return;
  // Respect non-cacheable scripts and feeds
  if (BYPASS_PATHS.has(url.pathname)) return;

  // Navigation requests: Network first, fall back to cached page or homepage
  if (req.mode === 'navigate') {
    const offlineFallback = url.pathname.startsWith('/games/words/')
      ? '/games/words/standalone.html'
      : url.pathname.startsWith('/games/math/')
        ? '/games/math/standalone.html'
        : '/';
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match(offlineFallback) || caches.match('/')))
    );
    return;
  }

  // Hashed / immutable assets: Cache first, fallback to network
  if (isImmutableAsset(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // Other same-origin static assets: Stale-while-revalidate so updates propagate
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      });
      return cached || networkFetch;
    })
  );
});
