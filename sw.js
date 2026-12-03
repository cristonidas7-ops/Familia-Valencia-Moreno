// Hace que la app se instale en el celular y abra aunque no haya internet.
// Archivos propios: primero internet (para recibir cambios), si no hay, la copia guardada.
// Fotos de ejercicios y librerías de Firebase: primero la copia guardada (no cambian).
const CACHE = 'fvm-v4';
const BASE = ['./', 'index.html', 'app.js', 'db.js', 'ejercicio.js', 'redes.js', 'firebase-config.js',
  'manifest.json', 'icono.svg', 'icono-192.png', 'icono-512.png'];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(b => new Request(b, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', ev => {
  const r = ev.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const propio = u.origin === location.origin;
  const firebaseLib = u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
  if (!propio && !firebaseLib) return; // datos de Firebase y Google: los maneja Firebase

  const guardar = resp => {
    if (resp && resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
    return resp;
  };

  if (firebaseLib || (propio && u.pathname.includes('/img/'))) {
    ev.respondWith(caches.match(r).then(c => c || fetch(r).then(guardar)));
    return;
  }
  ev.respondWith(fetch(r, { cache: 'no-cache' }).then(guardar).catch(() =>
    caches.match(r, { ignoreSearch: true }).then(c => c || (r.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
