// The grade button at the top of every page: who is learning, in two taps, with Undo. One source for every app (shared/ui).
(function () {
  if (new URLSearchParams(location.search).get('scorm') === '1') return;
  const h = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.filter(x => x != null)); return e; };
  const BANDS = [['young', 'Ages 5 to 9'], ['primary', 'Grades 4 to 7'], ['high', 'Grades 8 to 12, Form 1 to 5'], ['adult', 'Adult'], ['all', 'Just let me look around']];
  const SHORT = { young: 'Ages 5 to 9', primary: 'Grades 4 to 7', high: 'Grades 8 to 12', adult: 'Adult', all: 'All ages' };
  const G = () => window.GSS_COURSE;
  function label() {
    const c = G().get(); if (c) return c.g === 'adult' ? 'Adult' : G().gradeName(c.g);
    return G().chosen() ? SHORT[G().band()] : 'My grade';
  }
  const tabNow = () => { if (document.body.dataset.page) return document.body.dataset.page; const b = document.querySelector('[role=tab][aria-selected=true]'); return b ? b.dataset.tab : null; };
  const go = t => { if (!t || !window.showTab) return; const b = document.querySelector('[role=tab][data-tab=' + t + ']'); if (b) window.showTab(t); };
  let btn, sheet, toast, timer;
  const paint = () => { const t = label(); btn.textContent = t; btn.setAttribute('aria-label', 'Who is learning: ' + t + '. Change.'); };
  function said(text, was, tab) {
    clearTimeout(timer); toast.hidden = false;
    toast.replaceChildren(h('span', { text }), was ? h('button', { type: 'button', text: 'Undo', onclick: () => { G().restore(was); go(tab); toast.hidden = true; btn.focus(); } }) : null);
    timer = setTimeout(() => { toast.hidden = true; }, 30000);
  }
  function pick(change, words) {
    const was = G().snapshot(), tab = tabNow(); const saved = change(); if (sheet.open) sheet.close(); paint();
    if (G().band() === 'young') go('explore'); else if (tab === 'explore') go(document.querySelector('[data-tab=home]') ? 'home' : 'labs');
    said(saved === false ? 'Now showing ' + words() + '. It cannot be saved in this window.' : 'Now showing ' + words() + '.', was, tab);
    btn.focus();
  }
  const choose = b => pick(() => { if (b === 'adult' && G().SYL.adult) { G().set({ s: 'adult', g: 'adult' }); return G().get() !== null; } return G().setBand(b); }, label);
  function exact() {
    const c = G().get(), SYL = G().SYL, s = h('select', { id: 'who-syl' }, h('option', { value: '', text: 'Choose one' }), ...Object.keys(SYL).filter(k => k !== 'adult').map(k => h('option', { value: k, text: SYL[k][0] }))), g = h('select', { id: 'who-grade' }), msg = h('p', { class: 'hint', role: 'status' });
    const fill = () => { const l = SYL[s.value] ? SYL[s.value][1] : []; g.replaceChildren(...l.map(v => h('option', { value: v, text: G().gradeName(v) }))); g.disabled = !l.length; };
    s.onchange = () => { msg.textContent = ''; fill(); }; if (c && c.s !== 'adult') s.value = c.s; fill(); if (c && c.s !== 'adult') g.value = c.g;
    const d = h('details', { id: 'who-exact' }, h('summary', { text: 'Choose my exact grade' }), h('label', {}, h('span', { text: 'Syllabus' }), h('br'), s), h('label', {}, h('span', { text: 'Grade' }), h('br'), g),
      h('button', { type: 'button', class: 'primary', text: 'Use this grade', onclick: () => { if (!SYL[s.value]) { msg.textContent = 'Choose a syllabus first.'; s.focus(); return; } pick(() => { G().set({ s: s.value, g: g.value }); return G().get() !== null; }, label); } }), msg);
    return d;
  }
  function open() {
    const now = G().chosen() ? G().band() : null;
    sheet.replaceChildren(h('h2', { id: 'who-title', text: 'Who is learning?' }),
      ...BANDS.map(([k, t]) => h('button', { type: 'button', class: 'who-band', 'data-band': k, 'aria-pressed': String(k === now), onclick: () => choose(k) }, h('span', { text: t }))),
      exact(), h('p', { class: 'hint', text: 'You can change this any time, with the button at the top.' }), h('button', { type: 'button', class: 'who-close', text: 'Close', onclick: () => { sheet.close(); btn.focus(); } }));
    sheet.showModal();
  }
  function start() {
    const bar = document.querySelector('.bar-in'); if (!bar || !G()) return;
    btn = h('button', { type: 'button', id: 'who', onclick: open }); bar.insertBefore(btn, bar.querySelector('.prefs'));
    sheet = h('dialog', { id: 'who-sheet', 'aria-labelledby': 'who-title' }); sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
    toast = h('div', { id: 'who-toast', role: 'status' }); toast.hidden = true; document.body.append(sheet, toast);
    G().on(paint); paint();
    try { localStorage.setItem('gss-try', '1'); localStorage.removeItem('gss-try'); } catch (e) { toast.hidden = false; toast.replaceChildren(h('span', { text: 'Progress cannot be saved in this window.' }), h('button', { type: 'button', text: 'OK', onclick: () => { toast.hidden = true; } })); }
  }
  window.GSS_WHO = { open: () => open(), label, bands: BANDS, choose: b => choose(b) };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
