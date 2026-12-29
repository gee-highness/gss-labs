// The grade button at the top of every page: who is learning, in two taps, with Undo. One source for every app (shared/ui).
(function () {
  if (new URLSearchParams(location.search).get('scorm') === '1') return;
  const h = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.filter(x => x != null)); return e; };
  const BANDS = [['young', 'Ages 5 to 9'], ['primary', 'Grades 4 to 7'], ['high', 'Grades 8 to 12, Form 1 to 5'], ['adult', 'Adult'], ['all', 'Just let me look around']];
  const PIC = { young: '<circle cx="16" cy="11" r="7"/><path d="M6 30c0-8 4-11 10-11s10 3 10 11"/><circle cx="13" cy="10" r="1"/><circle cx="19" cy="10" r="1"/><path d="M13 13q3 3 6 0"/>',
    primary: '<circle cx="16" cy="8" r="5"/><path d="M4 18l12 4 12-4v10l-12 4-12-4zM16 22v10"/>', high: '<path d="M2 11l14-7 14 7-14 7zM8 14v8c4 4 12 4 16 0v-8M29 12v10"/>',
    adult: '<circle cx="16" cy="8" r="6"/><path d="M5 31V22c0-4 4-6 11-6s11 2 11 6v9M16 16v8"/>', all: '<circle cx="13" cy="13" r="9"/><path d="M20 20l10 10"/>' };
  const pic = k => { const s = document.createElement('span'); s.className = 'who-pic'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<svg viewBox="0 0 32 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + PIC[k] + '</svg>'; return s; };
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
  let undoing = false;
  function said(text, was, tab) {
    undoing = !!was;
    clearTimeout(timer); toast.hidden = false;
    toast.replaceChildren(h('span', { text }), was ? h('button', { type: 'button', text: 'Undo', onclick: () => { undoing = false; G().restore(was); go(tab); toast.hidden = true; btn.focus(); } }) : null);
    timer = setTimeout(() => { toast.hidden = true; }, 30000);
  }
  function pick(change, words) {
    const was = G().snapshot(), tab = tabNow(), first = !G().chosen(); const saved = change(); if (sheet.open) sheet.close(); paint();
    const young = G().band() === 'young';
    if (young) go(document.querySelector('[data-tab=home]') ? 'home' : 'explore'); else if (tab === 'explore') go(document.querySelector('[data-tab=home]') ? 'home' : 'labs');
    // nothing may lie over the pictures; Home says who it is showing, with a way to change
    if ((young || first) && saved !== false) toast.hidden = true; // a first choice has nothing to undo else said(saved === false ? 'Now showing ' + words() + '. It cannot be saved in this window.' : 'Now showing ' + words() + '.', was, tab);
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
      ...BANDS.map(([k, t]) => h('button', { type: 'button', class: 'who-band', 'data-band': k, 'aria-pressed': String(k === now), onclick: () => choose(k) }, pic(k), h('span', { text: t }))),
      exact(), h('p', { class: 'hint', text: 'You can change this any time, with the button at the top.' }), h('button', { type: 'button', class: 'who-close', text: 'Close', onclick: () => { sheet.close(); btn.focus(); } }));
    sheet.showModal();
  }
  function start() {
    const bar = document.querySelector('.bar-in'); if (!bar || !G()) return;
    btn = h('button', { type: 'button', id: 'who', onclick: open }); bar.insertBefore(btn, bar.querySelector('.prefs'));
    sheet = h('dialog', { id: 'who-sheet', 'aria-labelledby': 'who-title' }); sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
    toast = h('div', { id: 'who-toast', role: 'status' }); toast.hidden = true; document.body.append(sheet); (document.querySelector('main') || document.body.firstChild).before(toast); // in the page, so it lies over nothing
    // the Undo message goes at the first tap that moves on
    document.addEventListener('click', e => { if (undoing && !toast.contains(e.target)) toast.hidden = true; }, true);
    G().on(paint); paint();
    try { localStorage.setItem('gss-try', '1'); localStorage.removeItem('gss-try'); } catch (e) { toast.hidden = false; toast.replaceChildren(h('span', { text: 'Progress cannot be saved in this window.' }), h('button', { type: 'button', text: 'OK', onclick: () => { toast.hidden = true; } })); }
  }
  window.GSS_WHO = { open: () => open(), label, hush: () => { if (undoing && toast) { toast.hidden = true; undoing = false; } }, bands: BANDS, pic, choose: b => choose(b) };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
