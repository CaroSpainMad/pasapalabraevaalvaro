/* Service worker: la app funciona sin conexión.
   Estrategia: primero red (siempre la versión más nueva) y, si no hay internet, la copia guardada.
   Las peticiones saltan la caché HTTP de GitHub Pages (10 min) para que cada subida llegue enseguida.
   Si cambias archivos, sube el número de VERSION para renovar la caché. */
const PREFIJO = 'pasapalabra-';
const VERSION = PREFIJO + 'v29';
const ASSETS = [
  './', 'index.html', 'style.css', 'navidad.css', 'navidad.js', 'fonts/pacifico.woff2', 'app.js', 'preguntas.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

/* solo borra copias antiguas de ESTA app: en el mismo dominio viven otras */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIJO) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.open(VERSION).then(c => c.match(req).then(r => r || c.match('index.html'))))
  );
});
