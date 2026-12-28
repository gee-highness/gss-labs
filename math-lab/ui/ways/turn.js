// Turn and watch: sliders. o: { controls: [{ key, label, min, max, step, value }] }
WAY.turn = (box, o) => WAY.make(box, Object.fromEntries(o.controls.map(c => [c.key, c.value])), (s, change) => [o.art ? o.art(s) : null, ...o.controls.map(c => WAY.el('label', {}, WAY.el('span', { text: c.label + ': ' + s[c.key] }),
  WAY.el('input', { type: 'range', class: 'slide', 'data-k': c.key, min: c.min, max: c.max, step: c.step || 1, value: s[c.key], oninput: e => change({ [c.key]: +e.target.value }, true), onchange: () => change({}) })))]);
