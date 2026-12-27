// Hace que la app se instale y abra aunque no haya internet.
// Archivos propios: primero internet (para recibir cambios); si no hay, la copia guardada.
const CACHE = 'finanzas-35da5be7';
const BASE = ["./", "../firebase-config.js", "app.js", "categorias.js", "estilo.css", "nube-web.js", "fuego.js", "index.html", "icono-192.png", "icono-512.png", "manifest.json"];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(b => new Request(b, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('finanzas-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', ev => {
  const r = ev.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const propio = u.origin === location.origin;
  const firebaseLib = (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) || u.hostname.startsWith('fonts.g');
  if (!propio && !firebaseLib) return;
  const guardar = resp => { if (resp && resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(r, copia)); } return resp; };
  if (firebaseLib) { ev.respondWith(caches.match(r).then(c => c || fetch(r).then(guardar))); return; }
  ev.respondWith(fetch(r, { cache: 'no-cache' }).then(guardar).catch(() =>
    caches.match(r, { ignoreSearch: true }).then(c => c || (r.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
