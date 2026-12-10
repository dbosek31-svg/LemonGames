const CACHE_NAME = "lemon-games-v72";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./games/nexus/infinite-craft.html",
  "./games/snow-rider-3d/",
  "./games/crazy-cattle/",
  "./games/retro-bowl/",
  "./games/drive-mad/",
  "./games/temple-run-2/",
  "./games/ragdoll-archers/index.html",
  "./games/assets/covers/basketball-stars.png",
  "./games/cookie-clicker/",
  "./games/cookie-clicker/css/style.css",
  "./games/cookie-clicker/js/base64.js",
  "./games/cookie-clicker/js/game.js",
  "./games/doge-miner/",
  "./games/assets/covers/cookie-clicker.svg",
  "./games/assets/covers/doge-miner.svg",
  "./games/assets/covers/hextris.svg",
  "./games/assets/covers/hexgl.svg",
  "./games/assets/covers/html5-snake.svg",
  "./games/assets/covers/html5-breakout.svg",
  "./games/assets/covers/bubble-train.svg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(() => caches.match(request).then(cached => cached || caches.match("./index.html"))));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
    return response;
  })));
});