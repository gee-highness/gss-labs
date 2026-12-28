// L1 cell model, L2 where genes work in the body, L3 environment. Teaching models only: no medical advice, no dosing.
(function () {
  const { h, field, canvas, lineChart, table, note, out, button, $ } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const SAY = { ok: WORDS['genome.6453'], raised: WORDS['genome.6454'], high: WORDS['genome.6455'] };
  const STORY = {
    pah: [WORDS['genome.6456'], WORDS['genome.6457']],
    lct: [WORDS['genome.6458'], WORDS['genome.6459']],
    hbb: [WORDS['genome.6460'], WORDS['genome.6461']],
    cftr: [WORDS['genome.6462'], WORDS['genome.6463']]
  };
  lab('cellmodel', WORDS['genome.6464'], WORDS['genome.6465'], body => {
    body.append(h('p', {}, WORDS['genome.6466']));
    const ids = ['pah', 'lct', 'hbb', 'cftr'], sel = h('select', { id: 'cm-gene', 'aria-label': 'Gene' }); ids.forEach(i => sel.append(new Option(GL_CELL[i].gene + ': ' + GL_CELL[i].title, i)));
    const gsel = h('select', { id: 'cm-geno', 'aria-label': 'Genotype' }), env = h('input', { id: 'cm-env', type: 'range', 'aria-label': WORDS['genome.6467'] }), envl = h('label', { for: 'cm-env' }), envv = h('output', { for: 'cm-env' });
    const mal = h('input', { id: 'cm-mal', type: 'checkbox' }), malw = h('label', { class: 'hide' }, mal, WORDS['genome.6468']);
    const cv = canvas('cm-cv', 700, 240, WORDS['genome.6469']), o = out(), story = h('div'), mc = canvas('cm-mal-cv', 700, 200, WORDS['genome.6470']);
    body.append(h('label', {}, 'Gene ', sel), ' ', h('label', {}, 'Genotype ', gsel), h('div', {}, envl, ' ', env, ' ', envv), malw, cv, o, mc, story);
    const set = () => { const m = GL_CELL[sel.value]; gsel.replaceChildren(...m.geno.map(g => new Option(g[1], g[0]))); env.min = m.env.min; env.max = m.env.max; env.step = m.env.step || 1; env.value = m.env.val; envl.textContent = m.env.label;
      malw.className = m.id === 'hbb' ? '' : 'hide'; mc.style.display = m.id === 'hbb' ? '' : 'none'; story.replaceChildren(h('p', {}, STORY[m.id][0]), note(STORY[m.id][1])); draw(); };
    function draw() {
      const m = GL_CELL[sel.value], e = +env.value; envv.textContent = e; o.replaceChildren();
      const series = m.geno.map((g, i) => ({ name: g[1], color: [GLH.C.green, GLH.C.orange, GLH.C.red][i], ys: m.sim(g[2], e).ys, xs: m.sim(g[2], e).xs, width: g[0] === gsel.value ? 3 : 1, dash: g[0] === gsel.value ? [] : [5, 4] }));
      lineChart(cv, series, { xlabel: WORDS['genome.6471'], ymin: 0 });
      const g = m.geno.find(x => x[0] === gsel.value), r = m.sim(g[2], e);
      o.append(h('div', { text: g[1] + ': ' + r.final.toFixed(1) + ' ' + r.unit + ', ' + SAY[r.level] + '.' }));
      if (m.id === 'pah') o.append(h('div', { text: WORDS['genome.6472'] + r.side.toFixed(1) + WORDS['genome.6473'] + Math.round(g[2] * 100) + WORDS['genome.6474'] }));
      if (m.id === 'cftr') o.append(h('div', { text: WORDS['genome.6475'] + Math.round(r.channels * 100) + WORDS['genome.6474'] }));
      if (m.id === 'hbb') { const w = m.fitness(mal.checked), q = m.equilibrium(w); GLH.bars(mc, [WORDS['genome.6476'], WORDS['genome.6477'], WORDS['genome.6478']], [{ name: 'chance of surviving to have children', color: GLH.C.teal, values: [w.aa, w.as, w.ss] }], { ymax: 1.1, label: WORDS['genome.6479'] });
        o.append(h('div', { text: mal.checked ? WORDS['genome.6480'] + (q * 100).toFixed(0) + WORDS['genome.6481'] : WORDS['genome.6482'] })); }
      o.append(note(WORDS['genome.6483']));
    }
    sel.onchange = set; gsel.onchange = draw; env.oninput = draw; mal.onchange = draw; set();
  });

  // L2: where a gene is switched on. Textbook-level, not measured expression values.
  const WHERE = [
    ['HBB', [WORDS['genome.6484']], WORDS['genome.6485'], 'hbb'],
    ['PAH', ['Liver'], WORDS['genome.6486'], 'pah'],
    ['LCT', [WORDS['genome.6487']], WORDS['genome.6488'], 'lct'],
    ['CFTR', [WORDS['genome.6489'], WORDS['genome.6490'], 'Intestine', WORDS['genome.5169']], WORDS['genome.6491'], 'cftr'],
    ['INS', [WORDS['genome.6492']], WORDS['genome.6493']],
    ['TYR', [WORDS['genome.6494']], WORDS['genome.6495']],
    ['OPN1LW', [WORDS['genome.6496']], WORDS['genome.6497']],
    ['F8', [WORDS['genome.6498']], WORDS['genome.6499']],
    ['MYH7', [WORDS['genome.6500']], WORDS['genome.6501']],
    ['DMD', [WORDS['genome.6502']], WORDS['genome.6503']]
  ];
  lab('whereexpressed', WORDS['genome.6504'], WORDS['genome.6505'], body => {
    body.append(h('p', {}, WORDS['genome.6506']));
    const sel = h('select', { 'aria-label': 'Gene' }); WHERE.forEach((w, i) => sel.append(new Option(w[0], i))); const o = out(); body.append(h('label', {}, 'Gene ', sel), o);
    const show = () => { const w = WHERE[+sel.value]; o.replaceChildren(h('h3', { text: w[0] }), h('p', {}, h('b', { text: WORDS['genome.6507'] }), w[1].join('; ')), h('p', { text: w[2] }), w[3] ? button(WORDS['genome.6508'], () => { window.openLab('cellmodel'); const s = $('cm-gene'); s.value = w[3]; s.onchange(); }) : h('span'), note(WORDS['genome.6509'])); };
    sel.onchange = show; show();
  });
})();
