// «Mi Mundo Mágico»: rutina diaria de la niña con voz, premio del viernes y misiones de ayuda.
import { crearDB } from './db.js';
import { temaDel, preguntaDelTema, PLAN_DICIEMBRE } from './estudio.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azar = a => a[Math.floor(Math.random() * a.length)];
const mezclarArr = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------------- Fechas (hora del aparato) ----------------
const iso = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
// ?local&fecha=AAAA-MM-DD sirve solo para probar en el computador
const FECHA_PRUEBA = (() => { const q = new URLSearchParams(location.search); return q.has('local') && /^\d{4}-\d\d-\d\d$/.test(q.get('fecha') || '') ? q.get('fecha') : null; })();
const hoy = () => FECHA_PRUEBA || iso(new Date());
const sumar = (f, n) => { const d = new Date(f + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
const dow = f => new Date(f + 'T12:00:00').getDay(); // 0 domingo … 6 sábado
const LETRA_DIA = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const NOMBRE_DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const fechaLarga = f => { const t = new Date(f + 'T12:00:00').toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }); return t[0].toUpperCase() + t.slice(1); };
// La semana de premio va de sábado a viernes: el viernes es la meta.
const viernesDe = f => sumar(f, (5 - dow(f) + 7) % 7);
// Viernes cuyo regalo se muestra hoy (viernes, sábado o domingo)
const viernesDelRegalo = f => ({ 5: f, 6: sumar(f, -1), 0: sumar(f, -2) })[dow(f)] || null;
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

// ---------------- Contenido inicial (los papás lo cambian en 🔒) ----------------
const TODOS = [0, 1, 2, 3, 4, 5, 6], ENTRE_SEMANA = [1, 2, 3, 4, 5];
const COLORES = ['#9fd8f7', '#ffc6dd', '#c8e6a0', '#ffe08a', '#d6c4f7', '#ffc9a8', '#a8ecd9', '#f7b8e8', '#b8d4ff', '#ffd6a5', '#cdeac0', '#e9c6ff'];
const TAREAS_BASE = [
  { id: 'dientes', emoji: '🪥', nombre: 'Cepillarse los dientes', frase: 'Cepíllate los dientes', veces: 3, momento: 'todo', activa: true },
  { id: 'agua', emoji: '💧', nombre: 'Tomar 3 vasos de agua', frase: 'Tómate un vaso de agua', veces: 3, momento: 'todo', activa: true },
  { id: 'cama', emoji: '🛏️', nombre: 'Tender la cama', frase: 'Tiende tu cama', veces: 1, momento: 'manana', activa: true },
  { id: 'estirar', emoji: '🤸‍♀️', nombre: 'Hacer estiramientos', frase: 'Haz tus estiramientos. Estira los brazos muy alto, como una hada que quiere volar', veces: 1, momento: 'manana', activa: true },
  { id: 'banarse', emoji: '🛁', nombre: 'Bañarse', frase: 'Es hora de bañarse', veces: 1, momento: 'todo', activa: true },
  { id: 'estudiar', emoji: '📚', nombre: 'Estudiar', frase: 'Es hora de aprender. Toca la estrella para jugar a aprender', veces: 1, momento: 'tarde', activa: true, juego: true },
  { id: 'piano', emoji: '🎹', nombre: 'Clase de piano', frase: 'Es hora de tu clase de piano. Toca muy bonito', veces: 1, momento: 'tarde', activa: true },
  { id: 'descanso', emoji: '😴', nombre: 'Descansar', frase: 'Es hora de descansar. Acuéstate un ratico, cierra los ojitos y respira despacito', veces: 1, momento: 'tarde', activa: true },
  { id: 'perro', emoji: '🐶', nombre: 'Jugar con el perro', frase: 'Juega un ratico con tu perrito', veces: 1, momento: 'tarde', activa: true },
  { id: 'jugar', emoji: '🪀', nombre: 'Jugar', frase: 'Es hora de jugar. Juega con tus juguetes o pinta un dibujo', veces: 1, momento: 'tarde', activa: true },
  { id: 'cuarto', emoji: '🧸', nombre: 'Ordenar la habitación', frase: 'Ordena tu habitación y guarda tus juguetes en su lugar', veces: 1, momento: 'tarde', activa: true },
  { id: 'cuento', emoji: '📖', nombre: 'Leer un cuento', frase: 'Pídele a papá o a mamá que te lean un cuento', veces: 1, momento: 'noche', activa: true },
  // Ideas extra: apagadas al empezar; los papás las prenden en 🔒 → Tareas
  { id: 'mariposa', emoji: '🦋', nombre: 'Respirar como mariposa', frase: 'Respira despacito como una mariposa. Toma aire por la nariz, y suéltalo muy despacio', veces: 1, momento: 'noche', activa: false },
  { id: 'fruta', emoji: '🍎', nombre: 'Comer una fruta', frase: 'Cómete una fruta', veces: 1, momento: 'todo', activa: false },
  { id: 'manos', emoji: '🧼', nombre: 'Lavarse las manos', frase: 'Lávate las manos con jabón', veces: 3, momento: 'todo', activa: false },
  { id: 'pijama', emoji: '🌙', nombre: 'Ponerse la pijama', frase: 'Ponte la pijama', veces: 1, momento: 'noche', activa: false },
  { id: 'mesa', emoji: '🍽️', nombre: 'Ayudar a poner la mesa', frase: 'Ayuda a poner la mesa', veces: 1, momento: 'tarde', activa: false },
  { id: 'ballet', emoji: '🩰', nombre: 'Ir a ballet', frase: 'Hoy tienes ballet. Baila muy bonito', veces: 1, momento: 'tarde', activa: false, dias: ENTRE_SEMANA },
  { id: 'maleta', emoji: '🎒', nombre: 'Alistar la maleta', frase: 'Alista tu maleta del colegio', veces: 1, momento: 'noche', activa: false, dias: [0, 1, 2, 3, 4] },
  { id: 'abrazo', emoji: '🤗', nombre: 'Dar un abrazo', frase: 'Dale un abrazo bien grande a alguien de tu familia', veces: 1, momento: 'noche', activa: false },
].map((t, i) => ({ dias: TODOS, color: COLORES[i % COLORES.length], ...t }));

const PREMIOS_BASE = [
  { emoji: '🧸', texto: 'Ganaste un juguete' },
  { emoji: '🍕', texto: 'Puedes pedir la comida que más te guste' },
  { emoji: '🎡', texto: 'Ganaste una salida. Dile a tus papás a dónde quieres ir' },
  { emoji: '🍦', texto: 'Ganaste un helado' },
  { emoji: '🎬', texto: 'Ganaste una película en familia con crispetas' },
  { emoji: '🎨', texto: 'Ganaste colores y hojas nuevas para pintar' },
  { emoji: '🛝', texto: 'Ganaste una tarde en el parque' },
  { emoji: '🧁', texto: 'Ganaste hacer un postre con mamá o papá' },
];
const OFICIOS_BASE = [
  { emoji: '🧦', texto: 'Ayudar a emparejar las medias' },
  { emoji: '🍽️', texto: 'Ayudar a poner la mesa' },
  { emoji: '🌿', texto: 'Regar las plantas' },
  { emoji: '🧹', texto: 'Ayudar a barrer' },
  { emoji: '👟', texto: 'Ordenar los zapatos de la entrada' },
  { emoji: '🧺', texto: 'Llevar la ropa sucia al cesto' },
  { emoji: '🐕', texto: 'Llenar el plato de agua del perro' },
  { emoji: '🧽', texto: 'Limpiar la mesa con un trapito' },
];
const MOMENTOS = [
  { id: 'todo', icono: '🌈', nombre: 'Todo el día' },
  { id: 'manana', icono: '☀️', nombre: 'Mañana' },
  { id: 'tarde', icono: '🌤️', nombre: 'Tarde' },
  { id: 'noche', icono: '🌙', nombre: 'Noche' },
];
const ANIMOS = ['¡Muy bien!', '¡Eres una estrella!', '¡Lo hiciste genial!', '¡Bravo!', '¡Qué orgullo!', '¡Súper!'];

function cfgInicial() {
  return { nombre: 'princesa', inicio: hoy(), tareas: TAREAS_BASE, premios: PREMIOS_BASE, oficios: OFICIOS_BASE,
    oficiosActivos: true, premioMinimo: 0, campanita: true, planEstudio: true, version: 2 };
}

