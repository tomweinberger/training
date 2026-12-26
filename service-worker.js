// Tom Training PWA — bump VERSION on every deploy so the new build
// activates on next open (update toast in index.html triggers SKIP_WAITING).
const VERSION = 'tom-training-v4';
const ASSETS = [
 "./",
 "./index.html",
 "./plan.json",
 "./manifest.json",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png",
 "./icons/apple-touch-icon.png",
 "./videos/ex01.mp4",
 "./videos/ex02.mp4",
 "./videos/ex03.mp4",
 "./videos/ex04.mp4",
 "./videos/ex05.mp4",
 "./videos/ex06.mp4",
 "./videos/ex07.mp4",
 "./videos/ex08.mp4",
 "./videos/ex09.mp4",
 "./videos/ex10.mp4",
 "./videos/ex11.mp4",
 "./videos/ex12.mp4",
 "./videos/ex13.mp4",
 "./videos/ex14.mp4",
 "./videos/ex15.mp4",
 "./videos/ex16.mp4",
 "./videos/ex17.mp4",
 "./videos/ex18.mp4",
 "./videos/ex19.mp4",
 "./videos/ex20.mp4",
 "./videos/ex21.mp4",
 "./videos/ex22.mp4",
 "./videos/ex23.mp4",
 "./videos/ex24.mp4",
 "./videos/ex25.mp4",
 "./videos/ex26.mp4",
 "./videos/ex27.mp4",
 "./videos/ex28.mp4",
 "./videos/ex29.mp4",
 "./videos/ex30.mp4",
 "./videos/ex31.mp4",
 "./videos/ex32.mp4",
 "./videos/ex33.mp4",
 "./videos/ex34.mp4",
 "./videos/ex35.mp4",
 "./videos/ex36.mp4",
 "./videos/ex37.mp4",
 "./videos/ex38.mp4",
 "./videos/ex39.mp4",
 "./videos/ex41.mp4",
 "./videos/ex42.mp4",
 "./videos/ex43.mp4",
 "./videos/ex44.mp4",
 "./videos/ex45.mp4",
 "./videos/ex46.mp4",
 "./videos/ex47.mp4",
 "./videos/ex48.mp4",
 "./videos/ex49.mp4",
 "./videos/ex50.mp4",
 "./videos/ex51.mp4",
 "./videos/ex52.mp4",
 "./videos/ex53.mp4",
 "./videos/ex54.mp4",
 "./videos/ex55.mp4",
 "./videos/ex56.mp4",
 "./videos/ex57.mp4",
 "./videos/ex58.mp4",
 "./videos/ex59.mp4",
 "./videos/ex60.mp4",
 "./videos/ex61.mp4",
 "./videos/ex62.mp4",
 "./videos/ex63.mp4",
 "./videos/ex64.mp4",
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return res;
      });
    })
  );
});
