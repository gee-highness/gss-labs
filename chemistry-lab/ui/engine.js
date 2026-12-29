// Chemistry Lab engine: each file in labs/ calls CL.lab({...}). Models are pure functions (run), so tests call them without a screen.
(function (root) {
  const CL = root.CL = { labs: [] }, CP = root.GL_CHECKPOINTS = {};
  root.GL_LESSONS = []; root.GL_NSC = [];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  // a number as a learner writes it: thin groups of three, no float noise
  const f = (x, d) => { if (!isFinite(x)) return 'not defined'; let v = d == null ? +(+x).toPrecision(10) : +(+x).toFixed(d); if (Math.abs(v) < 1e-9) v = 0; if (Math.abs(v) >= 1e15 || (v && Math.abs(v) < 1e-6)) return v.toExponential(3); const [w, p] = String(Math.abs(v)).split('.'); return (v < 0 ? '−' : '') + (w.length > 3 ? w.replace(/\B(?=(\d{3})+$)/g, ' ') : w) + (p ? '.' + p : ''); };
  const frac = (n, d) => { if (!d) return 'not defined'; const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; n = s * n / g; d = s * d / g; return d === 1 ? f(n) : f(n) + '/' + f(d); };
  const need = (ok, msg) => { if (!ok) throw new Error(msg); };
  const sup = n => String(n).replace(/[-0-9]/g, c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
  // signed term for writing expressions: term(-3,'x') gives ' − 3x'
  const term = (c, v, first) => { if (!c) return ''; const a = Math.abs(c), body = (a === 1 && v ? '' : f(a)) + (v || ''); return first ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body; };
  const poly = (cs, v = 'x') => cs.map((c, i) => [c, cs.length - 1 - i]).filter(t => t[0]).map(([c, p], i) => term(c, p > 1 ? v + sup(p) : p ? v : '', !i)).join('') || '0';
  const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  // NIST CODATA, https://physics.nist.gov/cuu/Constants (read 27 December 2026). School papers round these.
  CL.K = { NA: 6.02214076e23, F: 96485.33212, R: 8.314462618 };
  CL.u = { gcd, f, frac, need, sup, term, poly, range };

  const LEVEL = { a: 'Grades 4 to 6', b: 'Grades 7 to 9', c: 'Grades 10 to 12 and IGCSE' };
  const rank = g => g === 'E' || g === 'I' || g === 'U' ? 10 : +g;
  CL.lab = d => {
    CL.labs.push(d); CP[d.id] = d.cp;
    d.q = d.qs.map((line, i) => { const [skill, grades, q, a, steps] = line.split('|'); return { id: d.id + '-' + (i + 1), lab: d.id, skill, grades: grades.split(' '), q, a, steps: steps ? steps.split(';') : [] }; });
    if (CL.tech) for (const s of new Set(d.q.map(x => x.skill))) CL.tech(s, d.q);
    root.GL_LESSONS.push({ id: d.id, title: d.title, min: 10, lab: d.id, topicLab: d.id, tags: { CAPS: 'topics for your grade', IEB: 'topics for your grade', EGCSE: '6888', IGCSE: '0625' }, steps: d.steps, qs: d.cp.map(([q, o], n) => { const at = (n + d.id.length) % 4, list = o.slice(1); list.splice(at, 0, o[0]); return { q, o: list, a: at, why: 'The answer is ' + o[0] + '.' }; }) });
    for (const band of 'abc') {
      const set = d.q.filter(x => { const r = Math.min(...x.grades.map(rank)); return (r <= 6 ? 'a' : r <= 9 ? 'b' : 'c') === band; });
      if (!set.length) continue;
      root.GL_NSC.push({ id: d.id + '-' + band, level: LEVEL[band], grade: LEVEL[band], grades: [...new Set(set.flatMap(x => x.grades))], topic: d.title, title: d.title + ' (' + LEVEL[band] + ')', intro: 'Show your working. A calculator is allowed unless a part says not.', parts: set.map((x, i) => CL.part(x, i + 1)) });
    }
  };
  CL.part = (x, n) => { const g = [...x.steps, 'Answer: ' + x.a]; return { n: '' + n, t: 'w', q: x.q, m: g.length, g, src: x.id }; };

  // ---------- checking a typed answer ----------
  // Numbers must all match; algebra is compared by value at sample points; words must match. null means "we cannot tell".
  const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const clean = s => { let t = String(s).replace(/−/g, '-').replace(/,(?=\d{3}(?!\d))/g, ', '), was; do { was = t; t = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1'); } while (t !== was); return t; };
  const nums = s => (clean(s).replace(/\s*[×x*]\s*10\s*\^?\s*(⁻|-)?([⁰¹²³⁴⁵⁶⁷⁸⁹\d]+)/g, (_, m, d) => 'e' + (m ? '-' : '') + [...d].map(c => SUPS.includes(c) ? SUPS.indexOf(c) : c).join('')).replace(/(-?)(\d+) (\d+)\/(\d+)/g, (_, m, w, a, b) => ' ' + (m ? -1 : 1) * (+w + a / b)).replace(/(-?[\d.]+)\/(\d+)/g, (_, a, b) => ' ' + a / b).match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number);
  const words = s => clean(s).toLowerCase().replace(/[^a-z0-9√π<>≤≥=²³]+/g, ' ').trim().replace(/^(a|an|the) /, '');
  const algebra = s => { let t = clean(s).toLowerCase().replace(/^\s*[a-z](\(x\))?\s*=\s*/, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, ''), was; if (!t || t.length > 60 || !/^[\dxyab+\-*/^().]+$/.test(t) || !/[xyab]/.test(t) || (t.match(/\^/g) || []).length > 4) return null;
    do { was = t; t = t.replace(/([\dxyab)])(?=[xyab(])/g, '$1*'); } while (t !== was);
    try { const g = new Function('x', 'y', 'a', 'b', 'return ' + t.replace(/\^/g, '**').replace(/(^|[(+\-*/])-([\dxyab.]+)\*\*/g, '$1-1*$2**')); g(1, 1, 1, 1); return g; } catch (e) { return null; } };
  const POINTS = [[1.3, 2.7, 0.7, 1.9], [3.1, 4.4, 2.2, 0.6], [5.7, 1.1, 3.3, 2.9]];
  const terms = s => clean(s).replace(/^.*=/, '').replace(/\s+/g, '').split(/(?<=[\dxyab)²³])[+-]/).length;
  CL.match = (typed, answer) => {
    if (!String(typed).trim()) return null;
    const A = algebra(answer), T = algebra(typed);
    // factorise and expand questions must keep the form asked for, so a different form is left to the learner
    if (A) return T && POINTS.every(p => Math.abs(A(...p) - T(...p)) < 1e-7 * (1 + Math.abs(A(...p)))) && String(typed).includes('(') === String(answer).includes('(') && terms(typed) <= terms(answer) ? true : null;
    if (words(typed) === words(answer)) return true;
    const a = nums(answer), t = nums(typed), prose = words(answer).replace(/\b(x|y|k|r|cm|km|mm|m|s|h|g|kg|ml|l|and|or|r\d*|min)\b/g, '').match(/[a-z]{3,}|[<>≤≥√π]/);
    if (!a.length || prose) return prose && words(typed) !== words(answer) ? null : false;
    return a.length === t.length && a.every((v, i) => Math.abs(v - t[i]) <= 1e-9 * Math.max(1, Math.abs(v)));
  };

  // ---------- drawing ----------
  CL.svg = (s, label) => {
    const [x0, y0, x1, y1] = s.box, W = 520, k = W / (x1 - x0), ky = s.tall ? s.tall / (y1 - y0) : k, H = Math.max(40, (y1 - y0) * ky), X = x => +((x - x0) * k).toFixed(1), Y = y => +((y1 - y) * ky).toFixed(1), svg = root.GLH.svg;
    const e = svg('svg', { viewBox: '0 0 ' + W + ' ' + H.toFixed(0), class: 'fig', role: 'img', 'aria-label': label || s.alt || 'Diagram' });
    const line = (a, b, c, d, cls) => e.append(svg('line', { x1: X(a), y1: Y(b), x2: X(c), y2: Y(d), class: cls }));
    const text = (x, y, t, a) => { const wide = String(t).length * 9.5, at = a === 'start' ? [3, W - 3 - wide] : a === 'end' ? [3 + wide, W - 3] : [3 + wide / 2, W - 3 - wide / 2]; e.append(svg('text', { x: Math.max(at[0], Math.min(at[1], X(x))), y: Math.max(16, Math.min(H - 4, Y(y))), 'font-size': 20, 'text-anchor': a || 'middle' }, String(t))); };
    if (s.grid) {
      const step = v => { const p = 10 ** Math.floor(Math.log10(v / 8)); return [1, 2, 5, 10].map(m => m * p).find(m => v / m <= 10); }, sx = step(x1 - x0), sy = step(y1 - y0);
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) line(x, y0, x, y1, 'g');
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) line(x0, y, x1, y, 'g');
      line(x0, 0, x1, 0, 'x'); line(0, y0, 0, y1, 'x');
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) if (Math.abs(x) > 1e-9) text(x, Math.max(y0, Math.min(y1, 0)) - 18 / ky, f(x), 'middle');
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) if (Math.abs(y) > 1e-9) text(Math.max(x0, Math.min(x1, 0)) - 5 / k, y - 5 / ky, f(y), 'end');
    }
    for (const [t, ...a] of s.items) {
      if (t === 'line') line(a[0], a[1], a[2], a[3], a[4] || 'l');
      else if (t === 'poly' || t === 'path') {
        // break a curve where it leaves the picture
        let run = []; const flush = () => { if (run.length > 1) e.append(svg(t === 'poly' ? 'polygon' : 'polyline', { points: run.join(' '), class: a[1] || (t === 'poly' ? 's' : 'a') })); run = []; };
        for (const [x, y] of a[0]) { if (isFinite(y) && (t === 'poly' || (y >= y0 - (y1 - y0) && y <= y1 + (y1 - y0)))) run.push(X(x) + ',' + Y(y)); else flush(); } flush();
      } else if (t === 'circle') e.append(svg('ellipse', { cx: X(a[0]), cy: Y(a[1]), rx: Math.abs(a[2] * k), ry: Math.abs(a[2] * ky), class: a[3] || 'l' }));
      else if (t === 'dot') e.append(svg('circle', { cx: X(a[0]), cy: Y(a[1]), r: 5, class: 'p' }));
      else if (t === 'atom') { const [x, y, r, sym, fill] = a, R = Math.max(6, r * k); e.append(svg('circle', { cx: X(x), cy: Y(y), r: R.toFixed(1), fill, stroke: '#221630', 'stroke-width': 1.5 })); if (sym && R >= 9) e.append(svg('text', { x: X(x), y: Y(y) + Math.min(9, R * 0.45), 'font-size': Math.min(24, R * 1.2).toFixed(0), 'text-anchor': 'middle', style: 'fill:' + (['#ffffff', '#f2c200', '#74c69d', '#b5e48c', '#f4a5ae', '#c9a227'].includes(fill) ? '#221630' : '#ffffff') }, sym)); }
      else if (t === 'rect') e.append(svg('rect', { x: X(a[0]), y: Y(a[1] + a[3]), width: Math.max(0, a[2] * k), height: Math.max(0, a[3] * ky), class: a[4] || 's' }));
      else if (t === 'sector') { const [cx, cy, r, from, to, cls] = a, sweep = Math.max(0, Math.min(359.99, to - from)), P = d => [X(cx + r * Math.cos(d * Math.PI / 180)), Y(cy + r * Math.sin(d * Math.PI / 180))]; e.append(svg('path', { d: 'M' + X(cx) + ' ' + Y(cy) + ' L' + P(from) + ' A' + r * k + ' ' + r * ky + ' 0 ' + (sweep > 180 ? 1 : 0) + ' 0 ' + P(from + sweep) + ' Z', class: cls || 's' })); }
      else if (t === 'text') text(a[0], a[1], a[2], a[3]);
    }
    return e;
  };

  // ---------- one lab on screen ----------
  CL.values = (d, raw) => Object.fromEntries(d.in.map(([k, , def]) => [k, raw && k in raw ? raw[k] : Array.isArray(def) ? def[0] : def]));
  const GHS = ['', 'Explosive', 'Flammable', 'Oxidiser', 'Gas under pressure', 'Corrosive', 'Toxic', 'Harmful or irritant', 'Health hazard', 'Harms water life'];
  function build(d, body) {
    const { h, field, num, val, table, out, C } = root.GLH, box = out(), more = h('div', { class: 'out more' }), id = k => 'in-' + d.id + '-' + k;
    const fields = d.in.map(([k, label, def, min, max, step]) => Array.isArray(def) ? field(id(k), label, 'select', def[0], { options: def.map(v => [v, v]) }) : typeof def === 'string' ? field(id(k), label, 'text', def, { size: 24 }) : field(id(k), label, 'number', def, { min, max, step: step || 1 }));
    const go = () => {
      const v = Object.fromEntries(d.in.map(([k, , def]) => [k, typeof def === 'number' ? num(id(k)) : val(id(k))]));
      box.replaceChildren(); more.replaceChildren();
      try {
        const r = d.run(v);
        (r.say || []).forEach((s, i) => (i < 3 ? box : more).append(h('p', { text: s })));
        const fig = () => box.querySelector('svg.fig, canvas') ? more : box; // one picture above the controls
        if (r.svg) fig().append(CL.svg(r.svg, (r.say || [])[0]));
        (r.lines || (r.line ? [r.line] : [])).forEach((L, n) => { const c = root.GLH.canvas('cl-line' + (n || ''), 520, 260, L.o.label); fig().append(c); root.KIT.lineChart(c, L.series.map((s, i) => Object.assign({ color: [C.purple, C.teal, C.orange][(i + n) % 3] }, s)), L.o); });
        if (r.bars) { const c = root.GLH.canvas('cl-bars', 520, 240, r.bars.label); fig().append(c); root.KIT.bars(c, r.bars.cats, r.bars.series.map((s, i) => Object.assign({ color: [C.purple, C.teal][i % 2] }, s)), { label: r.bars.label }); }
        if (r.table) more.append(h('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': 'Table of values' }, table(r.table.head, r.table.rows)));
      } catch (e) { box.append(h('div', { class: 'err', text: e.message })); }
    };
    box.removeAttribute('aria-live'); box.classList.add('result');
    const form = h('form', { class: 'row', novalidate: true }, ...fields, d.press ? h('button', { type: 'submit', class: 'primary', text: 'Run' }) : null);
    body.append(...[h('p', { text: d.about }), ...(d.safety ? [h('div', { class: 'note' }, h('p', { text: 'Safety: ' + d.safety }), null)] : []), box, form, more, d.safety && d.haz ? h('details', { class: 'haz', open: true }, h('summary', { text: 'Hazard signs (' + d.haz.length + (d.haz.length > 1 ? ' chemicals)' : ' chemical)') }), ...d.haz.map(n => h('p', {}, h('b', { text: n[0].toUpperCase() + n.slice(1) + ': ' }), ...(root.CL_DATA.haz[n] || []).map(c => h('span', { class: 'ghs', text: GHS[c] + ' (GHS0' + c + ')' })))), h('p', {}, h('small', { text: 'The signs are for the pure or concentrated substance. A dilute school solution is less hazardous, but still needs eye protection.' }))) : null, h('p', {}, h('small', { text: 'Sources for the facts here are still being checked.' })), ...(d.leaves ? [h('div', { class: 'note' }, h('small', { text: 'This model leaves out:' }), h('ul', {}, d.leaves.split('; ').map(t => h('li', {}, h('small', { text: t + '.' })))))] : [])].filter(Boolean)); // an absent part must not print as "null"
    root.KIT_TOUCH.live(form, go, box);
    // d.only = { field: [choices] }: show a field only when the lab's first choice list is on one of them
    if (d.only) { const pick = fields[0].querySelector('select'), show = () => d.in.forEach(([k], i) => { if (d.only[k]) fields[i].hidden = !d.only[k].includes(pick.value); }); pick.addEventListener('change', show); show(); }
    go();
    if (d.extra) d.extra(body);
  }
  CL.build = build;

  root.setupLabs = function () {
    const { h, $ } = root.GLH, pick = $('lab-pick'), body = $('lab-body'), syl = $('lab-syl');
    pick.replaceChildren(...CL.labs.map(l => new Option(l.title, l.id)));
    const NAMES = { adult: 'Adults', caps: 'CAPS and IEB Grade ', egcse: 'EGCSE', igcse: 'IGCSE' };
    const links = id => Object.entries(root.GSS_TOPICS).map(([s, gs]) => { const g = Object.keys(gs).filter(k => gs[k].some(t => t[2].includes(id))); return g.length ? (s === 'adult' ? NAMES.adult : s === 'caps' ? NAMES.caps + g.join(', ') : NAMES[s]) : ''; }).filter(Boolean).join('; ');
    const open = id => { const l = CL.labs.find(x => x.id === id) || CL.labs[0]; body.replaceChildren(); syl.textContent = 'Syllabus links: ' + links(l.id) + '. Check your own syllabus.'; try { build(l, body); } catch (e) { body.append(h('div', { class: 'err', text: String(e) })); } };
    pick.onchange = () => open(pick.value);
    root.openLab = id => { root.showTab('labs'); pick.value = id; open(id); };
  };
})(typeof window !== 'undefined' ? window : globalThis);