// ---------------- Estado ----------------
let db, cfg = null, dias = {}, semanas = {}, voces = {}, cfgFresco = false, diasFrescos = false;
let empezo = false, modalAbierto = null, papasPestana = 'hoy', estadoSync = 'ok', errorSync = '';
const marcas = f => dias[f]?.marcas || {};
const tareasDel = f => (cfg?.tareas || []).filter(t => t.activa && (t.dias || TODOS).includes(dow(f)));

function avanceDia(f) {
  const m = marcas(f); let tot = 0, h = 0;
  tareasDel(f).forEach(t => { tot += t.veces; h += Math.min(m[t.id] || 0, t.veces); });
  const of = dias[f]?.oficio; if (of) { tot += 1; if (of.hecho) h += 1; }
  return { tot, h, p: tot ? h / tot : 0 };
}
// % de la semana que cuenta para el regalo: sábado a jueves (el viernes se abre el regalo)
function avanceSemana(viernes) {
  let tot = 0, h = 0;
  for (let i = -6; i <= -1; i++) {
    const f = sumar(viernes, i); if (f < cfg.inicio || f > hoy()) continue;
    const a = avanceDia(f); tot += a.tot; h += a.h;
  }
  return tot ? h / tot : 1;
}

// ---------------- Voz ----------------
let listaVoces = [], audioActual = null;
function cargarVoces() { if ('speechSynthesis' in window) listaVoces = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); }
if ('speechSynthesis' in window) { speechSynthesis.onvoiceschanged = cargarVoces; cargarVoces(); }
function vozElegida() {
  const n = localStorage.getItem('hadas_voz');
  return listaVoces.find(v => v.name === n)
    || listaVoces.find(v => /es[-_](CO|MX|US|419)/i.test(v.lang) && /female|mujer|paulina|sabina|helena|google/i.test(v.name))
    || listaVoces.find(v => /es[-_](CO|MX|US|419)/i.test(v.lang)) || listaVoces[0];
}
function callar() { if ('speechSynthesis' in window) speechSynthesis.cancel(); if (audioActual) { audioActual.pause(); audioActual = null; } }
function decir(texto, grabacion) {
  return new Promise(res => {
    callar();
    if (grabacion) { const a = new Audio(grabacion); audioActual = a; a.onended = a.onerror = () => res(); a.play().catch(() => res()); return; }
    if (!('speechSynthesis' in window) || !texto) return res();
    const u = new SpeechSynthesisUtterance(texto);
    const v = vozElegida(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-CO';
    u.rate = +(localStorage.getItem('hadas_vel') || 0.9); u.pitch = 1.15;
    u.onend = u.onerror = () => res();
    setTimeout(() => speechSynthesis.speak(u), 60);
    setTimeout(res, Math.max(15000, texto.length * 110));
  });
}
async function decirVarios(...partes) { for (const p of partes) if (p) await (typeof p === 'string' ? decir(p) : decir('', p.grab)); }

// campanita suave (sin ruidos fuertes)
let actx;
function campanita(fiesta) {
  if (cfg && cfg.campanita === false) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    (fiesta ? [523, 659, 784, 1047] : [659, 880]).forEach((fr, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.13;
      o.type = 'sine'; o.frequency.value = fr;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.65);
    });
  } catch (e) { }
}
function brillitos(n = 6) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div'); s.className = 'brillo'; s.textContent = azar(['✨', '⭐', '🌟', '💖', '🦋']);
    s.style.left = (15 + Math.random() * 70) + 'vw'; s.style.top = (45 + Math.random() * 30) + 'vh'; s.style.animationDelay = (i * 0.1) + 's';
    document.body.appendChild(s); setTimeout(() => s.remove(), 2200);
  }
}

// ---------------- Arranque ----------------
async function arrancar() {
  const local = new URLSearchParams(location.search).has('local');
  db = await crearDB((e, msg) => { estadoSync = e; if (e === 'error') { errorSync = msg; pintar(); } }, local);
  if (db.modo === 'firebase') {
    db.au.getRedirectResult(db.auth).catch(e => console.warn(e));
    db.au.onAuthStateChanged(db.auth, u => u ? conectar() : pantallaEntrar());
  } else conectar();
  setInterval(() => { if (diaPintado && diaPintado !== hoy()) { revisarOficio(); pintar(); } }, 60000);
}
let conectado = false;
function conectar() {
  if (conectado) return; conectado = true;
  db.watchDoc('config/general', (d, fresco) => {
    if (!d && fresco) { db.set('config/general', cfgInicial(), false); return; }
    if (d) { cfg = { ...cfgInicial(), ...d }; cfgFresco = cfgFresco || fresco; if (fresco) migrar(); }
    revisarOficio(); pintar(); if (papasAbierto) pintarPapas();
  });
  db.watchCol('dias', (docs, fresco) => { dias = {}; docs.forEach(d => dias[d.id] = d); diasFrescos = diasFrescos || fresco; revisarOficio(); pintar(); if (papasAbierto) pintarPapas(); });
  db.watchCol('semanas', docs => { semanas = {}; docs.forEach(d => semanas[d.id] = d); pintar(); if (papasAbierto) pintarPapas(); });
  db.watchCol('voces', docs => { voces = {}; docs.forEach(d => voces[d.id] = d.audio); if (papasAbierto) pintarPapas(); });
}

// Tareas que se agregaron después de la primera versión (se suman una sola vez)
const NUEVAS_V2 = ['piano', 'descanso'];
function migrar() {
  if ((cfg.version || 1) >= 2) return;
  const tiene = new Set(cfg.tareas.map(t => t.id));
  const iEst = cfg.tareas.findIndex(t => t.id === 'estudiar');
  NUEVAS_V2.filter(id => !tiene.has(id)).reverse().forEach(id => cfg.tareas.splice(iEst + 1, 0, TAREAS_BASE.find(t => t.id === id)));
  cfg.version = 2; cfg.planEstudio = cfg.planEstudio !== false;
  db.set('config/general', cfg, false);
}

function pantallaEntrar() {
  conectado = false;
  $('#app').innerHTML = `<div class="card" style="text-align:center;margin-top:12vh;padding:24px">
    <div style="font-size:90px">🧚‍♀️🌈</div><h2>Mi Mundo Mágico</h2>
    <p style="color:var(--suave)">Para un adulto de la familia: entra una sola vez con tu cuenta de Google en este aparato.
    Así las tareas se ven igual en todos los celulares.</p>
    <button class="baprender" id="bEntrar">Entrar con Google</button>
    <p id="msgEntrar" class="muted"></p></div>`;
  $('#bEntrar').onclick = async () => { try { await db.entrar(); } catch (e) { $('#msgEntrar').textContent = 'No se pudo entrar: ' + e.message; } };
}

// ---------------- Misión de ayuda (castigo suave del día siguiente) ----------------
let revisando = false;
async function revisarOficio() {
  if (!cfg || !cfgFresco || !diasFrescos || revisando) return;
  const f = hoy(); if (dias[f] && 'oficio' in dias[f]) return;
  const ay = sumar(f, -1);
  let oficio = null;
  if (cfg.oficiosActivos && ay >= cfg.inicio && cfg.oficios.length) {
    const m = marcas(ay);
    const falto = tareasDel(ay).filter(t => (m[t.id] || 0) < t.veces);
    if (falto.length) {
      const o = cfg.oficios[hash(f) % cfg.oficios.length];
      oficio = { emoji: o.emoji, texto: o.texto, motivo: falto.map(t => t.nombre), hecho: false };
    }
  }
  revisando = true;
  await db.set('dias/' + f, { oficio });
  revisando = false;
}

// ---------------- Pantalla de la niña ----------------
let diaPintado = null;
function arcoiris(p) {
  const cols = ['#ff8a9a', '#ffb36b', '#ffe066', '#8fdc8a', '#7cc8f2', '#8d9df0', '#c49af0'];
  const llenos = Math.round(p * 7);
  let arcos = '';
  cols.forEach((c, i) => {
    const r = 92 - i * 11;
    arcos += `<path d="M ${110 - r} 104 A ${r} ${r} 0 0 1 ${110 + r} 104" fill="none" stroke="${i < llenos ? c : '#efe8f6'}" stroke-width="10" stroke-linecap="round"/>`;
  });
  return `<svg viewBox="0 0 220 120" aria-hidden="true">${arcos}
    <text x="18" y="116" font-size="26">☁️</text><text x="172" y="116" font-size="26">☁️</text>
    ${p >= 1 ? '<text x="94" y="78" font-size="30">🧚‍♀️</text>' : ''}</svg>`;
}

