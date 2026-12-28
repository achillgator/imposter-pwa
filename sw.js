// The service worker: a small script the browser keeps, which serves the game from the phone when there's no internet.
//
// CHANGE THIS NUMBER EVERY TIME YOU CHANGE ANY FILE. Phones only pick up an update when this file changes.
const VERSION = 1;

// Other apps on the same github.io address share this storage, so only ever touch caches that start with PREFIX.
const PREFIX = 'imposter-';
const CACHE = PREFIX + 'v' + VERSION;
const FILES = [
  './',
  'manifest.webmanifest',
  'fonts/barlow-condensed-latin-600-normal.woff2',
  'fonts/barlow-condensed-latin-ext-600-normal.woff2',
  'fonts/inter-latin-400-normal.woff2',
  'fonts/inter-latin-600-normal.woff2',
  'fonts/inter-latin-ext-400-normal.woff2',
  'fonts/inter-latin-ext-600-normal.woff2',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
];

// Download every file. If one fails, the whole install fails and the old version stays in charge.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

// Runs once the old version is out of use: clear its files and take over open pages.
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Sent by the Update button.
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });

// Saved copy first, network only for anything that isn't saved.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
