// Ideely service worker: de webversie werkt ook offline (behalve de AI-functies).
// Paden zijn relatief, zodat de site in een submap kan staan (GitHub Pages: /Ideely/).
const CACHE = "ideely-v2";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Alleen eigen bestanden en lettertypen; de server (Supabase) en andere diensten nooit cachen.
  if (e.request.method !== "GET" || url.hostname.endsWith("supabase.co")) return;
  if (url.origin !== location.origin) {
    if (!/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return resp;
    })));
    return;
  }
  // Netwerk eerst, zodat updates direct binnenkomen; cache als je offline bent.
  e.respondWith(fetch(e.request).then(resp => {
    if (resp.ok) { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return resp;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("./"))));
});