function pintar() {
  if (!cfg) return;
  if (errorSync) {
    $('#app').innerHTML = `<div class="card aviso error" style="margin-top:10vh"><b>⚠️ ${esc(errorSync)}</b><br>
      Entraste con: ${esc(db.usuario().correo || '')}<br><br>Si el correo es de la familia, falta agregarlo en las reglas de Firebase (paso 1 de la guía de la app de la niña).<br><br>
      <button class="btn" id="bSalirErr">Salir y entrar con otro correo</button></div>`;
    $('#bSalirErr').onclick = () => db.salir().then(() => location.reload());
    return;
  }
  if (!empezo) {
    $('#app').innerHTML = `<div class="bienvenida" id="bienv"><div class="hada salta">🧚‍♀️</div>
      <b>¡Hola, ${esc(cfg.nombre)}!</b><div class="mano">👆</div></div>`;
    $('#bienv').onclick = () => {
      empezo = true; campanita(true); pintar();
      const a = avanceDia(hoy());
      decir(a.p >= 1 ? `¡Hola, ${cfg.nombre}! Hoy ya completaste todo tu arcoíris. ¡Eres increíble!`
        : `¡Hola, ${cfg.nombre}! Toca un dibujo para saber qué hacer.`);
    };
    return;
  }
  const f = hoy(); diaPintado = f;
  const a = avanceDia(f);
  const m = marcas(f);
  const vie = viernesDe(f);

  // semana sábado → viernes
  let semana = '';
  for (let i = -6; i <= 0; i++) {
    const d = sumar(vie, i), av = avanceDia(d), pasado = d < f;
    const clase = d === f ? 'hoy' : '';
    const lleno = d <= f && d >= cfg.inicio && av.tot && av.p >= 1;
    const medio = !lleno && d < f && d >= cfg.inicio && av.p >= 0.5;
    const icono = dow(d) === 5 ? '🎁' : lleno ? '⭐' : medio ? '🌙' : pasado && d >= cfg.inicio ? '·' : '';
    semana += `<button class="dia ${clase} ${lleno ? 'lleno' : ''} ${medio ? 'medio' : ''}" data-dia="${d}"><span class="bola">${icono}</span>${LETRA_DIA[dow(d)]}</button>`;
  }

  // regalo (viernes, sábado y domingo)
  let regalo = '';
  const vr = viernesDelRegalo(f);
  if (vr && vr >= cfg.inicio) {
    const s = semanas[vr];
    if (!s) regalo = `<div class="card regalo" id="bRegalo"><div class="emo salta">🎁</div><div><b>¡Es viernes!</b><small>Toca tu regalo 👆</small></div></div>`;
    else if (s.premio) regalo = `<div class="card regalo" id="bRegalo"><div class="emo">${esc(s.premio.emoji)}</div><div><b>Tu premio de la semana</b><small>${s.entregado ? '✅ ¡Ya lo recibiste!' : 'Díselo a papá y mamá'}</small></div></div>`;
    else regalo = `<div class="card regalo" id="bRegalo" style="opacity:.75"><div class="emo">🌱</div><div><b>El próximo viernes</b><small>Haz tus tareas para ganar tu regalo</small></div></div>`;
  }

  // misión de ayuda
  let mision = '';
  const of = dias[f]?.oficio;
  if (of) mision = `<div class="card mision ${of.hecho ? 'lista' : ''}" id="bMision"><div class="emo ${of.hecho ? '' : 'salta'}">${esc(of.emoji)}</div>
    <div><b>Misión de ayuda</b><small>${of.hecho ? '✅ ¡Cumplida!' : esc(of.texto)}</small></div></div>`;

  // tareas por momento
  let tareas = '';
  for (const mo of MOMENTOS) {
    const lista = tareasDel(f).filter(t => (t.momento || 'todo') === mo.id);
    if (!lista.length) continue;
    tareas += `<div class="momento"><span>${mo.icono}</span>${mo.nombre}</div><div class="grid">`;
    for (const t of lista) {
      const n = Math.min(m[t.id] || 0, t.veces), lista2 = n >= t.veces;
      if (t.juego && conPlan()) {
        const te = temaDel(f), esLetra = /^[A-Z ]+$/.test(te.simbolo);
        tareas += `<button class="tarea ${lista2 ? 'lista' : ''}" style="--c:${esc(t.color)}" data-t="${esc(t.id)}">
          <span class="emo ${esLetra ? 'letraT' : ''}">${esc(te.simbolo)}</span><span class="nom">📚 ${esc(te.titulo)}</span>${lista2 ? '<span class="ok">✔</span>' : ''}</button>`;
        continue;
      }
      const puntos = t.veces > 1 ? `<div class="puntos">${Array.from({ length: t.veces }, (_, i) => `<i class="${i < n ? 'si' : ''}"></i>`).join('')}</div>` : '';
      tareas += `<button class="tarea ${lista2 ? 'lista' : ''}" style="--c:${esc(t.color)}" data-t="${esc(t.id)}">
        <span class="emo">${esc(t.emoji)}</span><span class="nom">${esc(t.nombre)}</span>${puntos}${lista2 ? '<span class="ok">✔</span>' : ''}</button>`;
    }
    tareas += `</div>`;
  }

  const sync = db.modo === 'local' ? 'solo este aparato' : estadoSync === 'ok' ? '☁️ al día' : '⏳ guardando…';
  $('#app').innerHTML = `
    <div class="top"><div class="hola">🧚‍♀️ ${esc(cfg.nombre)}<small>${fechaLarga(f)}</small></div>
      <div class="estado">${sync}</div><button class="candado" id="bPapas" title="Papás">🔒</button></div>
    <div class="card arco" id="bArco">${arcoiris(a.p)}<div class="cuenta"><small>${a.p >= 1 ? '🏆' : '⭐'}</small>${a.h}/${a.tot}</div></div>
    <div class="card semana">${semana}</div>
    ${regalo}${mision}${tareas}`;

  $('#bPapas').onclick = abrirCandado;
  $('#bArco').onclick = () => { const r = a.tot - a.h; decir(r <= 0 ? '¡Completaste todo tu arcoíris de hoy! ¡Eres una estrella!' : `Te ${r === 1 ? 'falta' : 'faltan'} ${r} para completar tu arcoíris.`); };
  document.querySelectorAll('.dia').forEach(b => b.onclick = () => tocarDia(b.dataset.dia));
  document.querySelectorAll('.tarea').forEach(b => b.onclick = () => abrirTarea(b.dataset.t));
  if ($('#bRegalo')) $('#bRegalo').onclick = () => tocarRegalo(vr);
  if ($('#bMision')) $('#bMision').onclick = abrirMision;
  if (modalAbierto) modalAbierto();
}

function tocarDia(d) {
  const f = hoy();
  if (dow(d) === 5 && d > f) { const n = Math.round((new Date(d + 'T12:00') - new Date(f + 'T12:00')) / 864e5); return decir(`El regalo llega el viernes. ${n === 1 ? 'Falta un día' : `Faltan ${n} días`}.`); }
  if (d > f) return decir(`Ese día todavía no llega.`);
  const a = avanceDia(d);
  if (d === f) return decir(a.p >= 1 ? 'Hoy completaste todo. ¡Muy bien!' : 'Hoy es este día. ¡Vamos, tú puedes!');
  decir(a.p >= 1 ? `El ${NOMBRE_DIA[dow(d)]} hiciste todo. ¡Ganaste una estrella!` : a.p >= 0.5 ? `El ${NOMBRE_DIA[dow(d)]} hiciste casi todo.` : `El ${NOMBRE_DIA[dow(d)]} faltaron cosas.`);
}

