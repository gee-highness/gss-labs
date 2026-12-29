// Fact cards, under Me. A card comes from finishing a lesson's three missions (or an everyday mission). One source (shared/ui).
// The facts are in cards-list.js, made only from facts marked confirmed. Nothing is bought, lost or left to chance.
(function () {
  const $ = id => document.getElementById(id);
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  const read = k => { try { return JSON.parse(localStorage.getItem(window.KIT_APP.key + '-' + k)); } catch (e) { return null; } };
  const quiet = () => { try { return localStorage.getItem('gss-quiet') === '1'; } catch (e) { return false; } };
  const all = () => window.CARD_LIST || {};
  // earned now or earlier: kept, so starting a lesson again never takes a card away
  function earned() {
    const had = new Set(read('cards') || []), n = had.size, every = read('everyday') || [];
    for (const id in all()) if (id.startsWith('everyday-') ? every.includes(id.slice(9)) : window.MISSION && MISSION.list()[id] && MISSION.marks(id).every(Boolean)) had.add(id);
    if (had.size > n) try { localStorage.setItem(window.KIT_APP.key + '-cards', JSON.stringify([...had])); } catch (e) { }
    return had;
  }
  // the lesson's own drawing, as a still picture
  function drawing(id, art) {
    if (id.startsWith('everyday-')) return (window.EVERYDAY && EVERYDAY.picture(id.slice(9))) || art(id, true);
    const m = window.MISSION && MISSION.list()[id]; let svg = null;
    try {
      if (m && !m.art && m.way) { const box = el('div'); window.WAY[m.way.name](box, m.way.options); svg = box.querySelector('svg'); }
      else if (m && !m.art && m.pic) svg = m.pic({ v: {}, seen: {}, text: '' });
    } catch (e) { }
    return svg || art(id, true);
  }
  function still(node) {
    if (!node) return null;
    for (const x of [node, ...node.querySelectorAll('*')]) for (const a of ['tabindex', 'role', 'aria-label', 'aria-valuenow', 'aria-pressed', 'id']) if (x.removeAttribute) x.removeAttribute(a);
    return el('div', { class: 'card-pic', 'aria-hidden': 'true' }, node);
  }
  const card = (id, c, art) => el('li', { class: 'fact-card', 'data-card': id }, still(drawing(id, art)),
    c.q ? el('p', { class: 'card-q', text: c.q }) : null, el('p', { class: 'card-a', text: c.a }), el('p', { class: 'card-src', text: 'Source: ' + c.s }));
  function section(art, title) {
    const C = window.KIT_CFG, list = all(), ids = Object.keys(list); if (!ids.length) return null;
    const had = earned(), young = window.GSS_COURSE && GSS_COURSE.chosen() && GSS_COURSE.band() === 'young';
    const name = id => id.startsWith('everyday-') ? ((window.EVERYDAY && EVERYDAY.list().find(m => m.id === id.slice(9))) || {}).title : title(id);
    const groups = [...C.topics.map(t => [t[1], t[2].filter(i => list[i])]), ['For everyday life', ids.filter(i => i.startsWith('everyday-'))]];
    const rest = ids.filter(i => !groups.some(g => g[1].includes(i))); if (rest.length) groups.push(['More', rest]);
    return el('section', { class: 'cards' + (young ? ' young' : ''), 'aria-label': 'Fact cards' }, el('h3', { text: 'Fact cards' }),
      el('p', { class: 'hint', text: had.size ? 'Finish a lesson’s three missions to get its card.' : 'No cards yet. Finish a lesson’s three missions to get its card.' }),
      groups.filter(g => g[1].length).map(([group, labs]) => {
        const got = labs.filter(i => had.has(i)), d = el('details', {}, el('summary', { text: group + ': ' + got.length + ' of ' + labs.length }));
        const fill = () => { if (d.open && !d.querySelector('ul')) d.append(el('ul', { class: 'card-grid' }, got.map(i => card(i, list[i], art)), labs.filter(i => !had.has(i)).map(i => el('li', { class: 'fact-card empty' }, el('p', { text: name(i) || 'A lesson' }), el('p', { class: 'card-src', text: 'No card yet' }))))); };
        d.addEventListener('toggle', fill); if (got.length) { d.open = true; fill(); }
        return d;
      }));
  }
  // one quiet line when a lesson's card has just been earned
  const line = id => !quiet() && all()[id] && earned().has(id) ? el('p', { class: 'hint card-line', text: 'Its fact card is under Me.' }) : null;
  window.FACTCARDS = { earned, section, line };
})();
