// Capa de datos: Firebase (sincroniza entre celulares) o modo local (solo este aparato).
// Rutas tipo 'config/plan' (documento) o 'tareas' (colección). Todo vive bajo fvm/datos/.
import { firebaseConfig } from './firebase-config.js';

export const BORRAR = { __borrar: true }; // valor especial: quitar ese campo
const ROOT = 'fvm/datos/';
const V = '10.12.2';

function clone(x){ return x===undefined?undefined:JSON.parse(JSON.stringify(x)); }
function mezclar(dst, src){
  for(const k in src){
    const v=src[k];
    if(v && v.__borrar){ delete dst[k]; continue; }
    if(v && typeof v==='object' && !Array.isArray(v)){
      if(!dst[k]||typeof dst[k]!=='object'||Array.isArray(dst[k])) dst[k]={};
      mezclar(dst[k], v);
    } else dst[k]=v;
  }
  return dst;
}

// ---------------- Modo local ----------------
function crearLocal(){
  const KEY='fvm_db';
  let mem; try{ mem=JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ mem={}; }
  const subs=[];
  const guardar=()=>{ try{ localStorage.setItem(KEY, JSON.stringify(mem)); }catch(e){ alert('No se pudo guardar en este aparato: '+e.message); } };
  const avisar=()=>subs.forEach(s=>s());
  window.addEventListener('storage', ev=>{ if(ev.key===KEY){ try{ mem=JSON.parse(ev.newValue)||{}; }catch(e){} avisar(); } });
  const colDe=(col)=>Object.keys(mem).filter(k=>k.startsWith(col+'/')&&k.split('/').length===col.split('/').length+1)
      .map(k=>({id:k.split('/').pop(), ...clone(mem[k])}));
  return {
    modo:'local',
    usuario:()=>({nombre:localStorage.getItem('fvm_nombre')||'Yo'}),
    watchDoc(path, cb){ const f=()=>cb(clone(mem[path])??null); subs.push(f); f(); },
    watchCol(col, cb){ const f=()=>cb(colDe(col)); subs.push(f); f(); },
    async set(path, data, merge=true){ mem[path]= merge? mezclar(mem[path]||{}, clone(data)) : mezclar({}, clone(data)); guardar(); avisar(); },
    async del(path){ delete mem[path]; guardar(); avisar(); },
    async getDoc(path){ return clone(mem[path])??null; },
    nuevoId(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,7); },
    async todo(){ return clone(mem); },
  };
}

// ---------------- Modo Firebase ----------------
async function crearFirebase(onEstado){
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const au = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const a = app.initializeApp(firebaseConfig);
  const auth = au.getAuth(a);
  await au.setPersistence(auth, au.browserLocalPersistence);
  let db;
  try{ db = fs.initializeFirestore(a, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) }); }
  catch(e){ db = fs.getFirestore(a); }
  const conv=(data)=>{ // BORRAR -> deleteField()
    if(data && data.__borrar) return fs.deleteField();
    if(data && typeof data==='object' && !Array.isArray(data)){ const o={}; for(const k in data) o[k]=conv(data[k]); return o; }
    return data;
  };
  const ref=(p)=>fs.doc(db, ROOT+p);
  let pendientes=0;
  const errorCb=(e)=>{ console.error(e); onEstado('error', e.code==='permission-denied'?'Este correo no tiene permiso para ver los datos de la familia.':e.message); };
  const api={
    modo:'firebase', auth, au,
    usuario:()=>{ const u=auth.currentUser; return {nombre:(u?.displayName||u?.email||'?').split(' ')[0], correo:u?.email, foto:u?.photoURL}; },
    watchDoc(path, cb){ return fs.onSnapshot(ref(path), {includeMetadataChanges:true}, s=>{ onEstado(s.metadata.hasPendingWrites||s.metadata.fromCache?'pendiente':'ok'); cb(s.exists()?s.data():null); }, errorCb); },
    watchCol(col, cb){ return fs.onSnapshot(fs.collection(db, ROOT+col), {includeMetadataChanges:true}, s=>{ onEstado(s.metadata.hasPendingWrites||s.metadata.fromCache?'pendiente':'ok'); cb(s.docs.map(d=>({id:d.id, ...d.data()}))); }, errorCb); },
    async set(path, data, merge=true){ pendientes++; try{ await fs.setDoc(ref(path), conv(data), {merge}); } catch(e){ errorCb(e); } finally{ pendientes--; } },
    async del(path){ try{ await fs.deleteDoc(ref(path)); }catch(e){ errorCb(e); } },
    async getDoc(path){ const s=await fs.getDoc(ref(path)); return s.exists()?s.data():null; },
    nuevoId(){ return fs.doc(fs.collection(db,'x')).id; },
    async todo(){ const out={}; for(const p of ['config/general','config/plan','config/menu','config/mercadoPlantilla','config/ejUltimo']){ out[p]=await api.getDoc(p); }
      for(const c of ['tareas','mercado']){ const s=await fs.getDocs(fs.collection(db,ROOT+c)); s.forEach(d=>out[c+'/'+d.id]=d.data()); } return out; },
    async entrar(){
      const prov=new au.GoogleAuthProvider(); prov.setCustomParameters({prompt:'select_account'});
      try{ await au.signInWithPopup(auth, prov); }
      catch(e){ if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/cancelled-popup-request'].includes(e.code)) await au.signInWithRedirect(auth, prov); else throw e; }
    },
    salir(){ return au.signOut(auth); },
  };
  return api;
}

export async function crearDB(onEstado){
  if(!firebaseConfig) return crearLocal();
  return crearFirebase(onEstado);
}
