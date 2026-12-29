// Fact cards, under Me. A card comes from finishing a lesson's three missions (or an everyday mission). One source (shared/ui).
// The cards are in cards-list.js: confirmed facts and worked sums only. Nothing is bought, lost or left to chance.
// Ages 5 to 9 play picture topics, not missions, so they are shown no cards.
(function () {
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  const read = k => { try { return JSON.parse(localStorage.getItem(window.KIT_APP.key + '-' + k)); } catch (e) { return null; } };
  const quiet = () => { try { return localStorage.getItem('gss-quiet') === '1'; } catch (e) { return false; } };
  const young = () => !!(window.GSS_COURSE && GSS_COURSE.chosen() && GSS_COURSE.band() === 'young');
  const all = () => window.CARD_LIST || {};
  // earned now or earlier: kept, so starting a lesson again never takes a card away
  function earned() {
    const had = new Set(read('cards') || []), n = had.size, every = read('everyday') || [];
    for (const id in all()) if (id.startsWith('everyday-') ? every.includes(id.slice(9)) : window.MISSION && MISSION.list()[id] && MISSION.marks(id).every(Boolean)) had.add(id);
    if (had.size > n) try { localStorage.setItem(window.KIT_APP.key + '-cards', JSON.stringify([...had])); } catch (e) { }
    return had;
  }
  // a few pictures and short labels that show the sentence
  function picture(parts) {
    const box = el('div', { class: 'card-pic', 'aria-hidden': 'true' }); let words = null;
    for (const t of parts) {
      const svg = (window.CARD_PICS || {})[t.replace(/\uFE0F/g, '')];
      if (svg) { const s = el('span', { class: 'card-emoji' }); s.innerHTML = svg; box.append(s); words = null; }
      else if (words) words.textContent += ' ' + t; else box.append(words = el('span', { class: 'card-big', text: t }));
    }
    return box;
  }
  const card = (id, tag) => { const c = all()[id]; return el(tag, { class: 'fact-card', 'data-card': id }, picture(c.p), el('p', { class: 'card-a', text: c.t }), el('p', { class: 'card-src', text: c.s ? 'Source: ' + c.s : 'Worked out in this lesson' })); };
  function section(title) {
    const C = window.KIT_CFG, list = all(), ids = Object.keys(list); if (!ids.length || young()) return null;
    const had = earned();
    const name = id => id.startsWith('everyday-') ? ((window.EVERYDAY && EVERYDAY.list().find(m => m.id === id.slice(9))) || {}).title : title(id);
    const groups = [...C.topics.map(t => [t[1], t[2].filter(i => list[i])]), ['For everyday life', ids.filter(i => i.startsWith('everyday-'))]];
    const rest = ids.filter(i => !groups.some(g => g[1].includes(i))); if (rest.length) groups.push(['More', rest]);
    return el('section', { class: 'cards', 'aria-label': 'Fact cards' }, el('h3', { text: 'Fact cards' }),
      el('p', { class: 'hint', text: had.size ? 'Finish a lesson’s three missions to get its card.' : 'No cards yet. Finish a lesson’s three missions to get its card.' }),
      groups.filter(g => g[1].length).map(([group, labs]) => {
        const got = labs.filter(i => had.has(i)), d = el('details', {}, el('summary', { text: group + ': ' + got.length + ' of ' + labs.length }));
        const fill = () => { if (d.open && !d.querySelector('ul')) d.append(el('ul', { class: 'card-grid' }, got.map(i => card(i, 'li')), labs.filter(i => !had.has(i)).map(i => el('li', { class: 'fact-card empty' }, el('p', { text: name(i) || 'A lesson' }), el('p', { class: 'card-src', text: 'No card yet' }))))); };
        d.addEventListener('toggle', fill); if (got.length) { d.open = true; fill(); }
        return d;
      }), el('p', { class: 'card-src', text: 'Card pictures: Twemoji, CC BY 4.0.' }));
  }
  // the card itself, small, when a lesson has just been finished
  const won = id => !quiet() && !young() && all()[id] && earned().has(id) ? el('div', { class: 'card-won' }, el('p', { class: 'hint', text: 'Your new card, kept under Me:' }), card(id, 'div')) : null;
  window.FACTCARDS = { earned, section, won, picture };
})();
