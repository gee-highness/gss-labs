'use strict';
// Little Explorers (ages 5 to 9). A parent or older child reads; the child touches pictures. Plan: docs/explorers/.
// A lab: XLAB(id, title, picture, [[capsTopic, title, picture, [screen, ...]], ...]).
// A screen: [points, big words, line for the grown-up, picture, choices, reply].
//   points: numbers of the CAPS points of that topic ("1 2"), see docs/explorers/CAPS_POINTS.txt.
//   choices: "picture Word", "*" marks a right one (none marked: every choice is fine).
//   choices[0] "@x,y,gx,gy" then the thing and its goal: move it there with arrows on a 3 by 3 board.
//   choices "#pic Box" are boxes and "pic Word|n" go in box n: tap a thing, then its box.
//   choices starting with ">" are steps the child taps through; "+" counts taps (a tally).
// Nothing is saved but which sets were seen.
(() => {
  const labs = [], KEY = window.KIT_APP.key + '-explorers';
  window.XLAB = (id, title, pic, sets) => labs.push({ id, title, pic, sets });
  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const seg = new Intl.Segmenter();
  const art = (s, cls) => { const e = el('span', 'xp ' + (cls || '')); e.setAttribute('aria-hidden', 'true'); e.innerHTML = [...seg.segment(s)].map(g => (window.XPICS || {})[g.segment.replace(/\uFE0F/g, '')] || '').join(''); return e; };
  const split = c => { const right = c.endsWith('*'), t = right ? c.slice(0, -1) : c, i = t.indexOf(' '); return { pic: t.slice(0, i), word: t.slice(i + 1), right }; };
  const button = (label, pic, fn, cls) => { const b = el('button', cls || 'xbtn'); b.type = 'button'; if (pic) b.append(art(pic)); b.append(el('span', '', label)); b.onclick = fn; return b; };
  let root;
  function show(...nodes) { root.replaceChildren(...nodes); const h = root.querySelector('h3'); if (h && root.offsetParent) { h.tabIndex = -1; h.focus({ preventScroll: true }); if (root.closest('.xon')) scrollTo(0, 0); else h.scrollIntoView({ block: 'nearest' }); } }
  let from = null; // where the back button goes when a topic was opened from Home
  let turns = false; // a grown-up and a child taking turns, screen by screen
  const full = on => { const pane = root.closest('[data-pane]'); if (pane) pane.classList.toggle('xon', on); };
  function home() {
    full(false);
    const grid = el('div', 'xgrid'); for (const l of labs) grid.append(button(l.title, l.pic, () => lab(l)));
    show(el('p', '', 'For ages 5 to 9. A grown-up or older child reads the words aloud. The child touches the pictures.'), grid);
  }
  function lab(l) {
    full(false);
    const grid = el('div', 'xgrid'), s = seen();
    l.sets.forEach((set, i) => { const b = button(set[1], set[2], () => screen(l, i, 0)); if (s.includes(set[0])) b.append(el('small', '', 'seen')); grid.append(b); });
    show(button('All explorers', '', home, 'xback'), el('h3', '', l.title), grid);
  }
  // the row above a screen: one way out, and how far along
  const top = (l, where) => { const row = el('div', 'xtop'); row.append(button(from ? '‹ Home' : '‹ Topics', '', () => from ? from() : lab(l), 'xback'), el('span', 'xwhere', where)); return row; };
  function done(l, i) {
    const all = labs.flatMap(x => x.sets.map((set, k) => [x, k, set])), next = all[all.findIndex(a => a[0] === l && a[1] === i) + 1], plate = el('div', 'xplate');
    full(true); plate.append(art('🌟', 'xbig'));
    show(top(l, ''), el('h3', '', 'Well done!'), plate, next ? button('Next: ' + next[2][1], next[2][2], () => screen(next[0], next[1], 0), 'xbtn primary xnext') : button('All topics', '🌟', home, 'xbtn primary xnext'));
  }
  function screen(l, i, n) {
    full(true);
    const [key, title, , screens] = l.sets[i], [, words, adult, pic, choices = [], reply = '', safe = ''] = screens[n];
    if (n === screens.length - 1) { const s = seen(); if (!s.includes(key)) { try { localStorage.setItem(KEY, JSON.stringify([...s, key])); } catch (e) { } } }
    const row1 = top(l, (n + 1) + ' of ' + screens.length), t = button(turns ? 'Taking turns ✓' : 'Take turns', '', () => { turns = !turns; screen(l, i, n); }, 'xbtn xturns'); t.setAttribute('aria-pressed', String(turns)); row1.append(t);
    const nodes = [row1, el('h3', '', words)];
    if (turns) nodes.push(el('p', 'xturn', n % 2 ? 'Grown-up’s turn to touch' : 'Child’s turn to touch'));
    if (safe) nodes.push(el('p', 'xsafe', safe));
    const g = el('p', 'xadult'); g.append(el('b', '', 'Grown-up: '), adult); nodes.push(g);
    const kind = (choices[0] || '')[0];
    const plate = el('div', 'xplate'), out = el('p', 'xreply'); out.setAttribute('role', 'status'); const row = el('div', 'xrow');
    if ((choices[0] || '').startsWith('>')) {
      const steps = choices.map(c => split(c.slice(1))); let at = 0; const b = el('button', 'xstep'); b.type = 'button';
      const draw = () => { b.replaceChildren(art(steps[at].pic, 'xbig'), el('span', '', steps[at].word), el('small', '', 'Touch for the next one')); };
      b.onclick = () => { at = (at + 1) % steps.length; draw(); out.textContent = steps[at].word + (at === steps.length - 1 && reply ? '. ' + reply : ''); }; draw(); plate.append(b);
    } else if (kind === '@') {
      let [x, y, gx, gy] = choices[0].slice(1).split(',').map(Number);
      const thing = split(choices[1]), goal = split(choices[2]), board = el('div', 'xboard');
      const draw = () => { board.replaceChildren(...[0, 1, 2].flatMap(r => [0, 1, 2].map(c => { const cell = el('span', 'xcell'); if (c === x && r === y) cell.append(art(thing.pic)); else if (c === gx && r === gy) cell.append(art(goal.pic)); return cell; })));
        board.setAttribute('role', 'img'); board.setAttribute('aria-label', thing.word + ' in row ' + (y + 1) + ', place ' + (x + 1) + '. ' + goal.word + ' in row ' + (gy + 1) + ', place ' + (gx + 1) + '.'); };
      for (const [word, arrow, dx, dy] of [['Left', '⬅️', -1, 0], ['Up', '⬆️', 0, -1], ['Down', '⬇️', 0, 1], ['Right', '➡️', 1, 0]]) row.append(button(word, arrow, () => {
        if (x === gx && y === gy) return;
        const nx = x + dx, ny = y + dy; if (nx < 0 || nx > 2 || ny < 0 || ny > 2) { out.textContent = 'That is the edge. Try another way.'; return; }
        x = nx; y = ny; draw(); out.textContent = x === gx && y === gy ? reply : word + '.';
      }));
      draw(); plate.append(board);
    } else if (kind === '#') {
      const boxes = choices.filter(c => c[0] === '#').map(c => split(c.slice(1))), things = choices.filter(c => c[0] !== '#').map(c => { const [t, n] = c.split('|'); return { ...split(t), box: +n }; });
      let held = null, left = things.length; const shelf = el('div', 'xrow');
      const bins = boxes.map((bx, n) => { const b = button(bx.word, bx.pic, () => {
        if (!held) { out.textContent = 'Touch a picture first.'; return; }
        if (held.box !== n) { out.textContent = 'Try the other box.'; return; }
        b.append(art(held.pic, 'xin')); held.b.remove(); held = null; left--; out.textContent = left ? 'Yes!' : reply;
      }, 'xbtn xbox'); return b; });
      const at = words.length % things.length;
      for (const t of [...things.slice(at), ...things.slice(0, at)]) { t.b = button(t.word, t.pic, () => { held = t; shelf.querySelectorAll('button').forEach(x => x.classList.toggle('ok', x === t.b)); out.textContent = t.word + '. Now touch a box.'; }); shelf.append(t.b); }
      plate.append(shelf); row.append(...bins);
    } else {
      plate.append(art(pic, 'xbig'));
      const tally = (choices[0] || '').startsWith('+'), counts = choices.map(() => 0);
      const shift = choices.length ? (n + words.length) % choices.length : 0;
      const list = choices.map(c => split(tally ? c.slice(1) : c)), open = !list.some(c => c.right);
      (tally ? list : [...list.slice(shift), ...list.slice(0, shift)]).forEach((c, k) => {
        const b = button(c.word, c.pic, () => {
          if (tally) { counts[k]++; b.querySelector('small').textContent = counts[k]; out.textContent = c.word + ': ' + counts[k] + '. All together: ' + XM.total(counts) + '.'; return; }
          row.querySelectorAll('button').forEach(x => x.classList.remove('ok', 'bad'));
          if (open) { b.classList.add('ok'); out.textContent = c.word + '. ' + reply; }
          else if (c.right) { b.classList.add('ok'); out.textContent = 'Yes: ' + c.word + '. ' + reply; }
          else { b.classList.add('bad'); out.textContent = 'That is: ' + c.word + '. Try another picture.'; }
        });
        if (tally) b.append(el('small', '', '0'));
        row.append(b);
      });
    }
    const nav = el('div', 'xnav');
    if (n) nav.append(button('Back', '⬅️', () => screen(l, i, n - 1)));
    nav.append(n < screens.length - 1 ? button('Next', '➡️', () => screen(l, i, n + 1), 'xbtn primary') : button('Finish', '✅', () => done(l, i), 'xbtn primary'));
    show(...nodes, plate, row, out, nav);
  }
  // picture buttons for every topic, for a first screen that goes straight there
  const tiles = (go, back) => { const grid = el('div', 'xgrid'); for (const l of labs) for (const [i, set] of l.sets.entries()) grid.append(button(set[1], set[2], () => { go(); from = back; screen(l, i, 0); })); return grid; };
  window.XEXPLORE = { labs, tiles, home, open: (id, i, n) => (from = null, screen)(labs.find(l => l.id === id), i, n) };
  window.setupExplorers = () => { root = document.getElementById('explore-body'); if (root) home(); };
})();
