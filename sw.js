const CACHE_NAME = "lemon-games-v74";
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
  "./games/assets/covers/basketball-stars.png",
  "./games/assets/covers/plants-vs-zombies.svg",
  "./games/assets/covers/spacebar-clicker.svg",
  "./games/assets/covers/baldis-basics.svg",
  "./games/assets/covers/granny.svg",
  "./games/assets/covers/melon-playground.svg",
  "./games/assets/covers/eaglecraft.svg",
  "./games/assets/covers/ragdoll-hit.svg",
  "./games/assets/covers/geometry-dash.svg",
  "./games/assets/covers/crazy-cattle.svg",
  "./games/assets/covers/retro-bowl.svg",
  "./games/assets/covers/temple-run.svg",
  "./games/assets/covers/drive-mad.svg",
  "./games/assets/covers/snow-rider.svg",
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