// Run a test: start, step, start over. o: { start, step(n) -> words }  state: { n, words }
// with o.controls the learner sets values first; a run keeps what was set, as `ran` for the first control
WAY.run = (box, o) => o.scene ? WAY.make(box, o.start, o.scene) : WAY.make(box, Object.assign({ n: 0, words: o.start, ran: null }, ...(o.controls || []).map(c => ({ [c.key]: c.value }))), (s, change) => [
  o.art ? o.art(o.controls ? s : s.n) : null,
  ...(o.controls || []).map(c => WAY.el('label', {}, WAY.el('span', { text: c.label + ': ' + s[c.key] }), WAY.el('input', { type: 'range', class: 'slide', 'data-k': c.key, min: c.min, max: c.max, step: c.step || 1, value: s[c.key], oninput: e => { change({ [c.key]: +e.target.value }, true); e.target.previousSibling.textContent = c.label + ': ' + e.target.value; }, onchange: () => change({}) }))),
  WAY.el('p', { role: 'status', text: s.words }),
  WAY.el('div', { class: 'way-parts' }, WAY.el('button', { type: 'button', class: 'primary', 'data-k': 'go', text: o.button || 'Run one step', onclick: () => change({ n: s.n + 1, words: o.step(s.n + 1, box.wayState()), ran: o.controls ? box.wayState()[o.controls[0].key] : null }) }), WAY.el('button', { type: 'button', 'data-k': 'back', text: 'Start over', onclick: () => change({ n: 0, words: o.start, ran: null }) }))]);
