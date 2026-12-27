// Hace que la app se instale y abra aunque no haya internet.
// Archivos propios: primero internet (para recibir cambios); si no hay, la copia guardada.
const CACHE = 'arco-d1ab5949';
const BASE = ["./", "../firebase-config.js", "app.js", "datos-entreno.js", "datos-piano.js", "datos-rocco.js", "datos-semana.js", "datos-victoria.js", "estilo.css", "nube-web.js", "fuego.js", "img/Air_Bike-0.jpg", "img/Air_Bike-1.jpg", "img/Arnold_Dumbbell_Press-0.jpg", "img/Arnold_Dumbbell_Press-1.jpg", "img/Barbell_Curl-0.jpg", "img/Barbell_Curl-1.jpg", "img/Barbell_Shrug-0.jpg", "img/Barbell_Shrug-1.jpg", "img/Barbell_Squat-0.jpg", "img/Barbell_Squat-1.jpg", "img/Bent_Over_Barbell_Row-0.jpg", "img/Bent_Over_Barbell_Row-1.jpg", "img/Chin-Up-0.jpg", "img/Chin-Up-1.jpg", "img/Dumbbell_Floor_Press-0.jpg", "img/Dumbbell_Floor_Press-1.jpg", "img/Dumbbell_Lunges-0.jpg", "img/Dumbbell_Lunges-1.jpg", "img/Dumbbell_Shoulder_Press-0.jpg", "img/Dumbbell_Shoulder_Press-1.jpg", "img/Flat_Bench_Lying_Leg_Raise-0.jpg", "img/Flat_Bench_Lying_Leg_Raise-1.jpg", "img/Hammer_Curls-0.jpg", "img/Hammer_Curls-1.jpg", "img/One-Arm_Dumbbell_Row-0.jpg", "img/One-Arm_Dumbbell_Row-1.jpg", "img/One-Arm_Side_Laterals-0.jpg", "img/One-Arm_Side_Laterals-1.jpg", "img/Plank-0.jpg", "img/Plank-1.jpg", "img/Pullups-0.jpg", "img/Pullups-1.jpg", "img/Push-Ups_-_Close_Triceps_Position-0.jpg", "img/Push-Ups_-_Close_Triceps_Position-1.jpg", "img/Push-Ups_With_Feet_Elevated-0.jpg", "img/Push-Ups_With_Feet_Elevated-1.jpg", "img/Pushups-0.jpg", "img/Pushups-1.jpg", "img/Reverse_Flyes-0.jpg", "img/Reverse_Flyes-1.jpg", "img/Romanian_Deadlift-0.jpg", "img/Romanian_Deadlift-1.jpg", "img/Russian_Twist-0.jpg", "img/Russian_Twist-1.jpg", "img/Single_Leg_Glute_Bridge-0.jpg", "img/Single_Leg_Glute_Bridge-1.jpg", "img/Split_Squat_with_Dumbbells-0.jpg", "img/Split_Squat_with_Dumbbells-1.jpg", "img/Standing_Dumbbell_Calf_Raise-0.jpg", "img/Standing_Dumbbell_Calf_Raise-1.jpg", "img/Standing_Dumbbell_Triceps_Extension-0.jpg", "img/Standing_Dumbbell_Triceps_Extension-1.jpg", "img/Straight-Arm_Dumbbell_Pullover-0.jpg", "img/Straight-Arm_Dumbbell_Pullover-1.jpg", "index.html", "icono-192.png", "icono-512.png", "manifest.json"];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(b => new Request(b, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('arco-') && k !== CACHE).map(k => caches.delete(k))))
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