// ---------------- Ventana de una tarea ----------------
function cerrarModal() { modalAbierto = null; $('#capa').innerHTML = ''; }
function fraseTarea(t, n) {
  const base = t.frase.replace(/[.\s]+$/, '');
  if (n >= t.veces) return `Ya lo hiciste. ¡Muy bien!`;
  if (t.veces > 1) return `${base}. Toca el verde cada vez que lo hagas. Llevas ${n} de ${t.veces}.`;
  return `${base}. Toca el verde si ya lo hiciste.`;
}
const conPlan = () => cfg && cfg.planEstudio !== false;
function abrirTarea(id, hablar = true) {
  const t = cfg.tareas.find(x => x.id === id); if (!t) return;
  if (t.juego && conPlan()) return abrirEstudio(t, hablar);
  const dibujar = () => {
    const n = Math.min(marcas(hoy())[id] || 0, t.veces), lista = n >= t.veces;
    const puntos = t.veces > 1 ? `<div class="puntos grandes">${Array.from({ length: t.veces }, (_, i) => `<i class="${i < n ? 'si' : ''}"></i>`).join('')}</div>` : '';
    $('#capa').innerHTML = `<div class="velo" id="velo"><div class="modal" style="--c:${esc(t.color)}">
      <button class="x" id="mX" aria-label="Cerrar">✕</button>
      <div class="grande">${esc(t.emoji)}</div><div class="titulo">${esc(t.nombre)}</div>${puntos}
      <div class="botones">${lista ? '<div style="font-size:90px">🌟</div>' : '<button class="bverde" id="mSi" aria-label="Ya lo hice">✔</button>'}
        <button class="boir" id="mOir" aria-label="Escuchar otra vez">🔊</button></div>
      ${t.juego ? '<button class="baprender" id="mJuego">⭐ Jugar a aprender</button>' : ''}
      ${n > 0 ? '<button class="bquitar" id="mQuitar">↩ me equivoqué</button>' : ''}
    </div></div>`;
    $('#velo').onclick = e => { if (e.target.id === 'velo') { callar(); cerrarModal(); } };
    $('#mX').onclick = () => { callar(); cerrarModal(); };
    $('#mOir').onclick = () => hablarTarea(t);
    if ($('#mSi')) $('#mSi').onclick = () => marcar(t);
    if ($('#mJuego')) $('#mJuego').onclick = () => abrirJuego(t);
    if ($('#mQuitar')) $('#mQuitar').onclick = () => { db.set('dias/' + hoy(), { marcas: { [t.id]: Math.max(0, n - 1) } }); decir('Listo, lo quité.'); };
  };
  modalAbierto = dibujar; dibujar();
  if (hablar) hablarTarea(t);
}
function hablarTarea(t) {
  const n = Math.min(marcas(hoy())[t.id] || 0, t.veces);
  if (voces[t.id] && n < t.veces) return decirVarios({ grab: voces[t.id] }, t.veces > 1 ? `Llevas ${n} de ${t.veces}.` : '');
  decir(fraseTarea(t, n));
}
async function marcar(t) {
  const f = hoy(), n = Math.min(marcas(f)[t.id] || 0, t.veces) + 1;
  await db.set('dias/' + f, { marcas: { [t.id]: n } });
  const a = avanceDia(f), completa = n >= t.veces;
  campanita(a.p >= 1); brillitos(completa ? 8 : 4);
  const animo = azar(ANIMOS);
  if (a.p >= 1) { decir(`${animo} ¡Completaste todo tu arcoíris de hoy!`); setTimeout(cerrarModal, 1400); }
  else if (!completa) decir(`${animo} Llevas ${n} de ${t.veces}.`);
  else { decir(t.veces > 1 ? `${animo} ¡Completaste las ${t.veces}!` : animo); setTimeout(cerrarModal, 1400); }
}

// ---------------- Estudio del día (plan del mes) ----------------
let leyendoPaso = -1;
function abrirEstudio(t, hablar = true) {
  const f = hoy(), te = temaDel(f);
  const hechos = () => dias[f]?.estudio || {};
  const dibujar = () => {
    const n = Math.min(marcas(f)[t.id] || 0, t.veces), lista = n >= t.veces, h = hechos();
    const esLetra = /^[A-Z ]+$/.test(te.simbolo);
    $('#capa').innerHTML = `<div class="velo" id="velo"><div class="modal estudio" style="--c:${esc(t.color)}">
      <button class="x" id="mX" aria-label="Cerrar">✕</button>
      <div class="grande ${esLetra ? 'letraG' : ''}">${esc(te.simbolo)}</div><div class="titulo">${esc(te.titulo)}</div>
      <div class="pasos">${te.pasos.map((p, i) => `<button class="paso ${h['p' + i] ? 'hecho' : ''} ${leyendoPaso === i ? 'leyendo' : ''}" data-paso="${i}">
        <span class="num">${i + 1}</span><span class="pe">${esc(p.emoji)}</span><span class="pt">${esc(p.texto)}</span><span class="pc2">${h['p' + i] ? '✔' : '🔊'}</span></button>`).join('')}</div>
      <button class="baprender" id="mJuego">⭐ Jugar a aprender</button>
      <div class="botones">${lista ? '<div style="font-size:90px">🌟</div>' : '<button class="bverde" id="mSi" aria-label="Ya terminé">✔</button>'}
        <button class="boir" id="mOir" aria-label="Escuchar otra vez">🔊</button></div>
      ${n > 0 ? '<button class="bquitar" id="mQuitar">↩ me equivoqué</button>' : ''}
    </div></div>`;
    const parar = () => { leerTodo.token = null; callar(); leyendoPaso = -1; };
    $('#velo').onclick = e => { if (e.target.id === 'velo') { parar(); cerrarModal(); } };
    $('#mX').onclick = () => { parar(); cerrarModal(); };
    $('#mOir').onclick = leerTodo;
    $('#mJuego').onclick = () => { parar(); abrirJuego(t, te); };
    if ($('#mSi')) $('#mSi').onclick = () => { parar(); marcar(t); };
    if ($('#mQuitar')) $('#mQuitar').onclick = () => { db.set('dias/' + f, { marcas: { [t.id]: Math.max(0, n - 1) } }); decir('Listo, lo quité.'); };
    document.querySelectorAll('.paso').forEach(b => b.onclick = async () => {
      const i = +b.dataset.paso; leerTodo.token = null;
      if (leyendoPaso === i || hechos()['p' + i]) {
        // segundo toque: lo marca como hecho (o lo desmarca)
        const ya = !!hechos()['p' + i];
        leyendoPaso = -1;
        await db.set('dias/' + f, { estudio: { ['p' + i]: !ya } });
        if (!ya) { campanita(false); brillitos(3); decir(azar(ANIMOS)); } else dibujar();
        return;
      }
      leyendoPaso = i; dibujar();
      await decir(`Paso ${i + 1}. ${te.pasos[i].texto} Cuando lo hagas, toca otra vez este paso.`);
    });
  };
  const leerTodo = async () => {
    const n = Math.min(marcas(f)[t.id] || 0, t.veces);
    if (n >= t.veces) return decir(`Ya terminaste de estudiar hoy. ¡Muy bien!`);
    leyendoPaso = -1;
    callar();
    const textos = [`¡Hola, ${cfg.nombre}! ${te.intro}`, ...te.pasos.map((p, i) => `${['Primero', 'Después', 'Luego', 'Después', 'Luego', 'Y por último'][Math.min(i, 5)]}: ${p.texto}`),
      'Toca cada paso para escucharlo otra vez. Cuando termines todo, toca el verde.'];
    if (te.pasos.length > 1) textos[textos.length - 2] = textos[textos.length - 2].replace(/^[^:]+:/, 'Y por último:');
    const token = {}; leerTodo.token = token;
    for (let k = 0; k < textos.length; k++) {
      if (leerTodo.token !== token) return;
      leyendoPaso = k >= 1 && k <= te.pasos.length ? k - 1 : -1; if (modalAbierto === dibujar) dibujar();
      await decir(textos[k]);
    }
    leyendoPaso = -1; if (modalAbierto === dibujar) dibujar();
  };
  modalAbierto = dibujar; dibujar();
  if (hablar) leerTodo();
}

function abrirMision() {
  const f = hoy();
  const dibujar = () => {
    const of = dias[f]?.oficio; if (!of) return cerrarModal();
    $('#capa').innerHTML = `<div class="velo" id="velo"><div class="modal" style="--c:#a8d8ff">
      <button class="x" id="mX">✕</button><div class="grande">${esc(of.emoji)}</div>
      <div class="titulo">Misión de ayuda</div><div class="sub">${esc(of.texto)}</div>
      <div class="botones">${of.hecho ? '<div style="font-size:90px">🌟</div>' : '<button class="bverde" id="mSi">✔</button>'}<button class="boir" id="mOir">🔊</button></div></div></div>`;
    $('#velo').onclick = e => { if (e.target.id === 'velo') { callar(); cerrarModal(); } };
    $('#mX').onclick = () => { callar(); cerrarModal(); };
    $('#mOir').onclick = hablar;
    if ($('#mSi')) $('#mSi').onclick = async () => {
      await db.set('dias/' + f, { oficio: { hecho: true } });
      campanita(true); brillitos(8); decir('¡Misión cumplida! Ayudaste mucho en la casa. ¡Gracias!');
      setTimeout(cerrarModal, 1600);
    };
  };
  const hablar = () => {
    const of = dias[f]?.oficio; if (!of) return;
    if (of.hecho) return decir('Ya cumpliste tu misión. ¡Gracias por ayudar!');
    const faltas = (of.motivo || []).map(x => x.toLowerCase());
    const motivo = faltas.length ? `Ayer faltó: ${faltas.length > 1 ? faltas.slice(0, -1).join(', ') + ' y ' + faltas.at(-1) : faltas[0]}. ` : '';
    decir(`${motivo}Hoy tienes una misión de ayuda: ${of.texto}. Toca el verde cuando la termines.`);
  };
  modalAbierto = dibujar; dibujar(); hablar();
}

