// Comparte los chulos del mercado entre los celulares de la familia.
// Usa la misma base y el mismo permiso de «Mi Mundo Mágico» (fvm/hadas/), en la colección «cocina».
// Sin internet o sin entrar, la lista sigue funcionando en cada celular.
import { crearDB } from '../hadas/db.js';
const A = window.COCINA;
let quitar = [];
try {
  const db = await crearDB((e, m) => { if (e === 'error') A.estado((/permiso/.test(m || '') ? 'Este correo todavía no tiene permiso para compartir la lista.' : 'No se pudo compartir la lista: ' + m) + ' Los chulos quedan guardados solo en este celular.', null); });
  A.entrar = async () => { try { await db.entrar(); } catch (e) { A.estado('No se pudo entrar: ' + e.message, null); } };
  const api = {
    marca: (i, id, si) => db.set('cocina/mercado' + i, { m: { [id]: si } }),
    limpia: i => db.set('cocina/mercado' + i, { m: {} }, false),
  };
  db.au.onAuthStateChanged(db.auth, u => {
    quitar.forEach(f => f && f()); quitar = [];
    if (!u) return A.estado('fuera', null);
    A.estado('', api);
    for (const i of [0, 1]) quitar.push(db.watchDoc('cocina/mercado' + i, (d, vivo) => {
      if (vivo) A.estado('ok', api);
      if (!d) { // primera vez: sube lo que ya esté chuleado en este celular
        const l = A.local(i); if (vivo && Object.keys(l).length) db.set('cocina/mercado' + i, { m: Object.fromEntries(Object.keys(l).map(k => [k, true])) });
        return;
      }
      const m = {}; for (const k in d.m || {}) if (d.m[k]) m[k] = 1;
      A.recibe(i, m);
    }));
  });
} catch (e) { console.warn('Sin conexión con la nube', e); }
