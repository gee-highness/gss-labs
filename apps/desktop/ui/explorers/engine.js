'use strict';
// Little Explorers (ages 5 to 9). A parent or older child reads; the child touches pictures. Plan: docs/explorers/.
// A lab: XLAB(id, title, picture, [[capsTopic, title, picture, [screen, ...]], ...]).
// A screen: [points, big words, line for the grown-up, picture, choices, reply].
//   points: numbers of the CAPS points of that topic ("1 2"), see docs/explorers/CAPS_POINTS.txt.
//   choices: "picture Word", "*" marks a right one (none marked: every choice is fine).
//   choices starting with ">" are steps the child taps through; "+" counts taps (a tally).
// Nothing is saved but which sets were seen.
(() => {
  const labs = [], KEY = 'gl-explorers';
  window.XLAB = (id, title, pic, sets) => labs.push({ id, title, pic, sets });
  // Small models, kept apart from the screen so a test can call them (cases from the build plan).
  window.XM = { waterings: (days, every) => days / every, total: a => a.reduce((x, y) => x + y, 0), steps: (metres, step) => metres / step, drops: (perMinute, minutes) => perMinute * minutes, years: (now, then) => now - then };
  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const seg = new Intl.Segmenter();
  const art = (s, cls) => { const e = el('span', 'xp ' + (cls || '')); e.setAttribute('aria-hidden', 'true'); e.innerHTML = [...seg.segment(s)].map(g => (window.XPICS || {})[g.segment.replace(/\uFE0F/g, '')] || '').join(''); return e; };
  const split = c => { const right = c.endsWith('*'), t = right ? c.slice(0, -1) : c, i = t.indexOf(' '); return { pic: t.slice(0, i), word: t.slice(i + 1), right }; };
  const button = (label, pic, fn, cls) => { const b = el('button', cls || 'xbtn'); b.type = 'button'; if (pic) b.append(art(pic)); b.append(el('span', '', label)); b.onclick = fn; return b; };
  let root;
  function show(...nodes) { root.replaceChildren(...nodes); const h = root.querySelector('h3'); if (h && root.offsetParent) { h.tabIndex = -1; h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'nearest' }); } }
  function home() {
    const grid = el('div', 'xgrid'); for (const l of labs) grid.append(button(l.title, l.pic, () => lab(l)));
    show(el('p', '', 'For ages 5 to 9. A grown-up or older child reads the words aloud. The child touches the pictures.'), grid);
  }
  function lab(l) {
    const grid = el('div', 'xgrid'), s = seen();
    l.sets.forEach((set, i) => { const b = button(set[1], set[2], () => screen(l, i, 0)); if (s.includes(set[0])) b.append(el('small', '', 'seen')); grid.append(b); });
    show(button('All explorers', '', home, 'xback'), el('h3', '', l.title), grid);
  }
  function screen(l, i, n) {
    const [key, title, , screens] = l.sets[i], [, words, adult, pic, choices = [], reply = ''] = screens[n];
    if (n === screens.length - 1) { const s = seen(); if (!s.includes(key)) { try { localStorage.setItem(KEY, JSON.stringify([...s, key])); } catch (e) { } } }
    const nodes = [button('Back to ' + l.title, '', () => lab(l), 'xback'), el('p', 'xwhere', title + ' · ' + (n + 1) + ' of ' + screens.length), el('h3', '', words)];
    const g = el('p', 'xadult'); g.append(el('b', '', 'Grown-up: '), adult); nodes.push(g);
    if (choices.length && !choices[0].startsWith('>')) nodes.push(el('p', 'xdo', 'Touch a picture to answer.'));
    const plate = el('div', 'xplate'), out = el('p', 'xreply'); out.setAttribute('role', 'status'); const row = el('div', 'xrow');
    if ((choices[0] || '').startsWith('>')) {
      const steps = choices.map(c => split(c.slice(1))); let at = 0; const b = el('button', 'xstep'); b.type = 'button';
      const draw = () => { b.replaceChildren(art(steps[at].pic, 'xbig'), el('span', '', steps[at].word), el('small', '', 'Touch for the next one')); };
      b.onclick = () => { at = (at + 1) % steps.length; draw(); out.textContent = steps[at].word + (at === steps.length - 1 && reply ? '. ' + reply : ''); }; draw(); plate.append(b);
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
    nav.append(n < screens.length - 1 ? button('Next', '➡️', () => screen(l, i, n + 1), 'xbtn primary') : button('Finish', '✅', () => lab(l), 'xbtn primary'));
    show(...nodes, plate, row, out, nav);
  }
  window.XEXPLORE = { labs, home, open: (id, i, n) => screen(labs.find(l => l.id === id), i, n) };
  window.setupExplorers = () => { root = document.getElementById('explore-body'); if (root) home(); };
})();