// ---------------- Regalo del viernes ----------------
async function tocarRegalo(vr) {
  let s = semanas[vr];
  if (!s) {
    const p = avanceSemana(vr);
    if (cfg.premioMinimo && p * 100 < cfg.premioMinimo) {
      await db.set('semanas/' + vr, { premio: null, porcentaje: Math.round(p * 100) }, false);
      return decir('Esta semana faltaron varias tareas. Si haces todas tus tareas, el próximo viernes tendrás un regalo. ¡Tú puedes!');
    }
    const anterior = semanas[sumar(vr, -7)]?.premio?.texto;
    const opciones = cfg.premios.filter(x => x.texto !== anterior);
    const premio = azar(opciones.length ? opciones : cfg.premios);
    if (!premio) return decir('Pídeles a tus papás que pongan premios.');
    await db.set('semanas/' + vr, { premio, porcentaje: Math.round(p * 100), entregado: false }, false);
    s = { premio };
    abrirPremio(s, true);
  } else if (s.premio) abrirPremio(s, false);
  else decir('Esta semana no hubo regalo. Si haces todas tus tareas, el próximo viernes tendrás uno. ¡Tú puedes!');
}
function abrirPremio(s, nuevo) {
  $('#capa').innerHTML = `<div class="velo" id="velo"><div class="modal" style="--c:#ffd36e">
    <button class="x" id="mX">✕</button><div class="grande ${nuevo ? 'salta' : ''}">${esc(s.premio.emoji)}</div>
    <div class="titulo">${esc(s.premio.texto)}</div>
    <div class="botones"><button class="boir" id="mOir">🔊</button></div></div></div>`;
  modalAbierto = null;
  const hablar = () => decir(`${nuevo ? '¡Felicidades! Abriste tu regalo. ' : ''}${s.premio.texto}. Díselo a papá y a mamá.`);
  $('#velo').onclick = e => { if (e.target.id === 'velo') { callar(); cerrarModal(); } };
  $('#mX').onclick = () => { callar(); cerrarModal(); };
  $('#mOir').onclick = hablar;
  if (nuevo) { campanita(true); brillitos(12); }
  hablar();
}

// ---------------- Juego de aprender (cuenta como «Estudiar») ----------------
const COSAS = ['🦋', '⭐', '🌸', '🍓', '🐞', '🎈', '🐟', '🍎'];
const NOMBRE_COSA = { '🦋': 'mariposas', '⭐': 'estrellas', '🌸': 'flores', '🍓': 'fresas', '🐞': 'mariquitas', '🎈': 'globos', '🐟': 'pececitos', '🍎': 'manzanas' };
const COLORES_J = [['rojo', '#ef4444'], ['azul', '#3b82f6'], ['amarillo', '#facc15'], ['verde', '#22c55e'], ['rosado', '#f472b6'], ['morado', '#a855f7'], ['naranja', '#fb923c']];
const LETRAS = [['A', 'abeja 🐝'], ['E', 'elefante 🐘'], ['I', 'iglesia ⛪'], ['O', 'oso 🐻'], ['U', 'uvas 🍇'], ['M', 'mamá 👩'], ['P', 'papá 👨'], ['S', 'sol ☀️'], ['L', 'luna 🌙']];
const FIGURAS = [['círculo', '●'], ['cuadrado', '■'], ['triángulo', '▲'], ['estrella', '★'], ['corazón', '♥']];
const RONDAS = 8;
function nuevaPregunta() {
  const tipo = azar(['contar', 'contar', 'color', 'letra', 'figura', 'numero']);
  if (tipo === 'contar') {
    const n = 1 + Math.floor(Math.random() * 6), cosa = azar(COSAS);
    const ops = mezclarArr([n, ...mezclarArr([1, 2, 3, 4, 5, 6, 7].filter(x => x !== n)).slice(0, 2)]);
    return { voz: `¿Cuántas ${NOMBRE_COSA[cosa]} hay? Toca el número.`, muestra: cosa.repeat(n), ops: ops.map(x => ({ v: x, html: x })), bien: n, decirBien: `¡Sí! Hay ${n}.` };
  }
  if (tipo === 'numero') {
    const n = Math.floor(Math.random() * 10) + 1;
    const ops = mezclarArr([n, ...mezclarArr([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== n)).slice(0, 2)]);
    return { voz: `Toca el número ${n}.`, muestra: '', ops: ops.map(x => ({ v: x, html: x })), bien: n, decirBien: `¡Sí! Ese es el ${n}.` };
  }
  if (tipo === 'color') {
    const ops = mezclarArr(COLORES_J).slice(0, 3), c = azar(ops);
    return { voz: `Toca el color ${c[0]}.`, muestra: '', color: true, ops: ops.map(x => ({ v: x[0], html: '', fondo: x[1] })), bien: c[0], decirBien: `¡Sí! Ese es el ${c[0]}.` };
  }
  if (tipo === 'letra') {
    const ops = mezclarArr(LETRAS).slice(0, 3), l = azar(ops);
    return { voz: `Toca la letra ${l[0]}. ${l[0]} de ${l[1].split(' ')[0]}.`, muestra: l[1].split(' ')[1], ops: ops.map(x => ({ v: x[0], html: x[0] })), bien: l[0], decirBien: `¡Sí! ${l[0]} de ${l[1].split(' ')[0]}.` };
  }
  const ops = mezclarArr(FIGURAS).slice(0, 3), fg = azar(ops);
  return { voz: `Toca el ${fg[0]}.`, muestra: '', ops: ops.map(x => ({ v: x[0], html: `<span style="color:${azar(COLORES_J)[1]}">${x[1]}</span>` })), bien: fg[0], decirBien: `¡Sí! Es un ${fg[0]}.` };
}
function abrirJuego(t, tema) {
  let ronda = 0, estrellas = 0, q, bloqueado = false;
  modalAbierto = null;
  const salir = () => { callar(); cerrarModal(); };
  const siguiente = () => {
    if (ronda >= RONDAS) {
      campanita(true); brillitos(12);
      $('#capa').innerHTML = `<div class="velo"><div class="modal juego" style="--c:#ffd36e"><div class="grande salta">🏆</div>
        <div class="titulo">¡Ganaste ${estrellas} estrellas!</div><div class="estrellas">${'⭐'.repeat(estrellas)}</div>
        <button class="baprender" id="jFin">✔ Listo</button></div></div>`;
      const n = marcas(hoy())[t.id] || 0;
      if (n < t.veces) db.set('dias/' + hoy(), { marcas: { [t.id]: n + 1 } });
      decir('¡Excelente! Terminaste de estudiar. ¡Eres muy inteligente!');
      $('#jFin').onclick = salir;
      return;
    }
    q = tema ? preguntaDelTema(tema) : nuevaPregunta(); bloqueado = false;
    $('#capa').innerHTML = `<div class="velo"><div class="modal juego" style="--c:#c49af0">
      <button class="x" id="jX">✕</button>
      <div class="estrellas">${'⭐'.repeat(estrellas)}${'☆'.repeat(RONDAS - ronda)}</div>
      <div class="muestra">${q.muestra}</div>
      <div class="opciones">${q.ops.map((o, i) => `<button class="op ${q.color ? 'color' : ''}" data-i="${i}" ${o.fondo ? `style="background:${o.fondo}"` : ''}>${o.html}</button>`).join('')}</div>
      <button class="boir" id="jOir">🔊</button></div></div>`;
    $('#jX').onclick = salir;
    $('#jOir').onclick = () => decir(q.voz);
    document.querySelectorAll('.op').forEach(b => b.onclick = async () => {
      if (bloqueado) return;
      const o = q.ops[+b.dataset.i];
      if (o.v === q.bien) {
        bloqueado = true; estrellas++; ronda++; campanita(false); brillitos(3);
        await decir(q.decirBien); siguiente();
      } else { b.classList.add('no'); decir('Casi. Intenta otra vez.'); }
    });
    decir(q.voz);
  };
  siguiente();
}

