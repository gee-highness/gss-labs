// Crack the case: run tests to get clues, then name it. o: { tests: [{ name, clue }], suspects: [..], answer }
// state: { used: [], guess }
// o.art(state) draws what the tests so far have shown
WAY.case = (box, o) => o.scene ? WAY.make(box, o.start, o.scene) : WAY.make(box, { used: [], guess: null }, (s, change) => [
  o.art ? o.art(s) : null,
  WAY.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Tests' }, o.tests.map((t, i) => WAY.el('button', { type: 'button', 'data-k': 't' + i, 'aria-pressed': String(s.used.includes(i)), text: t.name, onclick: () => { if (!s.used.includes(i)) change({ used: s.used.concat(i) }); } }))),
  WAY.el('ul', { role: 'status' }, s.used.map(i => WAY.el('li', { text: o.tests[i].name + ': ' + o.tests[i].clue }))),
  WAY.el('p', { text: 'Tests used: ' + s.used.length + '. ' + (o.prompt || 'What is it?') }),
  WAY.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Answers' }, WAY.order(o.answer, o.suspects).map(i => o.suspects[i]).map(x => WAY.el('button', { type: 'button', 'data-k': 'a' + x, 'aria-pressed': String(s.guess === x), text: x, onclick: () => change({ guess: x }) }))),
  s.guess ? WAY.el('p', { role: 'status', text: s.guess === o.answer ? (s.used.length ? 'Yes, it is ' + o.answer + '.' : 'Run a test first, so you know.') : 'Not that one. Run another test.' }) : null]);
