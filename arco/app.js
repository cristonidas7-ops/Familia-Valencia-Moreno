{
const $ = i => document.getElementById(i), V = $('vista');
const ICO = {
 hoy:'<path d="M3 20l6-11 4 6 3-5 5 10zM9 9l1.5 3"/>', victoria:'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
 rocco:'<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M12 11c-3 0-5.500 3-5.500 5.500S9 19.500 12 18.500s5.500.500 5.500-2S15 11 12 11z"/>',
 entreno:'<path d="M2 12h20M6 7v10M9 5v14M15 5v14M18 7v10"/>', proyectos:'<path d="M3 5h18v12H3zM8 21h8M10 9l5 2.500-5 2.500z"/>' };
const SEC = [['hoy','Hoy'],['victoria','Mi hija'],['rocco','Rocco'],['entreno','Entreno'],['proyectos','Proyectos']];
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const CU = '<span class="cu"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9l4 4 8-9"/></svg></span>';
let hoy = hoyK(), sec = 'hoy', estadoTxt = 'Conectando…', sinPintar = false;
const COLS = ['examenes','vic','rocco','entreno','dias','medidas','tareas'];
const N = creaNube('arco', COLS, () => pinta(), t => { estadoTxt = t; const e = $('estado'); if (e) e.textContent = t; });
const orden = c => Object.entries(N.col(c)).filter(([, v]) => v && !v.borrado).sort((a, b) => a[0] < b[0] ? -1 : 1);
const semilla = t => { let h = 1779033703; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const mezcla = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dif = (a, b) => Math.round((fecha(b) - fecha(a)) / 864e5);
let tAv; const avisa = t => { const a = $('aviso'); a.textContent = t; a.hidden = false; clearTimeout(tAv); tAv = setTimeout(() => a.hidden = true, 3500); };
const cab = (t, p) => `<header class="cab"><div class="w"><h1>${t}</h1><p>${p}</p></div></header>`;
const chulo = (a, d, on, t) => `<button class="ch${on ? ' on' : ''}" role="checkbox" aria-checked="${!!on}" data-a="${a}" data-d="${esc(d)}">${CU}<span>${t}</span></button>`;

/* ---------- Mi hija ---------- */
const LECT = UNIDADES.map(u => u.id), U = Object.fromEntries(UNIDADES.map(u => [u.id, u])), NU = Object.fromEntries(NUMEROS.map(n => [n.id, n]));
// Junta examen y clases anteriores a "hasta" para saber qué domina
function estadoVic(hasta) {
  const sabe = new Set(), nums = new Set(), flojas = new Set(), buenas = {}; let ex = null, primero = null;
  const ev = [...orden('examenes').filter(([k, e]) => e.fin && k < hasta + '~').map(([k, e]) => [k + ' a', 'e', e]), ...orden('vic').filter(([k, v]) => v.cerrado && k < hasta).map(([k, v]) => [k + ' b', 'v', v])].sort((a, b) => a[0] < b[0] ? -1 : 1);
  for (const [k, t, v] of ev) {
    if (t === 'e') { ex = v; primero ??= k.slice(0, 10); sabe.clear(); nums.clear(); flojas.clear(); (v.sabe || []).forEach(x => sabe.add(x)); (v.nums || []).forEach(x => nums.add(x)); for (const n in buenas) delete buenas[n]; }
    else {
      for (const s in v.rep || {}) v.rep[s] === 0 ? flojas.add(s) : flojas.delete(s);
      const l = Object.entries(v.sil || {}).filter(([, x]) => x != null), bien = l.filter(([, x]) => x).length;
      if (v.lec && l.length && bien / l.length >= .8) { sabe.add(v.lec); l.forEach(([s, x]) => x ? flojas.delete(s) : flojas.add(s)); }
      const o = Object.values(v.ops || {}).filter(x => x != null); if (v.mat && o.length && o.filter(x => x).length >= 4) { buenas[v.mat] = (buenas[v.mat] || 0) + 1; if (buenas[v.mat] >= 2) nums.add(v.mat); }
    }
  }
  return { sabe, nums, flojas, buenas, ex, primero };
}
function planVic(k) {
  const e = estadoVic(k), dom = fecha(k).getDay() === 0, r = semilla('vic' + k);
  const lec = LECT.find(x => !e.sabe.has(x)), mat = NUMEROS.find(x => !e.nums.has(x.id));
  const conHoy = new Set(e.sabe); if (lec && !dom) conHoy.add(lec); conHoy.add('V');
  const todas = [...e.sabe].flatMap(x => U[x]?.sil || []), fl = [...e.flojas];
  const repaso = [...new Set([...fl.slice(0, 4), ...mezcla(todas, r)])].slice(0, dom ? 10 : 6);
  const leibles = PALABRAS.filter(p => puedeLeer(p, conHoy)), nuevas = lec ? leibles.filter(p => p.some(s => unidadesDe(s).includes(lec))) : [];
  const pal = [...mezcla(nuevas, r).slice(0, 4), ...mezcla(leibles.filter(p => !nuevas.includes(p)), r)].slice(0, 6);
  const fr = mezcla(FRASES.filter(f => leeFrase(f, conHoy)), r).slice(0, 2);
  const mt = dom ? null : mat, ops = []; const usados = new Set(), nid = [...e.nums];
  for (let i = 0; i < 200 && ops.length < 5; i++) { const sk = mt || NU[nid[Math.floor(r() * nid.length)]] || NUMEROS[0], x = sk.a(r), q = typeof x === 'number' ? { q: '' + x, r: null } : x; if (!usados.has(q.q)) { usados.add(q.q); ops.push(q); } }
  const n = e.primero ? dif(e.primero, k) + 1 : 1;
  return { e, dom, lec: dom ? null : lec && U[lec], mat: mt, repaso, pal, fr, ops, n, mueve: MUEVE[((dif('2026-12-21', k) % MUEVE.length) + MUEVE.length) % MUEVE.length], leibles, prueba: mezcla(dom || !lec ? mezcla(todas, r).slice(0, 5) : U[lec].sil, r) };
}
const pal = p => p.join('');
function vVictoria() {
  const e = estadoVic(mas(hoy, 1));
  if (!e.ex) return cab('Mi hija', 'Primero el examen. Con lo que ella sepa se arma el plan de cada día.') + `<div class="w">
   <div class="t"><h3>Examen inicial, unos 15 minutos</h3><p>La pantalla muestra algo grande, tú le preguntas y marcas cómo le fue. Se salta solo lo que todavía es muy difícil.</p>
   <h3 style="margin-top:16px">Qué mira</h3><p>Vocales. Sílabas como sa, la, pe, mo, para saber qué consonantes ya une con vocales. Palabras armadas con esas mismas sílabas. Hasta dónde cuenta, qué números reconoce, y hasta dónde suma y resta.</p>
   <h3 style="margin-top:16px">Cómo hacerlo</h3><p>En un lugar tranquilo y descansada. No le corrijas ni le digas la respuesta; di «gracias» y sigue. Ten 20 fichas o granos a la mano para las cuentas. Si se cansa, sal: queda guardado en este aparato para seguir después.</p>
   <button class="b a" data-a="examen">${borrador() ? 'Seguir el examen' : 'Empezar examen'}</button></div><h2>Piano de hoy</h2>${tarjPi()}</div>`;
  const k = hoy, p = planVic(k), d = N.doc('vic/' + k) || {}, ps = d.pasos || {}, m = estadoVic(mas(k, 1));
  const paso = (id, min, t, c) => `<section class="t${ps[id] ? ' ok' : ''}"><div class="entre"><h3>${t}</h3><span class="est">${min} min</span></div>${c}${chulo('paso', id, ps[id], 'Hecho')}</section>`;
  const fich = (l, mapa, q) => `<div class="fichas">${l.map(s => { const x = (mapa || {})[s]; return `<button class="fi${x === 1 ? ' si' : x === 0 ? ' no' : ''}" data-a="${q}" data-d="${esc(s)}">${esc(s)}</button>`; }).join('')}</div>`;
  let h = cab(p.dom ? 'Hoy, repaso corto' : 'Clase de hoy', `Día ${p.n}${p.n > 30 ? '' : ' de 30'}. ${p.dom ? 'Domingo: repasar, jugar y piano, 25 minutos.' : `${p.lec ? 'Lectura: ' + p.lec.n : 'Lectura: frases'}. Números: ${p.mat ? p.mat.n.toLowerCase() : 'repaso'}. Unos 45 minutos con el piano; pueden partirla en dos ratos.`}`) + '<div class="w">';
  h += paso('rep', 3, 'Calentar', `<p>Muéstrale cada sílaba en grande. Toca una vez si la leyó y dos veces si no.</p>${p.repaso.length ? fich(p.repaso, d.rep, 'rep') + `<button class="enl" data-a="grande" data-d="rep">Mostrar en grande</button>` : '<p class="sua">Todavía no hay sílabas para repasar. Canten las vocales: a, e, i, o, u.</p>'}`);
  if (p.lec) h += paso('nue', 7, 'Aprender: ' + p.lec.n, `<p><b>El sonido.</b> ${p.lec.dice}</p><p><b>El gesto.</b> ${p.lec.gesto}</p>${fich(p.lec.sil, {}, 'nada')}<p style="margin-top:10px"><b>Yo, juntos, tú.</b> ${p.lec.id === 'V' ? 'Lee una vocal señalándola, léanla juntos y luego ella sola.' : `Señala las letras de «${p.lec.sil[0]}», di los sonidos despacio y luego pégalos. Léanla juntos. Después ella sola.`} Dos vueltas en orden y una salteada.</p><p><b>Escribir.</b> Que trace cada una en harina o arena con el dedo, y luego dos veces en el cuaderno mientras la dice.</p><button class="enl" data-a="grande" data-d="nue">Mostrar en grande</button>`);
  h += paso('pal', 6, 'Armar palabras', p.pal.length ? `<p>Ella toca las sílabas en orden para armar la palabra y luego la lee completa.</p><p class="sua">Con lo que sabe${p.lec ? ', más lo de hoy,' : ''} puede armar ${p.leibles.length} palabras de la lista.</p><button class="b a" data-a="armar">Jugar a armar ${p.pal.length} palabras</button>` : '<p>Aún no hay consonantes para armar palabras. Jueguen a oír: di «mesa», «sapo», «luna» y que dé un aplauso por cada sílaba.</p>');
  if (p.fr.length) h += paso('fra', 3, 'Leer frases', `<p>Que señale cada palabra con el dedo. Lo subrayado se lo lees tú si no lo sabe.</p>${p.fr.map(f => `<p style="font-size:24px;font-weight:700;margin-top:10px">${f.map(w => { const s = pal(w); return AYUDA.includes(s.toLowerCase()) && !puedeLeer(w, new Set([...p.e.sabe, 'V', p.lec?.id])) ? `<u>${s}</u>` : s; }).join(' ')}</p>`).join('')}`);
  if (p.mat) h += paso('num', 8, 'Números: ' + p.mat.n, `<p>${p.mat.como[(p.e.buenas[p.mat.id] || 0) % 2]}</p><p class="sua">${p.e.buenas[p.mat.id] ? 'Segunda vez: hoy menos fichas y más mentalmente.' : 'Primero siempre con objetos. Los signos se escriben después de resolverlo con las manos.'}</p>`);
  h += paso('mov', 10, 'Moverse: ' + p.mueve[0], `<p>${p.mueve[1]}</p>`);
  h += tarjPi();
  const op = d.ops || {};
  h += `<section class="t${d.cerrado ? ' ok' : ''}"><div class="entre"><h3>Prueba del día</h3><span class="est">4 min</span></div><p>Sin ayudarle. Un toque: bien. Dos toques: no la supo. ${p.dom ? '' : 'Con esto la app decide qué sigue mañana.'}</p>${p.prueba.length ? fich(p.prueba, d.sil, 'sil') : ''}<div class="fichas">${p.ops.map((o, i) => `<button class="fi${op[i] === 1 ? ' si' : op[i] === 0 ? ' no' : ''}" data-a="op" data-d="${i}">${o.q}</button>`).join('')}</div>
   ${p.ops.some(o => o.r != null) ? `<p class="sua">Respuestas: ${p.ops.map(o => o.r ?? o.q).join(', ')}</p>` : '<p class="sua">Que lea cada número en voz alta.</p>'}
   <label for="vnota">Nota (opcional)</label><textarea id="vnota" data-c="vic/${k}|nota" placeholder="Qué le costó, qué le gustó">${esc(d.nota)}</textarea>
   <button class="b a" data-a="cerrar">${d.cerrado ? 'Clase guardada. Abrir para corregir' : 'Guardar la clase'}</button></section>`;
  // Avance y mapa del mes
  h += `<h2>Lo que ya domina</h2><div class="met"><div><b>${m.sabe.size}</b>de ${LECT.length} grupos de sílabas</div><div><b>${PALABRAS.filter(w => puedeLeer(w, new Set([...m.sabe, 'V']))).length}</b>palabras que puede armar</div><div><b>${m.nums.size}</b>de ${NUMEROS.length} temas de números</div></div>
   <div class="fichas">${UNIDADES.map(u => `<span class="fi ch2${m.sabe.has(u.id) ? ' si' : ''}">${u.sil[0]}…</span>`).join('')}</div><div class="fichas">${NUMEROS.map(u => `<span class="fi ch2${m.nums.has(u.id) ? ' si' : ''}" style="font-size:15px">${u.n}</span>`).join('')}</div>`;
  h += `<h2>El mes</h2><p class="sua">Se corre solo según cómo le vaya. Lo que falla se repite; lo que domina no vuelve a salir como tema nuevo.</p>${mapaMes(p)}`;
  const ult = orden('examenes').filter(([, x]) => x.fin).pop(), x = ult[1];
  h += `<h2>Último examen</h2><p>${diaTxt(x.dia)}. Cuenta hasta ${x.cuenta ?? '—'}. Consonantes con vocales que ya une: ${(x.sabe || []).filter(s => s !== 'V').map(s => U[s]?.n).filter(Boolean).join(', ') || 'ninguna todavía'}. Leyó ${x.palBien ?? 0} de ${x.palTot ?? 0} palabras.</p>${dif(x.dia, hoy) >= 14 ? '<p class="ct">Ya pasaron dos semanas: buen momento para repetirlo y comparar.</p>' : ''}<button class="b s a" style="margin-top:12px" data-a="examen">${borrador() ? 'Seguir el examen' : 'Repetir el examen'}</button></div>`;
  return h;
}
function mapaMes(p) {
  const ini = lunes(p.e.primero || hoy), vic = N.col('vic'), e = estadoVic(hoy); let h = '<div class="sem">' + ['L','M','M','J','V','S','D'].map(d => `<span style="text-align:center;font-size:13px;font-weight:700">${d}</span>`).join('');
  const lf = LECT.filter(x => !e.sabe.has(x)), nf = NUMEROS.filter(x => !e.nums.has(x.id)).flatMap(x => Array(Math.max(1, 2 - (e.buenas[x.id] || 0))).fill(x)); let i = 0;
  for (let j = 0; j < 35; j++) {
    const k = mas(ini, j), v = vic[k]; let c = '', t = '';
    if (k < hoy || k < p.e.primero) { c = v?.cerrado ? 'hecho' : 'rep'; t = v?.cerrado ? (U[v.lec]?.sil[0] || 'repaso') : '—'; }
    else { if (fecha(k).getDay() === 0) { c = 'rep'; t = 'repaso'; } else { const n = nf[i]; t = `${lf[i] ? U[lf[i]].sil[0] : 'frases'}<br>${n ? { num: '123', sum: '+', res: '−' }[n.t] : ''}`; i++; } if (k === hoy) c = (vic[k]?.cerrado ? 'hecho' : '') + ' hoy'; }
    h += `<div class="${c}"><b>${fecha(k).getDate()}</b>${t}</div>`;
  }
  return h + '</div>';
}
/* Examen */
let ex = null;
const borrador = () => { try { return JSON.parse(localStorage.getItem('arco-examen')); } catch (e) { return null; } };
const guardaEx = () => { try { localStorage.setItem('arco-examen', JSON.stringify(ex)); } catch (e) {} };
// Devuelve la siguiente pregunta a partir de las respuestas, o null al terminar
function pregunta(R) {
  const ok = k => R[k] === 1, hay = k => k in R;
  for (const v of ['a','e','i','o','u']) if (!hay('V:' + v)) return { k: 'V:' + v, t: v, d: '¿Qué letra es esta?', f: 'Vocales' };
  let malas = 0; const sabe = new Set(['a','e','i','o','u'].filter(v => ok('V:' + v)).length >= 4 ? ['V'] : []);
  for (const u of UNIDADES.slice(1)) {
    if (malas >= 4) break;
    const it = [u.sil[1], u.sil[u.sil.length > 3 ? 3 : 0], u.sil[2] ?? u.sil[0]], r = [];
    for (let i = 0; i < 2; i++) { const k = 'S:' + it[i]; if (!hay(k)) return { k, t: it[i], d: '¿Qué dice aquí?', f: 'Sílabas' }; r.push(ok(k)); }
    let b = r.filter(Boolean).length;
    if (b === 1 && u.sil.length > 2) { const k = 'S:' + it[2]; if (!hay(k)) return { k, t: it[2], d: '¿Qué dice aquí?', f: 'Sílabas' }; if (ok(k)) b = 2; }
    if (b === 2) { sabe.add(u.id); malas = 0; } else malas = b ? 0 : malas + 1;
  }
  const conV = new Set([...sabe, 'V']), ws = mezcla(PALABRAS.filter(p => puedeLeer(p, conV)), semilla('ex' + ex.dia)).slice(0, 6); let pb = 0;
  if (ws.length >= 3) { for (const w of ws) { const k = 'P:' + pal(w); if (!hay(k)) return { k, t: pal(w), d: 'Lee esta palabra.', f: 'Palabras' }; if (ok(k)) pb++; }
    if (pb >= 4) { const f = FRASES.find(f => leeFrase(f, conV)); if (f && !hay('F')) return { k: 'F', t: f.map(pal).join(' '), d: 'Lee esta frase. Después pregúntale qué entendió.', f: 'Frase' }; } }
  if (!hay('C')) return { k: 'C', t: '1, 2, 3…', d: 'Dile: «cuenta hasta donde puedas». Marca el último número que dijo sin equivocarse.', f: 'Contar', op: [5, 10, 15, 20, 30, 50, 100] };
  const nums = [];
  for (const [t, f, d] of [['num','Números','¿Qué número es?'],['sum','Sumas','¿Cuánto da? Puede usar dedos o fichas.'],['res','Restas','¿Cuánto queda? Puede usar dedos o fichas.']])
    for (const n of NUMEROS.filter(x => x.t === t)) { let b = 0; for (const q of n.ex) { const k = 'N:' + q; if (!hay(k)) { const m = String(q).match(/(\d+)([+−])(\d+)/); return { k, t: String(q).replace(/([+−])/, ' $1 '), d, f, r: m && (m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3]) }; } if (ok(k)) b++; } if (b === 2) nums.push(n.id); else break; }
  // Si domina un tema alto, también se dan por sabidos los más bajos del mismo tipo
  return { fin: 1, sabe: [...sabe], nums, cuenta: R.C, palBien: pb, palTot: ws.length >= 3 ? ws.length : 0 };
}
function pintaEx() {
  const q = pregunta(ex.r), c = $('capa'); c.hidden = false; c.dataset.s = 'victoria';
  if (q.fin) {
    const { fin, ...res } = q, sig = LECT.find(x => !q.sabe.includes(x)), sn = NUMEROS.find(n => !q.nums.includes(n.id));
    c.innerHTML = `<div><h1>Listo el examen</h1><p>Ya une con vocales: <b>${q.sabe.filter(s => s !== 'V').map(s => U[s].n).join(', ') || 'ninguna consonante todavía'}</b>.</p><p>Vocales: <b>${q.sabe.includes('V') ? 'las sabe' : 'hay que reforzarlas'}</b>. Palabras: <b>${q.palTot ? q.palBien + ' de ' + q.palTot : 'aún no se preguntan'}</b>. Cuenta hasta <b>${q.cuenta}</b>.</p><p>Números que domina: <b>${q.nums.map(n => NU[n].n.toLowerCase()).join(', ') || 'se empieza desde el principio'}</b>.</p><p>El plan empieza con <b>${sig ? U[sig].n : 'frases'}</b> y <b>${sn ? sn.n.toLowerCase() : 'repaso de números'}</b>.</p><button class="b a" data-a="exfin">Guardar y ver la clase de hoy</button><button class="b s a" data-a="exatras">Corregir la última respuesta</button></div>`;
    ex.res = res; return;
  }
  const n = Object.keys(ex.r).length;
  c.innerHTML = `<div><div class="entre"><span class="ct">${q.f} · pregunta ${n + 1}</span><button class="enl" data-a="exsalir">Salir</button></div><p>${q.d}</p><div class="gran${q.t.length > 12 ? ' chi' : q.t.length > 3 ? ' med' : ''}">${q.t}</div>${q.r != null ? `<p class="sua">Respuesta: ${q.r}</p>` : ''}${q.op ? `<div class="fichas">${q.op.map(o => `<button class="fi" data-a="exr" data-d="${o}">${o}</button>`).join('')}</div>` : '<div class="tres"><button class="b" style="background:#127a45" data-a="exr" data-d="1">Lo supo</button><button class="b s" data-a="exr" data-d="0.5">Con ayuda</button><button class="b" style="background:#b3261e" data-a="exr" data-d="0">No</button></div>'}${n ? '<button class="enl" data-a="exatras">Volver a la anterior</button>' : ''}</div>`;
  ex.q = q.k;
}
/* Tarjetas grandes y armar palabras */
let tj = null, ar = null;
function pintaTj() { const c = $('capa'); c.hidden = false; c.dataset.s = 'victoria'; c.innerHTML = `<div><div class="entre"><span class="ct">${tj.i + 1} de ${tj.l.length}</span><button class="enl" data-a="cerrarCapa">Cerrar</button></div><div class="gran${tj.l[tj.i].length > 3 ? ' med' : ''}">${esc(tj.l[tj.i])}</div>${tj.rep ? '<div class="tres" style="grid-template-columns:1fr 1fr"><button class="b" style="background:#127a45" data-a="tj" data-d="1">La leyó</button><button class="b" style="background:#b3261e" data-a="tj" data-d="0">No</button></div>' : '<button class="b a" data-a="tj" data-d="s">Siguiente</button>'}</div>`; }
function pintaAr() {
  const c = $('capa'); c.hidden = false; c.dataset.s = 'victoria'; const w = ar.l[ar.i], fin = ar.p.length === w.length;
  c.innerHTML = `<div><div class="entre"><span class="ct">Palabra ${ar.i + 1} de ${ar.l.length}</span><button class="enl" data-a="cerrarCapa">Cerrar</button></div><p>${fin ? 'Ahora que la lea completa y diga qué es.' : `Dile la palabra: <b>${pal(w)}</b>. Tapa este renglón y que la arme.`}</p><div class="gran med">${ar.p.map(i => ar.m[i]).join('') || '…'}</div>${fin ? `<button class="b a" data-a="arsig">${ar.i + 1 < ar.l.length ? 'Siguiente palabra' : 'Terminar'}</button>` : `<div class="fichas" style="justify-content:center">${ar.m.map((s, i) => `<button class="fi" style="font-size:36px;min-height:76px;min-width:90px" ${ar.p.includes(i) ? 'disabled hidden' : ''} data-a="ar" data-d="${i}">${s}</button>`).join('')}</div><p class="sua" style="text-align:center;min-height:24px">${ar.e || ''}</p>`}</div>`;
}
const iniAr = () => { const w = ar.l[ar.i]; ar.m = mezcla([...w, ...(w.length < 4 ? [mezcla(ar.otras.filter(s => !w.includes(s)), Math.random)[0]] : [])].filter(Boolean), Math.random); ar.p = []; ar.e = ''; pintaAr(); };

/* ---------- Piano ---------- */
function estadoPi(hasta) { const b = {}; for (const [k, v] of orden('vic')) { if (k >= hasta) break; if (v.piano?.bien) b[v.piano.l] = (b[v.piano.l] || 0) + 1; } return b; }
function planPi(k) { const b = estadoPi(k), i = PIANO.findIndex(l => (b[l.id] || 0) < 2), can = PIANO.slice(5); return i >= 0 ? { l: PIANO[i], i, b } : { l: can[((dif('2026-12-21', k) % can.length) + can.length) % can.length], i: PIANO.length, b }; }
function tarjPi() {
  const p = planPi(hoy), d = N.doc(vk())?.piano, m = estadoPi(mas(hoy, 1));
  return `<section class="t${d ? ' ok' : ''}"><div class="entre"><h3>Piano: ${p.l.n}</h3><span class="est${d ? ' ok' : ''}">${d ? 'Hecho' : '10 min'}</span></div><p>${p.l.meta}</p><button class="b a gra${d ? ' s' : ''}" data-a="pabre" data-d="${p.l.id}">${d ? 'Practicar otra vez' : 'Empezar piano'}</button>
   <details><summary>Canciones y lecciones</summary>${PIANO.map((l, i) => { const n = Math.min(2, m[l.id] || 0), ab = i <= p.i || n; return `<button class="ch" ${ab ? '' : 'disabled'} data-a="pabre" data-d="${l.id}"><span style="flex:1">${l.n}</span>${ab ? `<span class="est${n > 1 ? ' ok' : ''}">${n > 1 ? 'Aprendida' : n + ' de 2 días'}</span>` : '<span class="est">Más adelante</span>'}</button>`; }).join('')}<button class="b s a" data-a="plibre">Tocar libre</button></details></section>`;
}
let pi = null, tPi; const luzPi = () => pi.vuelta < 3 || pi.l.id === 'negras';
const teclado = () => { const bl = NOTAS.filter(n => !n.endsWith('#')); return `<div id="teclado">${bl.map(n => `<button class="tb" data-n="${n}" aria-label="${nomN(n)}"><span style="background:${colN(n)}">${nomN(n)}</span></button>`).join('')}${NOTAS.filter(n => n.endsWith('#')).map(n => `<button class="tn" data-n="${n}" aria-label="${nomN(n.slice(0, -1))} sostenido" style="left:${12.5 * (bl.indexOf(n.slice(0, -1)) + 1)}%"></button>`).join('')}</div>`; };
function pintaPi() {
  clearTimeout(tPi); const c = $('capa'), l = pi.l, P = pi.p; let m;
  const cabz = `<div class="entre"><span class="ct">${l ? l.n : 'Tocar libre'}</span><button class="enl" data-a="pcierra">Cerrar</button></div>`;
  if (!l) m = `<p class="gr">Toca lo que quieras.</p><div class="pie">${teclado()}</div>`;
  else if (pi.paso === 0) m = `<h1>${l.n}</h1><p class="gr">${l.meta}</p><p>Primero escúchenla. Las teclas se prenden solas.</p>${teclado()}<div class="pie"><button class="b s a" data-a="pescucha">Escuchar</button><button class="b a gra" data-a="ptoca">Que toque tu hija</button><button class="enl" data-a="preal">Tenemos un piano de verdad</button></div>`;
  else if (pi.paso === 'real') m = `<h1>En el piano de verdad</h1><p>Tócala 3 veces, despacio. El número es el dedo; el 1 es el pulgar.</p><div class="parr">${P.map(f => `<div class="nts">${f.map(x => `<span style="background:${colN(x.n)}">${nomN(x.n)}<small>${x.f}</small></span>`).join('')}</div>`).join('')}</div>${l.id === 'negras' ? '<p>En esta lección se tocan primero las 2 negras juntas y luego las 3.</p>' : ''}<div class="pie"><button class="b s a" data-a="pescucha">Escuchar cómo suena</button><button class="b a gra" data-a="pfin">Ya la tocó 3 veces</button></div>`;
  else if (pi.paso === 'fin') m = `<h1>¿Cómo le salió?</h1><p class="gr">${pi.err == null ? 'Tú decides.' : pi.err ? `En la última vuelta se equivocó ${pi.err} ${pi.err === 1 ? 'vez' : 'veces'}.` : 'La última vuelta salió sin errores.'}</p><p>Cuando le salga bien dos días, pasa a la siguiente.</p><div class="pie"><button class="b a gra" style="background:#127a45" data-a="pguarda" data-d="1">Le salió bien</button><button class="b s a gra" data-a="pguarda" data-d="0">Todavía le cuesta</button><button class="enl" data-a="ptoca">Tocarla otra vez</button></div>`;
  else m = `<div class="tra">${[1, 2, 3].map(i => `<i class="${pi.vuelta >= i ? 'si' : ''}"></i>`).join('')}</div><p class="ct">Vuelta ${pi.vuelta} de 3${P.length > 1 ? `, parte ${pi.f + 1} de ${P.length}` : ''}</p><p class="gr" id="pmsg">${luzPi() ? 'Toca la tecla que brilla.' : 'Ahora sin ayuda. Mira los colores.'}</p><div class="nts" id="nts">${P[pi.f].map(x => `<span style="background:${colN(x.n)}">${nomN(x.n)}<small>${x.f}</small></span>`).join('')}</div><p class="sua">El número es el dedo. El 1 es el pulgar.</p><div class="pie">${teclado()}</div>`;
  c.hidden = false; c.dataset.s = 'victoria'; c.innerHTML = `<div class="guia">${cabz}${m}</div>`; if (pi.paso === 'toca') marcaPi();
}
function marcaPi(ayuda) {
  const x = pi.p[pi.f][pi.i]; $('nts').querySelectorAll('span').forEach((e, i) => { e.className = i < pi.i ? 'ya' : i === pi.i ? 'va' : ''; });
  $('teclado').querySelectorAll('.brilla').forEach(e => e.classList.remove('brilla')); if (x && (luzPi() || ayuda)) $('teclado').querySelector(`[data-n="${x.n}"]`).classList.add('brilla');
}
function tocaPi(b) {
  const n = b.dataset.n; suena(n); b.classList.add('hunde'); setTimeout(() => b.classList.remove('hunde'), 160);
  if (pi?.paso !== 'toca' || pi.espera) return; const fr = pi.p[pi.f];
  if (n !== fr[pi.i].n) { if (pi.vuelta === 3) pi.err++; $('pmsg').textContent = 'Casi. Busca la que brilla.'; return marcaPi(true); }
  pi.i++; if (pi.i < fr.length) { $('pmsg').textContent = luzPi() ? 'Toca la tecla que brilla.' : 'Ahora sin ayuda. Mira los colores.'; return marcaPi(); }
  marcaPi(); $('pmsg').textContent = '¡Eso!'; pi.espera = 1;
  tPi = setTimeout(() => { if (!pi || $('capa').hidden) return; pi.espera = 0; pi.i = 0; if (++pi.f >= pi.p.length) { pi.f = 0; if (++pi.vuelta > 3) pi.paso = 'fin'; } pintaPi(); }, 800);
}
function escuchaPi() {
  clearTimeout(tPi); const l = pi.p.flat(); let i = 0;
  const sig = () => { const T = $('teclado'); if (!pi || $('capa').hidden) return; T?.querySelectorAll('.brilla').forEach(e => e.classList.remove('brilla')); const x = l[i++]; if (!x) return; tPi = setTimeout(() => { suena(x.n); T?.querySelector(`[data-n="${x.n}"]`).classList.add('brilla'); tPi = setTimeout(sig, 520 * x.d); }, 40); }; sig();
}
$('capa').addEventListener('pointerdown', e => { const b = e.target.closest('[data-n]'); if (b) { e.preventDefault(); tocaPi(b); } });
$('capa').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b && e.detail === 0) tocaPi(b); });