// ---------------- Candado de papás ----------------
let papasAbierto = false;
function abrirCandado() {
  callar();
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  $('#capa').innerHTML = `<div class="velo" id="velo"><div class="modal" style="font-family:system-ui">
    <button class="x" id="mX">✕</button><div style="font-size:50px">🔒</div>
    <div class="titulo" style="font-size:18px">Zona de papás</div>
    <p class="muted">Para entrar, escribe cuánto es <b>${a} × ${b}</b></p>
    <input id="cRes" type="number" inputmode="numeric" style="font-size:24px;width:140px;text-align:center;border:2px solid #d9cde8;border-radius:12px;padding:8px">
    <p><button class="btn" id="cOk">Entrar</button></p></div></div>`;
  $('#mX').onclick = cerrarModal;
  $('#velo').onclick = e => { if (e.target.id === 'velo') cerrarModal(); };
  const ok = () => { if (+$('#cRes').value === a * b) { cerrarModal(); papasAbierto = true; pintarPapas(); } else { $('#cRes').value = ''; $('#cRes').placeholder = 'intenta otra vez'; } };
  $('#cOk').onclick = ok; $('#cRes').onkeydown = e => { if (e.key === 'Enter') ok(); };
  setTimeout(() => $('#cRes')?.focus(), 50);
}

// ---------------- Zona de papás ----------------
let tGuardar;
function guardarCfg(inmediato) {
  clearTimeout(tGuardar);
  const g = () => db.set('config/general', cfg, false);
  if (inmediato) g(); else tGuardar = setTimeout(g, 700);
}
const sw = (id, on) => `<label class="sw"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span></span></label>`;

function pintarPapas() {
  if (!papasAbierto || !cfg) return;
  // no repintar mientras escriben en un campo
  const act = document.activeElement;
  if (act && act.closest && act.closest('.papas') && /INPUT|TEXTAREA|SELECT/.test(act.tagName) && act.type !== 'checkbox') return;
  const P = [['hoy', '📅 Hoy'], ['tareas', '✅ Tareas'], ['premios', '🎁 Premios'], ['oficios', '🧹 Misiones'], ['estudio', '📚 Estudio'], ['historial', '📊 Semanas'], ['ajustes', '⚙️ Ajustes']];
  let el = $('#papas');
  const scroll = el ? el.scrollTop : 0;
  if (!el) { el = document.createElement('div'); el.id = 'papas'; el.className = 'papas'; document.body.appendChild(el); }
  el.innerHTML = `<header><h2>🔒 Zona de papás</h2><button id="pCerrar">Volver a la app de ${esc(cfg.nombre)}</button></header>
    <div class="pestanas">${P.map(([k, n]) => `<button data-p="${k}" class="${papasPestana === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="cont">${({ hoy: pHoy, tareas: pTareas, premios: pPremios, oficios: pOficios, historial: pHistorial, ajustes: pAjustes, estudio: pEstudio })[papasPestana]()}</div>`;
  el.scrollTop = scroll;
  $('#pCerrar').onclick = () => { papasAbierto = false; el.remove(); pintar(); };
  el.querySelectorAll('.pestanas button').forEach(b => b.onclick = () => { papasPestana = b.dataset.p; el.scrollTop = 0; pintarPapas(); });
  ({ hoy: eHoy, tareas: eTareas, premios: ePremios, oficios: eOficios, historial: () => { }, ajustes: eAjustes, estudio: eEstudio })[papasPestana](el);
}

// --- Hoy
function pHoy() {
  const f = hoy(), m = marcas(f), a = avanceDia(f), of = dias[f]?.oficio;
  const vr = viernesDelRegalo(f), s = vr ? semanas[vr] : null, vie = viernesDe(f);
  let h = `<div class="pc"><h3>${fechaLarga(f)} · ${a.h} de ${a.tot} (${Math.round(a.p * 100)} %)</h3>
    <p class="muted">Aquí pueden corregir lo que marcó (o marcar por ella). Lo que quede sin hacer hoy genera mañana una «misión de ayuda».</p>`;
  for (const t of tareasDel(f)) {
    const n = Math.min(m[t.id] || 0, t.veces);
    h += `<div class="filaT"><div class="e">${esc(t.emoji)}</div><div>${esc(t.nombre)}</div>
      <div class="cnt"><button data-menos="${t.id}">−</button><b>${n}/${t.veces}</b><button data-mas="${t.id}">+</button></div></div>`;
  }
  h += `</div>`;
  if (of) h += `<div class="pc"><h3>🧹 Misión de ayuda de hoy: ${esc(of.emoji)} ${esc(of.texto)} ${of.hecho ? '✅' : ''}</h3>
    <p class="muted">Porque ayer faltó: ${esc((of.motivo || []).join(', '))}</p>
    <div class="fila"><button class="btn sec" id="hOfHecho">${of.hecho ? 'Marcar como NO hecha' : 'Marcar como hecha'}</button>
    <button class="btn sec" id="hOfOtra">Cambiar por otra</button><button class="btn peligro" id="hOfPerdon">Perdonar (quitarla)</button></div></div>`;
  else h += `<div class="pc"><h3>🧹 Hoy no hay misión de ayuda</h3><p class="muted">${cfg.oficiosActivos ? 'Ayer cumplió todo (o era el primer día).' : 'Las misiones están apagadas en la pestaña 🧹.'}</p></div>`;
  if (s?.premio) h += `<div class="pc"><h3>🎁 Premio de esta semana: ${esc(s.premio.emoji)} ${esc(s.premio.texto)}</h3>
    <div class="fila"><label class="fila">${sw('hEntregado', s.entregado)} Ya se lo dimos</label>
    <button class="btn sec chico" id="hOtroPremio">Cambiar premio</button></div></div>`;
  else if (vr && s && !s.premio) h += `<div class="pc"><h3>🎁 Esta semana no hubo premio (cumplió ${s.porcentaje} %)</h3><button class="btn sec chico" id="hDarPremio">Darle premio de todas formas</button></div>`;
  else h += `<div class="pc"><h3>🎁 Próximo regalo: viernes ${new Date(vie + 'T12:00').getDate()}</h3>
    <p class="muted">Esta semana va en ${Math.round(avanceSemana(vie) * 100)} %. ${cfg.premioMinimo ? `Necesita ${cfg.premioMinimo} % para ganarlo.` : 'El regalo sale siempre el viernes.'}</p></div>`;
  return h;
}
function eHoy(el) {
  const f = hoy();
  el.querySelectorAll('[data-mas],[data-menos]').forEach(b => b.onclick = () => {
    const id = b.dataset.mas || b.dataset.menos, t = cfg.tareas.find(x => x.id === id);
    const n = Math.min(marcas(f)[id] || 0, t.veces) + (b.dataset.mas ? 1 : -1);
    db.set('dias/' + f, { marcas: { [id]: Math.max(0, Math.min(t.veces, n)) } });
  });
  const of = dias[f]?.oficio;
  if ($('#hOfHecho')) $('#hOfHecho').onclick = () => db.set('dias/' + f, { oficio: { hecho: !of.hecho } });
  if ($('#hOfOtra')) $('#hOfOtra').onclick = () => { const o = azar(cfg.oficios.filter(x => x.texto !== of.texto)) || cfg.oficios[0]; db.set('dias/' + f, { oficio: { emoji: o.emoji, texto: o.texto, hecho: false } }); };
  if ($('#hOfPerdon')) $('#hOfPerdon').onclick = () => db.set('dias/' + f, { oficio: null });
  const vr = viernesDelRegalo(f);
  if ($('#hEntregado')) $('#hEntregado').onchange = e => db.set('semanas/' + vr, { entregado: e.target.checked });
  if ($('#hOtroPremio')) $('#hOtroPremio').onclick = () => { const act = semanas[vr].premio.texto; db.set('semanas/' + vr, { premio: azar(cfg.premios.filter(x => x.texto !== act)) || cfg.premios[0], entregado: false }); };
  if ($('#hDarPremio')) $('#hDarPremio').onclick = () => db.set('semanas/' + vr, { premio: azar(cfg.premios), entregado: false });
}

