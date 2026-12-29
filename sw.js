// Primero internet; sin conexión, lo último guardado. El dominio lo comparten otras apps: solo se tocan las cajas de Tuli.
const CAJA = 'tuli-1';
const BASE = ['./', 'estilo.css', 'manifest.webmanifest', 'fuentes/caprasimo.woff2', 'fuentes/karla.woff2', 'img/icono-192.png', 'img/by-jaco.webp', ...['app', 'recetas', 'ingredientes', 'dibujos', 'creditos'].map((a) => `js/${a}.js`)];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CAJA).then((c) => c.addAll(BASE))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('tuli-') && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CAJA), guardada = await c.match(e.request, { ignoreSearch: true });
    if (guardada && e.request.url.includes('/img/')) return guardada;
    try { const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; } catch { return guardada ?? Response.error(); }
  })());
});
