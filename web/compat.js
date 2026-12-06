// Fora do Claude, o site não tem window.claude. Este arquivo oferece o mesmo formato
// usando recursos do navegador e o back-end do Firebase.
(function () {
  if (window.claude && window.claude.use) return;
  const downloads = {
    async save({ filename, data }) {
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
  };
  async function sample(prompt) {
    const token = window.FB && await window.FB.token();
    if (!token) { const e = new Error('sem login'); e.code = 'not_granted'; throw e; }
    const r = await fetch((window.API_URL || '') + '/api/mentora', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ prompt })
    });
    if (!r.ok) throw new Error('mentora ' + r.status);
    return r.json();
  }
  function dictation() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const cb = { p: () => {}, f: () => {}, s: () => {} };
    let rec = null;
    return {
      onPartial(fn) { cb.p = fn }, onFinal(fn) { cb.f = fn }, onState(fn) { cb.s = fn },
      async start() {
        rec = new SR(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = true;
        rec.onresult = ev => {
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const t = ev.results[i][0].transcript;
            (ev.results[i].isFinal ? cb.f : cb.p)({ text: t });
          }
        };
        rec.onend = () => cb.s({ state: 'idle' });
        rec.onerror = () => cb.s({ state: 'idle' });
        rec.start(); cb.s({ state: 'listening' });
      },
      async stop() { if (rec) rec.stop(); }
    };
  }
  window.claude = {
    use(cap) {
      if (cap === 'downloads') return Promise.resolve(downloads);
      if (cap === 'sample') return Promise.resolve(window.FIREBASE_CONFIG ? sample : null);
      if (cap === 'dictation') return Promise.resolve(dictation());
      return Promise.resolve(null);
    }
  };
})();
