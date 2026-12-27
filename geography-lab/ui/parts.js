// "Study parts": one labelled drawing at a time. Data is in parts-data.js. Types: L layers, C cycle, T tree, V two columns, P profile, R rings.
(function () {
  const { h, svg, field } = window.GEO, W = 320;
  const t = (x, y, s, o) => svg('text', Object.assign({ x, y, 'text-anchor': 'middle', style: 'font:600 13px Atkinson,sans-serif;fill:var(--ink)' }, o || {}), s);
  const left = { 'text-anchor': 'start', style: 'font:500 13px Atkinson,sans-serif;fill:var(--ink)' };
  const box = (x, y, w, hh, soft) => svg('rect', { x, y, width: w, height: hh, rx: 7, style: `fill:var(--${soft ? 'soft' : 'surface'});stroke:var(--edge);stroke-width:1.5` });
  const line = d => svg('path', { d, style: 'fill:none;stroke:var(--edge);stroke-width:2' });
  const wrap = (s, n) => s.split(' ').reduce((a, w) => { const last = a[a.length - 1]; if (last && (last + ' ' + w).length <= n) a[a.length - 1] = last + ' ' + w; else a.push(w); return a; }, []);
  const lines = (x, y, s, n, o) => wrap(s, n).map((l, i) => t(x, y + i * 15, l, o));
  const dot = (x, y, n) => [svg('circle', { cx: x, cy: y, r: 10, style: 'fill:var(--accent)' }), t(x, y + 4.5, String(n), { class: 'num', style: 'font:700 12px Atkinson,sans-serif;fill:var(--on)' })];
  const SHAPES = { slope: [[0, 20], [60, 25], [95, 40], [110, 100], [170, 130], [320, 145]], river: [[0, 15], [60, 70], [130, 105], [220, 125], [320, 138]], valley: [[0, 30], [80, 60], [140, 130], [180, 130], [240, 60], [320, 30]], coast: [[0, 30], [110, 40], [120, 115], [180, 120], [240, 135], [320, 150]], hill: [[0, 140], [90, 120], [140, 30], [190, 30], [250, 110], [320, 140]], wave: [[0, 90], [50, 40], [110, 130], [180, 45], [250, 125], [320, 80]], flood: [[0, 135], [70, 132], [130, 25], [180, 75], [240, 120], [320, 132]], storm: [[0, 135], [60, 100], [118, 25], [160, 125], [202, 25], [260, 100], [320, 135]], cuesta: [[0, 140], [105, 128], [150, 35], [320, 130]], swazi: [[0, 25], [85, 45], [110, 85], [170, 100], [195, 130], [260, 135], [285, 75], [320, 70]] };
  function at(pts, x) { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = pts[i - 1], [c, d] = pts[i]; return b + (d - b) * (x - a) / (c - a); } return pts[pts.length - 1][1]; }
  const legend = (items, y) => items.flatMap((s, i) => [...dot(16, y + i * 24, i + 1), t(34, y + i * 24 + 4.5, s, left)]);
  const DRAW = {
    L: a => ({ h: a.length * 36 + 4, kids: a.flatMap((s, i) => [box(10, 2 + i * 36, W - 20, 34, i % 2), t(W / 2, 24 + i * 36, s)]) }),
    C: a => { const r = 108, cx = 160, cy = 140, pos = a.map((s, i) => { const g = -Math.PI / 2 + i * 2 * Math.PI / a.length; return [cx + r * Math.cos(g), cy + r * Math.sin(g)]; });
      return { h: 282, kids: [svg('circle', { cx, cy, r, style: 'fill:none;stroke:var(--edge);stroke-width:2;stroke-dasharray:5 4' }), t(cx, cy + 4, '↻ in order', { style: 'font:500 12px Atkinson,sans-serif;fill:var(--muted)' }), ...pos.flatMap(([x, y], i) => [box(x - 48, y - 19, 96, 38), ...lines(x, y + (wrap(a[i], 13).length > 1 ? -3 : 5), a[i], 13)])] }; },
    T: a => ({ h: 46 + (a.length - 1) * 38, kids: [box(20, 2, W - 40, 32, true), t(W / 2, 23, a[0]), ...a.slice(1).flatMap((s, i) => { const y = 44 + i * 38; return [line(`M30 34V${y + 16}H50`), box(50, y, W - 60, 32), t(50 + (W - 60) / 2, y + 21, s)]; })] }),
    V: a => { const cols = a.map(c => { const at = c.indexOf(':'); return [c.slice(0, at), c.slice(at + 1).split(',')]; }), rows = Math.max(...cols.map(c => c[1].length));
      return { h: 40 + rows * 46, kids: cols.flatMap(([head, items], k) => { const x = 4 + k * 158; return [box(x, 2, 154, 32, true), t(x + 77, 23, head), ...items.flatMap((s, i) => [box(x, 40 + i * 46, 154, 42), ...lines(x + 77, 40 + i * 46 + (wrap(s, 20).length > 1 ? 18 : 26), s, 20)])]; }) }; },
    P: (a, shape) => { const pts = SHAPES[shape], path = 'M' + pts.map(p => p.join(' ')).join('L');
      return { h: 170 + a.length * 24, kids: [svg('path', { d: path + 'L320 160L0 160Z', style: 'fill:var(--soft);stroke:none' }), line(path), ...a.flatMap((s, i) => { const x = +s.split('@')[1]; return dot(x, at(pts, x), i + 1); }), ...legend(a.map(s => s.split('@')[0]), 180)] }; },
    R: a => { const cx = 160, cy = 105, step = 96 / a.length;
      return { h: 222 + a.length * 24, kids: [...a.map((s, i) => svg('circle', { cx, cy, r: step * (a.length - i), style: `fill:var(--${(a.length - i) % 2 ? 'soft' : 'surface'});stroke:var(--edge);stroke-width:1.5` })), ...a.flatMap((s, i) => dot(cx, i ? cy - step * i - step / 2 + 1 : cy, i + 1)), ...legend(a, 224)] }; }
  };
  function draw(type, data) {
    const [shape, rest] = type === 'P' ? data.split('>') : [null, data], items = rest.split(';'), d = DRAW[type](items, shape);
    return svg('svg', { viewBox: `0 0 ${W} ${d.h}`, role: 'img', 'aria-label': 'Labelled drawing: ' + rest.replace(/@\d+/g, '').replace(/[;,]/g, ', '), style: 'display:block;width:100%;max-width:340px;margin:8px 0;background:transparent;border:0;padding:0' }, ...d.kids);
  }
  function parts(body, list) {
    const pick = field('part-pick', 'Part to study', 'select', '0', { options: list.map((p, i) => [String(i), p[0]]) }), fig = h('div'), say = h('p'), s = pick.querySelector('select');
    const show = () => { const [, type, data, text] = list[+s.value]; say.textContent = text; fig.replaceChildren(draw(type, data)); }; s.onchange = show;
    const sec = h('section', { class: 'parts' }, h('h4', { text: 'Study parts' }), pick, say, fig), key = [...body.children].find(e => e.tagName === 'H4' && /^(Key ideas|What to know)$/.test(e.textContent)) || body.querySelector(':scope > .flow');
    if (key) key.before(sec); else body.append(sec); show();
  }
  for (const lab of window.GEO_LABS) if (window.GEO_PARTS[lab.id]) { const old = lab.build; lab.build = body => { old(body); parts(body, window.GEO_PARTS[lab.id]); }; }
})();
