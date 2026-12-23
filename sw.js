// Offline support: keeps a copy of the app so it opens without internet.
// Whenever any file changes, bump the version in THREE places to the same value:
//   sw.js (CACHE), version.json, and APP_VERSION in index.html.
// Open apps then show an "Update available" bar.
const CACHE = "koto-pai-v8";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// Network first (so updates show up when online), cached copy when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Leave the Android app download alone (too big to keep in the offline copy).
  if (new URL(e.request.url).pathname.endsWith(".apk")) return;
  // Always ask the server for the latest version number; never answer it from the offline copy.
  if (new URL(e.request.url).pathname.endsWith("/version.json")) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
