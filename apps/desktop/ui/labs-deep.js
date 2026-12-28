// Shared pieces for the deeper biology labs: parts picker, step-through, chooser and simple drawings.
(function () {
  const { h, svg, field, lineChart, button } = GLH;
  const INK = '#13212d', ON = '#ffd27a', OFF = '#dbe6f4';
  // add a "Look closer" part to a lab that already exists
  const deepen = (id, fn) => ((window.GL_DEEP = window.GL_DEEP || {})[id] ||= []).push(fn);
  // one part on screen at a time, so phones stay short
  // youngest CAPS grade each part is meant for, part by part, in labs that Grades 4 to 9 are offered. Unlisted: every grade.
  const LEVEL = { 'dg-part': [9, 9, 9, 10, 9], 'nh-part': [9, 10, 9, 10, 9], 'hd-part': [9, 9, 10, 9, 10, 10], 'im-part': [8, 10, 8, 8, 10], 'br-part': [9, 9, 8, 10, 10, 9], 'kd-part': [10, 10, 9, 9],
    'ey-part': [9, 10, 9, 9, 9], 'hm-part': [9, 10, 10, 9, 9], 'rp-part': [7, 7, 10, 9, 7, 7, 10, 9], 'sk-part': [10, 9, 10, 10, 9], 'ce-part': [9, 9, 10, 9], 'ti-part': [9, 10], 'ph-part': [8, 10, 8],
    'fw-part': [8, 10, 8, 8], 'po-part': [10, 10, 10, 10, 7], 'cy-part': [7, 10, 5] };
  // one part on screen at a time, so phones stay short; younger learners start with their own parts and can ask for the rest
  function parts(body, id, list, title) {
    const c = window.GSS_COURSE && GSS_COURSE.get(), grade = c && /^(caps|ieb)$/.test(c.s) && +c.g < 10 ? +c.g : 99;
    let shown = list.map((p, i) => i).filter(i => ((LEVEL[id] || [])[i] || 0) <= grade); if (!shown.length) shown = list.map((p, i) => i);
    const opt = i => new Option(list[i][0], String(i)), pick = field(id, WORDS['genome.4089'], 'select', String(shown[0]), { options: shown.map(i => [String(i), list[i][0]]) });
    const boxes = list.map(([t], i) => h('div', { class: 'labsec', hidden: i !== shown[0] }, h('h3', { text: t }))), sel = pick.querySelector('select');
    const more = shown.length < list.length ? button(WORDS['genome.4090'], () => { const now = sel.value; sel.replaceChildren(...list.map((p, i) => opt(i))); sel.value = now; more.remove(); }) : '';
    body.append(title ? h('h3', { text: title }) : '', pick, more, ...boxes);
    list.forEach(([, fn], i) => fn(boxes[i]));
    sel.onchange = () => boxes.forEach((d, i) => { d.hidden = String(i) !== sel.value; if (!d.hidden && d._show) d._show(); }); // charts redraw at the width they now have
  }
  function steps(box, list, onStep) {
    let at = 0; const o = h('div', { class: 'out', 'aria-live': 'polite' });
    const back = button('Back', () => go(at - 1)), next = button(WORDS['genome.4091'], () => go((at + 1) % list.length));
    const go = i => { at = Math.max(0, i); back.disabled = !at; next.textContent = at === list.length - 1 ? WORDS['genome.4092'] : WORDS['genome.4091']; o.replaceChildren(h('p', {}, h('b', { text: 'Step ' + (at + 1) + ' of ' + list.length + ': ' + list[at][0] })), h('p', { text: list[at][1] })); if (onStep) onStep(at, list[at]); };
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
