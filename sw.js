// TenvyQ service worker: ilk açılıştan sonra çevrimdışı çalışır.
const V = "tenvyq-v11";
const CORE = ["./", "./index.html", "./style.css", "./app.js", "./i18n.js", "./lessons.js", "./lessons_en.js", "./units_en.js", "./keys.js", "./feedback.js", "./stats.js", "./ads.js", "./support.js", "./pwa.js", "./manifest.webmanifest", "./icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // Supabase vb. dışarıya dokunma
  e.respondWith(
    fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then(m => m || caches.match("./index.html")))
  );
});
