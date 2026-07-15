// service-worker.js — cache básico do "app shell" pra funcionar offline

const CACHE_NAME = 'liferpg-cache-v8';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './style.css',
  './animations.css',
  './data.js',
  './storage.js',
  './charts.js',
  './achievements.js',
  './objectives.js',
  './player.js',
  './missions.js',
  './quests.js',
  './shop.js',
  './app.js',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Estratégia: cache primeiro pro app shell, com fallback pra rede;
// qualquer coisa nova buscada é guardada no cache pra próxima vez offline.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
