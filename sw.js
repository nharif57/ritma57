const V = "ritma57-v1";
const SHELL = ["./", "index.html", "ifp.html", "juri.html", "admin.html", "live.css", "live.js", "pwa.js", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url), simpan = (x) => { const k = x.clone(); caches.open(V).then((c) => c.put(r, k)); return x; };
  if (u.hostname === "www.gstatic.com") { e.respondWith(caches.match(r).then((m) => m || fetch(r).then(simpan))); return; } // SDK Firebase: cache-first
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(simpan).catch(() => caches.match(r).then((m) => m || caches.match("index.html")))); // file kita: network-first, selalu terbaru saat online
});
