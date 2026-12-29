// Sort it: tap a thing, then the group it belongs in. o: { items: [..], groups: [..], art?(item) -> svg, peek?(held) -> node }  state: { in: {item: group}, held }
WAY.sort = (box, o) => o.scene ? WAY.make(box, o.start, o.scene) : WAY.make(box, { in: {}, held: null }, (s, change) => [
  WAY.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Things to sort' }, o.items.filter(i => !s.in[i]).map(i => WAY.el('button', { type: 'button', 'data-k': 'i' + i, 'aria-pressed': String(s.held === i), 'aria-label': i, onclick: () => change({ held: i }) }, o.art ? o.art(i) : null, o.bare ? null : WAY.el('span', { text: i })))),
  o.peek ? o.peek(s.held) : null,
  WAY.el('div', { class: 'way-groups' + (o.tight ? ' tight' : '') }, o.groups.map(g => WAY.el('div', { class: 'way-group' },
    WAY.el('button', { type: 'button', class: 'primary', 'data-k': 'g' + g, text: s.held ? 'Put ' + s.held + ' in ' + g : g, onclick: () => { if (s.held) change({ in: Object.assign({}, s.in, { [s.held]: g }), held: null }); } }),
    WAY.el('ul', {}, o.items.filter(i => s.in[i] === g).map(i => WAY.el('li', {}, WAY.el('button', { type: 'button', 'data-k': 'o' + i, 'aria-label': i + ', take out', onclick: () => { const n = Object.assign({}, s.in); delete n[i]; change({ in: n }); } }, o.art ? o.art(i) : null, WAY.el('span', { text: i + ' ✕' }))))))))]);
