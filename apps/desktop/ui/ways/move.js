// Move the point: drag a point, tap the grid, or use the arrow keys. o: { min, max, points: [{ name, x, y }], stars: [[x, y]] }  state: { points, at }
WAY.move = (box, o) => {
  // o.cells: a chart of named squares the point moves over: [{ x, y, label, name }]; o.show(cell) -> node
  // o.board: points dragged on a picture. { xr: [lo, hi], yr: [lo, hi], h, points: [{ name, x, y, step, fixY }], draw(points, X, Y) -> svg nodes, say(points) }
  if (o.scene) return WAY.make(box, o.start, o.scene);
  if (o.scene) return WAY.make(box, o.start, o.scene);
  if (o.board) return board(box, o.board);
  if (o.cells) return WAY.make(box, { at: o.start || 0 }, (s, change) => {
    const go = i => change({ at: i }), here = o.cells[s.at], W = Math.max(...o.cells.map(c => c.x)) + 1, H = Math.max(...o.cells.map(c => c.y)) + 1;
    const step = (dx, dy) => { for (let k = 1; k < W + H; k++) { const i = o.cells.findIndex(c => c.x === here.x + dx * k && c.y === here.y + dy * k); if (i >= 0) return go(i); } };
    const chart = WAY.plate(W * 40, H * 44, o.label, o.cells.map((c, i) => WAY.hit(WAY.svg('g', { class: i === s.at ? 'on' : '' }, WAY.svg('rect', { x: c.x * 40 + 2, y: c.y * 44 + 2, width: 36, height: 40, rx: 4 }), WAY.word(c.x * 40 + 20, c.y * 44 + 27, c.label)), c.name, 'c' + i, () => go(i))));
    chart.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); step(...d); const f = box.querySelector('[data-k="c' + box._at + '"]'); if (f) f.focus(); } });
    box._at = s.at; return [chart, o.show ? o.show(here) : null,
      // where passing over a square must not count, the learner says when this is the answer
      o.check ? WAY.el('button', { type: 'button', class: 'primary', 'data-k': 'put', text: o.check, onclick: () => change({ put: s.at }) }) : null,
      o.check && s.put != null ? WAY.el('p', { role: 'status', text: o.say(s.put) }) : null];
  });
  const NS = 'http://www.w3.org/2000/svg', span = o.max - o.min, X = x => (x - o.min) / span * 300 + 10, Y = y => 310 - (y - o.min) / span * 300;
  const s = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const clamp = v => Math.max(o.min, Math.min(o.max, Math.round(v)));
  let drag = null;
  return WAY.make(box, { points: o.points, at: 0 }, (st, change) => {
    const svg = s('svg', { viewBox: '0 0 320 320', class: 'way-grid', role: 'img', 'aria-label': 'Grid from ' + o.min + ' to ' + o.max + '. ' + st.points.map(p => p.name + ' at ' + p.x + ', ' + p.y).join('. ') + '. Stars at ' + o.stars.map(q => q.join(', ')).join(' and ') + '.' });
    for (let v = o.min; v <= o.max; v++) { svg.append(s('line', { x1: X(v), y1: 10, x2: X(v), y2: 310, class: 'g' }), s('line', { x1: 10, y1: Y(v), x2: 310, y2: Y(v), class: 'g' })); }
    const [a, b] = st.points; if (b) svg.append(s('line', { x1: X(a.x), y1: Y(a.y), x2: X(b.x), y2: Y(b.y), class: 'l' }));
    for (const [x, y] of o.stars) { const t = s('text', { x: X(x), y: Y(y) + 9, 'text-anchor': 'middle', class: 'star' }); t.textContent = '★'; svg.append(t); }
    st.points.forEach((p, i) => svg.append(s('circle', { cx: X(p.x), cy: Y(p.y), r: i === st.at ? 11 : 8, class: 'p' })));
    const put = (i, x, y) => { const points = st.points.map(q => Object.assign({}, q)); points[i].x = clamp(x); points[i].y = clamp(y); change({ points, at: i }); };
    const where = e => { const r = e.currentTarget.getBoundingClientRect(); return [o.min + ((e.clientX - r.left) / r.width * 320 - 10) / 300 * span, o.min + (310 - (e.clientY - r.top) / r.height * 320) / 300 * span]; };
    svg.addEventListener('pointerdown', e => { const [x, y] = where(e), near = st.points.map((p, i) => [Math.hypot(p.x - x, p.y - y), i]).sort((m, n) => m[0] - n[0])[0]; drag = near[0] < 1.2 ? near[1] : st.at; put(drag, x, y); });
    box.onpointermove = e => { if (drag === null) return; const g = box.querySelector('svg'), r = g.getBoundingClientRect(), [x, y] = where({ currentTarget: g, clientX: e.clientX, clientY: e.clientY }); if (r.width && (clamp(x) !== box._x || clamp(y) !== box._y)) { box._x = clamp(x); box._y = clamp(y); put(drag, x, y); } };
    box.onpointerup = box.onpointerleave = box.onpointercancel = () => { drag = null; };
    return [WAY.el('div', { class: 'way-parts' }, st.points.map((p, i) => WAY.el('button', { type: 'button', 'data-k': 'p' + i, 'aria-pressed': String(i === st.at), text: p.name + ' (' + p.x + ', ' + p.y + ')', onclick: () => change({ at: i }),
      onkeydown: e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); put(i, p.x + d[0], p.y + d[1]); } } }))), svg, WAY.el('p', { class: 'hint', text: 'Drag a point, tap the grid, or pick a point and use the arrow keys.' })];
  });
};

