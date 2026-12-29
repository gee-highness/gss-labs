// Three missions for a lab: do it, predict it, explain it. One source for every app (shared/ui). The lab's own list is in missions.js.
(function () {
  const all = {}, seen = {};
  window.MISSION = { add: (lab, m) => { all[lab] = m; }, list: () => all, has: id => !!all[id], marks, state };
  if (!window.document) return;
  const $ = id => document.getElementById(id);
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  const read = k => { try { return JSON.parse(localStorage.getItem(window.KIT_APP.key + '-' + k)) || {}; } catch (e) { return {}; } };
  function marks(id) { const m = read('missions')[id] || [0, 0]; return [!!m[0], !!m[1], !!(read('checkpoints')[id] || {}).attempts]; }
  const save = (id, i) => { const a = read('missions'); a[id] = a[id] || [0, 0]; a[id][i] = 1; try { localStorage.setItem(window.KIT_APP.key + '-missions', JSON.stringify(a)); } catch (e) { } };
  // what the learner has set, what they have looked at, and what the lab says
  function state(id) {
    const body = $('lab-body'), v = {}, was = seen[id] = seen[id] || {};
    for (const c of body.querySelectorAll('input:not([type=range]), select, textarea')) {
      if (!c.id) continue; const k = c.id.replace('in-' + id + '-', ''), x = c.type === 'checkbox' ? c.checked : c.type === 'number' ? (c.value === '' ? NaN : +c.value) : c.value;
      v[k] = x; (was[k] = was[k] || new Set()).add(String(x));
    }
    return { v, seen: was, text: body.innerText };
  }
  let now = null, card = null, due = 0;
  const dots = m => el('span', { class: 'marks', role: 'img', 'aria-label': m.filter(Boolean).length + ' of 3 missions done' }, m.map(on => el('i', { class: 'mission-mark' + (on ? ' on' : '') })));
  const head = (m, label, words) => el('p', { class: 'mission-goal' }, dots(m), el('b', { text: label }), words ? el('span', { text: words }) : null);
  // a lab below that cannot follow the picture is folded away while the mission is open; safety lines stay
  function apart(on) {
    const view = $('lab-view'), body = $('lab-body'), old = view.querySelector('.apart-open'); if (old) old.remove();
    view.classList.toggle('apart', on); if (!on) return;
    for (const c of body.children) c.classList.toggle('keep', /safety|medical advice|real person/i.test(c.textContent));
    body.before(el('button', { type: 'button', class: 'apart-open', text: 'The lab below is a separate example. Show it', onclick: () => apart(false) }));
  }
  function draw(guess) {
    const id = now, q = all[id], m = marks(id), at = m.indexOf(false);
    const label = at < 0 ? 'All three missions done' : 'Mission ' + (at + 1) + ' of 3: ';
    const kids = [];
    if (at === 0) kids.push(head(m, label, q.goal), q.way ? play(id, q.way) : null, q.pic ? el('div', { class: 'mission-pic' }) : null);
    else if (at === 1) kids.push(head(m, label, 'Guess first. ' + q.ask), el('div', { class: 'row' }, window.WAY.order(q.ask, q.options).map(i => el('button', { type: 'button', 'data-guess': String(i), text: q.options[i], onclick: () => { save(id, 1); draw(i); } }))));
    else if (at === 2) kids.push(head(m, label, 'Explain it: answer the two questions under the lab.'), el('button', { type: 'button', text: 'Show the questions', onclick: () => { const d = $('cp-box'); if (d) { const x = d.tagName === 'DETAILS' ? d : d.querySelector('details'); if (x) x.open = true; d.scrollIntoView(); } } }));
    else kids.push(head(m, label, ''));
    if (guess != null) kids.push(el('p', { class: 'mission-why', text: (guess === q.answer ? 'You were right. ' : 'Good try. ') + q.why }));
    card.classList.remove('won');
    if (at < 0 && window.FACTCARDS) kids.push(FACTCARDS.line(id));
    kids.push(el('p', { class: 'hint', role: 'status' }));
    card.replaceChildren(...kids.filter(Boolean));
    picture();
    document.getElementById('lab-view').classList.toggle('spoil', at === 0 && !!(q.way && q.way.hide));
    apart(at === 0 && !!q.way && !q.way.sync && !window.KIT_ALL_OPEN);
  }
  // lessons played with the lab's own controls: a picture that follows them (q.pic(state) -> svg)
  function picture() {
    const box = card && card.querySelector('.mission-pic'); if (!box || !now) return;
    const svg = all[now].pic(state(now)); if (box.dataset.was !== svg.outerHTML) { box.dataset.was = svg.outerHTML; box.replaceChildren(svg); window.WAY.make.tidy(box); }
  }
  // the goal is reached: the finished picture stays, marked as done, until the learner moves on
  function win(id) {
    const q = all[id], m = marks(id), old = card.querySelector('.way, .mission-pic');
    document.getElementById('lab-view').classList.remove('spoil'); apart(false);
    const next = el('button', { type: 'button', class: 'primary mission-next', text: 'Next', onclick: () => { draw(); const f = card.querySelector('button'); if (f) f.focus(); } });
    card.classList.add('won');
    if (old) {
      for (const b of old.querySelectorAll('button')) b.disabled = true;
      for (const t of old.querySelectorAll('.way-group li span')) t.textContent = t.textContent.replace(' ✕', ' ✓');
      for (const h of old.querySelectorAll('[role=button]')) { h.removeAttribute('role'); h.removeAttribute('tabindex'); h.style.pointerEvents = 'none'; }
    }
    card.replaceChildren(...[head(m, 'Done: ', q.goal), old, el('p', { class: 'mission-why', role: 'status', text: (typeof q.won === 'function' ? q.won(card.game && card.game.state()) : q.won) || 'You did it. The lab below shows the result.' }), next].filter(Boolean));
  }
  // a goal is judged only once a drag or slider is let go, or after the keys and − / + buttons have rested
  const REST = 700; let held = false, timer = 0, pending = null, typed = 0;
  const release = () => { clearTimeout(timer); const f = pending; pending = null; if (f) f(); };
  const rest = f => { pending = f; clearTimeout(timer); timer = setTimeout(() => { if (!held) release(); }, REST); };
  addEventListener('pointerdown', e => { held = !!(e.target.closest && e.target.closest('#lab-view svg, #lab-view input[type=range]')); }, true);
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { if (!held) return; held = false; setTimeout(release, 0); if (window.openLab) soon(); }, true);
  // the hands-on part (shared/ui/ways); what it does is copied into the lab's own boxes so the lab answers too
  function play(id, w) {
    const box = el('div'), game = window.WAY[w.name](box, w.options);
    game.on(st => {
      if (w.sync) for (const [k, x] of Object.entries(w.sync(st))) { const c = $('in-' + id + '-' + k) || $(k); if (c && String(c.value) !== String(x)) { c.value = x; for (const t of ['input', 'change']) c.dispatchEvent(new Event(t, { bubbles: true })); } }
      const judge = () => { if (now === id && card.game === game && !marks(id)[0] && w.reached(game.state())) { save(id, 0); win(id); } };
      if (w.name === 'move' || w.name === 'turn' || (w.name === 'build' && w.options.scene)) rest(judge); else setTimeout(judge, 0);
    });
    // some labs start by showing the same case as the game
    if (w.start) for (const [k, x] of Object.entries(w.start)) setTimeout(() => { const c = $('in-' + id + '-' + k) || $(k); if (c) { c.value = x; c.dispatchEvent(new Event('change', { bubbles: true })); } }, 0);
    card.game = game; return box;
  }
  function check() {
    due = 0; if (!now || !card.isConnected) return; picture(); const s = state(now), m = marks(now), q = all[now];
    if (!m[0] && q.reached && q.reached(s)) {
      const wait = held ? REST : typed + REST - Date.now();
      if (wait > 0) { due = setTimeout(check, wait); return; }
      save(now, 0); win(now);
    }
    else if (!card.classList.contains('won') && !m[2] !== !card.dataset.cp) { card.dataset.cp = m[2] ? '1' : ''; draw(); }
  }
  const soon = () => { if (!due) due = setTimeout(check, 350); };
  function fold(body) {
    const p = body.querySelector(':scope > p'); if (!p || p.closest('.about-lab') || /safety/i.test(p.textContent)) return;
    const d = el('details', { class: 'about-lab' }, el('summary', { text: 'About this lab' })); d.append(p); body.append(d); if (window.KIT_ALL_OPEN) d.open = true;
    const more = d.nextElementSibling; if (more && more.classList.contains('more-intro')) d.append(more);
  }
  function open() {
    const pick = $('lab-pick'), body = $('lab-body'); if (!pick || !body) return;
    const id = pick.value; if (card) card.remove(); now = null; $('lab-view').classList.remove('spoil'); apart(false); if (!all[id]) return;
    now = id; delete seen[id]; card = el('section', { id: 'mission', class: 'mission', 'aria-label': 'Mission' }); card.dataset.cp = marks(id)[2] ? '1' : ''; body.before(card); draw(); fold(body); soon();
  }
  function start() {
    const body = $('lab-body'); if (!body || !window.openLab) return;
    for (const ev of ['input', 'change', 'click']) $('lab-view').addEventListener(ev, soon);
    for (const ev of ['input', 'change']) $('lab-view').addEventListener(ev, e => { if (!e.target.closest('#mission')) typed = Date.now(); }, true);
    new MutationObserver(soon).observe(body, { childList: true, subtree: true });
    const plain = window.openLab; window.openLab = id => { plain(id); open(); };
    $('lab-pick').addEventListener('change', open);
    addEventListener('popstate', () => setTimeout(open, 0));
    if (document.body.dataset.view === 'lab') open();
  }
  const ready = (n = 0) => { if (window.KIT_CFG && $('lab-view')) start(); else if (n < 600) setTimeout(() => ready(n + 1), 50); };
  if (document.readyState === 'complete') ready(); else addEventListener('load', () => ready());
})();
