const CACHE_NAME = 'stext-cache-v8';

// Add all static assets here so the app works completely offline
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Serve cached content when offline, bypass Google OAuth/Drive API calls
self.addEventListener('fetch', event => {
  const url = event.request.url;
  if (url.startsWith('https://accounts.google.com') || url.startsWith('https://www.googleapis.com')) {
    return;
  }
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});