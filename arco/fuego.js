// Copia de seguridad en la nube (Firebase de la familia). Cada correo tiene sus propios datos, por su uid.
import { firebaseConfig } from '../firebase-config.js';
const V = '10.12.2', url = x => `https://www.gstatic.com/firebasejs/${V}/firebase-${x}.js`;
export async function conecta(app, alUsuario) {
  const [a, au, fs] = await Promise.all([import(url('app')), import(url('auth')), import(url('firestore'))]);
  const ap = a.initializeApp(firebaseConfig, 'hadas'); // mismo nombre que Cocina: se entra una sola vez para todas
  const auth = au.getAuth(ap), db = fs.getFirestore(ap); let uid = null;
  const ruta = c => `fvm/hadas/${app}_${uid}_${c}`;
  au.onAuthStateChanged(auth, u => { uid = u ? u.uid : null; alUsuario(uid); });
  return {
    async entrar() {
      const p = new au.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      try { await au.signInWithPopup(auth, p); }
      catch (e) { if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment'].includes(e.code)) await au.signInWithRedirect(auth, p); else throw e; }
    },
    escucha: (c, cb, mal) => fs.onSnapshot(fs.collection(db, ruta(c)), { includeMetadataChanges: true }, s => { if (!s.metadata.fromCache && !s.metadata.hasPendingWrites) cb(Object.fromEntries(s.docs.map(d => [d.id, d.data()]))); }, mal),
    pon: (c, id, datos) => fs.setDoc(fs.doc(db, ruta(c), id), datos, { merge: true })
  };
}
