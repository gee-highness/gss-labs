// Sort it: tap a thing, then the group it belongs in. o: { items: [..], groups: [..] }  state: { in: {item: group}, held }
WAY.sort = (box, o) => WAY.make(box, { in: {}, held: null }, (s, change) => [
  WAY.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Things to sort' }, o.items.filter(i => !s.in[i]).map(i => WAY.el('button', { type: 'button', 'data-k': 'i' + i, 'aria-pressed': String(s.held === i), text: i, onclick: () => change({ held: i }) }))),
  WAY.el('div', { class: 'way-groups' }, o.groups.map(g => WAY.el('div', { class: 'way-group' },
    WAY.el('button', { type: 'button', class: 'primary', 'data-k': 'g' + g, text: s.held ? 'Put ' + s.held + ' in ' + g : g, onclick: () => { if (s.held) change({ in: Object.assign({}, s.in, { [s.held]: g }), held: null }); } }),
    WAY.el('ul', {}, o.items.filter(i => s.in[i] === g).map(i => WAY.el('li', {}, WAY.el('button', { type: 'button', 'data-k': 'o' + i, text: i + ' (take out)', onclick: () => { const n = Object.assign({}, s.in); delete n[i]; change({ in: n }); } })))))))]);