// --- Tareas
let grabando = null;
function pTareas() {
  let h = `<div class="aviso">Prende o apaga tareas, cambia el dibujo (pega un emoji), lo que dice la voz y los días.
    La app agrega sola «toca el verde si ya lo hiciste». Con 🎙️ pueden grabar su propia voz para esa tarea
    (digan la frase completa, por ejemplo: «Cepíllate los dientes, toca el verde cuando termines»).</div>`;
  cfg.tareas.forEach((t, i) => {
    h += `<div class="ed ${t.activa ? '' : 'apagada'}" data-i="${i}">
      <div class="cab">${sw('ac' + i, t.activa)}<input type="text" class="e" data-k="emoji" value="${esc(t.emoji)}">
        <input type="text" data-k="nombre" value="${esc(t.nombre)}">
        <button class="btn sec chico" data-up="${i}" title="Subir">↑</button></div>
      <label>Lo que dice la voz</label><input type="text" data-k="frase" value="${esc(t.frase)}">
      <div class="fila" style="margin-top:6px">
        <div><label>Veces al día</label><select data-k="veces">${[1, 2, 3, 4, 5].map(n => `<option ${n === t.veces ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div><label>Momento</label><select data-k="momento">${MOMENTOS.map(mo => `<option value="${mo.id}" ${mo.id === (t.momento || 'todo') ? 'selected' : ''}>${mo.icono} ${mo.nombre}</option>`).join('')}</select></div>
        <div><label>Color</label><input type="color" data-k="color" value="${esc(t.color)}" style="width:50px;height:36px;padding:2px"></div>
      </div>
      <label>Días</label><div class="dias">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button data-dia="${d}" class="${(t.dias || TODOS).includes(d) ? 'on' : ''}">${LETRA_DIA[d]}</button>`).join('')}</div>
      <div class="fila" style="margin-top:8px">
        <button class="btn sec chico" data-probar="${i}">🔊 Probar</button>
        <button class="btn sec chico" data-grabar="${t.id}">${grabando === t.id ? '⏹ Detener grabación' : voces[t.id] ? '🎙️ Volver a grabar' : '🎙️ Grabar mi voz'}</button>
        ${voces[t.id] ? `<button class="btn peligro chico" data-borrarvoz="${t.id}">Quitar mi voz</button>` : ''}
        ${t.juego ? '<span class="muted">⭐ Tiene el juego de aprender</span>' : ''}
        ${TAREAS_BASE.some(b => b.id === t.id) ? '' : `<button class="btn peligro chico" data-borrar="${i}">Borrar</button>`}
      </div></div>`;
  });
  h += `<button class="btn" id="tNueva">＋ Agregar tarea</button>`;
  return h;
}
function eTareas(el) {
  el.querySelectorAll('.ed').forEach(box => {
    const i = +box.dataset.i, T = () => cfg.tareas[i];
    box.querySelector('#ac' + i).onchange = e => { T().activa = e.target.checked; guardarCfg(true); pintarPapas(); };
    box.querySelectorAll('[data-k]').forEach(inp => {
      const ev = inp.tagName === 'SELECT' || inp.type === 'color' ? 'change' : 'input';
      inp.addEventListener(ev, () => { const k = inp.dataset.k; T()[k] = k === 'veces' ? +inp.value : inp.value; guardarCfg(ev === 'change'); });
      inp.addEventListener('blur', () => guardarCfg(true));
    });
    box.querySelectorAll('.dias button').forEach(b => b.onclick = () => {
      const d = +b.dataset.dia, set = new Set(T().dias || TODOS);
      set.has(d) ? set.delete(d) : set.add(d); T().dias = [...set].sort(); guardarCfg(true); pintarPapas();
    });
  });
  el.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const i = +b.dataset.up; if (i > 0) { [cfg.tareas[i - 1], cfg.tareas[i]] = [cfg.tareas[i], cfg.tareas[i - 1]]; guardarCfg(true); pintarPapas(); } });
  el.querySelectorAll('[data-probar]').forEach(b => b.onclick = () => { const t = cfg.tareas[+b.dataset.probar]; voces[t.id] ? decir('', voces[t.id]) : decir(fraseTarea(t, 0)); });
  el.querySelectorAll('[data-borrar]').forEach(b => b.onclick = () => { if (confirm('¿Borrar esta tarea?')) { cfg.tareas.splice(+b.dataset.borrar, 1); guardarCfg(true); pintarPapas(); } });
  el.querySelectorAll('[data-borrarvoz]').forEach(b => b.onclick = () => db.del('voces/' + b.dataset.borrarvoz));
  el.querySelectorAll('[data-grabar]').forEach(b => b.onclick = () => grabar(b.dataset.grabar));
  $('#tNueva').onclick = () => {
    cfg.tareas.push({ id: 't' + Date.now().toString(36), emoji: '🌟', nombre: 'Nueva tarea', frase: 'Escribe aquí lo que dirá la voz', veces: 1, momento: 'todo', activa: true, dias: TODOS, color: azar(COLORES) });
    guardarCfg(true); pintarPapas(); setTimeout(() => { const p = $('#papas'); p.scrollTop = p.scrollHeight; }, 50);
  };
}
let grabador = null;
async function grabar(id) {
  if (grabador) { grabador.stop(); return; }
  let st;
  try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { return alert('No hay permiso para usar el micrófono. Permítelo en el candadito de la barra de direcciones.'); }
  const trozos = [];
  grabador = new MediaRecorder(st); grabando = id; pintarPapas();
  grabador.ondataavailable = e => trozos.push(e.data);
  grabador.onstop = () => {
    st.getTracks().forEach(t => t.stop());
    const blob = new Blob(trozos, { type: grabador.mimeType }); grabador = null; grabando = null;
    if (blob.size > 800000) { alert('La grabación quedó muy larga. Intenta con una frase más corta (máximo 10 segundos).'); return pintarPapas(); }
    const r = new FileReader();
    r.onload = async () => { await db.set('voces/' + id, { audio: r.result }, false); voces[id] = r.result; pintarPapas(); decir('', r.result); };
    r.readAsDataURL(blob);
  };
  grabador.start();
  setTimeout(() => { if (grabador && grabador.state === 'recording') grabador.stop(); }, 10000);
}

