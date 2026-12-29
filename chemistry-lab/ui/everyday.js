// Everyday missions for adults: one screen each, on Home. One source for every app; each app's list is in everyday-list.js.
(function () {
  const all = [], h = (...a) => window.WAY.el(...a), svg = (...a) => window.WAY.svg(...a);
  window.EVERYDAY = { add: m => { all.push(m); }, list: () => all, tiles, open, picture };
  if (!window.document) return;
  const KEY = () => window.KIT_APP.key + '-everyday';
  const done = () => { try { return JSON.parse(localStorage.getItem(KEY())) || []; } catch (e) { return []; } };
  const keep = id => { const d = done(); if (!d.includes(id)) try { localStorage.setItem(KEY(), JSON.stringify([...d, id])); } catch (e) { } };
  // what a mission draws with
  const kit = (s, change) => ({
    pick: (label, key, list) => h('div', { class: 'way-parts', role: 'group', 'aria-label': label }, h('span', { class: 'way-over', text: label }), list.map(x => h('button', { type: 'button', 'data-k': key + x, 'aria-pressed': String(s[key] === x), text: x, onclick: () => change({ [key]: x }) }))),
    slide: (label, key, min, max, step, shown) => h('label', {}, h('span', { text: label + ': ' + (shown === undefined ? s[key] : shown) }), h('input', { type: 'range', class: 'slide', 'data-k': key, min, max, step, value: s[key], 'aria-label': label, onchange: e => change({ [key]: +e.target.value }) })),
    say: text => h('p', { class: 'ev-say', role: 'status', text }),
    plate: (label, height, ...kids) => window.WAY.plate(300, height, label, ...kids),
    // bars: [name, value, colour, what to write above]
    bars: (label, list, top) => window.WAY.plate(300, 118, label, ...list.flatMap(([name, v, cls, words], i) => { const w = 280 / list.length, x = 10 + i * w, ht = Math.max(0, v) / (top || Math.max(...list.map(b => b[1]), 1)) * 74; return [svg('rect', { x: x + 8, y: 96 - ht, width: w - 16, height: ht, class: cls || 'c3' }), window.WAY.word(x + w / 2, 90 - ht, words === undefined ? v : words, { class: 'small' }), window.WAY.word(x + w / 2, 112, name, { class: 'small' })]; })),
    set: patch => change(patch), svg, word: (x, y, t) => window.WAY.word(x, y, t, { class: 'small' })
  });
  // the board as the mission starts, for its fact card
  function picture(id) {
    const m = all.find(x => x.id === id); if (!m || !m.draw) return null;
    try { const s = JSON.parse(JSON.stringify(m.start)); return [m.draw(s, kit(s, () => { }))].flat(9).find(x => x && x.tagName && x.tagName.toLowerCase() === 'svg') || null; } catch (e) { return null; }
  }
  function tiles() {
    if (!all.length) return '';
    const d = done();
    return h('section', { class: 'everyday', 'aria-label': 'For everyday life' }, h('h3', { text: 'For everyday life' }), h('ul', { class: 'picks' }, all.map(m => h('li', {}, h('button', { type: 'button', class: 'pick', 'data-every': m.id, onclick: () => open(m.id) }, h('b', { text: m.title }), h('span', { text: d.includes(m.id) ? 'Done ✓' : 'About 1 minute' }))))));
  }
  function open(id, quiet) {
    const m = all.find(x => x.id === id), pane = document.getElementById('pane-home'); if (!m || !pane) return;
    let timer = 0; const box = h('div', { class: 'ev-board' }), end = h('p', { class: 'ev-end', role: 'status' });
    const draw = (s, change) => m.draw ? m.draw(s, kit(s, change)) : [];
    const game = m.sort ? window.WAY.sort(box, { items: Object.keys(m.sort.key), groups: m.sort.groups }) : window.WAY.make(box, m.start, draw);
    const reached = s => m.sort ? Object.keys(m.sort.key).every(k => s.in[k] === m.sort.key[k]) : m.done(s);
    const judge = () => { const ok = reached(game.state()); end.textContent = ok ? m.won : ''; if (ok) { keep(id); for (const t of box.querySelectorAll('.way-group li span')) t.textContent = t.textContent.replace(' ✕', ' ✓'); } };
    // judged once the learner rests, so passing over the answer does not win
    game.on(() => { end.textContent = ''; clearTimeout(timer); timer = setTimeout(judge, 700); });
    if (!quiet) history.pushState({ tab: 'home', every: id }, '');
    pane.replaceChildren(h('div', { class: 'ev', 'data-every-open': id }, h('button', { type: 'button', class: 'ev-back', text: '‹ Home', onclick: () => history.back() }),
      h('h3', { class: 'ev-goal', text: m.goal }), m.safe ? h('p', { class: 'ev-safe', text: m.safe }) : null, box, end));
    window.EVERYDAY.state = () => game.state(); window.EVERYDAY.set = s => game.set(s);
    scrollTo(0, 0);
  }
})();
