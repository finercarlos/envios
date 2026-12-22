// Guarda la app para que abra aunque no haya cobertura; los envíos siempre se piden a Supabase.
const CACHE = "envios-v7";
const FILES = ["./", "index.html", "supabase.min.js", "motion-animate-15.0.2.mjs", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
// Las otras apps de finercarlos.github.io comparten caché: solo se borran las versiones viejas de esta.
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("envios-") && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; }).catch(() => caches.open(CACHE).then(c => c.match(e.request))));
});
