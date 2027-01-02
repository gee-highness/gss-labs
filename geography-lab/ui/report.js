// "Report a mistake" under every learning page (one file, the same in every app). Send posts it to our server, which
// files it for us. Offline, it is kept on the device and sent later. Nothing else goes with it.
(function () {
  const TO = 'g.solutions.squared@gmail.com', URL_ = 'https://gss-lms.vercel.app/api/v1/reports', KEPT = 'gss-reports';
  const el = (t, a, ...k) => { const e = document.createElement(t); for (const n in a) n === 'text' ? e.textContent = a[n] : n.startsWith('on') ? e[n] = a[n] : e.setAttribute(n, a[n]); e.append(...k); return e; };
  const SKIP = ['family', 'settings', 'about'];
  const KINDS = [['mistake', 'Something is wrong'], ['broken', 'Something does not work'], ['idea', 'I have an idea']];
  const kept = () => { try { return JSON.parse(localStorage.getItem(KEPT)) || []; } catch (e) { return []; } };
  const keep = list => { try { localStorage.setItem(KEPT, JSON.stringify(list.slice(-10))); return true; } catch (e) { return false; } };
  // 'sent', 'no' (the server will never take it) or 'later'
  async function post(r) {
    try { const res = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r), signal: AbortSignal.timeout(10000) });
      return res.ok ? 'sent' : res.status === 400 ? 'no' : 'later'; } catch (e) { return 'later'; }
  }
  let busy = false;
  async function resend() {
    if (busy || !navigator.onLine) return; busy = true;
    for (const r of kept()) { if (await post(r) === 'later') break; keep(kept().filter(k => JSON.stringify(k) !== JSON.stringify(r))); }
    busy = false;
  }
  function pageName(pane) {
    const tab = document.querySelector('[data-tab="' + pane.dataset.pane + '"]'), area = tab ? tab.textContent.trim() : pane.dataset.pane;
    const head = [...pane.querySelectorAll('#lab-title, h2, h3')].find(h => h.offsetParent);
    return area + (head && head.textContent.trim() !== area ? ': ' + head.textContent.trim() : '');
  }
  function box(pane) {
    const kind = el('select', {}, ...KINDS.map(([v, t]) => el('option', { value: v, text: t })));
    const text = el('textarea', { rows: '3', maxlength: '1000' }), msg = el('p', { class: 'hint', role: 'status' });
    const report = () => { const what = text.value.trim(); if (what.length < 3) { msg.textContent = 'Write what you want to tell us first.'; text.focus(); return null; }
      return { app: document.title.split(/[:|]/)[0].trim(), kind: kind.value, page: pageName(pane).slice(0, 160), version: String(window.GSS_UPDATE || '').slice(0, 60), text: what }; };
    const send = el('button', { type: 'button', class: 'report-send', text: 'Send', onclick: async () => { const r = report(); if (!r) return;
      send.disabled = true; msg.textContent = 'Sending…'; const how = await post(r); send.disabled = false;
      if (how === 'sent') { text.value = ''; msg.textContent = 'Sent. Thank you!'; }
      else if (how === 'later' && keep([...kept(), r])) { text.value = ''; msg.textContent = 'Could not send now. It is kept on this device and will be sent later.'; }
      else msg.textContent = 'Could not send. Use “Copy the report” and send it to ' + TO + '.'; } });
    const copy = el('button', { type: 'button', text: 'Copy the report', onclick: async () => { const r = report(); if (!r) return; const all = 'To: ' + TO + '\nSubject: ' + r.app + ': ' + r.page + '\n\n' + r.text; try { await navigator.clipboard.writeText(all); msg.textContent = 'Copied. Paste it into an email or a message.'; } catch (e) { text.value = all; text.select(); msg.textContent = 'Select the text above and copy it.'; } } });
    return el('details', { class: 'report' }, el('summary', { text: 'Report a mistake on this page' }),
      el('label', {}, el('span', { text: 'What is it about?' }), el('br', {}), kind),
      el('label', {}, el('span', { text: 'Tell us' }), el('br', {}), text),
      el('p', { class: 'hint', text: 'We get your words, the page name and the app version. Do not add names or private details. Under 18? Ask an adult first.' }), el('div', { class: 'row' }, send, copy), msg);
  }
  const start = () => document.querySelectorAll('[data-pane]').forEach(p => { if (SKIP.includes(p.dataset.pane)) return; const r = p.querySelector('.report'); if (!r) p.append(box(p)); else if (r.parentNode !== p) p.append(r); }); // the catalogue moves page content: keep it last
  // some tabs are built after the page loads, so watch for them
  const watch = () => { start(); new MutationObserver(start).observe(document.body, { childList: true, subtree: true }); resend(); addEventListener('online', resend); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', watch) : watch();
})();
