// Build it: fill the slots from the parts. A part goes into the chosen slot, then the next one is chosen.
// o: { given: [..], parts: [..], label(i) }  state: { slots: [], at }
WAY.build = (box, o) => WAY.make(box, { slots: o.given.map(() => ''), at: 0 }, (s, change) => [
  WAY.el('div', { class: 'way-slots' }, o.given.map((g, i) => WAY.el('button', { type: 'button', class: 'way-slot', 'data-k': 's' + i, 'aria-pressed': String(i === s.at), 'aria-label': o.label(i) + ': ' + g + ', partner ' + (s.slots[i] || 'empty'), onclick: () => change({ at: i }) }, WAY.el('span', { text: g }), WAY.el('b', { text: s.slots[i] || '·' })))),
  WAY.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Parts' }, o.parts.map(p => WAY.el('button', { type: 'button', 'data-k': 'p' + p, text: p, onclick: () => { const slots = s.slots.slice(); slots[s.at] = p; change({ slots, at: Math.min(slots.length - 1, s.at + 1) }); } })))]);
