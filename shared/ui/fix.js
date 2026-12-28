// "Suggest a fix" (shared by every lab app; keep the copies identical). A teacher taps the sentence that is wrong,
// types it right and sends the small file it makes. Nothing is sent by the app itself, and no name is added.
// The words come from content/<subject>.json (window.WORDS), so the fix names the sentence's key.
(function () {
  if (!window.__TAURI__ || window.__TAURI__.web) return;
  const el = (t, a, ...k) => { const e = document.createElement(t); for (const n in a) n === 'text' ? e.textContent = a[n] : n.startsWith('on') ? e[n] = a[n] : e.setAttribute(n, a[n]); e.append(...k); return e; };
  const button = (text, onclick, cls) => el('button', { type: 'button', text, onclick, ...(cls ? { class: cls } : {}) });
  let status = [], bar, watch;

  // what a teacher can point at; buttons, links and boxes keep working
  const TEXT = 'p,li,h1,h2,h3,h4,td,th,dt,dd,label,legend,figcaption';
  const flat = t => t.replace(/\s+/g, ' ').trim();
  const usable = n => n && !n.closest('dialog,.fix-bar,nav') && !n.querySelector(TEXT) && flat(n.textContent).length > 2;

  /** The key of the words on screen, from content/<subject>.json. No key: the lab worked the sentence out. */
  function find(shown) {
    const all = Object.entries(window.WORDS || {});
    const whole = all.find(([, v]) => flat(v) === shown);
    if (whole) return { key: whole[0], old: whole[1] };
    const inside = all.filter(([, v]) => v.length > 12 && shown.includes(flat(v))).sort((a, b) => b[1].length - a[1].length)[0];
    if (inside) return { key: inside[0], old: inside[1] };
    const part = all.filter(([, v]) => v.includes(shown));
    return part.length === 1 ? { key: part[0][0], old: shown } : { key: '', old: shown };
  }

  const mark = () => document.querySelectorAll(TEXT).forEach(n => { if (usable(n) && !n.hasAttribute('tabindex')) { n.setAttribute('tabindex', '0'); n.classList.add('fix-tap'); } });
  function stop() {
    watch?.disconnect(); bar?.remove(); bar = null;
    document.querySelectorAll('.fix-tap').forEach(n => { n.removeAttribute('tabindex'); n.classList.remove('fix-tap'); });
    removeEventListener('click', tap, true); removeEventListener('keydown', key, true);
  }
  const tap = e => {
    if (e.target.closest?.('button,a,input,select,textarea,summary,dialog')) return;
    const n = e.target.closest?.(TEXT);
    if (!usable(n)) return;
    e.preventDefault(); e.stopPropagation(); ask(n);
  };
  const key = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.fix-tap')) tap(e); };

  function ask(node) {
    const { key: k, old } = find(flat(node.textContent)), subject = k.split('.')[0] || status[0]?.subject || '';
    const words = el('textarea', { rows: '4', maxlength: '2000' }), why = el('input', { name: 'why', maxlength: '300' }), msg = el('p', { role: 'status' });
    words.value = old;
    const send = async () => {
      const now = words.value.trim();
      if (!now || now === old) { msg.textContent = 'Change the words first.'; words.focus(); return; }
      const id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      const fix = { id, subject, key: k, old, new: now, reason: why.value.trim(), number: status.find(s => s.subject === subject)?.number || 0 };
      try {
        if (!await window.__TAURI__.core.invoke('file_send', { name: `fix-${id}.labfix`, text: JSON.stringify(fix) })) return;
      } catch (e) { msg.textContent = String(e); return; }
      try { localStorage.setItem('fix-sent', JSON.stringify([...JSON.parse(localStorage.getItem('fix-sent') || '[]'), { id, words: old }].slice(-50))); } catch (e) { }
      box.replaceChildren(el('h2', { id: 'fix-title', text: 'Fix ready to send' }), el('p', { text: 'You will see “Your fix is in” when an update has it.' }), button('Close', () => box.close(), 'primary'));
    };
    const box = el('dialog', { id: 'fix', 'aria-labelledby': 'fix-title' }, el('h2', { id: 'fix-title', text: 'Suggest a fix' }),
      el('label', {}, 'Correct it', el('br', {}), words), el('br', {}), el('label', {}, 'Why? (you can leave this empty)', el('br', {}), why),
      el('p', { class: 'hint', text: 'This makes a small file. You send it yourself. No name is added.' }), el('div', { class: 'row' }, button('Send fix', send, 'primary'), button('Cancel', () => box.close())), msg);
    box.addEventListener('close', () => { box.remove(); node.focus(); });
    document.body.append(box); box.showModal();
  }

  const CSS = `.fix-tap{cursor:pointer;text-decoration:underline dashed var(--accent);text-underline-offset:.25em}
#fix{width:min(560px,100% - 16px);border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:16px}#fix::backdrop{background:rgb(0 0 0/.5)}#fix textarea,#fix input{width:100%}#fix label{display:block;margin:6px 0}
.fix-bar{position:fixed;inset:auto 0 0 0;z-index:50;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;padding:10px;background:var(--surface);border-top:2px solid var(--accent)}`;
  document.head.append(el('style', { text: CSS }));

  window.GSS_FIX = {
    start(now) {
      stop(); status = now || [];
      bar = el('div', { class: 'fix-bar', role: 'status' }, el('span', { text: 'Tap the sentence that is wrong.' }), button('Stop fixing', stop));
      document.body.append(bar); mark();
      watch = new MutationObserver(mark); watch.observe(document.body, { childList: true, subtree: true });
      addEventListener('click', tap, true); addEventListener('keydown', key, true);
    },
  };
})();
