// More teaching labs: karyotypes, Variant-to-Fix, pharmacogenomics concept cards, counselling cases.
// Registered through window.GL_EXTRA_LABS (merged by setupLabs in labs.js). Concept and teaching only: no medical advice.
(function () {
  const { h, field, val, num, setv, canvas, table, note, out, say, fail, button, $ } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const section = (title, ...k) => h('div', { class: 'labsec' }, h('h3', { text: title }), ...k);
  const inv = (c, a) => window.__TAURI__ ? window.__TAURI__.core.invoke(c, a) : Promise.reject('desktop');

  // ---------- Karyotype ----------
  // Approximate chromosome lengths in megabases (GRCh38) for drawing sizes.
  const MB = [248, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];
  const X_MB = 156, Y_MB = 57;
  const KARY = {
    f: { name: 'Typical female', code: '46,XX', extra: {}, sex: 'XX', txt: WORDS['genome.6227'] },
    m: { name: 'Typical male', code: '46,XY', extra: {}, sex: 'XY', txt: WORDS['genome.6228'] },
    d: { name: 'Trisomy 21 (Down syndrome)', code: '47,XX,+21', extra: { 21: 3 }, sex: 'XX', txt: WORDS['genome.6229'] },
    e: { name: 'Trisomy 18 (Edwards syndrome)', code: '47,XX,+18', extra: { 18: 3 }, sex: 'XX', txt: WORDS['genome.6230'] },
    p: { name: 'Trisomy 13 (Patau syndrome)', code: '47,XX,+13', extra: { 13: 3 }, sex: 'XX', txt: WORDS['genome.6231'] },
    t: { name: 'Turner syndrome', code: '45,X', extra: {}, sex: 'X', txt: WORDS['genome.6232'] },
    k: { name: 'Klinefelter syndrome', code: '47,XXY', extra: {}, sex: 'XXY', txt: WORDS['genome.6233'] },
  };
  lab('karyotype', WORDS['genome.6234'], WORDS['genome.6235'], body => {
    body.append(h('p', {}, WORDS['genome.6236']),
      h('div', { class: 'row' }, field('k-pick', 'Karyotype', 'select', 'f', { options: Object.entries(KARY).map(([k, v]) => [k, v.name]) }), button('Show', draw)));
    const cv = h('div'); const o = out(); body.append(cv, o);
    function draw() {
      const k = KARY[val('k-pick')]; const n = s => [...k.sex].filter(c => c === s).length;
      const sets = MB.map((mb, i) => [String(i + 1), k.extra[i + 1] || 2, mb / MB[0]]).concat([['X', n('X'), X_MB / MB[0], 'x']], n('Y') ? [['Y', n('Y'), Y_MB / MB[0], 'y']] : []);
      const items = { length: sets.reduce((a, s) => a + s[1], 0) };
      cv.replaceChildren(GLART('karyotype', { sets, normal: MB.map(() => 2).concat(n('Y') ? [1, 1] : [2]), label: 'Karyotype ' + k.code + ' with ' + items.length + ' chromosomes. ' + k.txt }), h('p', {}, h('b', { text: items.length + ' chromosomes (' + k.code + ')' })));
      o.replaceChildren(); say(o, k.name + ': ' + k.code + '. ' + items.length + ' chromosomes. ' + k.txt); o.append(note(WORDS['genome.6237']));
    }
    $('k-pick').onchange = draw; draw();
  });

  // ---------- Variant to Fix ----------
  const FIXES = [
    { id: 'hbb', gene: 'HBB', label: WORDS['genome.6238'], pos: 19, base: 'T', txt: WORDS['genome.6239'] },
    { id: 'kras', gene: 'KRAS', label: WORDS['genome.6240'], hot: 'KRAS G12D', txt: WORDS['genome.6241'] },
    { id: 'tp53', gene: 'TP53', label: WORDS['genome.6242'], hot: 'TP53 R175H', txt: WORDS['genome.6243'] },
  ];
  lab('fix', WORDS['genome.6244'], WORDS['genome.6245'], body => {
    body.append(h('p', {}, WORDS['genome.6246']),
      h('div', { class: 'row' }, field('f-pick', 'Variant', 'select', 'hbb', { options: FIXES.map(f => [f.id, f.label]) }), button('Compare', run)));
    const o = out(); body.append(o);
    async function run() {
      o.replaceChildren(); const f = FIXES.find(x => x.id === val('f-pick'));
      try {
        const genes = await inv('list_genes'); const g = genes.find(x => x.symbol === f.gene); let pos = f.pos, base = f.base;
        if (f.hot) { const hs = await inv('list_hotspots'); const hh = hs.find(x => x.label.startsWith(f.hot)); if (!hh) throw WORDS['genome.6247']; pos = hh.pos; base = hh.base; }
        const mut = await inv('mutate_one', { cds: g.cds, pos, base });
        const cds2 = g.cds.slice(0, pos) + base + g.cds.slice(pos + 1);
        const fixed = await inv('mutate_one', { cds: cds2, pos, base: g.cds[pos] });
        const cell = (p, i) => h('span', { class: 'base ' + (p[i] !== g.protein[i] ? 'bad' : 'ok'), text: p[i] });
        const strip = p => h('div', { class: 'strand mono' }, ...[...p.slice(Math.max(0, (mut.residue || 1) - 6), (mut.residue || 1) + 5)].map((_, j) => cell(p, Math.max(0, (mut.residue || 1) - 6) + j)));
        o.append(h('p', { text: f.txt }), table(['', WORDS['genome.6248'] + (pos + 1), WORDS['genome.6249']], [[WORDS['genome.6250'], g.cds[pos], 'none'], [WORDS['genome.6251'], base, `${mut.kind}: ${mut.from || ''}${mut.residue || ''}${mut.to || ''}`], [WORDS['genome.6252'], g.cds[pos], fixed.protein_after === g.protein ? WORDS['genome.6253'] : 'differs']]),
          h('div', {}, h('b', { text: 'Reference ' }), strip(g.protein)), h('div', {}, h('b', { text: WORDS['genome.6254'] }), strip(mut.protein_after)), h('div', {}, h('b', { text: 'Corrected ' }), strip(fixed.protein_after)),
          note(WORDS['genome.6255'] + (window.GL_WEB ? '' : WORDS['genome.6256'])));
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- Genome browser (chromosome map) ----------
  lab('browser', WORDS['genome.6257'], WORDS['genome.6258'], body => {
    const G = window.GL_LOCI; if (!G) { body.append(h('p', { text: WORDS['genome.6259'] })); return; }
    const order = [...Array(22).keys()].map(i => String(i + 1)).concat(['X', 'Y']);
    body.append(h('p', {}, WORDS['genome.6260'] + G.assembly + WORDS['genome.6261']));
    const cv = canvas('b-chart', 700, 440, WORDS['genome.6262']); const sel = field('b-chr', WORDS['genome.6263'], 'select', '11', { options: order.map(c => [c, 'Chromosome ' + c]) }); const o = out();
    body.append(cv, sel, o); const maxLen = G.chromosomes['1']; const hit = [];
    function drawAll() {
      const x = GLH.prep(cv); x.font = '11px sans-serif'; x.textBaseline = 'middle'; const rowH = 17, left = 34, W = cv.width - left - 20;
      order.forEach((c, i) => { const y = 14 + i * rowH, len = G.chromosomes[c]; x.fillStyle = '#444'; x.textAlign = 'right'; x.fillText(c, left - 6, y); x.fillStyle = c === val('b-chr') ? '#e08a00' : '#9db7e8'; x.fillRect(left, y - 5, len / maxLen * W, 10);
        G.genes.filter(g => g.chr === c).forEach((g, k) => { const px = left + g.start / maxLen * W; x.fillStyle = '#d4493f'; x.beginPath(); x.arc(px, y, 4, 0, 7); x.fill(); x.fillStyle = '#222'; x.textAlign = 'left'; x.fillText(g.symbol, px + 6, y + (k % 2 ? 8 : -7)); }); });
      x.fillStyle = '#444'; x.textAlign = 'left'; x.fillText('0', left, cv.height - 8); x.textAlign = 'right'; x.fillText(Math.round(maxLen / 1e6) + ' Mb', left + W, cv.height - 8);
    }
    function zoom() {
      const c = val('b-chr'), len = G.chromosomes[c], gs = G.genes.filter(g => g.chr === c); drawAll(); o.replaceChildren();
      say(o, 'Chromosome ' + c + WORDS['genome.6264'] + (len / 1e6).toFixed(1) + WORDS['genome.6265']);
      if (!gs.length) return say(o, WORDS['genome.6266']);
      o.append(table(['Gene', WORDS['genome.6267'], WORDS['genome.6268'], WORDS['genome.6269'], 'Strand'], gs.map(g => [g.symbol, (g.start / 1e6).toFixed(3), (g.end / 1e6).toFixed(3), ((g.end - g.start) / 1e3).toFixed(1), g.strand > 0 ? 'forward (+)' : 'reverse (−)'])),
        note(WORDS['genome.6270'] + G.assembly + '. Credit: Ensembl.'));
      gs.forEach(g => o.append(button('Open ' + g.symbol + WORDS['genome.6271'], () => { const s = $('gene'); if (s) { s.value = g.symbol; s.onchange && s.onchange(); } showTab('lab'); })));
    }
    $('b-chr').onchange = zoom; zoom();
  });

  // ---------- Investigation planner (Paper 3/4 and SBA skills) ----------
  lab('planner', WORDS['genome.6272'], WORDS['genome.6273'], body => {
    const KEY = 'gl-plan';
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { }
    const A = (id, label, v, rows) => field(id, label, 'area', saved[id] != null ? saved[id] : v, { rows: rows || 2 });
    body.append(h('p', {}, WORDS['genome.6274']),
      A('pl-q', WORDS['genome.6275'], ''), A('pl-h', WORDS['genome.6276'], ''), field('pl-iv', WORDS['genome.6277'], 'text', saved['pl-iv'] || '', { size: 30 }), field('pl-dv', WORDS['genome.6278'], 'text', saved['pl-dv'] || '', { size: 30 }),
      A('pl-cv', WORDS['genome.6279'], '', 3), A('pl-m', WORDS['genome.6280'], '', 4), A('pl-s', WORDS['genome.6281'], '', 2));
    const rows = h('table', { class: 't' }); body.append(h('h3', { text: WORDS['genome.6282'] }), rows);
    const addRow = (v) => { const r = rows.insertRow(); for (let i = 0; i < 4; i++) r.append(h('td', {}, h('input', { size: 7, value: v && v[i] != null ? v[i] : '', 'aria-label': i ? 'Reading ' + i : WORDS['genome.6283'] }))); };
    const head = () => { rows.replaceChildren(h('tr', {}, ...[WORDS['genome.6284'], 'Reading 1', 'Reading 2', 'Reading 3'].map(t => h('th', { text: t })))); };
    head(); (saved.rows && saved.rows.length ? saved.rows : [[], [], [], []]).forEach(addRow);
    const cv = canvas('pl-chart', 600, 240, WORDS['genome.6285']); const o = out();
    function data() { return [...rows.rows].slice(1).map(r => [...r.querySelectorAll('input')].map(i => i.value.trim())); }
    function persist() { const st = { rows: data() }; for (const id of ['pl-q', 'pl-h', 'pl-iv', 'pl-dv', 'pl-cv', 'pl-m', 'pl-s', 'pl-c']) if ($(id)) st[id] = val(id); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } return st; }
    function analyse() {
      persist(); o.replaceChildren(); const pts = data().filter(r => r[0]).map(r => { const nums = r.slice(1).filter(x => x !== '').map(Number).filter(x => !isNaN(x)); const m = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : NaN; return { x: r[0], n: nums.length, m, range: nums.length ? Math.max(...nums) - Math.min(...nums) : NaN }; }).filter(p => !isNaN(p.m));
      if (!pts.length) return say(o, WORDS['genome.6286']);
      const x = GLH.prep(cv), top = Math.max(...pts.map(p => p.m), 0), W = cv.width - 70, bw = W / pts.length; x.font = '12px sans-serif';
      pts.forEach((p, i) => { const hgt = top ? p.m / top * 170 : 0, px = 50 + i * bw + bw * 0.15; x.fillStyle = '#0053d6'; x.fillRect(px, 200 - hgt, bw * 0.7, hgt); x.fillStyle = '#222'; x.textAlign = 'center'; x.fillText(p.x, px + bw * 0.35, 218); x.fillText(p.m.toFixed(2), px + bw * 0.35, 195 - hgt); });
      x.textAlign = 'left'; x.fillText(val('pl-dv') || WORDS['genome.6287'], 4, 14); x.fillText(val('pl-iv') || WORDS['genome.6284'], 50, 236);
      o.append(table([WORDS['genome.6284'], WORDS['genome.6288'], 'Mean', WORDS['genome.6289']], pts.map(p => [p.x, p.n, p.m.toFixed(2), p.range.toFixed(2)])));
      const check = []; if (!val('pl-cv').trim()) check.push(WORDS['genome.6290']); if (pts.some(p => p.n < 3)) check.push(WORDS['genome.6291']); if (pts.length < 5) check.push(WORDS['genome.6292']); if (pts.some(p => p.range > p.m * 0.3)) check.push(WORDS['genome.6293']);
      o.append(h('h4', { text: WORDS['genome.6294'] }), check.length ? h('ul', {}, check.map(c => h('li', { text: c }))) : say(o, WORDS['genome.6295']));
    }
    body.append(button(WORDS['genome.6296'], () => addRow()), button(WORDS['genome.6297'], analyse), cv, o,
      h('h3', { text: 'Conclusion' }), A('pl-c', WORDS['genome.6298'], '', 5),
      button(WORDS['genome.6299'], () => { persist(); say(o, 'Saved.'); }),
      button(WORDS['genome.6300'], () => { const st = persist(); const t = ['Question: ' + st['pl-q'], 'Hypothesis: ' + st['pl-h'], WORDS['genome.6301'] + st['pl-iv'], WORDS['genome.6302'] + st['pl-dv'], 'Controls: ' + st['pl-cv'], 'Method: ' + st['pl-m'], WORDS['genome.6303'] + st['pl-s'], WORDS['genome.6304'] + st.rows.map(r => r.join(', ')).join(' | '), 'Conclusion: ' + (st['pl-c'] || '')].join('\n\n'); const a = h('a', { href: URL.createObjectURL(new Blob([t], { type: 'text/plain' })), download: 'investigation.txt' }); document.body.append(a); a.click(); a.remove(); }),
      note(WORDS['genome.6305']));
  });

  // ---------- Pharmacogenomics ----------
  const PGX = [
    ['CYP2C19', WORDS['genome.6306'], WORDS['genome.6307'], WORDS['genome.6308']],
    ['CYP2D6', WORDS['genome.6309'], WORDS['genome.6310'], WORDS['genome.6308']],
    [WORDS['genome.6311'], WORDS['genome.6312'], WORDS['genome.6313'], WORDS['genome.6308']],
    ['HLA-B*57:01', WORDS['genome.6314'], WORDS['genome.6315'], WORDS['genome.6308']],
    ['HLA-B*15:02', WORDS['genome.6316'], WORDS['genome.6317'], WORDS['genome.6308']],
    ['G6PD', WORDS['genome.6318'], WORDS['genome.6319'], WORDS['genome.6320']],
    ['CYP2B6', WORDS['genome.6321'], WORDS['genome.6322'], WORDS['genome.6323']],
    ['DPYD', WORDS['genome.6324'], WORDS['genome.6325'], WORDS['genome.6308']],
    ['SLCO1B1', WORDS['genome.6326'], WORDS['genome.6327'], WORDS['genome.6323']],
    ['NAT2', WORDS['genome.6328'], WORDS['genome.6329'], WORDS['genome.6330']],
  ];
  lab('pgx', WORDS['genome.6331'], WORDS['genome.6332'], body => {
    body.append(h('p', {}, WORDS['genome.6333']),
      table(['Gene', 'Medicine', WORDS['genome.6334'], WORDS['genome.6335']], PGX.map(r => r)),
      note(WORDS['genome.6336']));
  });

  // ---------- Counselling cases ----------
  const CASES = [
    { t: WORDS['genome.6337'], story: WORDS['genome.6338'], qs: [[WORDS['genome.6339'], WORDS['genome.6340']], [WORDS['genome.6341'], WORDS['genome.6342']], [WORDS['genome.6343'], WORDS['genome.6344']]], ethics: WORDS['genome.6345'], lab: ['inherit', WORDS['genome.6346']] },
    { t: WORDS['genome.6347'], story: WORDS['genome.6348'], qs: [[WORDS['genome.6349'], '1 in 4 (25%).'], [WORDS['genome.6350'], WORDS['genome.6351']]], ethics: WORDS['genome.6352'], lab: ['selection', WORDS['genome.6353']] },
    { t: WORDS['genome.6354'], story: WORDS['genome.6355'], qs: [[WORDS['genome.6356'], '1 in 2 (50%).'], [WORDS['genome.6357'], WORDS['genome.6358']], [WORDS['genome.6359'], WORDS['genome.6360']]], ethics: WORDS['genome.6361'], lab: ['pedigree', WORDS['genome.6362']] },
    { t: WORDS['genome.6363'], story: WORDS['genome.6364'], qs: [[WORDS['genome.6365'], '1 in 2 (50%).'], [WORDS['genome.6366'], WORDS['genome.6367']]], ethics: WORDS['genome.6368'], lab: ['pedigree', WORDS['genome.6362']] },
    { t: WORDS['genome.6369'], story: WORDS['genome.6370'], qs: [[WORDS['genome.6371'], WORDS['genome.6372']], [WORDS['genome.6373'], WORDS['genome.6374']]], ethics: WORDS['genome.6375'], lab: ['karyotype', WORDS['genome.6376']] },
  ];
  lab('cases', WORDS['genome.6377'], WORDS['genome.6378'], body => {
    body.append(h('p', {}, WORDS['genome.6379']));
    CASES.forEach(c => {
      const box = section(c.t, h('p', { text: c.story }));
      c.qs.forEach(([q, a]) => { const ans = h('div', { class: 'note', hidden: true, text: a }); box.append(h('div', {}, h('b', { text: q + ' ' }), button(WORDS['genome.6380'], () => { ans.hidden = !ans.hidden; }), ans)); });
      box.append(note(WORDS['genome.6381'] + c.ethics), button(c.lab[1], () => { if (c.lab[0] === 'inherit') showTab('inherit'); else window.openLab(c.lab[0]); }));
      body.append(box);
    });
    body.append(note(WORDS['genome.6382']));
  });
})();

// Cross lab -> Pedigree lab shortcut.
window.addEventListener('DOMContentLoaded', () => {
  const pane = document.getElementById('pane-inherit'); if (!pane) return;
  const b = GLH.h('button', { type: 'button', text: WORDS['genome.6383'], onclick: () => window.openLab('pedigree') });
  pane.append(GLH.h('p', {}, b));
});