function board(box, b) {
  const W = 320, H = b.h || 220, pad = 22, [x0, x1] = b.xr, [y0, y1] = b.yr, X = x => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), Y = y => H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad);
  const step = p => p.step || 1, snap = (v, st, lo, hi) => +Math.max(lo, Math.min(hi, Math.round(v / st) * st)).toFixed(6);
  let drag = null, from = null;
  return WAY.make(box, { points: b.points.map(p => ({ name: p.name, x: p.x, y: p.y })), at: 0 }, (s, change) => {
    const def = i => b.points[i], put = (i, x, y) => { const base = from || s.points, points = base.map(q => Object.assign({}, q)); points[i].x = snap(x, step(def(i)), x0, x1); if (!def(i).fixY) points[i].y = snap(y, def(i).stepY || step(def(i)), y0, y1); // b.swap: things that take places change over, never share one
      if (b.swap) points.forEach((q, j) => { if (j !== i && q.x === points[i].x) q.x = base[i].x; });
      if (points[i].x !== s.points[i].x || points[i].y !== s.points[i].y || s.at !== i) change({ points, at: i }); };
    // def.place puts the knob on something that moves off its own line
    const spot = (q, i) => def(i).place ? def(i).place(q, X, Y) : [X(q.x), Y(q.y)];
    const handles = s.points.map((q, i) => { const [cx, cy] = spot(q, i); return WAY.hit(WAY.svg('g', {}, WAY.svg('circle', { cx, cy, r: 16, class: 'grab' }), WAY.svg('circle', { cx, cy, r: 8, class: 'knob' })), q.name + ' at ' + q.x + (def(i).fixY ? '' : ', ' + q.y) + '. Move it with the arrow keys.', 'h' + i, () => {}); });
    handles.forEach((h, i) => h.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); const q = s.points[i]; put(i, q.x + d[0] * step(def(i)), q.y + d[1] * (def(i).stepY || step(def(i)))); } }));
    const pic = WAY.plate(W, H, b.label, b.draw(s.points, X, Y), handles);
    const where = (g, e) => { const r = g.getBoundingClientRect(); return [x0 + ((e.clientX - r.left) / r.width * W - pad) / (W - 2 * pad) * (x1 - x0), y0 + (H - pad - (e.clientY - r.top) / r.height * H) / (H - 2 * pad) * (y1 - y0)]; };
    pic.addEventListener('pointerdown', e => { const [x, y] = where(pic, e), near = s.points.map((q, i) => [Math.hypot(X(q.x) - X(x), def(i).fixY ? 0 : Y(q.y) - Y(y)), i]).sort((a, c) => a[0] - c[0])[0]; drag = near[1]; from = s.points; put(drag, x, y); });
    box.onpointermove = e => { if (drag !== null) put(drag, ...where(box.querySelector('svg'), e)); };
    box.onpointerup = box.onpointerleave = box.onpointercancel = () => { drag = null; from = null; };
    return [pic, b.say ? WAY.el('p', { role: 'status', text: b.say(s.points).replace(/(^|[\s(+=:])-(?=\d)/g, '$1−') }) : null];
  });
}
