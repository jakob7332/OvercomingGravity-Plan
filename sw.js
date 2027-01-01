/* Offline-Cache nur für die eigenen Dateien. GitHub-API-Aufrufe (Sync) laufen nie über den Cache. */
const CACHE = "ogplan-v12";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if(e.request.method !== "GET" || url.origin !== self.location.origin) return; // fremde Adressen (api.github.com) nicht anfassen
  // Netz zuerst (damit Updates ankommen), bei Offline aus dem Cache
  e.respondWith(fetch(e.request).then(r => { if(r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match("./index.html"))));
});
