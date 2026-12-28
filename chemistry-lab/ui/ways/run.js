// Run a test: start, step, start over. o: { start, step(n) -> words }  state: { n, words }
WAY.run = (box, o) => WAY.make(box, { n: 0, words: o.start }, (s, change) => [
  o.art ? o.art(s.n) : null,
  WAY.el('p', { role: 'status', text: s.words }),
  WAY.el('div', { class: 'way-parts' }, WAY.el('button', { type: 'button', class: 'primary', 'data-k': 'go', text: 'Run one step', onclick: () => change({ n: s.n + 1, words: o.step(s.n + 1) }) }), WAY.el('button', { type: 'button', 'data-k': 'back', text: 'Start over', onclick: () => change({ n: 0, words: o.start }) }))]);
