// Login (Firebase Authentication) e dados de cada empreendedora (Cloud Firestore).
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const cfg = window.FIREBASE_CONFIG;
if (cfg && cfg.apiKey) {
  const app = initializeApp(cfg);
  const auth = getAuth(app);
  auth.languageCode = 'pt';
  const db = getFirestore(app);

  const MSG = {
    'auth/invalid-credential': 'E-mail ou senha não conferem.',
    'auth/wrong-password': 'E-mail ou senha não conferem.',
    'auth/user-not-found': 'E-mail ou senha não conferem.',
    'auth/email-already-in-use': 'Já existe uma conta com esse e-mail. Tente entrar.',
    'auth/invalid-email': 'Esse e-mail não parece certo.',
    'auth/weak-password': 'A senha precisa de pelo menos 6 caracteres.',
    'auth/too-many-requests': 'Muitas tentativas. Espere um pouco e tente de novo.',
    'auth/network-request-failed': 'Sem internet. Verifique a conexão e tente de novo.'
  };
  const msg = e => MSG[e && e.code] || 'Não deu certo agora. Tente de novo.';

  // Guarda o usuário sem campos de senha local e sem miniaturas pesadas se passar do limite do Firestore.
  function pack(u) {
    const c = { ...u, salt: '', hash: '', savedAt: Date.now() };
    let s = JSON.stringify(c);
    if (s.length > 900000 && Array.isArray(c.docs)) { c.docs = c.docs.map(d => ({ ...d, thumb: '' })); s = JSON.stringify(c); }
    return s;
  }
  async function save(uid, email, u) {
    await setDoc(doc(db, 'users', uid), { email, data: pack(u), updatedAt: serverTimestamp() });
  }
  async function load(uid) {
    const s = await getDoc(doc(db, 'users', uid));
    return s.exists() ? JSON.parse(s.data().data) : null;
  }

  let timer = null, pending = null;
  function flush() {
    if (!pending || !auth.currentUser) return;
    const { k, u } = pending; pending = null;
    save(auth.currentUser.uid, k, u).catch(e => console.warn('Firestore', e));
  }
  addEventListener('pagehide', flush);
  // Na versão web as contas ficam na nuvem, não só no navegador.
  document.querySelectorAll('p.note').forEach(n => {
    if (n.textContent.includes('As contas ficam salvas só neste navegador'))
      n.textContent = n.textContent.replace('As contas ficam salvas só neste navegador.', 'Sua conta fica guardada com segurança no Firebase e abre em qualquer aparelho. A conta de demonstração da Cida fica só neste navegador.');
  });
  document.querySelectorAll('.foot .fcol p').forEach(n => {
    if (n.textContent.startsWith('Ficam só neste navegador.')) n.textContent = n.textContent.replace('Ficam só neste navegador.', 'Ficam guardados no Firebase, protegidos pelo seu login.');
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

  window.FB = {
    async signIn(email, pw) {
      try {
        const c = await signInWithEmailAndPassword(auth, email, pw);
        const u = await load(c.user.uid) || { name: email.split('@')[0], short: email.split('@')[0], biz: '', city: '', E: [], msgs: [], nid: 1 };
        return { user: u };
      } catch (e) { return { error: msg(e) }; }
    },
    async signUp(email, pw, u) {
      try {
        const c = await createUserWithEmailAndPassword(auth, email, pw);
        await save(c.user.uid, email, u);
        return { ok: true };
      } catch (e) { return { error: msg(e) }; }
    },
    async reset(email) {
      try { await sendPasswordResetEmail(auth, email); return {}; } catch (e) { return { error: msg(e) }; }
    },
    signOut() { flush(); return signOut(auth); },
    onPersist(k, u) {
      if (!k || !u || u.demo || !auth.currentUser) return;
      pending = { k, u }; clearTimeout(timer); timer = setTimeout(flush, 1500);
    },
    async token() { return auth.currentUser ? auth.currentUser.getIdToken() : null; }
  };

  // Ao abrir o site: se a sessão do Firebase acabou, sai; se a nuvem tem dados mais novos, usa os da nuvem.
  onAuthStateChanged(auth, async user => {
    const C = window.CADERNINHO; if (!C) return;
    const k = C.cur, local = k && C.store.users[k];
    if (!user) { if (local && !local.demo) C.logout(); return; }
    if (!k || k !== user.email) return;
    try {
      const remote = await load(user.uid);
      if (remote && (remote.savedAt || 0) > (local.savedAt || 0)) { C.store.users[k] = remote; C.enter(k); }
    } catch (e) { console.warn('Firestore', e); }
  });
}
