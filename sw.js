const CACHE_NAME = 's100-cache-v3';
const ASSETS = [
  './',
  './index.html',
  './sound.html',
  './shadow.html',
  './speak.html',
  './manifest.json',
  './data/content.json',
  './css/base.css',
  './css/nav.css',
  './js/storage.js',
  './js/content.js',
  './js/nav.js',
  './js/onboarding.js',
  './js/checkin.js',
  './js/sw-register.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
