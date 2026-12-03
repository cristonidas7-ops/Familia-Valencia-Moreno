// Capa de datos de «Mi Mundo Mágico»: Firebase (sincroniza entre celulares) o modo local (solo este aparato).
// Usa el mismo proyecto de Firebase de la app familiar. Todo vive bajo fvm/hadas/.
import { firebaseConfig } from '../firebase-config.js';

const ROOT = 'fvm/hadas/';
const V = '10.12.2';

function clone(x){ return x===undefined?undefined:JSON.parse(JSON.stringify(x)); }
function mezclar(dst, src){
  for(const k in src){
    const v=src[k];
    if(v && typeof v==='object' && !Array.isArray(v)){
      if(!dst[k]||typeof dst[k]!=='object'||Array.isArray(dst[k])) dst[k]={};
      mezclar(dst[k], v);
    } else dst[k]=v;
  }
  return dst;
}

// ---------------- Modo local (pruebas o sin Firebase) ----------------
function crearLocal(){
  const KEY='hadas_db';
  let mem; try{ mem=JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ mem={}; }
  const subs=[];
  const guardar=()=>{ try{ localStorage.setItem(KEY, JSON.stringify(mem)); }catch(e){ alert('No se pudo guardar en este aparato: '+e.message); } };
  const avisar=()=>subs.forEach(s=>s());
  const colDe=(col)=>Object.keys(mem).filter(k=>k.startsWith(col+'/')&&k.split('/').length===col.split('/').length+1)
      .map(k=>({id:k.split('/').pop(), ...clone(mem[k])}));
  return {
    modo:'local',
    usuario:()=>({nombre:'este aparato', correo:'(modo local, sin sincronizar)'}),
    watchDoc(path, cb){ const f=()=>cb(clone(mem[path])??null, true); subs.push(f); f(); },
    watchCol(col, cb){ const f=()=>cb(colDe(col), true); subs.push(f); f(); },
    async set(path, data, merge=true){ mem[path]= merge? mezclar(mem[path]||{}, clone(data)) : clone(data); guardar(); avisar(); },
    async del(path){ delete mem[path]; guardar(); avisar(); },
  };
}

// ---------------- Modo Firebase ----------------
async function crearFirebase(onEstado){
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const au = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const a = app.initializeApp(firebaseConfig, 'hadas');
  const auth = au.getAuth(a);
  await au.setPersistence(auth, au.browserLocalPersistence);
  let db;
  try{ db = fs.initializeFirestore(a, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) }); }
  catch(e){ db = fs.getFirestore(a); }
  const ref=(p)=>fs.doc(db, ROOT+p);
  const errorCb=(e)=>{ console.error(e); onEstado('error', e.code==='permission-denied'
      ? 'Este correo no tiene permiso para la app de la niña.' : e.message); };
  return {
    modo:'firebase', auth, au,
    usuario:()=>{ const u=auth.currentUser; return {nombre:(u?.displayName||u?.email||'?').split(' ')[0], correo:u?.email}; },
    watchDoc(path, cb){ return fs.onSnapshot(ref(path), {includeMetadataChanges:true}, s=>{
      onEstado(s.metadata.hasPendingWrites||s.metadata.fromCache?'pendiente':'ok'); cb(s.exists()?s.data():null, !s.metadata.fromCache); }, errorCb); },
    watchCol(col, cb){ return fs.onSnapshot(fs.collection(db, ROOT+col), {includeMetadataChanges:true}, s=>{
      onEstado(s.metadata.hasPendingWrites||s.metadata.fromCache?'pendiente':'ok'); cb(s.docs.map(d=>({id:d.id, ...d.data()})), !s.metadata.fromCache); }, errorCb); },
    async set(path, data, merge=true){ try{ await fs.setDoc(ref(path), data, {merge}); } catch(e){ errorCb(e); } },
    async del(path){ try{ await fs.deleteDoc(ref(path)); }catch(e){ errorCb(e); } },
    async entrar(){
      const prov=new au.GoogleAuthProvider(); prov.setCustomParameters({prompt:'select_account'});
      try{ await au.signInWithPopup(auth, prov); }
      catch(e){ if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/cancelled-popup-request'].includes(e.code)) await au.signInWithRedirect(auth, prov); else throw e; }
    },
    salir(){ return au.signOut(auth); },
  };
}

export async function crearDB(onEstado, forzarLocal=false){
  if(forzarLocal || !firebaseConfig) return crearLocal();
  return crearFirebase(onEstado);
}
