const CACHE_NAME = "lemon-games-v1";
const CORE = [
  "./", "./index.html", "./manifest.webmanifest", "./favicon.svg", "./games/i18n.js",
  "./games/rabbit-run/game.js", "./games/rabbit-run/music.js", "./games/rabbit-run/style.css",
  "./games/bowling/",
  "./games/crystal-match/",
  "./games/gem-match/",
  "./games/mini-golf/",
  "./games/paddle-pop/",
  "./games/rabbit-run/",
  "./games/rush-hour/",
  "./games/skybound/",
  "./games/sokoban/",
  "./games/water-sort/",
  "./covers/bowling.svg",
  "./covers/crystal-match.svg",
  "./covers/gem-match.svg",
  "./covers/mini-golf.svg",
  "./covers/paddle-pop.svg",
  "./covers/rabbit-run.svg",
  "./covers/rush-hour.svg",
  "./covers/skybound.svg",
  "./covers/sokoban.svg",
  "./covers/water-sort.svg"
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