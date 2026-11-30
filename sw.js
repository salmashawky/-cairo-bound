const CACHE = "cairo-bound-v5";

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-512.png",
  "./day-01.jpg",
  "./day-02.jpg",
  "./day-03.jpg",
  "./day-04.jpg",
  "./day-05.jpg",
  "./day-06.jpg",
  "./day-07.jpg",
  "./day-08.jpg",
  "./day-09.jpg",
  "./day-10.jpg",
  "./day-11.jpg",
  "./day-12.jpg",
  "./day-13.jpg",
  "./day-14.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  // Always get the latest HTML from GitHub first.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(response =>
      response || fetch(event.request)
    )
  );
});
