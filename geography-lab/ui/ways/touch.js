// Touch the picture: places on a drawing. o: { label, places: [{ name, x, y }] (x, y in per cent) }  state: { picked }
WAY.touch = (box, o) => WAY.make(box, { picked: null }, (s, change) => [
  WAY.el('div', { class: 'way-map', role: 'group', 'aria-label': o.label }, o.places.map(p => { const b = WAY.el('button', { type: 'button', 'data-k': p.name, class: 'way-place', 'aria-pressed': String(s.picked === p.name), text: p.name, onclick: () => change({ picked: p.name }) }); b.style.left = p.x + '%'; b.style.top = p.y + '%'; return b; })), // set from script: the page's safety rules drop style attributes
  WAY.el('p', { role: 'status', text: s.picked && o.say ? o.say(s.picked) : '' })]);
