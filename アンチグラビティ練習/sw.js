const CACHE_NAME = 'sakura-finder-v1';
const ASSETS = [
  'index.html',
  'style.css',
  'app.js',
  'manifest.json',
  'sakura_river.png',
  'sakura_park.png',
  'sakura_shrine.png',
  'meguro_night.png',
  'chidorigafuchi_boats.png',
  'shinjuku_gyoen.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
