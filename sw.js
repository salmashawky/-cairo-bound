const CACHE="cairo-bound-v2";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-512.png","./day-01.jpg","./day-02.jpg","./day-03.jpg","./day-04.jpg","./day-05.jpg","./day-06.jpg","./day-07.jpg","./day-08.jpg","./day-09.jpg","./day-10.jpg","./day-11.jpg","./day-12.jpg","./day-13.jpg","./day-14.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
