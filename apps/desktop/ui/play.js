// Challenge codes and two players on one device. One source (shared/ui).
// A code holds the app, the mission, how many moves were taken (if wanted) and any goal the player set. Nothing about a person.
// Code letters leave out 0 O 1 I L. The last letter is a check: any one wrong letter, or two swapped, is noticed.
(function () {
  const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', N = ABC.length, VERSION = '2';
  const APPS = { gl: ['G', 'Genome Lab'], ml: ['M', 'Math Lab'], pl: ['P', 'Physics Lab'], cl: ['C', 'Chemistry Lab'], geo: ['E', 'Geography Lab'] };
  const hash = s => [...s].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const put = (n, len) => { let s = ''; for (let i = 0; i < len; i++) { s = ABC[n % N] + s; n = Math.floor(n / N); } return s; };
  const get = s => [...s].reduce((n, c) => n * N + ABC.indexOf(c), 0);
  const check = s => ABC[[...s].reduce((n, c, i) => n + (i + 1) * ABC.indexOf(c), 0) % N];
  const nice = c => c.match(/.{1,4}/g).join(' ');
  // the missions of this app: id -> the mission; everyday missions are 'everyday-…'
  const missions = () => Object.assign({}, window.MISSION && MISSION.list(), Object.fromEntries(((window.EVERYDAY && EVERYDAY.list()) || []).map(m => ['everyday-' + m.id, m])));
  const labPart = id => put(hash(id) % (N * N * N), 3);
  const stamp = m => put(hash(m.goal + '|' + JSON.stringify((m.way && m.way.solve) || m.solve || '')) % N, 1);
  // stars: two points on the grid -2..8, when the player set the goal
  function make(id, o = {}) {
    const m = missions()[id]; if (!m) return null;
    const body = VERSION + APPS[window.KIT_APP.key][0] + labPart(id) + stamp(m) + ABC[Math.min(o.moves || 0, N - 1)] + (o.stars ? o.stars.flat().map(v => ABC[v + 2]).join('') : '');
    return nice(body + check(body));
  }
  function read(text) {
    const s = String(text).toUpperCase().replace(/[\s-]/g, ''), body = s.slice(0, -1);
    if (![8, 12].includes(s.length) || [...s].some(c => !ABC.includes(c)) || check(body) !== s.slice(-1)) return { error: 'That code does not look right. Check each letter and try again.' };
    if (body[0] !== VERSION) return { error: 'This code was made with an older or newer version of this app.' };
    if (body[1] !== APPS[window.KIT_APP.key][0]) { const a = Object.values(APPS).find(a => a[0] === body[1]); return { error: a ? 'This code is for ' + a[1] + '.' : 'That code is for another app.' }; }
    const all = missions(), id = Object.keys(all).find(i => labPart(i) === body.slice(2, 5));
    if (!id || stamp(all[id]) !== body[5]) return { error: 'This code was made with an older or newer version of this app.' };
    const stars = body.length > 7 ? [0, 2].map(i => [get(body[7 + i]) - 2, get(body[8 + i]) - 2]) : null;
    if (stars && (stars.flat().some(v => v > 8) || (stars[0][0] === stars[1][0] && stars[0][1] === stars[1][1]))) return { error: 'That code does not look right. Check each letter and try again.' };
    return { id, moves: get(body[6]), stars };
  }
  window.CODE = { make, read, ABC };
  if (!window.document) return;

  const $ = id => document.getElementById(id);
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  const btn = (text, onclick, cls) => el('button', { type: 'button', class: cls, text, onclick });
  const young = () => !!(window.GSS_COURSE && GSS_COURSE.chosen() && GSS_COURSE.band() === 'young');
  const moves = n => n + (n === 1 ? ' move' : ' moves');
  // a panel over the mission card; the lab under it is put away
  function panel(label, ...kids) {
    const view = $('lab-view'), old = $('play-box'); if (old) old.remove();
    const box = el('section', { id: 'play-box', class: 'mission', 'aria-label': label }, el('h3', { tabindex: '-1', text: label }), kids);
    view.classList.add('away'); view.prepend(box); box.querySelector('h3').focus({ preventScroll: true }); scrollTo(0, 0); return box;
  }
  const close = () => { const b = $('play-box'); if (b) b.remove(); $('lab-view').classList.remove('away'); };

  // the code to pass on
  function share(id, o) {
    const out = el('p', { class: 'code', role: 'status' }), with_ = el('input', { type: 'checkbox', onchange: () => draw() }); with_.checked = !!o.moves;
    const draw = () => { out.textContent = make(id, { stars: o.stars, moves: with_.checked ? o.moves : 0 }); };
    const box = el('div', { class: 'code-box' }, el('p', { text: 'Write it down or read it aloud. On their Home screen they tap “Enter a code”.' }), out, o.moves ? el('label', { class: 'chk' }, with_, ' Include my ' + moves(o.moves)) : null);
    draw(); return box;
  }
  const challenge = (id, o = {}) => panel('Challenge someone', share(id, o), el('div', { class: 'row' }, btn('Back', close)));

  // open a code: the same mission, from the same start
  function start(code) {
    const c = read(code); if (c.error) return c.error;
    if (c.id.startsWith('everyday-')) { window.showTab('home'); EVERYDAY.open(c.id.slice(9)); return ''; }
    MISSION.play(c.id, { stars: c.stars, banner: 'A challenge.' + (c.moves ? ' They took ' + moves(c.moves) + '.' : ''), done: n => 'You did it in ' + moves(n) + '.' + (c.moves ? ' They took ' + moves(c.moves) + '.' : '') });
    return '';
  }
  // Home: one quiet line under the main choices
  function entry() {
    if (young() || !window.MISSION) return '';
    const say = el('p', { class: 'hint', role: 'status' }), input = el('input', { type: 'text', id: 'code-in', maxlength: '16', size: '14', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false' });
    const go = e => { e.preventDefault(); say.textContent = start(input.value); };
    return el('details', { class: 'code-entry' }, el('summary', { text: 'Enter a code' }), el('form', { onsubmit: go }, el('label', {}, el('span', { text: 'Challenge code from a friend' }), el('br'), input), ' ', el('button', { type: 'submit', text: 'Open' })), say);
  }

  // make your own goal: only where every goal that can be set can be reached (the line through two stars)
  const canMake = id => { const m = window.MISSION && MISSION.list()[id]; return !!(m && m.way && m.way.name === 'move' && m.way.options.stars); };
  function own(id) {
    const o = MISSION.list()[id].way.options, holder = el('div'), game = WAY.move(holder, Object.assign({}, o, { stars: [], points: o.points.map((p, i) => ({ name: 'Star ' + (i + 1), x: 1 + i * 3, y: 2 + i * 3 })) })), say = el('p', { class: 'hint', role: 'status' }), after = el('div');
    panel('Make your own', el('p', { text: 'Put the two stars where you like. Then make the code.' }), holder, el('div', { class: 'row' }, btn('Make the code', () => {
      const [a, b] = game.state().points; if (a.x === b.x && a.y === b.y) { say.textContent = 'Put the stars in two different places.'; after.replaceChildren(); return; }
      say.textContent = ''; after.replaceChildren(share(id, { stars: [[a.x, a.y], [b.x, b.y]] })); }, 'primary'), btn('Back', close)), say, after);
  }

  // two players on one device
  function two(id) {
    const names = [1, 2].map(n => el('input', { type: 'text', maxlength: '12', size: '12', autocomplete: 'off', 'aria-label': 'Name of player ' + n + ', not needed' }));
    const name = i => names[i].value.trim() || 'Player ' + (i + 1);
    panel('Two players', el('p', { class: 'row' }, el('label', {}, el('span', { text: 'Player 1' }), el('br'), names[0]), el('label', {}, el('span', { text: 'Player 2' }), el('br'), names[1])),
      el('p', { class: 'hint', text: 'Names are not needed, and are not kept.' }),
      el('div', { class: 'row' }, btn('Work together', () => together(id, [name(0), name(1)]), 'primary'), btn('Race', () => race(id, [name(0), name(1)])), btn('Back', close)));
  }
  const together = (id, who) => MISSION.play(id, { turn: n => who[n % 2] + '’s turn. Make one move, then pass it on.', done: n => 'You did it together, in ' + moves(n) + '.' });
  function race(id, who) {
    const results = [];
    const go = i => MISSION.play(id, { banner: who[i] + '’s turn.', done: (n, pic) => { results[i] = { n, pic }; next(i); return ''; }, stop: () => { results[i] = { n: 0 }; next(i); } });
    const next = i => setTimeout(() => {
      if (i === 0) return panel('Pass to ' + who[1], el('p', { text: who[0] + '’s answer is hidden.' }), el('div', { class: 'row' }, btn('I am ' + who[1] + '. Start', () => go(1), 'primary')));
      const both = results.every(r => r.n);
      panel('Both turns are done', el('p', { role: 'status', text: both ? 'You both got there.' : results.some(r => r.n) ? 'One of you got there. Try it together next.' : 'A hard one. Try it together next.' }),
        el('div', { class: 'two-up' }, results.map((r, k) => el('div', {}, el('h4', { text: who[k] }), r.pic || null, el('p', { text: r.n ? 'Done in ' + moves(r.n) : 'Not this time' })))),
        el('div', { class: 'row' }, btn('Work together', () => together(id, who), 'primary'), btn('Finish', () => { close(); window.openLab(id); })));
    }, 0);
    go(0);
  }
  window.PLAY = { entry, start, challenge, share, two, own, canMake, close, young };
})();
