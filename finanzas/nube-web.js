// Guardado para la versión instalable. Todo queda primero en el celular y funciona sin internet y sin entrar.
// Si se entra con Google, además se guarda una copia en la nube. Mismas funciones que app/nube.js.
function creaNube(clave, colecciones, alCambiar, alEstado) {
  const lee = (k, x) => { try { return JSON.parse(localStorage.getItem(clave + k)) || x; } catch (e) { return x; } };
  let lleno = false;
  const pone = (k, v) => { try { localStorage.setItem(clave + k, JSON.stringify(v)); return true; } catch (e) { lleno = true; return false; } };
  const srv = lee('-datos', {}), pend = lee('-pend', {}), listas = new Set();
  for (const c of colecciones) srv[c] = srv[c] || {};
  let f = null, uid = null, ocupado = false, falla = 0, quita = [], turno = 0, reintento;
  const esObj = v => v && typeof v === 'object' && !Array.isArray(v), copia = v => JSON.parse(JSON.stringify(v));
  const une = (a, b) => { const r = { ...a }; for (const k in b) r[k] = esObj(b[k]) ? une(esObj(r[k]) ? r[k] : {}, b[k]) : b[k]; return r; };
  const parte = p => { const i = p.lastIndexOf('/'); return [p.slice(0, i), p.slice(i + 1)]; };
  // un grupo vacío no debe borrar en la nube lo que ya tenía datos
  const limpia = (n, v) => { const r = {}; for (const k in n) { if (esObj(n[k])) { const x = limpia(n[k], esObj(v?.[k]) ? v[k] : {}); if (Object.keys(x).length || !esObj(v?.[k])) r[k] = x; } else r[k] = n[k]; } return r; };
  const di = t => alEstado(lleno ? 'El celular no tiene espacio y no se pudo guardar. Libera espacio y vuelve a anotarlo.' : t);
  const barra = document.createElement('div'); barra.className = 'barra'; document.getElementById('vista').before(barra);
  let inst = null, sale = false, nota = '';
  function pintaBarra() {
    barra.innerHTML = (inst ? '<button data-n="inst">Instalar en este celular</button>' : '') + (sale ? '<button data-n="entra">Entrar con Google para no perder tus datos</button>' : '') + (nota ? `<p>${esc(nota)}</p>` : '');
    barra.hidden = !barra.innerHTML;
  }
  barra.addEventListener('click', async e => {
    const n = e.target.dataset.n;
    if (n === 'inst') { const i = inst; inst = null; pintaBarra(); i.prompt(); }
    if (n === 'entra') { nota = ''; pintaBarra(); try { await f.entrar(); } catch (x) { if (!/popup-closed|cancelled/.test(x.code || '')) { nota = 'No se pudo entrar. Revisa el internet e intenta otra vez.'; pintaBarra(); } } }
  });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e; pintaBarra(); });
  addEventListener('appinstalled', () => { inst = null; pintaBarra(); });
  pintaBarra();
  const nube = {
    listo: true,
    col(c) { const r = { ...srv[c] }; for (const p in pend) { const [k, id] = parte(p); if (k === c) r[id] = une(r[id] || {}, pend[p]); } return r; },
    doc(p) { const [c, id] = parte(p), s = srv[c]?.[id]; return pend[p] ? une(s || {}, pend[p]) : s; },
    guarda(p, datos) { pend[p] = une(pend[p] || {}, copia(datos)); lleno = false; pone('-pend', pend); alCambiar(); di(uid ? 'Guardando…' : 'Guardado en este celular'); envia(); },
    pendientes: () => Object.keys(pend).length
  };
  async function envia() {
    if (!f || !uid || ocupado) return;
    const p = Object.keys(pend).find(x => listas.has(parte(x)[0]));
    if (!p) { if (listas.size === colecciones.length) di('Guardado'); return; }
    const t = turno, [c, id] = parte(p), envio = JSON.stringify(pend[p]); ocupado = true;
    if (!navigator.onLine) di('Sin internet. Quedó en este celular y se copia solo cuando vuelva.');
    try {
      await f.pon(c, id, limpia(pend[p], srv[c][id] || {}));
      if (t !== turno) return;
      srv[c][id] = une(srv[c][id] || {}, JSON.parse(envio));
      if (JSON.stringify(pend[p]) === envio) delete pend[p];
      if (pone('-datos', srv)) pone('-pend', pend);
      ocupado = false; falla = 0; envia();
    } catch (e) { if (t !== turno) return; ocupado = false; malo(e); clearTimeout(reintento); reintento = setTimeout(envia, Math.min(300000, 5000 * 2 ** falla++)); }
  }
  const malo = e => di(e?.code === 'permission-denied' ? 'Guardado en este celular. Este correo no tiene permiso para la copia en la nube.' : 'Guardado en este celular. La copia en la nube se intenta de nuevo.');
  function usuario(u) {
    quita.forEach(x => x()); quita = []; listas.clear(); ocupado = false; turno++; uid = null; sale = !u; nota = '';
    if (!u) { pintaBarra(); di('Guardado en este celular'); return; }
    const antes = lee('-uid', null);
    if (antes && antes !== u) { nota = 'En este celular ya hay datos de otro correo. Entra con el mismo correo de antes.'; sale = true; pintaBarra(); return; }
    uid = u; pone('-uid', u); pintaBarra(); di('Guardando…');
    for (const c of colecciones) quita.push(f.escucha(c, n => {
      // las tareas de ejemplo no pisan lo que ya estaba en la nube
      if (!listas.has(c) && Object.keys(n).length) for (const id in (window.INICIAL?.[c] || {})) if (JSON.stringify(pend[c + '/' + id]) === JSON.stringify(window.INICIAL[c][id])) delete pend[c + '/' + id];
      srv[c] = n; listas.add(c); if (pone('-datos', srv)) pone('-pend', pend); alCambiar(); envia();
    }, malo));
  }
  nube.inicia = async () => {
    if (window.INICIAL && !lee('-inicial', 0)) { for (const c in INICIAL) if (!Object.keys(nube.col(c)).length) for (const id in INICIAL[c]) pend[c + '/' + id] = copia(INICIAL[c][id]); pone('-pend', pend); pone('-inicial', 1); alCambiar(); }
    di('Guardado en este celular'); navigator.storage?.persist?.().catch(() => {});
    const abre = async () => { if (f) return; try { f = await (await import('./fuego.js')).conecta(clave, usuario); } catch (e) { f = null; } };
    addEventListener('online', () => { abre(); envia(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) envia(); });
    await abre();
  };
  return nube;
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const dos = n => String(n).padStart(2, '0');
const clave = d => d.getFullYear() + '-' + dos(d.getMonth() + 1) + '-' + dos(d.getDate());
const hoyK = () => clave(new Date());
const fecha = k => { const [a, m, d] = k.split('-').map(Number); return new Date(a, m - 1, d); };
const mas = (k, n) => { const d = fecha(k); d.setDate(d.getDate() + n); return clave(d); };
const lunes = k => mas(k, -((fecha(k).getDay() + 6) % 7));
const diaTxt = (k, o = { weekday: 'long', day: 'numeric', month: 'long' }) => fecha(k).toLocaleDateString('es-CO', o);
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
