// Shared pieces for the deeper biology labs: parts picker, step-through, chooser and simple drawings.
(function () {
  const { h, svg, field, lineChart, button } = GLH;
  const INK = '#13212d', ON = '#ffd27a', OFF = '#dbe6f4';
  // add a "Look closer" part to a lab that already exists
  const deepen = (id, fn) => ((window.GL_DEEP = window.GL_DEEP || {})[id] ||= []).push(fn);
  // one part on screen at a time, so phones stay short
  function parts(body, id, list, title) {
    const pick = field(id, 'Part to study', 'select', '0', { options: list.map((p, i) => [String(i), p[0]]) });
    const boxes = list.map(([t, fn], i) => { const d = h('div', { class: 'labsec', hidden: i > 0 }, h('h3', { text: t })); return d; });
    body.append(title ? h('h3', { text: title }) : '', pick, ...boxes);
    list.forEach(([, fn], i) => fn(boxes[i]));
    pick.querySelector('select').onchange = e => boxes.forEach((d, i) => { d.hidden = String(i) !== e.target.value; if (!d.hidden && d._show) d._show(); }); // charts redraw at the width they now have
  }
  function steps(box, list, onStep) {
    let at = 0; const o = h('div', { class: 'out', 'aria-live': 'polite' });
    const back = button('Back', () => go(at - 1)), next = button('Next step', () => go((at + 1) % list.length));
    const go = i => { at = Math.max(0, i); back.disabled = !at; next.textContent = at === list.length - 1 ? 'Start again' : 'Next step'; o.replaceChildren(h('p', {}, h('b', { text: 'Step ' + (at + 1) + ' of ' + list.length + ': ' + list[at][0] })), h('p', { text: list[at][1] })); if (onStep) onStep(at, list[at]); };
    box.append(h('div', { class: 'row' }, back, next), o); go(0);
  }
  function choose(box, id, label, opts, render) {
    const f = field(id, label, 'select', opts[0][0], { options: opts }), o = h('div', { class: 'out', 'aria-live': 'polite' }), s = f.querySelector('select');
    const run = () => { o.replaceChildren(...[].concat(render(s.value))); }; s.onchange = run; box.append(f, o); run();
  }
  const list = (items, tag) => h(tag || 'ul', {}, items.map(t => h('li', { text: t })));
  const p = t => h('p', { text: t });
  // drawings sit on a light plate, so their ink is fixed
  const art = (label, w, hgt, ...kids) => svg('svg', { viewBox: '0 0 ' + w + ' ' + hgt, role: 'img', 'aria-label': label, style: 'max-width:' + Math.round(w * 1.4) + 'px;width:100%;display:block;margin:10px 0' }, ...kids);
  const txt = (x, y, t, o) => svg('text', Object.assign({ x, y, fill: INK, 'font-size': 13 }, o || {}), t);
  const shape = (tag, a) => svg(tag, Object.assign({ fill: OFF, stroke: INK, 'stroke-width': 1.5 }, a));
  const line = (x1, y1, x2, y2, a) => svg('line', Object.assign({ x1, y1, x2, y2, stroke: INK, 'stroke-width': 1.5 }, a || {}));
  const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), tip = d => (x2 - 8 * Math.cos(a + d)).toFixed(1) + ',' + (y2 - 8 * Math.sin(a + d)).toFixed(1); return svg('g', {}, line(x1, y1, x2, y2, { stroke: c || INK, 'stroke-width': 2 }), svg('polygon', { points: x2 + ',' + y2 + ' ' + tip(0.5) + ' ' + tip(-0.5), fill: c || INK })); };
  const paint = (el, on) => el && el.setAttribute('fill', on ? ON : OFF);
  window.GLD = { deepen, parts, steps, choose, list, p, art, txt, shape, line, arrow, paint, INK, ON, OFF };
})();
