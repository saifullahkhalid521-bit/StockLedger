/*
 * StockLedger service worker
 * Pre-caches the app shell only; user portfolios and any API/live market data
 * are never stored in Cache Storage.
 */
const CACHE_PREFIX = 'stockledger-shell-';
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const APP_SHELL = [
  // Keep the canonical root and explicit document URL cached separately.
  '/',
  '/index.html',
  '/css/style.css',
  '/js/data.js',
  '/js/app.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-192-maskable.png',
  '/icons/icon-512-maskable.png',
  '/icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  // Install even if an optional asset is missing; cache the rest of the shell.
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(APP_SHELL.map(async (url) => {
        try {
          const response = await fetch(new Request(url, { cache: 'reload' }));
          if (response.ok && response.type !== 'opaque') {
            await cache.put(url, response);
          }
        } catch (error) {
          // A single unavailable asset must not prevent installation.
          console.warn('StockLedger: could not precache', url, error);
        }
      }));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') {
    event.respondWith(fetch(request));
    return;
  }
  if (url.pathname !== '/' && url.pathname !== '/index.html') return;

  // Restrict worker behavior to the app entry points: never cache API
  // responses, URLs carrying query params, or portfolio-related traffic.
  if (request.mode === 'navigate') {
    // Handle navigation before the exact-path allowlist because URLs may carry
    // a query string or hash while still targeting the app entry point.
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put('/index.html', response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match('/index.html')) ||
          new Response('StockLedger is offline and the app shell is not cached yet.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
      }
    })());
    return;
  }

  // Only cache the known app shell. Ignore every dynamic/unknown URL.
  if (!APP_SHELL.includes(url.pathname)) return;

  // Cache-first for versioned app-shell files; deployment updates use a new
  // cache version, while cache misses are fetched and stored once.
  event.respondWith((async () => {
    const cached = await caches.match(url.pathname);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(url.pathname, response.clone());
      }
      return response;
    } catch (error) {
      return new Response('This StockLedger resource is unavailable offline.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