// --- Premios y misiones (listas sencillas)
function pLista(clave, titulo, ayuda) {
  let h = `<div class="aviso">${ayuda}</div>`;
  cfg[clave].forEach((x, i) => {
    h += `<div class="ed"><div class="cab"><input type="text" class="e" data-l="${clave}" data-i="${i}" data-k="emoji" value="${esc(x.emoji)}">
      <input type="text" data-l="${clave}" data-i="${i}" data-k="texto" value="${esc(x.texto)}">
      <button class="btn sec chico" data-oir="${clave}:${i}">🔊</button>
      <button class="btn peligro chico" data-quitar="${clave}:${i}">✕</button></div></div>`;
  });
  h += `<button class="btn" data-agregar="${clave}">＋ Agregar ${titulo}</button>`;
  return h;
}
function eLista(el) {
  el.querySelectorAll('[data-l]').forEach(inp => {
    inp.addEventListener('input', () => { cfg[inp.dataset.l][+inp.dataset.i][inp.dataset.k] = inp.value; guardarCfg(); });
    inp.addEventListener('blur', () => guardarCfg(true));
  });
  el.querySelectorAll('[data-oir]').forEach(b => b.onclick = () => { const [c, i] = b.dataset.oir.split(':'); decir(cfg[c][+i].texto); });
  el.querySelectorAll('[data-quitar]').forEach(b => b.onclick = () => { const [c, i] = b.dataset.quitar.split(':'); if (cfg[c].length <= 1) return alert('Deja al menos uno.'); cfg[c].splice(+i, 1); guardarCfg(true); pintarPapas(); });
  el.querySelectorAll('[data-agregar]').forEach(b => b.onclick = () => { cfg[b.dataset.agregar].push({ emoji: '✨', texto: 'Escribe aquí' }); guardarCfg(true); pintarPapas(); });
}
function pPremios() {
  return `<div class="pc"><h3>¿Cuándo gana el regalo del viernes?</h3>
    <select id="pMin">${[[0, 'Siempre (todos los viernes)'], [50, 'Si cumplió al menos la mitad (50 %)'], [70, 'Si cumplió al menos 70 %'], [80, 'Si cumplió al menos 80 %']]
      .map(([v, n]) => `<option value="${v}" ${+cfg.premioMinimo === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
    <p class="muted">Se cuenta de sábado a jueves. El viernes aparece un 🎁 que ella toca y la voz le dice el premio (sale al azar de esta lista, sin repetir el de la semana anterior).</p></div>`
    + pLista('premios', 'premio', 'Escriban el premio como lo dirá la voz, por ejemplo «Ganaste un helado».');
}
function ePremios(el) { $('#pMin').onchange = e => { cfg.premioMinimo = +e.target.value; guardarCfg(true); }; eLista(el); }
function pOficios() {
  return `<div class="pc"><div class="fila">${sw('oAct', cfg.oficiosActivos)}<b>Misiones de ayuda encendidas</b></div>
    <p class="muted">Si un día queda alguna tarea sin hacer, al día siguiente le aparece una misión de ayuda en la casa (una sola por día, aunque falten varias).
    La voz le explica qué le faltó. En «📅 Hoy» pueden perdonarla o cambiarla.</p></div>`
    + pLista('oficios', 'misión', 'Oficios sencillos para su edad. La voz dirá: «Hoy tienes una misión de ayuda: …».');
}
function eOficios(el) { $('#oAct').onchange = e => { cfg.oficiosActivos = e.target.checked; guardarCfg(true); }; eLista(el); }

// --- Plan de estudio
function pEstudio() {
  const f = hoy(), te = temaDel(f);
  let h = `<div class="pc"><div class="fila">${sw('eAct', conPlan())}<b>Plan de estudio encendido</b></div>
    <p class="muted">Cada día la tarea «Estudiar» le muestra un tema distinto (consonantes, números del 10 en adelante, sumas y restas).
    La voz le explica los pasos uno por uno; ella toca cada paso cuando lo hace y al final el verde. El juego ⭐ pregunta sobre el tema del día.
    Si lo apagan, «Estudiar» vuelve al juego general de antes.</p></div>
    <div class="pc"><h3>Hoy: ${esc(te.corto)}</h3><ol>${te.pasos.map(p => `<li>${esc(p.emoji)} ${esc(p.texto)}</li>`).join('')}</ol>
    <button class="btn sec chico" id="eOir">🔊 Escuchar como ella</button></div>
    <div class="pc"><h3>Plan de diciembre</h3><p class="muted">Sábados y domingos más suaves; 24, 25 y 31 son días de fiesta con estudio cortito. Desde enero se repiten los días de diciembre hasta que hagamos el plan nuevo.</p>
    <div style="overflow-x:auto"><table class="tabla"><tr><th>Día</th><th>Tema</th><th>✔</th></tr>`;
  const anio = f.slice(0, 4);
  PLAN_DICIEMBRE.forEach((_, i) => {
    const d = `${anio}-12-${String(i + 1).padStart(2, '0')}`, x = temaDel(d), hecho = (marcas(d).estudiar || 0) >= 1;
    h += `<tr style="${d === f ? 'background:#fff4cf;font-weight:700' : ''}"><td>${LETRA_DIA[dow(d)]} ${i + 1}</td><td style="text-align:left">${esc(x.simbolo)} ${esc(x.corto)}</td><td>${hecho ? '✅' : d < f ? '·' : ''}</td></tr>`;
  });
  return h + `</table></div></div>`;
}
function eEstudio() {
  $('#eAct').onchange = e => { cfg.planEstudio = e.target.checked; guardarCfg(true); };
  $('#eOir').onclick = () => { const te = temaDel(hoy()); decirVarios(te.intro, ...te.pasos.map(p => p.texto)); };
}

// --- Historial
function pHistorial() {
  let h = `<div class="pc"><h3>Últimas 6 semanas</h3><p class="muted">Porcentaje cumplido cada día (sábado → viernes).</p><div style="overflow-x:auto"><table class="tabla"><tr><th>Viernes</th>`
    + [6, 0, 1, 2, 3, 4, 5].map(d => `<th>${LETRA_DIA[d]}</th>`).join('') + `<th>Semana</th><th>Premio</th></tr>`;
  let vie = viernesDe(hoy());
  for (let w = 0; w < 6; w++, vie = sumar(vie, -7)) {
    if (vie < cfg.inicio) break;
    h += `<tr><td>${vie.slice(5).split('-').reverse().join('/')}</td>`;
    for (let i = -6; i <= 0; i++) {
      const f = sumar(vie, i);
      if (f < cfg.inicio || f > hoy()) { h += '<td></td>'; continue; }
      const a = avanceDia(f), p = Math.round(a.p * 100);
      h += `<td style="background:${p >= 100 ? '#d8f5e6' : p >= 50 ? '#fff4cf' : '#fde3e3'}">${p}${dias[f]?.oficio ? '🧹' : ''}</td>`;
    }
    const s = semanas[vie];
    h += `<td>${Math.round(avanceSemana(vie) * 100)} %</td><td>${s?.premio ? esc(s.premio.emoji) + (s.entregado ? '✅' : '') : s ? '—' : ''}</td></tr>`;
  }
  return h + `</table></div><p class="muted">🧹 = ese día tuvo misión de ayuda. ✅ = premio entregado.</p></div>`;
}

// --- Ajustes
let eventoInstalar = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); eventoInstalar = e; });
function pAjustes() {
  const u = db.usuario(), v = vozElegida();
  return `<div class="pc"><h3>Nombre de la niña</h3><input type="text" id="aNombre" value="${esc(cfg.nombre)}"><p class="muted">La voz la saluda con este nombre.</p></div>
    <div class="pc"><h3>Voz</h3>
      <select id="aVoz">${listaVoces.length ? listaVoces.map(x => `<option ${v && x.name === v.name ? 'selected' : ''}>${esc(x.name)} (${esc(x.lang)})</option>`).join('') : '<option>No hay voces en español en este aparato</option>'}</select>
      <label class="muted" style="display:block;margin-top:8px">Velocidad</label>
      <input type="range" id="aVel" min="0.6" max="1.2" step="0.05" value="${localStorage.getItem('hadas_vel') || 0.9}" style="width:100%">
      <div class="fila" style="margin-top:6px"><button class="btn sec" id="aProbar">🔊 Probar voz</button></div>
      <p class="muted">La voz se elige en cada celular. Si no suena o suena en inglés: en Android, Ajustes → Accesibilidad (o Sistema → Idioma) → Salida de texto a voz → «Speech Services by Google» → idioma Español.</p></div>
    <div class="pc"><div class="fila">${sw('aCamp', cfg.campanita !== false)}<b>Campanita suave al marcar</b></div></div>
    <div class="pc"><h3>📲 Instalar en este celular</h3><button class="btn" id="aInstalar">Instalar «Mi Mundo Mágico»</button>
      <p class="muted" id="aInsMsg">Si el botón no hace nada: menú ⋮ de Chrome → «Agregar a la pantalla principal» o «Instalar app».</p></div>
    <div class="pc"><h3>Cuenta</h3><p class="muted">${esc(u.correo || '')}</p>
      ${db.modo === 'firebase' ? '<button class="btn peligro" id="aSalir">Cerrar sesión en este aparato</button>' : ''}</div>`;
}
function eAjustes() {
  $('#aNombre').oninput = e => { cfg.nombre = e.target.value.trim() || 'princesa'; guardarCfg(); };
  $('#aNombre').onblur = () => guardarCfg(true);
  $('#aVoz').onchange = e => { localStorage.setItem('hadas_voz', e.target.value.replace(/ \([^)]*\)$/, '')); decir(`Hola, ${cfg.nombre}. Así sueno yo.`); };
  $('#aVel').onchange = e => { localStorage.setItem('hadas_vel', e.target.value); decir('Cepíllate los dientes. Toca el verde si ya lo hiciste.'); };
  $('#aProbar').onclick = () => decir(`Hola, ${cfg.nombre}. Cepíllate los dientes. Toca el verde si ya lo hiciste.`);
  $('#aCamp').onchange = e => { cfg.campanita = e.target.checked; guardarCfg(true); campanita(true); };
  $('#aInstalar').onclick = async () => {
    if (!eventoInstalar) { $('#aInsMsg').textContent = 'Ya está instalada, o este navegador no deja instalar desde el botón: usa el menú ⋮ de Chrome → «Instalar app» / «Agregar a la pantalla principal».'; return; }
    eventoInstalar.prompt(); eventoInstalar = null;
  };
  if ($('#aSalir')) $('#aSalir').onclick = () => { if (confirm('¿Cerrar sesión en este aparato?')) db.salir().then(() => location.reload()); };
}

arrancar();
