// Next move: choose the next step of a calculation; a wrong one says why. o: { steps: [{ show, ask, choices: [{ text, right, why }] }], end }
// state: { done, why }
WAY.next = (box, o) => WAY.make(box, { done: 0, why: '' }, (s, change) => {
  const step = o.steps[s.done];
  return [o.draw ? o.draw(s.done) : null, WAY.el('p', { class: 'way-show', text: step ? step.show : o.end }), step ? WAY.el('p', { text: step.ask }) : null,
    step ? WAY.el('div', { class: 'way-parts' }, WAY.order(step.ask, step.choices.map(c => c.text)).map(i => { const c = step.choices[i]; return WAY.el('button', { type: 'button', 'data-k': 'c' + i, text: c.text, onclick: () => change(c.right ? { done: s.done + 1, why: '' } : { why: c.why }) }); })) : null,
    WAY.el('p', { role: 'status', text: s.why })];
});