/* ---------- Rocco ---------- */
const RO = Object.fromEntries(ROCCO.map(h => [h.id, h]));
function estadoRo(hasta) {
  const s = Object.fromEntries(ROCCO.map(h => [h.id, { n: 0, seg: [], ult: null }]));
  for (const [k, d] of orden('rocco')) { if (k >= hasta) break; for (const x of Object.values(d.s || {}).filter(Boolean).sort((a, b) => a.t - b.t)) { const e = s[x.h]; if (!e) continue; e.ult = k; if (e.n >= RO[x.h].niv.length) { if (x.b <= 4) e.n--, e.seg = []; continue; } e.seg = [...e.seg, x.b].slice(-2); if (e.seg.length === 2 && e.seg.every(b => b >= 8)) { e.n++; e.seg = []; } else if (e.seg.length === 2 && e.seg.every(b => b <= 4) && e.n > 0) { e.n--; e.seg = []; } } }
  return s;
}
const libre = (h, s) => !h.req || Object.entries(h.req).every(([k, n]) => s[k].n >= n);
function planRo(k) {
  const s = estadoRo(k), pend = ROCCO.filter(h => libre(h, s) && s[h.id].n < h.niv.length), pri = pend.filter(h => h.g === 'Primero'), otr = pend.filter(h => h.g !== 'Primero'), g = ((dif('2026-12-21', k) % 60) + 60) % 60;
  const rot = (a, n) => a.length ? a.map((_, i) => a[(i + n) % a.length]) : [];
  // "ven" va todos los días; las demás prioritarias se turnan
  const ven = pri.find(h => h.id === 'ven'), p1 = [...(ven ? [ven] : []), ...rot(pri.filter(h => h !== ven), g)], p2 = rot(otr.slice(0, 4), g * 2);
  const doms = ROCCO.filter(h => s[h.id].n >= h.niv.length).sort((a, b) => (s[a.id].ult || '') < (s[b.id].ult || '') ? -1 : 1);
  const l = [...new Set([...p1.slice(0, 2), ...p2, ...p1.slice(2), ...doms])].slice(0, 4);
  return { s, l, man: l.filter((_, i) => i % 2 === 0), tar: l.filter((_, i) => i % 2) };
}
const roHoy = k => Object.values(N.doc('rocco/' + k)?.s || {}).filter(Boolean);
const edad = () => { const h = fecha(hoy); let m = (h.getFullYear() - 2026) * 12 + h.getMonth() - 6; if (h.getDate() < 7) m--; return m < 24 ? m + ' meses' : Math.floor(m / 12) + ' años'; };
const nivRo = (h, s) => Math.min(s[h.id].n, h.niv.length - 1);
const puntos = (n, t) => `<span class="pts" aria-label="${n} de ${t} niveles">${Array.from({ length: t }, (_, i) => `<i class="${i < n ? 'si' : ''}"></i>`).join('')}</span>`;
const hechoRo = id => roHoy(hoy).some(x => x.h === id);
function vRocco() {
  const p = planRo(hoy), s2 = estadoRo(mas(hoy, 1)), cr = N.doc('dias/' + hoy)?.crianza || {}, ult = orden('medidas').filter(([, m]) => m.rocco), orde = [...p.man, ...p.tar], sig = orde.find(h => !hechoRo(h.id)), faltan = orde.filter(h => !hechoRo(h.id)).length;
  const fila = h => { const v = h.niv[nivRo(h, p.s)], ok = hechoRo(h.id); return `<button class="ejr" data-a="ropen" data-d="${h.id}"><span class="mini">${dibPaso(v, 2)}</span><span><b>${h.n}</b><small>${v.d}</small></span><span class="est${ok ? ' ok' : ''}">${ok ? 'Hecho' : '›'}</span></button>`; };
  return cab(sig ? `Hoy: ${faltan} ${faltan === 1 ? 'ejercicio' : 'ejercicios'} con Rocco` : 'Rocco terminó por hoy', sig ? 'Toca el botón y sigue los dibujos, uno por uno.' : 'Mañana hay ejercicios nuevos.') + `<div class="w">
   ${sig ? `<button class="b a gra" data-a="ropen" data-d="${sig.id}">Empezar</button>` : ''}
   <h2>En la mañana</h2>${p.man.map(fila).join('')}<h2>En la tarde</h2>${p.tar.map(fila).join('')}
   <h2>Cuidado de hoy</h2>${CRIANZA.map(([i, t]) => chulo('crianza', i, cr[i], t)).join('')}
   <details style="margin-top:24px"><summary>Todo lo que va a aprender</summary>${['Primero','Base','Control','Crianza','Trucos','Trabajo'].flatMap(g => ROCCO.filter(h => h.g === g)).map(h => { const l = libre(h, s2), e = s2[h.id]; return `<button class="ch" ${l ? '' : 'disabled'} data-a="ropen" data-d="${h.id}"><span style="flex:1">${h.n}</span>${l ? puntos(e.n, h.niv.length) : '<span class="est">Más adelante</span>'}</button>`; }).join('')}</details>
   <details><summary>Peso de Rocco${ult.length ? `: ${ult[ult.length - 1][1].rocco} kg` : ''}</summary>${ult.slice(-6).map(([k, m]) => `<p>${diaTxt(k, { day: 'numeric', month: 'short' })}: <b>${m.rocco} kg</b></p>`).join('')}<label for="proc">Peso de hoy en kg</label><div class="fila"><input id="proc" inputmode="decimal" style="flex:2 1 120px;width:auto"><button class="b" data-a="proc">Guardar</button></div></details>
   <p class="sua" style="margin-top:16px">Si le gruñe a la gente o muestra los dientes, para y llama a un veterinario.</p></div>`;
}
/* Ejercicio guiado: portada, tres pasos, conteo y resultado */
let rz = null;
const guardaRz = () => { try { rz ? localStorage.setItem('arco-rocco', JSON.stringify(rz)) : localStorage.removeItem('arco-rocco'); } catch (e) {} };
function pintaRo() {
  const c = $('capa'), h = RO[rz.h], v = h.niv[rz.n], k = rz.paso, U3 = v.p.length;
  const sube = `<div class="entre"><span class="ct">${h.n}</span><button class="enl" data-a="rcierra">Cerrar</button></div><div class="tra">${Array.from({ length: U3 + 1 }, (_, i) => `<i class="${k > i ? 'si' : ''}"></i>`).join('')}</div>`;
  let m;
  if (k === 0) m = `<div class="dib">${dibPaso(v, 2)}</div><h1>${h.n}</h1><p class="gr">${h.meta}</p><p><b>Dónde:</b> ${v.d[0].toLowerCase() + v.d.slice(1)}.<br><b>Ten a la mano:</b> premios pequeños${v.e.includes('correa') ? ' y la correa' : ''}${/juguete/.test(v.p.map(x => x[1]).join()) ? ' y un juguete' : ''}.</p>${h.ojo ? `<p class="ojo">${h.ojo}</p>` : ''}<div class="pie"><button class="b a gra" data-a="rpaso" data-d="1">Ver qué hacer</button></div>`;
  else if (k <= U3) m = `<div class="dib">${dibPaso(v, k - 1)}</div><p class="ct">Paso ${k} de ${U3}</p><p class="gr">${v.p[k - 1][0]}</p><div class="pie dosb"><button class="b s gra" data-a="rpaso" data-d="-1">Atrás</button><button class="b gra" data-a="rpaso" data-d="1">${k < U3 ? 'Siguiente' : v.u ? 'Ya lo hice' : 'Practicar'}</button></div>`;
  else if (rz.fin != null) {
    const s = estadoRo(mas(hoy, 1))[h.id], tot = h.niv.length, b = rz.fin, otro = [...planRo(hoy).man, ...planRo(hoy).tar].find(x => !hechoRo(x.id)), pl = planRo(hoy), tarde = otro && pl.tar.includes(otro) && pl.man.some(x => x.id === h.id);
    const [t, d] = rz.cambio > 0 ? (s.n >= tot ? ['¡Ya lo aprendió!', 'Rocco domina este ejercicio.'] : ['¡Subió de nivel!', `Lo que sigue: ${h.niv[s.n].d[0].toLowerCase() + h.niv[s.n].d.slice(1)}.`]) : rz.cambio < 0 ? ['Vamos más despacio', 'La próxima vez sale un nivel más fácil.'] : b >= 8 ? ['¡Muy bien!', s.n >= tot ? 'Ya se lo sabe. Esto fue un repaso.' : 'Otra sesión así y sube de nivel.'] : b >= 5 ? ['Va aprendiendo', 'La próxima vez repiten lo mismo.'] : ['Estuvo difícil', h.no];
    m = `<div class="dib">${dibPaso(v, 2)}</div><h1>${t}</h1>${v.u ? '' : `<p class="ct">Lo hizo ${b} de 10 veces.</p>`}<p class="gr">${d}</p>${tarde ? '<p>Terminó lo de la mañana. Déjalo descansar y sigan en la tarde.</p>' : ''}<div class="pie">${otro && !tarde ? `<button class="b a gra" data-a="ropen" data-d="${otro.id}">Siguiente: ${otro.n.toLowerCase()}</button><button class="b s a" data-a="rcierra">Parar aquí</button>` : '<button class="b a gra" data-a="rcierra">Listo</button>'}</div>`;
  } else if (v.u) m = `<div class="dib">${dibPaso(v, 2)}</div><h1>¿Cómo se portó?</h1><div class="pie"><button class="b a gra" style="background:#127a45" data-a="runo" data-d="10">Tranquilo</button><button class="b s a gra" data-a="runo" data-d="6">Un poco inquieto</button><button class="b a gra" style="background:#b3261e" data-a="runo" data-d="2">Lloró o no se quedó</button></div>`;
  else { const n = rz.r.length, mal = n && !rz.r[n - 1];
    m = `<ol class="rec">${v.p.map(x => `<li>${x[0]}</li>`).join('')}</ol><h1>${n ? `Van ${n} de 10` : 'Hazlo 10 veces'}</h1><p>${h.vez || 'Marca cada vez si lo hizo o no.'}</p><div class="diez">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? (rz.r[i] ? 'si' : 'no') : ''}">${i < n ? (rz.r[i] ? '✓' : '✕') : ''}</i>`).join('')}</div><p class="ojo" ${mal ? '' : 'style="visibility:hidden"'}>${h.no}</p><div class="pie"><div class="dosb"><button class="b gra" style="background:#b3261e" data-a="rmarca" data-d="0">No lo hizo</button><button class="b gra" style="background:#127a45" data-a="rmarca" data-d="1">Lo hizo</button></div><div class="entre"><button class="enl" data-a="rdes">${n ? 'Deshacer' : 'Volver a los pasos'}</button>${n >= 5 ? '<button class="enl" data-a="rcansa">Se cansó, terminar</button>' : ''}</div></div>`; }
  c.hidden = false; c.dataset.s = 'rocco'; c.innerHTML = `<div class="guia">${sube}${m}</div>`;
}
function finRo(b) { const an = estadoRo(mas(hoy, 1))[rz.h].n; N.guarda('rocco/' + hoy, { dia: hoy, s: { [nuevoId()]: { h: rz.h, n: rz.n, b, t: Date.now() } } }); rz.fin = b; rz.cambio = estadoRo(mas(hoy, 1))[rz.h].n - an; const g = rz; rz = null; guardaRz(); rz = g; pintaRo(); $('capa').scrollTop = 0; }

/* ---------- Entreno ---------- */
function estadoEn(hasta) {
  const e = {}; let n = 0;
  for (const [k, d] of orden('entreno')) { if (k >= hasta) break; if (!d.fin) continue; n++;
    for (const [id, x] of Object.entries(d.ej || {})) { if (!x || !EJ[id]) continue; const reps = Array.from({ length: x.n }, (_, i) => x.r?.[i] || 0), v = EJ[id].v[x.v], hi = v[2], a = e[id] = { v: x.v, r: reps, kg: x.kg, ult: k };
      if (reps.every(q => q >= hi)) { if (x.v < EJ[id].v.length - 1) { a.v++; a.r = null; a.sube = 1; } else a.tope = 1; } } }
  return { n, e };
}
const metas = (id, est, n) => { const v = EJ[id].v[est?.v || 0]; if (!est?.r) return Array(n).fill(v[3]); const paso = EJ[id].seg ? 5 : 1, todo = est.r.every(x => x > 0), r = Array.from({ length: n }, (_, i) => { const x = est.r[i] || est.r.findLast(q => q > 0) || v[3]; return todo ? Math.max(x, Math.min(v[2], x + paso)) : x; }); return r; };
function planEn(k) {
  const { n, e } = estadoEn(k), et = ETAPAS[Math.min(3, Math.floor(n / 18))], s = SESIONES[n % 6], d = N.doc('entreno/' + k) || {};
  const l = s.e.slice(0, et.ej).map(([a, b], i) => { const id = d.cambio?.[i] ? b : a, g = d.ej?.[id], v = g ? g.v : e[id]?.v || 0; return { i, id, v, n: et.s[i], meta: metas(id, e[id], et.s[i]), est: e[id], g }; });
  const min = Math.round((5 * 60 + l.reduce((t, x) => t + 40 + x.n * ((EJ[x.id].lado ? 70 : 40) + EJ[x.id].d), 0)) / 60);
  return { n, et, s, l, d, min };
}
let forzar = false;
// Agua: vasos de 250 ml. Empieza en 4 y sube 1 cada 5 días cumplidos, hasta 10 (2,5 litros). Vive en dias/<fecha>: agua y aguaMeta.
const AGUA = { ini: 4, fin: 10, dias: 5, ml: 250 };
function estAgua(k) { let c = 0; for (const [d, v] of orden('dias')) { if (d >= k) break; if (v.agua && v.agua >= v.aguaMeta) c++; } const m = Math.min(AGUA.fin, AGUA.ini + Math.floor(c / AGUA.dias)); return { m, falta: m < AGUA.fin ? AGUA.dias - c % AGUA.dias : 0, v: N.doc('dias/' + k)?.agua || 0 }; }
const litros = v => (v * AGUA.ml / 1000).toLocaleString('es-CO', { maximumFractionDigits: 2 }) + (v * AGUA.ml === 1000 ? ' litro' : ' litros');
function vAgua() {
  const { m, falta, v } = estAgua(hoy), ok = v >= m;
  return `<section class="t agua${ok ? ' ok' : ''}"><div class="entre"><h3>Agua</h3><span class="est${ok ? ' ok' : ''}">${v} de ${m} vasos</span></div><div class="vasos" aria-hidden="true">${Array.from({ length: Math.max(m, v) }, (_, i) => `<i class="${i < v ? 'si' : ''}"></i>`).join('')}</div><p class="ct">Llevas ${litros(v)} de ${litros(m)}</p><div class="fila"><button class="b s" data-a="agua" data-d="-1" ${v ? '' : 'disabled'}>Quitar uno</button><button class="b" data-a="agua" data-d="1" ${v >= 14 ? 'disabled' : ''}>Tomé un vaso</button></div><p class="sua" style="margin-top:12px">${v > m ? 'Ya pasaste la meta de hoy; no hace falta tomar de más. ' : ''}${m === AGUA.fin ? 'Ya estás en la meta final: 10 vasos al día.' : `Cumple ${falta} ${falta === 1 ? 'día' : 'días'} con ${m} vasos y subes a ${m + 1}. La meta final es 10.`} Un vaso son 250 ml: dos llenan una botella de medio litro.</p></section>`;
}
function vEntreno() {
  const p = planEn(hoy), dom = fecha(hoy).getDay() === 0, ini = Object.keys(p.d.ej || {}).length, med = orden('medidas').filter(([, m]) => m.peso || m.cintura);
  const hist = orden('entreno').filter(([, d]) => d.fin), sig = SESIONES[(p.n + (p.d.fin ? 1 : 0)) % 6];
  let h = '';
  if (dom && !ini && !forzar) h = cab('Hoy descansas', 'De lunes a sábado se entrena y el domingo el músculo se recupera.') + `<div class="w"><div class="t"><h3>Lo que sigue: ${sig.n}</h3><p>${sig.m}, ${p.min} minutos.</p><button class="b s a" data-a="forzar">Entrenar hoy de todos modos</button></div>`;
  else {
    h = cab(p.s.n, `${p.s.m}. Unos ${p.min} minutos. Sesión ${p.n + 1}; sin cardio.`) + `<div class="w"><details ${ini ? '' : 'open'}><summary>Calentar, 4 minutos</summary>${CALIENTA.map(t => `<p>${t}.</p>`).join('')}<p class="sua">Revisa que el cemento de la barra esté firme y no se corra. No la uses por encima de la cabeza ni acostado sobre el pecho.</p></details>`;
    for (const x of p.l) { const E = EJ[x.id], v = E.v[x.v], g = x.g || {}, kg = g.kg ?? x.est?.kg ?? E.kg, tot = x.n, hechas = (g.r || []).filter(q => q != null && q !== 0).length;
      const im = v[5] || E.img;
      h += `<section class="t${hechas >= tot ? ' ok' : ''}"><div class="entre"><h3>${v[0]}</h3><span class="est${hechas >= tot ? ' ok' : ''}">${hechas} de ${tot}</span></div><p class="ct">${tot} series de ${x.meta.every(q => q === x.meta[0]) ? x.meta[0] : Math.min(...x.meta) + ' a ' + Math.max(...x.meta)} ${E.seg ? 'segundos' : 'repeticiones'}${E.lado ? ' por lado' : ''}${kg ? `, ${kg} kg` : ''}. Descanso ${E.d} s.</p><p class="sua">${E.m}</p><div class="fotos"><img src="img/${im}-0.jpg" alt="Inicio del movimiento" loading="lazy"><img src="img/${im}-1.jpg" alt="Final del movimiento" loading="lazy"></div><p>${v[4]}</p>${x.est?.sube && !hechas ? '<p class="ct">Subiste de dificultad la vez pasada.</p>' : ''}${x.est?.tope ? '<p class="ct">Ya llegaste al máximo aquí: ponle más peso y anótalo abajo.</p>' : ''}
       ${Array.from({ length: tot }, (_, i) => { const r = g.r?.[i], val = r || edR[x.id + i] || x.meta[i]; return `<div class="serie"><span>Serie ${i + 1}</span><button data-a="rep" data-d="${x.id}|${i}|-1" aria-label="Menos">−</button><b>${val}</b><button data-a="rep" data-d="${x.id}|${i}|1" aria-label="Más">+</button><button class="hec${r ? ' on' : ''}" data-a="serie" data-d="${x.id}|${i}|${x.i}" aria-label="Serie ${i + 1} hecha" aria-pressed="${!!r}">✓</button></div>`; }).join('')}
       <div class="entre">${hechas ? '<span></span>' : `<button class="enl" data-a="cambio" data-d="${x.i}">Cambiar por: ${EJ[p.s.e[x.i][p.d.cambio?.[x.i] ? 0 : 1]].n}</button>`}${E.kg ? `<button class="enl" data-a="kg" data-d="${x.id}">Otro peso</button>` : ''}</div>${edKg === x.id ? `<label for="kg-${x.id}">Kilos en total</label><input id="kg-${x.id}" data-kg="${x.id}" inputmode="decimal" value="${kg}">` : ''}</section>`; }
    h += `<button class="b a" style="margin-top:16px" data-a="fin">${p.d.fin ? 'Sesión guardada. Abrir para corregir' : 'Terminar y guardar la sesión'}</button><p class="sua" style="margin-top:10px">Anota las repeticiones reales. Cuando logras el máximo en todas las series, la próxima vez sale más difícil. Si algo te duele en una articulación, cambia el ejercicio.</p>`;
  }
  const et = Math.min(3, Math.floor(p.n / 18));
  h += `${vAgua()}<h2>De 30 minutos a una hora</h2><p class="sua">Cada 18 sesiones, unas 3 semanas, sube el tiempo.</p>${ETAPAS.map((x, i) => `<div style="margin-top:12px"><div class="entre"><span class="${i === et ? 'ct' : ''}">${x.min} minutos, ${x.ej} ejercicios</span><span class="est">${Math.max(0, Math.min(18, p.n - i * 18))} de 18</span></div><div class="bar"><i style="width:${Math.max(0, Math.min(100, (p.n - i * 18) / .18))}%"></i></div></div>`).join('')}
   <h2>La semana</h2>${SESIONES.map((s, i) => `<p class="${i === p.n % 6 ? 'ct' : ''}" style="padding:6px 0">${s.n}: ${s.m.toLowerCase()}</p>`).join('')}<p style="padding:6px 0">Domingo: descanso</p><p class="sua">Si faltas un día no pierdes la sesión: sigue la que tocaba.</p>
   <h2>Peso y cintura</h2><p class="sua">Una vez por semana, en ayunas. La cintura se mide a la altura del ombligo.</p>${med.slice(-6).map(([k, m]) => `<p>${diaTxt(k, { day: 'numeric', month: 'short' })}: ${m.peso ? `<b>${m.peso} kg</b>` : ''} ${m.cintura ? `<b>${m.cintura} cm</b>` : ''}</p>`).join('')}<div class="fila" style="align-items:end"><label for="mpeso" style="flex:1">Peso, kg<input id="mpeso" inputmode="decimal"></label><label for="mcin" style="flex:1">Cintura, cm<input id="mcin" inputmode="decimal"></label></div><button class="b s a" style="margin-top:12px" data-a="med">Guardar medidas</button>
   ${hist.length ? `<h2>Sesiones hechas</h2>${hist.slice(-8).reverse().map(([k, d]) => `<p style="padding:6px 0">${diaTxt(k, { weekday: 'short', day: 'numeric', month: 'short' })}: <b>${esc(d.nombre)}</b>, ${Object.values(d.ej || {}).reduce((t, x) => t + (x?.r || []).filter(Boolean).length, 0)} series</p>`).join('')}` : ''}</div>`;
  return h;
}
let edR = {}, edKg = null, tr;
function descanso(s) { clearInterval(tr); const fin = Date.now() + s * 1000, r = $('reloj'); const p = () => { const q = Math.ceil((fin - Date.now()) / 1000); if (q <= 0) { clearInterval(tr); r.hidden = true; try { navigator.vibrate?.(300); } catch (e) {} avisa('Terminó el descanso. Siguiente serie.'); return; } r.querySelector('span').textContent = Math.floor(q / 60) + ':' + dos(q % 60); }; r.innerHTML = '<span></span><button data-a="sinreloj">Saltar</button>'; r.hidden = false; p(); tr = setInterval(p, 250); }

/* ---------- Proyectos ---------- */
const PER = { diaria: 'Cada día', semanal: 'Cada semana', unica: 'Una sola vez', fecha: 'Un día fijo' };
const perK = (f, k = hoy) => f === 'diaria' ? k : f === 'semanal' ? lunes(k) : 'si';
const tarea = id => PLAN[id] ? { ...PLAN[id], ...N.doc('tareas/' + id) } : N.doc('tareas/' + id);
const tareas = () => [...new Set([...Object.keys(PLAN), ...Object.keys(N.col('tareas'))])].map(id => [id, tarea(id)]).filter(([, t]) => t && t.t && !t.borrado).sort((a, b) => (a[1].orden || 0) - (b[1].orden || 0));
const deHoy = (t, k) => t.f === 'diaria' || t.f === 'fecha' && t.dia === k;
const hechaT = (t, k) => !!t.hechas?.[perK(t.f, k)];
let edT = null;
function formT(id, t) { return `<section class="t"><h3>${id === 'nueva' ? 'Nueva tarea' : 'Editar tarea'}</h3><label for="tt">Qué hay que hacer</label><input id="tt" value="${esc(t.t)}" maxlength="120"><label for="tf">Cada cuánto</label><select id="tf">${Object.entries(PER).map(([k, n]) => `<option value="${k}" ${t.f === k ? 'selected' : ''}>${n}</option>`).join('')}</select><label for="td">Qué día (solo para «Un día fijo»)</label><input id="td" type="date" value="${esc(t.dia || hoy)}"><label for="tn">Nota (opcional)</label><textarea id="tn">${esc(t.nota)}</textarea><div class="fila"><button class="b" data-a="tguarda" data-d="${id}">Guardar</button><button class="b s" data-a="tcancela">Cancelar</button>${id === 'nueva' ? '' : `<button class="b s" data-a="tborra" data-d="${id}">Quitar tarea</button>`}</div></section>`; }
function vProyectos() {
  const L = tareas(), lu = lunes(hoy);
  const gr = (tit, si) => { const l = L.filter(([, t]) => si(t)); if (!l.length) return ''; return `<h2>${tit}</h2>` + l.map(([id, t]) => edT === id ? formT(id, t) : `<div class="entre" style="border-bottom:1px solid var(--linea)"><div style="flex:1">${chulo('tar', id, hechaT(t, hoy), `<b>${esc(t.t)}</b>${t.nota ? `<br><span class="sua">${esc(t.nota)}</span>` : ''}`).replace('class="ch', 'style="border:0" class="ch')}${t.f === 'diaria' ? `<p class="sua" style="padding:0 0 10px 38px">Esta semana: ${Array.from({ length: 7 }, (_, i) => mas(lu, i)).filter(k => hechaT(t, k)).length} de 7 días</p>` : ''}</div><button class="enl" data-a="tedita" data-d="${id}">Editar</button></div>`).join(''); };
  const sem = L.filter(([, t]) => t.f === 'semanal'), un = L.filter(([, t]) => t.f === 'unica'), dias = [...new Set(L.filter(([, t]) => t.f === 'fecha' && t.dia > hoy).map(([, t]) => t.dia))].sort();
  return cab('Proyectos digitales', L.length ? `Esta semana: ${sem.filter(([, t]) => hechaT(t, hoy)).length} de ${sem.length} semanales. Por dejar listo: ${un.filter(([, t]) => !hechaT(t, hoy)).length}.` : 'Lo que toca hoy, esta semana y lo que falta por dejar listo.') + `<div class="w">${L.length ? '' : `<div class="t"><p>Todavía no hay tareas. Agrega la primera.</p></div>`}${gr('Hoy', t => deHoy(t, hoy))}${gr('Quedó pendiente', t => t.f === 'fecha' && t.dia < hoy && !hechaT(t, hoy))}${dias.map(d => gr(diaTxt(d).replace(/^./, c => c.toUpperCase()), t => t.f === 'fecha' && t.dia === d)).join('')}${gr('Esta semana', t => t.f === 'semanal')}${gr('Por dejar listo', t => t.f === 'unica')}${edT === 'nueva' ? formT('nueva', { f: 'diaria' }) : '<button class="b a" style="margin-top:20px" data-a="tedita" data-d="nueva">Agregar tarea</button>'}</div>`;
}

/* ---------- Hoy ---------- */
function resumen(k) {
  const v = N.doc('vic/' + k), rs = new Set(roHoy(k).map(x => x.h)).size, en = N.doc('entreno/' + k), dom = fecha(k).getDay() === 0, td = tareas().filter(([, t]) => deHoy(t, k)), th = td.filter(([, t]) => hechaT(t, k)).length;
  return { victoria: v?.cerrado && v.piano ? 1 : Object.values(v?.pasos || {}).filter(Boolean).length / 8, rocco: Math.min(1, rs / 4), entreno: en?.fin || dom ? 1 : 0, proyectos: td.length ? th / td.length : 0, rs, td: td.length, th, dom };
}
function vHoy() {
  const r = resumen(hoy), exl = !!estadoVic(mas(hoy, 1)).ex, pv = planVic(hoy), pr = planRo(hoy), pe = planEn(hoy), k4 = ['victoria','rocco','entreno','proyectos'], tot = k4.reduce((a, k) => a + (r[k] >= 1 ? 1 : 0), 0);
  const P = [[58, 262, 'Mi hija'], [152, 214, 'Rocco'], [236, 160, 'Entreno'], [318, 100, 'Proyectos']];
  const sub = { victoria: !exl ? 'Examen inicial y piano' : pv.dom ? 'Repaso corto y juego' : `${pv.lec ? pv.lec.n : 'Frases'} y ${pv.mat ? pv.mat.n.toLowerCase() : 'repaso de números'}`, rocco: pr.l.map(h => h.n.toLowerCase()).slice(0, 2).join(', ') + ' y 2 más', entreno: r.dom && !pe.d.fin ? 'Domingo de descanso' : `${pe.s.n}, ${pe.min} minutos`, proyectos: r.td ? `${r.td} ${r.td === 1 ? 'tarea' : 'tareas'} de hoy` : 'Sin tareas para hoy' };
  const est = { victoria: r.victoria >= 1 ? 'Hecho' : N.doc('vic/' + hoy)?.cerrado ? 'Falta piano' : exl ? 'Pendiente' : 'Examen', rocco: r.rocco >= 1 ? 'Hecho' : r.rs + ' de 4', entreno: pe.d.fin ? 'Hecho' : r.dom ? 'Descanso' : 'Pendiente', proyectos: r.td ? (r.th === r.td ? 'Hecho' : r.th + ' de ' + r.td) : '—' };
  const lu = lunes(hoy);
  return `<header class="portada"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="ci" x2="0" y2="1"><stop stop-color="#0d3f97"/><stop offset="1" stop-color="#6db1f2"/></linearGradient></defs><rect width="400" height="300" fill="url(#ci)"/><path d="M-10 230Q40 150 92 176 130 120 176 168 230 130 270 190L410 240V300H-10Z" fill="#7fb4ea"/><path d="M60 300Q190 190 262 128 312 74 340 52 356 70 372 104L410 170V300Z" fill="#dcebfa"/><path d="M340 52Q356 70 372 104L410 170V300H330Q352 220 330 170 350 120 340 52Z" fill="#a9cdf0"/><path d="M-10 300V262Q60 244 130 262 240 292 410 262V300Z" fill="#fff"/><path d="M30 286Q50 268 58 262 100 238 152 214 200 192 236 160 280 130 318 100L338 58" fill="none" stroke="#1557c0" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>${[[20, 262, 1], [386, 268, 1.2], [360, 280, .8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-44L14-16H-14ZM0-28L18 6H-18Z" fill="#134a52"/><path d="M0-44L6-32-6-30Z" fill="#fff"/><path d="M-2 6h4v8h-4z" fill="#5a3b22"/></g>`).join('')}${P.map(([x, y, n], i) => { const f = r[k4[i]] >= 1; return `<g transform="translate(${x} ${y})"><path d="M0 0V-34" stroke="#22314d" stroke-width="3"/><path d="M0-34L${i > 2 ? -24 : 24}-26 0-18Z" fill="${f ? '#ff5a3c' : '#fff'}" stroke="#22314d" stroke-width="1.500"/><circle r="5" fill="${f ? '#ff5a3c' : '#fff'}" stroke="#22314d" stroke-width="2"/></g>`; }).join('')}</svg><div class="w"><h1>Arco de Invierno</h1><p>${diaTxt(hoy).replace(/^./, c => c.toUpperCase())}<br>${tot === 4 ? 'Llegaste a la cima.' : `${tot} de 4 banderas`}<br>Versión 7</p></div></header>
  <div class="w">${SEC.slice(1).map(([k, n]) => `<a class="lin" data-s="${k}" href="#${k}" style="text-decoration:none;color:inherit"><span class="ic">${ico(k)}</span><span><b>${n}</b><small>${sub[k]}</small></span><span class="est${est[k] === 'Hecho' ? ' ok' : ''}">${est[k]}</span></a>`).join('')}
  ${vAgua()}
  <h2>La semana</h2><div class="sem">${Array.from({ length: 7 }, (_, i) => { const k = mas(lu, i), q = resumen(k), c = k > hoy ? 0 : ['victoria','rocco','entreno','proyectos'].filter(x => q[x] >= 1).length; return `<div class="${c === 4 ? 'hecho' : ''}${k === hoy ? ' hoy' : ''}">${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][i]}<b>${k > hoy ? '·' : c + '/4'}</b></div>`; }).join('')}</div></div>`;
}

/* ---------- Pintar y acciones ---------- */
const VISTAS = { hoy: vHoy, victoria: vVictoria, rocco: vRocco, entreno: vEntreno, proyectos: vProyectos };
function pinta(f) {
  const a = document.activeElement; if (!f && a && V.contains(a) && a.matches('input,textarea,select')) { sinPintar = true; return; }
  sinPintar = false; const ab = [...V.querySelectorAll('details')].map(d => d.open), fo = a?.dataset?.a && V.contains(a) ? [a.dataset.a, a.dataset.d] : null, igual = V.dataset.s === sec;
  V.dataset.s = sec; $('menu').dataset.s = sec; V.innerHTML = VISTAS[sec]() + `<p id="estado">${esc(estadoTxt)}</p><p class="sua" style="text-align:center">Versión 7, 1 de enero<br><button class="enl" data-a="datos">Pasar mis datos a otro aparato</button></p>`;
  if (igual) [...V.querySelectorAll('details')].forEach((d, i) => { if (ab.length && i < ab.length) d.open = ab[i]; });
  if (fo) [...V.querySelectorAll('[data-a]')].find(b => b.dataset.a === fo[0] && b.dataset.d === fo[1])?.focus({ preventScroll: true });
  $('menu').innerHTML = SEC.map(([k, n]) => `<a href="#${k}" ${k === sec ? 'aria-current="page"' : ''}>${ico(k)}${n}</a>`).join('');
}
V.addEventListener('focusout', () => setTimeout(() => sinPintar && pinta()));
const num = i => { const v = parseFloat($(i).value.replace(',', '.')); return v > 0 && v < 400 ? v : null; };
const tri = v => v == null ? 1 : v === 1 ? 0 : null;
const cierra = () => { $('capa').hidden = true; $('capa').innerHTML = ''; pinta(); };
const vk = () => 'vic/' + hoy;
const A = {
  paso: d => N.guarda(vk(), { dia: hoy, pasos: { [d]: !N.doc(vk())?.pasos?.[d] } }),

  sil: d => N.guarda(vk(), { dia: hoy, sil: { [d]: tri(N.doc(vk())?.sil?.[d]) } }),
  op: d => N.guarda(vk(), { dia: hoy, ops: { [d]: tri(N.doc(vk())?.ops?.[d]) } }),
  cerrar() { const p = planVic(hoy), d = N.doc(vk()) || {}; if (d.cerrado) return N.guarda(vk(), { cerrado: false }); const falta = p.prueba.some(s => d.sil?.[s] == null) || p.ops.some((_, i) => d.ops?.[i] == null); if (falta) return avisa('Falta marcar algo en la prueba del día.'); N.guarda(vk(), { dia: hoy, lec: p.lec?.id || null, mat: p.mat?.id || null, preguntas: p.ops.map(o => o.q), cerrado: true }); const l = p.prueba.filter(s => d.sil[s]).length, o = p.ops.filter((_, i) => d.ops[i]).length; avisa(p.dom ? 'Repaso guardado.' : l >= 4 || l === p.prueba.length ? `Guardada. Lectura ${l} de ${p.prueba.length}, números ${o} de 5. Mañana sigue algo nuevo en lectura.` : `Guardada. Lectura ${l} de ${p.prueba.length}: mañana se repite con calma.`); },
  pabre(d) { const l = PIANO.find(x => x.id === d); pi = { l, p: leePi(l), paso: 0 }; pintaPi(); $('capa').scrollTop = 0; },
  plibre() { sonido(); pi = { l: null }; pintaPi(); },
  pescucha() { sonido(); escuchaPi(); },
  ptoca() { sonido(); Object.assign(pi, { paso: 'toca', vuelta: 1, f: 0, i: 0, err: 0, espera: 0 }); pintaPi(); },
  preal() { pi.paso = 'real'; pintaPi(); },
  pfin() { pi.paso = 'fin'; pi.err = null; pintaPi(); },
  pguarda(d) { N.guarda(vk(), { dia: hoy, piano: { l: pi.l.id, bien: d === '1' } }); const n = estadoPi(mas(hoy, 1))[pi.l.id] || 0; pi = null; cierra(); avisa(d !== '1' ? 'Guardado. Mañana la repiten con calma.' : n >= 2 ? '¡Aprendida! Mañana sigue algo nuevo.' : 'Guardado. Si mañana le sale bien, pasa a la siguiente.'); },
  pcierra() { clearTimeout(tPi); pi = null; cierra(); },
  datos() { const c = $('capa'); c.dataset.s = 'hoy'; c.innerHTML = `<div class="guia"><div class="entre"><h1>Pasar mis datos</h1><button class="enl" data-a="cerrarCapa">Cerrar</button></div><p><b>1.</b> En el aparato que tiene los datos, copia el texto y envíatelo por WhatsApp o correo.</p><textarea id="dsal" readonly style="min-height:90px"></textarea><button class="b a" data-a="dcopia">Copiar mis datos</button><p><b>2.</b> En el otro aparato, pega ese texto aquí.</p><textarea id="dent" style="min-height:90px" placeholder="Pega aquí el texto"></textarea><button class="b s a" data-a="dtrae">Traer los datos</button><p class="sua">Lo que ya está en este aparato se conserva y se le suma lo que traigas. Si un dato está en los dos, queda el que traes.</p></div>`; $('dsal').value = JSON.stringify({ arco: 1, d: Object.fromEntries(COLS.map(k => [k, N.col(k)])) }); c.hidden = false; c.scrollTop = 0; },
  async dcopia() { const t = $('dsal'); let ok = false; try { await navigator.clipboard.writeText(t.value); ok = true; } catch (e) { t.focus(); t.select(); try { ok = document.execCommand('copy'); } catch (e) {} } avisa(ok ? 'Copiado. Ahora envíatelo.' : 'Mantén presionado el texto y elige Copiar.'); },
  dtrae() { let j; try { j = JSON.parse($('dent').value.trim()); } catch (e) {} if (!j || j.arco !== 1 || typeof j.d !== 'object') return avisa('Ese texto no sirve. Cópialo completo otra vez.'); let n = 0; for (const k of COLS) for (const [i, v] of Object.entries(j.d[k] || {})) if (/^[\w-]+$/.test(i) && v && typeof v === 'object') { N.guarda(k + '/' + i, v); n++; } cierra(); avisa(n ? 'Listo, tus datos ya están aquí.' : 'Ese texto no traía datos.'); },
  examen() { ex = borrador() || { dia: hoy, r: {} }; pintaEx(); },
  exr(d) { ex.r[ex.q] = +d; guardaEx(); pintaEx(); },
  exatras() { const k = Object.keys(ex.r).pop(); delete ex.r[k]; guardaEx(); pintaEx(); },
  exsalir: cierra,
  exfin() { N.guarda('examenes/' + hoy, { dia: hoy, r: null }); N.guarda('examenes/' + hoy, { ...ex.res, r: Object.fromEntries(Object.entries(ex.r)), fin: true }); try { localStorage.removeItem('arco-examen'); } catch (e) {} ex = null; cierra(); scrollTo(0, 0); },
  grande(d) { const p = planVic(hoy); tj = { i: 0, rep: d === 'rep', l: d === 'rep' ? p.repaso : [...p.lec.sil, ...mezcla(p.lec.sil, Math.random)] }; pintaTj(); },
  tj(d) { if (tj.rep) N.guarda(vk(), { dia: hoy, rep: { [tj.l[tj.i]]: +d } }); if (++tj.i >= tj.l.length) cierra(); else pintaTj(); },
  armar() { const p = planVic(hoy); ar = { i: 0, l: p.pal, otras: p.leibles.flat() }; iniAr(); },
  ar(d) { const w = ar.l[ar.i]; if (ar.m[d] === w[ar.p.length]) { ar.p.push(+d); ar.e = ''; } else ar.e = `Esa no es. ¿Cómo suena la parte ${ar.p.length + 1}?`; pintaAr(); },
  arsig() { if (++ar.i < ar.l.length) iniAr(); else { N.guarda(vk(), { dia: hoy, pasos: { pal: true } }); cierra(); } },
  cerrarCapa: cierra,
  nada() {},
  ropen(d) { let g = null; try { g = JSON.parse(localStorage.getItem('arco-rocco')); } catch (e) {} const n = nivRo(RO[d], estadoRo(mas(hoy, 1))); rz = g && g.h === d && g.dia === hoy && g.n === n ? g : { h: d, n, dia: hoy, paso: 0, r: [] }; pintaRo(); $('capa').scrollTop = 0; },
  rpaso(d) { rz.paso += +d; guardaRz(); pintaRo(); $('capa').scrollTop = 0; },
  rmarca(d) { if (rz.r.length >= 10) return; rz.r.push(+d); guardaRz(); if (rz.r.length === 10) finRo(rz.r.filter(Boolean).length); else pintaRo(); },
  rdes() { if (rz.r.length) rz.r.pop(); else rz.paso = 1; guardaRz(); pintaRo(); },
  rcansa() { finRo(Math.round(10 * rz.r.filter(Boolean).length / rz.r.length)); },
  runo(d) { finRo(+d); },
  rcierra() { rz = null; cierra(); },
  crianza: d => N.guarda('dias/' + hoy, { dia: hoy, crianza: { [d]: !N.doc('dias/' + hoy)?.crianza?.[d] } }),
  proc() { const v = num('proc'); if (!v) return avisa('Escribe el peso en kilos.'); $('proc').value = ''; N.guarda('medidas/' + hoy, { dia: hoy, rocco: v }); avisa('Peso guardado.'); },
  med() { const p = num('mpeso'), c = num('mcin'); if (!p && !c) return avisa('Escribe el peso o la cintura.'); N.guarda('medidas/' + hoy, { dia: hoy, ...(p && { peso: p }), ...(c && { cintura: c }) }); avisa('Medidas guardadas.'); },
  agua(d) { const { m, v } = estAgua(hoy), n = Math.max(0, Math.min(14, v + +d)); N.guarda('dias/' + hoy, { dia: hoy, agua: n, aguaMeta: m }); if (+d > 0 && n === m) avisa('Cumpliste el agua de hoy.'); },
  forzar() { forzar = true; pinta(); },
  cambio(d) { N.guarda('entreno/' + hoy, { dia: hoy, cambio: { [d]: !N.doc('entreno/' + hoy)?.cambio?.[d] } }); },
  rep(d) { const [id, i, m] = d.split('|'); const x = planEn(hoy).l.find(q => q.id === id), act = x.g?.r?.[i] || edR[id + i] || x.meta[i], n = Math.max(1, act + m * (EJ[id].seg ? 5 : 1)); if (x.g?.r?.[i]) { const r = [...x.g.r]; r[i] = n; N.guarda('entreno/' + hoy, { ej: { [id]: { r } } }); } else { edR[id + i] = n; pinta(); } },
  serie(d) { const [id, i] = d.split('|'), p = planEn(hoy), x = p.l.find(q => q.id === id), r = Array.from({ length: x.n }, (_, j) => x.g?.r?.[j] || 0), ya = r[i]; r[i] = ya ? 0 : edR[id + i] || x.meta[i]; N.guarda('entreno/' + hoy, { dia: hoy, nombre: p.s.n, ej: { [id]: { v: x.v, n: x.n, kg: x.g?.kg ?? x.est?.kg ?? EJ[id].kg ?? 0, r } } }); if (!ya) descanso(EJ[id].d); },
  kg(d) { edKg = edKg === d ? null : d; pinta(); },
  fin() { const p = planEn(hoy); if (p.d.fin) return N.guarda('entreno/' + hoy, { fin: false }); if (!p.l.some(x => x.g?.r?.some(Boolean))) return avisa('Marca al menos una serie antes de terminar.'); clearInterval(tr); $('reloj').hidden = true; edR = {}; N.guarda('entreno/' + hoy, { dia: hoy, fin: true, nombre: p.s.n }); avisa('Sesión guardada. La próxima se ajusta con lo que hiciste.'); },
  sinreloj() { clearInterval(tr); $('reloj').hidden = true; },
  tar(d) { const t = tarea(d), k = perK(t.f); N.guarda('tareas/' + d, { hechas: { [k]: t.hechas?.[k] ? null : true } }); },
  tedita(d) { edT = d; pinta(true); $('tt')?.focus(); }, tcancela() { edT = null; pinta(true); },
  tguarda(d) { const t = $('tt').value.trim(); if (!t) return avisa('Escribe qué hay que hacer.'); const o = { t, f: $('tf').value, nota: $('tn').value.trim() }; if (o.f === 'fecha') o.dia = $('td').value || hoy; edT = null; document.activeElement?.blur(); N.guarda('tareas/' + (d === 'nueva' ? nuevoId() : d), d === 'nueva' ? { ...o, orden: Date.now(), creado: hoy } : o); },
  tborra(d) { edT = null; N.guarda('tareas/' + d, { borrado: true }); avisa('Tarea quitada.'); }
};
const repEnt = A.rep, repVic = d => N.guarda(vk(), { dia: hoy, rep: { [d]: tri(N.doc(vk())?.rep?.[d]) } });
A.rep = d => sec === 'victoria' ? repVic(d) : repEnt(d);
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { revisa(); A[b.dataset.a]?.(b.dataset.d); } });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.o) $(t.dataset.o).textContent = t.value; });
document.addEventListener('change', e => { const t = e.target; if (t.dataset.c) { const [p, c] = t.dataset.c.split('|'); N.guarda(p, { [c]: t.value.trim() }); } if (t.dataset.kg) { const v = parseFloat(t.value.replace(',', '.')); edKg = null; if (v > 0) { const id = t.dataset.kg, x = planEn(hoy).l.find(q => q.id === id); N.guarda('entreno/' + hoy, { dia: hoy, ej: { [id]: { v: x.v, n: x.n, r: x.g?.r || [], kg: v } } }); } } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('capa').hidden) cierra(); });
function ruta() { const h = location.hash.slice(1); const s = VISTAS[h] ? h : 'hoy', c = s !== sec; sec = s; if (c) document.activeElement?.blur?.(); pinta(true); if (c) scrollTo(0, 0); }
addEventListener('hashchange', ruta);
function revisa() { const n = hoyK(); if (n !== hoy) { hoy = n; forzar = false; edR = {}; pinta(); } }
setInterval(revisa, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) revisa(); });
window._arco = { N, planVic, planEn, planRo, estadoVic, estadoEn, estadoRo, pregunta, fechaPrueba: k => { hoy = k; pinta(true); }, ponEx: x => ex = x };
ruta(); N.inicia();
}
