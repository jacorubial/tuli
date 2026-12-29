// Primero internet; sin conexión, lo último guardado. El dominio lo comparten otras apps: solo se tocan las cajas de Tuli.
const CAJA = 'tuli-4';
const BASE = ['./', 'estilo.css', 'tuli.webmanifest', 'fuentes/caprasimo.woff2', 'fuentes/karla.woff2', 'img/choly-192.png', 'img/by-jaco.webp', ...['app', 'recetas', 'ingredientes', 'dibujos', 'creditos'].map((a) => `js/${a}.js`)];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CAJA).then((c) => c.addAll(BASE.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('tuli-') && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim()).then(() => { traerFotos(); })));
// Baja de a poco todas las fotos (unos 3 MB), para que se vean también sin internet.
async function traerFotos() {
  try {
    const c = await caches.open(CAJA), ids = (await (await fetch('js/creditos.js')).text()).match(/^ "([^"]+)": \{/gm).map((x) => x.split('"')[1]);
    for (const id of ids) for (const t of ['-m', '']) { const u = `img/platos/${id}${t}.webp`; if (!(await c.match(u))) await c.add(u).catch(() => {}); }
  } catch { /* sin conexión: las guarda a medida que se ven */ }
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CAJA), guardada = await c.match(e.request, { ignoreSearch: true });
    if (guardada && e.request.url.includes('/img/')) return guardada;
    try { const r = await fetch(e.request, { cache: 'no-cache' }); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; } catch { return guardada ?? Response.error(); }
  })());
});
