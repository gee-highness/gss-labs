// Ruler and compasses on screen. The geometry has no screen code, so tests can build a construction and check it.
(function () {
  const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const meet = (s, t) => {
    if (s.line && t.line) { const [p, q] = s.line, [u, v] = t.line, a = [q[0] - p[0], q[1] - p[1]], b = [v[0] - u[0], v[1] - u[1]], den = a[0] * b[1] - a[1] * b[0]; if (Math.abs(den) < 1e-9) return []; const k = ((u[0] - p[0]) * b[1] - (u[1] - p[1]) * b[0]) / den; return [[p[0] + k * a[0], p[1] + k * a[1]]]; }
    if (s.line || t.line) { const l = (s.line ? s : t).line, c = s.line ? t : s, [p, q] = l, n = d(p, q), u = [(q[0] - p[0]) / n, (q[1] - p[1]) / n], k = (c.c[0] - p[0]) * u[0] + (c.c[1] - p[1]) * u[1], f = [p[0] + k * u[0], p[1] + k * u[1]], h2 = c.r * c.r - d(f, c.c) ** 2; if (h2 < -1e-9) return []; const h = Math.sqrt(Math.max(0, h2)); return h < 1e-6 ? [f] : [[f[0] + h * u[0], f[1] + h * u[1]], [f[0] - h * u[0], f[1] - h * u[1]]]; }
    const D = d(s.c, t.c); if (D < 1e-9 || D > s.r + t.r + 1e-9 || D < Math.abs(s.r - t.r) - 1e-9) return [];
    const a = (s.r * s.r - t.r * t.r + D * D) / (2 * D), h = Math.sqrt(Math.max(0, s.r * s.r - a * a)), u = [(t.c[0] - s.c[0]) / D, (t.c[1] - s.c[1]) / D], m = [s.c[0] + a * u[0], s.c[1] + a * u[1]];
    return h < 1e-6 ? [m] : [[m[0] - h * u[1], m[1] + h * u[0]], [m[0] + h * u[1], m[1] - h * u[0]]];
  };
  const A = [3.5, 3], B = [6.5, 3], C = [3.5 + 3 * Math.cos(70 * Math.PI / 180), 3 + 3 * Math.sin(70 * Math.PI / 180)];
  const TASKS = { 'bisect the line AB at 90°': { given: [A, B], lines: [[0, 1]] }, 'make a 60° angle at A': { given: [A, B], lines: [[0, 1]] }, 'bisect the angle CAB': { given: [A, B, C], lines: [[0, 1], [0, 2]] } };
  const start = task => ({ task, points: TASKS[task].given.map(p => p.slice()), shapes: TASKS[task].lines.map(([i, j]) => ({ line: [TASKS[task].given[i], TASKS[task].given[j]], given: true })) });
  // add a line or a circle between two points by index, and mark every new crossing as a point
  const add = (s, tool, i, j) => {
    const p = s.points[i], q = s.points[j]; if (!p || !q || d(p, q) < 1e-6 || s.shapes.length >= 14) return false;
    const n = tool === 'line' ? { line: [p, q] } : { c: p, r: d(p, q) };
    for (const o of s.shapes) for (const x of meet(n, o)) if (x[0] > 0 && x[0] < 10 && x[1] > -1 && x[1] < 7 && s.points.length < 40 && !s.points.some(y => d(x, y) < 0.02)) s.points.push(x);
    s.shapes.push(n); return true;
  };
  const done = s => s.shapes.filter(o => o.line && !o.given).some(o => {
    const [p, q] = o.line, ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, through = x => Math.abs((q[0] - p[0]) * (x[1] - p[1]) - (q[1] - p[1]) * (x[0] - p[0])) / d(p, q) < 0.01, at = a => Math.abs((((ang - a) % 180) + 180) % 180) < 0.2 || Math.abs((((ang - a) % 180) + 180) % 180 - 180) < 0.2;
    if (s.task === 'bisect the line AB at 90°') return at(90) && through([5, 3]);
    return through(A) && at(s.task === 'make a 60° angle at A' ? 60 : 35);
  });
  const name = i => i < 26 ? String.fromCharCode(65 + i) : 'P' + (i - 25);

  function board(body) {
    const { h } = window.GLH, pick = (id, label, list) => { const s = h('select', { id }, list.map(([v, t]) => new Option(t, v))); return [s, h('label', {}, h('span', { text: label }), h('br'), s)]; };
    const [task, lt] = pick('geo-task', 'Task', Object.keys(TASKS).map(t => [t, t])), [tool, lo] = pick('geo-tool', 'Tool', [['circle', 'compasses'], ['line', 'ruler']]), [from, lf] = pick('geo-from', 'Centre or first point', []), [to, lg] = pick('geo-to', 'Through point', []);
    const pic = h('div'), msg = h('p', { role: 'status' }); let s, history = [];
    const show = () => {
      const keep = [from.value || '0', to.value || '1'], items = [];
      for (const o of s.shapes) { if (o.line) { const [p, q] = o.line, u = [q[0] - p[0], q[1] - p[1]], k = 20 / d(p, q); items.push(o.given ? ['line', p[0], p[1], q[0], q[1], 'l'] : ['line', p[0] - u[0] * k, p[1] - u[1] * k, p[0] + u[0] * k, p[1] + u[1] * k, 'a']); } else items.push(['circle', o.c[0], o.c[1], o.r, 'd']); }
      s.points.forEach((p, i) => items.push(['dot', p[0], p[1]], ['text', p[0] + 0.22, p[1] + 0.18, name(i)]));
      pic.replaceChildren(window.ML.svg({ box: [0, -1, 10, 7], items, alt: 'Construction board with ' + s.points.length + ' points and ' + s.shapes.length + ' lines and circles' }));
      for (const [sel, v] of [[from, keep[0]], [to, keep[1]]]) { sel.replaceChildren(...s.points.map((p, i) => new Option(name(i), i))); sel.value = +v < s.points.length ? v : '0'; }
      // tapping near a point picks it: first tap the centre, then the other point
      pic.firstChild.style.touchAction = 'manipulation'; let next = from; pic.onclick = e => { const svg = pic.firstChild, r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 10, y = 7 - (e.clientY - r.top) / r.height * 8, hit = s.points.map((p, i) => [d(p, [x, y]), i]).sort((a, b) => a[0] - b[0])[0]; if (hit[0] > 0.5) return; next = picked++ % 2 ? to : from; next.value = hit[1]; msg.textContent = (next === from ? 'First point ' : 'Second point ') + name(hit[1]) + '.'; };
    };
    let picked = 0;
    const reset = () => { s = start(task.value); history = []; picked = 0; msg.textContent = ''; from.value = '0'; to.value = '1'; show(); };
    task.onchange = () => { from.replaceChildren(); to.replaceChildren(); reset(); };
    body.append(h('h3', { text: 'Construct it yourself' }), h('p', { text: 'Use only compasses and a ruler. Pick two points, then draw. You can also tap the points.' }),
      h('div', { class: 'row' }, lt, lo, lf, lg), h('div', { class: 'row' },
        h('button', { type: 'button', class: 'primary', text: 'Draw it', onclick: () => { history.push(JSON.stringify(s)); if (!add(s, tool.value, +from.value, +to.value)) { history.pop(); msg.textContent = 'Pick two different points. There is room for 14 shapes.'; return; } msg.textContent = done(s) ? 'You did it. That construction is correct.' : 'Drawn.'; show(); } }),
        h('button', { type: 'button', text: 'Undo', onclick: () => { if (history.length) { s = JSON.parse(history.pop()); msg.textContent = ''; show(); } } }),
        h('button', { type: 'button', text: 'Clear', onclick: reset })), pic, msg);
    reset();
  }
  window.ML.geo = { start, add, done, board, TASKS };
})();
