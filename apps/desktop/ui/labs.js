// Teaching labs (Labs tab). Each lab builds into #lab-body. Models run in the Rust core via the `api` command.
// Teaching models are labelled as such: made-up rates and fitnesses are for illustration, not measurements.
(function () {
  const { h, svg, field, val, num, setv, api, fmt, pct, pstr, canvas, lineChart, bars, table, note, out, say, fail, button, C, $ } = GLH;
  const LABS = [];
  const lab = (id, title, syl, build) => LABS.push({ id, title, syl, build });
  const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const section = (title, ...k) => h('div', { class: 'labsec' }, h('h3', { text: title }), ...k);

  // ---------- 1. DNA builder, transcription and translation ----------
  lab('dna', WORDS['genome.4093'], WORDS['genome.4094'], body => {
    const strand = 'ATGGTGCATCTGACTCCTGAG';
    const top = h('div', { class: 'strand mono' });
    body.append(h('p', {}, WORDS['genome.4095']),
      field('d-top', WORDS['genome.4096'], 'text', strand, { size: 34 }), top,
      field('d-bot', WORDS['genome.4097'], 'text', '', { size: 34 }), button(WORDS['genome.4098'], check), button(WORDS['genome.4099'], () => { const r = rnd(Date.now())(); let s = 'ATG'; const rr = rnd(Math.floor(r * 1e9)); for (let i = 0; i < 18; i++) s += 'ACGT'[Math.floor(rr() * 4)]; setv('d-top', s); setv('d-bot', ''); draw(); }));
    const res = out(); body.append(res);
    const comp = { A: 'T', T: 'A', C: 'G', G: 'C' };
    function draw() { top.replaceChildren(...[...val('d-top').toUpperCase()].map(b => h('span', { class: 'base b' + b, text: b }))); }
    $('d-top').oninput = draw; draw();
    function check() {
      res.replaceChildren(); const t = val('d-top').toUpperCase(), b = val('d-bot').toUpperCase();
      if (b.length !== t.length) return say(res, `The bottom strand needs ${t.length} letters.`);
      let ok = 0, bonds = 0; const cells = [...t].map((x, i) => { const good = comp[x] === b[i]; if (good) { ok++; bonds += x === 'A' || x === 'T' ? 2 : 3; } return h('span', { class: 'base ' + (good ? 'ok' : 'bad'), text: b[i] }); });
      res.append(h('div', { class: 'strand mono' }, ...cells));
      say(res, `${ok} of ${t.length} correct. Hydrogen bonds holding the pairs together: ${bonds}.`);
    }
    body.append(section(WORDS['genome.4100'], note(WORDS['genome.4101']), button(WORDS['genome.4102'], async () => {
      const o = $('dna-out'); o.replaceChildren();
      try {
        const r = await api('central_dogma', { dna: val('d-top') });
        o.append(h('div', { class: 'mono' }, 'Coding   5’ ' + val('d-top').toUpperCase() + ' 3’'), h('div', { class: 'mono' }, 'Template 3’ ' + r.template + ' 5’'), h('div', { class: 'mono' }, 'mRNA     5’ ' + r.mrna + ' 3’'),
          table([WORDS['genome.4103'], WORDS['genome.4104'], 'Letter'], r.codons.map(c => [c.mrna, `${c.short} (${c.name})`, c.letter])), say(o, 'Protein: ' + r.protein));
      } catch (e) { fail(o, e); }
    }), h('div', { id: 'dna-out', class: 'out', 'aria-live': 'polite' })));
    // replication
    const rep = h('div', {}); const mst = h('div', {});
    body.append(section(WORDS['genome.4105'], note(WORDS['genome.4106']), button('Replicate', () => { gen = Math.min(gen + 1, 4); drawRep(); }), button(WORDS['genome.4092'], () => { gen = 0; drawRep(); }), rep, mst));
    let gen = 0;
    function drawRep() {
      rep.replaceChildren(); const n = 2 ** gen;
      const mol = (a, b) => h('span', { class: 'dnamol' }, h('i', { class: a ? 'old' : 'new', title: a ? WORDS['genome.4107'] : WORDS['genome.4108'] }), h('i', { class: b ? 'old' : 'new', title: b ? WORDS['genome.4107'] : WORDS['genome.4108'] }));
      const mols = []; mols.push(mol(true, true)); // generation 0: both strands "old"
      if (gen === 0) rep.append(mols[0]); else { const list = []; for (let i = 0; i < n; i++) list.push(i < 2 ? mol(true, false) : mol(false, false)); rep.append(...list); }
      rep.append(h('p', { text: `After ${gen} copying round(s): ${n} molecule(s)${gen ? WORDS['genome.4109'] : ''}.` }));
      // Meselson-Stahl bands
      const fr = gen === 0 ? [1, 0, 0] : [0, 2 / n, 1 - 2 / n]; // heavy, hybrid, light
      mst.replaceChildren(h('p', { text: WORDS['genome.4110'] }),
        h('div', { class: 'tube', role: 'img', 'aria-label': `Density tube after ${gen} generations: heavy ${pct(fr[0], 0)}, hybrid ${pct(fr[1], 0)}, light ${pct(fr[2], 0)}` },
          ...[['heavy (15N)', fr[0], 14], ['hybrid', fr[1], 40], ['light (14N)', fr[2], 66]].map(([nm, f, top2]) => f > 0 ? h('div', { class: 'band', style: `top:${top2}%;height:${Math.max(4, f * 24)}%;opacity:${0.35 + 0.65 * f}`, title: nm }, h('span', { text: `${nm} ${pct(f, 0)}` })) : null)));
    }
    drawRep();
  });

  // ---------- 2. Meiosis ----------
  lab('meiosis', WORDS['genome.4111'], WORDS['genome.4112'], body => {
    body.append(h('p', {}, WORDS['genome.4113']),
      h('div', { class: 'row' }, field('m-pairs', WORDS['genome.4114'], 'number', 23, { min: 1, max: 23 }), field('m-x', WORDS['genome.4115'], 'number', 1.5, { min: 0, max: 3, step: 0.1 }), field('m-nd', WORDS['genome.4116'], 'number', 0, { min: 0, max: 1, step: 0.01 }), field('m-cells', WORDS['genome.4117'], 'number', 100, { min: 1, max: 500 }), field('m-seed', 'Seed', 'number', 1, { class: 'lab-only' }),
        button(WORDS['genome.4118'], run), button(WORDS['genome.4119'], () => { setv('m-pairs', 23); setv('m-nd', 0.1); run(); })));
    const o = out(); const cv = canvas('m-chart', 700, 220, WORDS['genome.4120']); body.append(cv, o);
    async function run() {
      o.replaceChildren();
      try {
        const r = await api('meiosis', { pairs: num('m-pairs'), crossovers_per_pair: num('m-x'), nondisjunction: num('m-nd'), cells: num('m-cells'), seed: num('m-seed') | 0 });
        bars(cv, r.count_histogram.map(([c]) => c + ' chromosomes'), [{ color: C.blue, values: r.count_histogram.map(([, n]) => n) }], { label: WORDS['genome.4120'] });
        say(o, `${r.gametes_total} gametes: ${r.normal} normal (${pct(r.normal / r.gametes_total, 0)}), ${r.extra_chromosome} with an extra chromosome, ${r.missing_chromosome} missing one. Crossovers: ${r.crossovers_total}. Different normal gametes seen: ${r.distinct_combinations_seen} of ${r.possible_combinations} possible by assortment alone.`);
        say(o, r.note);
        o.append(h('p', { class: 'mono', text: WORDS['genome.4121'] }),
          table(['Gamete', WORDS['genome.4122'], 'Chromosomes'], r.sample.map((g, i) => [String(i + 1), g.origin.replace(/-/g, '–'), String(g.chromosomes)])));
        const tab = await api('aneuploidy');
        o.append(h('h4', { text: WORDS['genome.4123'] }), table([WORDS['genome.4124'], 'Embryo', 'Result'], tab));
      } catch (e) { fail(o, e); }
    }
  });

  // ---------- 3. Variation ----------
  lab('variation', WORDS['genome.4125'], WORDS['genome.4126'], body => {
    body.append(h('p', {}, WORDS['genome.4127']),
      h('div', { class: 'row' }, field('v-loci', WORDS['genome.4128'], 'number', 20, { min: 1, max: 50 }), field('v-f', WORDS['genome.4129'], 'number', 0.5, { min: 0, max: 1, step: 0.05 }), field('v-e', WORDS['genome.4130'], 'number', 3, { min: 0, step: 0.5 }), field('v-n', 'Individuals', 'number', 2000, { min: 10, max: 50000 }), field('v-seed', 'Seed', 'number', 1, { class: 'lab-only' }),
        button(WORDS['genome.4131'], run), button(WORDS['genome.4132'], () => { setv('v-loci', 1); setv('v-e', 0); run(); }), button(WORDS['genome.4133'], () => { setv('v-loci', 20); setv('v-e', 3); run(); })));
    const cv = canvas('v-chart', 700, 240, WORDS['genome.4134']); const o = out(); body.append(cv, o);
    async function run() {
      o.replaceChildren();
      try {
        const r = await api('polygenic', { loci: num('v-loci'), allele_freq: num('v-f'), effect: 1, env_sd: num('v-e'), n: num('v-n'), bins: Math.min(40, Math.max(8, num('v-loci') * 2 + 3)), seed: num('v-seed') | 0 });
        bars(cv, r.histogram.map(([lo]) => fmt(lo, 0)), [{ color: C.blue, values: r.histogram.map(([, n]) => n) }], { label: WORDS['genome.4134'] });
        say(o, r.reading); say(o, `Mean ${fmt(r.mean, 1)}, spread (sd) ${fmt(r.sd, 1)}. Share of the variation that comes from genes in this group: ${pct(r.heritability, 0)}. The rest comes from the environment.`);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 4. Pedigree ----------
  const PEDS = {
    recessive: { name: 'Recessive: unaffected parents, affected daughter', q: 0.01, people: [['I-1', 'M', 0], ['I-2', 'F', 0], ['II-1', 'F', 1, 'I-1', 'I-2'], ['II-2', 'M', 0, 'I-1', 'I-2'], ['II-3', 'F', 0, 'I-1', 'I-2']] },
    xlinked: { name: 'X-linked recessive: affected grandson', q: 0.01, people: [['I-1', 'M', 0], ['I-2', 'F', 0], ['II-1', 'M', 1, 'I-1', 'I-2'], ['II-2', 'F', 0, 'I-1', 'I-2'], ['II-3', 'M', 0], ['III-1', 'M', 1, 'II-3', 'II-2'], ['III-2', 'F', 0, 'II-3', 'II-2']] },
    dominant: { name: 'Dominant: every affected person has an affected parent', q: 0.01, people: [['I-1', 'M', 1], ['I-2', 'F', 0], ['II-1', 'F', 1, 'I-1', 'I-2'], ['II-2', 'M', 0, 'I-1', 'I-2'], ['II-3', 'M', 1, 'I-1', 'I-2'], ['II-4', 'F', 0], ['III-1', 'F', 1, 'II-3', 'II-4'], ['III-2', 'M', 0, 'II-3', 'II-4']] },
  };
  lab('pedigree', WORDS['genome.4135'], WORDS['genome.4136'], body => {
    body.append(h('p', {}, WORDS['genome.4137']),
      h('div', { class: 'row' }, field('p-pre', WORDS['genome.4138'], 'select', 'recessive', { options: Object.entries(PEDS).map(([k, v]) => [k, v.name]) }), field('p-q', WORDS['genome.4139'], 'number', 0.01, { min: 0.0001, max: 0.5, step: 0.001 }), button(WORDS['genome.4141'], () => addRow(['', 'M', 0])), button('Analyse', analyse)));
    const rows = h('table', { class: 't' }); const cv = canvas('lp-chart', 700, 260, WORDS['genome.4142']); const o = out(); body.append(rows, cv, o);
    function addRow(p) {
      const r = rows.insertRow(); const sx = h('select', { 'aria-label': WORDS['genome.4143'] + p[0] }, new Option('Male', 'M'), new Option('Female', 'F')); sx.value = p[1];
      const ck = h('input', { type: 'checkbox', 'aria-label': 'Affected: ' + p[0] }); ck.checked = !!p[2];
      r.append(h('td', {}, h('input', { value: p[0], size: 6, 'aria-label': 'id' })), h('td', {}, sx), h('td', {}, ck, ' affected'), h('td', {}, h('input', { value: p[3] || '', size: 6, 'aria-label': WORDS['genome.4144'] })), h('td', {}, h('input', { value: p[4] || '', size: 6, 'aria-label': WORDS['genome.4145'] })), h('td', {}, button('×', () => r.remove())));
    }
    function load(k) { rows.replaceChildren(h('tr', {}, ...['Id', 'Sex', 'Status', WORDS['genome.4146'], WORDS['genome.4147'], ''].map(t => h('th', { text: t })))); PEDS[k].people.forEach(addRow); setv('p-q', PEDS[k].q); analyse(); }
    function people() {
      return [...rows.rows].slice(1).map(r => { const i = r.querySelectorAll('input'); return { id: i[0].value.trim(), sex: r.querySelector('select').value, affected: i[1].checked, father: i[2].value.trim() || null, mother: i[3].value.trim() || null }; });
    }
    function drawTree(ps) {
      const x = GLH.prep(cv); const depth = {}; const byId = Object.fromEntries(ps.map(p => [p.id, p]));
      const d = p => depth[p.id] != null ? depth[p.id] : (depth[p.id] = p.father && byId[p.father] ? Math.max(d(byId[p.father]), d(byId[p.mother])) + 1 : 0);
      ps.forEach(d); const gens = Math.max(...ps.map(p => depth[p.id])) + 1; const pos = {};
      for (let g = 0; g < gens; g++) { const row = ps.filter(p => depth[p.id] === g); row.forEach((p, i) => { pos[p.id] = [cv.width * (i + 1) / (row.length + 1), 36 + g * ((cv.height - 70) / Math.max(1, gens - 1 || 1))]; }); }
      x.strokeStyle = '#333'; x.lineWidth = 1.5;
      ps.forEach(p => { if (p.father && pos[p.father] && pos[p.mother]) { const [fx, fy] = pos[p.father], [mx, my] = pos[p.mother], midx = (fx + mx) / 2, cy = pos[p.id][1]; x.beginPath(); x.moveTo(fx, fy); x.lineTo(mx, my); x.stroke(); x.beginPath(); x.moveTo(midx, (fy + my) / 2); x.lineTo(midx, (fy + cy) / 2 + 8); x.lineTo(pos[p.id][0], (fy + cy) / 2 + 8); x.lineTo(pos[p.id][0], cy - 13); x.stroke(); } });
      ps.forEach(p => { const [px, py] = pos[p.id]; x.fillStyle = p.affected ? '#222' : '#fff'; x.beginPath(); if (p.sex === 'M') x.rect(px - 12, py - 12, 24, 24); else x.arc(px, py, 13, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#222'; x.fillText(p.id, px - 12, py + 28); });
      cv.setAttribute('aria-label', WORDS['genome.4148'] + ps.length + ' people, ' + ps.filter(p => p.affected).length + ' affected');
    }
    async function analyse() {
      o.replaceChildren(); try {
        const ps = people(); drawTree(ps); const r = await api('pedigree', { people: ps, q: num('p-q') });
        say(o, r.reading);
        const best = Math.max(...r.results.map(m => m.likelihood));
        o.append(table(['Pattern', WORDS['genome.4149'], WORDS['genome.4150']], r.results.map(m => [m.name, m.fits ? '✓ yes' : '✗ no', m.fits ? fmt(m.likelihood / best, 2) : '–'])), note(WORDS['genome.4151']));
        const fit = r.results.filter(m => m.fits); if (fit.length) { const sel = h('select', { id: 'p-mode' }, ...fit.map(m => new Option(m.name, m.mode))); const box = h('div'); o.append(h('label', {}, h('span', { text: WORDS['genome.4152'] }), sel), box);
          const show = () => { const m = fit.find(x => x.mode === sel.value) || fit[0]; box.replaceChildren(table(['Person', WORDS['genome.4153'], WORDS['genome.4154'], '2 copies'], m.people.map(p => [p.id, pct(p.copies[0], 0), pct(p.copies[1], 0), pct(p.copies[2], 0)]))); }; sel.onchange = show; show(); }
      } catch (e) { fail(o, e); }
    }
    load('recessive');
    KIT_TOUCH.follow(body, 'p-pre', () => load(val('p-pre'))); KIT_TOUCH.follow(body, 'p-q', analyse); rows.addEventListener('change', analyse);
  });

  // ---------- 5. Hardy-Weinberg ----------
  lab('hw', WORDS['genome.4155'], WORDS['genome.4156'], body => {
    body.append(h('p', {}, WORDS['genome.4157']),
      h('div', { class: 'row' }, field('h-aa', 'AA', 'number', 90, { min: 0, max: 100000 }), field('h-ab', 'Aa', 'number', 420, { min: 0, max: 100000 }), field('h-bb', 'aa', 'number', 490, { min: 0, max: 100000 }), button(WORDS['genome.4158'], () => { setv('h-aa', 300); setv('h-ab', 20); setv('h-bb', 680); run(); })));
    const cv = canvas('h-chart', 700, 230, WORDS['genome.4159']); const o = out(); body.append(cv, o);
    async function run() {
      o.replaceChildren(); try {
        const r = await api('hw_test', { observed: [num('h-aa'), num('h-ab'), num('h-bb')] });
        bars(cv, ['AA', 'Aa', 'aa'], [{ name: 'expected', color: C.light, values: r.expected }, { name: 'observed', color: C.blue, values: r.observed }], { label: WORDS['genome.4159'] });
        say(o, `Allele frequencies: p = ${r.p.toFixed(3)}, q = ${r.q.toFixed(3)}. Expected counts: ${r.expected.map(v => v.toFixed(1)).join(', ')}.`); say(o, `Chi-square = ${r.chi_square.toFixed(2)}, 1 degree of freedom, ${pstr(r.p_value)}.`); say(o, r.reading);
      } catch (e) { fail(o, e); }
    }
    run();
    KIT_TOUCH.follow(body, WORDS['genome.8713'], run);
  });

  // ---------- 6. Dihybrid ----------
  lab('dihybrid', WORDS['genome.4160'], WORDS['genome.4161'], body => {
    const G = ['AaBb', 'AABb', 'AaBB', 'AABB', 'Aabb', 'aaBb', 'AAbb', 'aaBB', 'aabb'].map(x => [x, x]);
    body.append(h('p', {}, WORDS['genome.4162']),
      h('div', { class: 'row' }, field('x-m', 'Mother', 'select', 'AaBb', { options: G }), field('x-f', 'Father', 'select', 'AaBb', { options: G }),
        field('x-r', WORDS['genome.4163'], 'select', '0.5', { options: [['0.5', WORDS['genome.4164']], ['0.4', WORDS['genome.4165']], ['0.2', WORDS['genome.4166']], ['0.1', WORDS['genome.4167']], ['0', WORDS['genome.4168']]] }),
        field('x-mrep', WORDS['genome.4169'], 'check', false), field('x-e', 'Interaction', 'select', 'none', { options: [['none', WORDS['genome.4170']], ['recessive_epistasis', WORDS['genome.4171']], ['dominant_epistasis', WORDS['genome.4172']], ['duplicate_recessive', WORDS['genome.4173']], ['duplicate_dominant', WORDS['genome.4174']]] }),
        field('x-n', WORDS['genome.4175'], 'number', 1600, { min: 1, max: 100000 }), field('x-seed', 'Seed', 'number', 1, { class: 'lab-only' }), button('Cross', run)));
    const cv = canvas('lx-chart', 700, 230, WORDS['genome.4176']); const o = out(); body.append(cv, o);
    async function run() {
      o.replaceChildren(); try {
        const r = await api('dihybrid', { mother: val('x-m'), father: val('x-f'), mother_repulsion: val('x-mrep'), father_repulsion: false, recombination: +val('x-r'), epistasis: val('x-e'), offspring: num('x-n'), seed: num('x-seed') | 0 });
        o.append(h('p', { text: WORDS['genome.4177'] + r.mother_gametes.map(g => `${g.alleles} ${pct(g.frequency, 0)}${g.recombinant ? ' (recombinant)' : ''}`).join(', ') + '; father ' + r.father_gametes.map(g => `${g.alleles} ${pct(g.frequency, 0)}`).join(', ') + '.' }));
        o.append(table([''].concat(r.father_gametes.map(g => g.alleles)), r.grid.map((row, i) => [r.mother_gametes[i].alleles].concat(row)), 'punnett'));
        bars(cv, r.outcomes.map(x => x.phenotype), [{ name: 'expected', color: C.light, values: r.outcomes.map(x => x.expected) }, { name: 'counted', color: C.blue, values: r.outcomes.map(x => x.observed) }], { label: WORDS['genome.4176'] });
        say(o, 'Ratio: ' + r.ratio + (r.map_distance_cm < 50 ? `  (recombination ${r.map_distance_cm.toFixed(0)}%: one map unit = 1% recombinant gametes)` : ''));
        o.append(table(['Phenotype', 'Expected', 'Counted'], r.outcomes.map(x => [x.phenotype, fmt(x.expected, 1), String(x.observed)])));
        if (r.df > 0) say(o, `Chi-square = ${r.chi_square.toFixed(2)}, ${r.df} degrees of freedom, ${pstr(r.p_value)}.`);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 7. Selection scenarios ----------
  const SEL = {
    malaria: [WORDS['genome.4178'], [0.85, 1, 0.2], 0.05],
    nomalaria: [WORDS['genome.4179'], [1, 0.97, 0.2], 0.1],
    beneficial: [WORDS['genome.4180'], [0.9, 1, 1], 0.02],
    harmful: [WORDS['genome.4181'], [1, 1, 0.6], 0.2],
  };
  lab('selection', WORDS['genome.4182'], WORDS['genome.4183'], body => {
    body.append(h('p', {}, WORDS['genome.4184']),
      h('div', { class: 'row' }, field('s-pre', 'Scenario', 'select', 'malaria', { options: Object.entries(SEL).map(([k, v]) => [k, v[0]]) }), field('s-w0', WORDS['genome.4185'], 'number', 0.85, { step: 0.05, min: 0, max: 1.5 }), field('s-w1', WORDS['genome.4186'], 'number', 1, { step: 0.05, min: 0, max: 1.5 }), field('s-w2', WORDS['genome.4187'], 'number', 0.2, { step: 0.05, min: 0, max: 1.5 }),
        field('s-p0', WORDS['genome.4188'], 'number', 0.05, { step: 0.01, min: 0, max: 1 }), field('s-n', WORDS['genome.4189'], 'number', 2000, { min: 2 }), field('s-g', 'Generations', 'number', 200, { min: 1, max: 1000 }), field('s-r', 'Populations', 'number', 8, { min: 1, max: 50 }), field('s-seed', 'Seed', 'number', 1, { class: 'lab-only' }), button('Run', run)));
    $('s-pre').onchange = () => { const s = SEL[val('s-pre')]; setv('s-w0', s[1][0]); setv('s-w1', s[1][1]); setv('s-w2', s[1][2]); setv('s-p0', s[2]); run(); };
    const cv = canvas('s-chart', 700, 260, WORDS['genome.4190']); const o = out(); body.append(cv, o);
    async function run() {
      o.replaceChildren(); try {
        const g = num('s-g'); const r = await api('selection', { n: num('s-n'), p0: num('s-p0'), w: [num('s-w0'), num('s-w1'), num('s-w2')], generations: g, replicates: num('s-r'), seed: num('s-seed') | 0 });
        const series = r.freq.map(f => ({ color: '#9db7e8', ys: f, width: 1 })); series.push({ name: 'average', color: C.blue, ys: r.mean, width: 3 }); if (r.equilibrium != null) series.push({ name: 'balance point', color: C.red, ys: [r.equilibrium, r.equilibrium], xs: [0, g], dash: [6, 4] });
        lineChart(cv, series, { ymin: 0, ymax: 1, xmax: g, xlabel: 'generations', label: WORDS['genome.4190'] }); say(o, r.reading);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 8. Bottleneck and founder ----------
  const DR = { big: [WORDS['genome.4191'], [[0, 5000]]], neck: [WORDS['genome.4192'], [[0, 5000], [20, 10], [40, 5000]]], founder: [WORDS['genome.4193'], [[0, 10], [30, 5000]]], small: [WORDS['genome.4194'], [[0, 50]]] };
  lab('drift', WORDS['genome.4195'], WORDS['genome.4196'], body => {
    body.append(h('p', {}, WORDS['genome.4197']),
      h('div', { class: 'row' }, field('r-pre', 'Scenario', 'select', 'neck', { options: Object.entries(DR).map(([k, v]) => [k, v[0]]) }), field('r-p0', WORDS['genome.4198'], 'number', 0.5, { step: 0.05, min: 0, max: 1 }), field('r-g', 'Generations', 'number', 100, { min: 1, max: 2000 }), field('r-r', 'Populations', 'number', 12, { min: 1, max: 100 }), field('r-seed', 'Seed', 'number', 1, { class: 'lab-only' }), button('Run', run)));
    $('r-pre').onchange = run;
    const c1 = canvas('r-c1', 700, 230, WORDS['genome.4199']), c2 = canvas('r-c2', 700, 170, WORDS['genome.4200']); const o = out(); body.append(c1, c2, o);
    async function run() {
      o.replaceChildren(); try {
        const g = num('r-g'); const r = await api('drift', { sizes: DR[val('r-pre')][1], p0: num('r-p0'), generations: g, replicates: num('r-r'), seed: num('r-seed') | 0 });
        lineChart(c1, r.freq.map(f => ({ color: C.blue, ys: f, width: 1 })), { ymin: 0, ymax: 1, xmax: g, xlabel: 'generations', label: WORDS['genome.4199'] });
        lineChart(c2, [{ name: 'heterozygosity (2pq)', color: C.red, ys: r.heterozygosity, width: 2 }], { ymin: 0, ymax: 0.5, xmax: g, xlabel: 'generations', label: WORDS['genome.4200'] });
        say(o, `${r.fixed_or_lost} of ${r.freq.length} populations ended with the allele lost or fixed.`); say(o, r.reading);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 9. Drug course ----------
  const CRS = {
    full: [WORDS['genome.4201'], { adherence: 1, stop_day: 30, resistant_fraction: 1e-12 }],
    early: [WORDS['genome.4202'], { adherence: 1, stop_day: 5, resistant_fraction: 1e-12 }],
    missed: [WORDS['genome.4203'], { adherence: 0.5, stop_day: 60, resistant_fraction: 1e-12 }],
    pre: [WORDS['genome.4204'], { adherence: 1, stop_day: 30, resistant_fraction: 1e-6 }],
  };
  lab('course', WORDS['genome.4205'], WORDS['genome.4206'], body => {
    body.append(h('p', {}, WORDS['genome.4207']),
      h('div', { class: 'row' }, field('c-pre', 'Scenario', 'select', 'full', { options: Object.entries(CRS).map(([k, v]) => [k, v[0]]) }), field('c-ad', WORDS['genome.4208'], 'number', 1, { min: 0, max: 1, step: 0.05 }), field('c-stop', WORDS['genome.4209'], 'number', 30, { min: 0, max: 730 }), field('c-res', WORDS['genome.4210'], 'number', 1e-12, { min: 0, max: 1, step: 'any' }), field('c-days', WORDS['genome.4211'], 'number', 120, { min: 10, max: 730 }), field('c-seed', 'Seed', 'number', 1, { class: 'lab-only' }), button('Run', run)));
    $('c-pre').onchange = () => { const s = CRS[val('c-pre')][1]; setv('c-ad', s.adherence); setv('c-stop', s.stop_day); setv('c-res', s.resistant_fraction); run(); };
    const cv = canvas('lc-chart', 700, 250, WORDS['genome.4212']); const o = out(); body.append(cv, o);
    async function run() {
      o.replaceChildren(); try {
        const d = num('c-days'); const r = await api('course', { start: 1e9, resistant_fraction: num('c-res'), growth: 1.8, resistance_cost: 0.05, kill_sensitive: 0.97, kill_resistant: 0.1, adherence: num('c-ad'), stop_day: num('c-stop'), days: d, capacity: 1e12, seed: num('c-seed') | 0 });
        const lg = a => a.map(v => (v < 1 ? -1 : Math.log10(v)));
        lineChart(cv, [{ name: 'sensitive', color: C.blue, ys: lg(r.sensitive), width: 2 }, { name: 'resistant', color: C.red, ys: lg(r.resistant), width: 2, dash: [6, 3] }], { ymin: -1, ymax: 12, xmax: d, xlabel: WORDS['genome.4213'], yfmt: v => v < 0 ? 'none' : '10^' + Math.round(v), label: WORDS['genome.4212'] });
        say(o, `Doses taken: ${r.doses_taken}.`); say(o, r.reading);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 10. Breeding ----------
  lab('breeding', WORDS['genome.4214'], WORDS['genome.4215'], body => {
    body.append(h('p', {}, WORDS['genome.4216']),
      h('div', { class: 'row' }, field('b-h', WORDS['genome.4217'], 'number', 0.4, { min: 0, max: 1, step: 0.05 }), field('b-s', WORDS['genome.4218'], 'number', 0.1, { min: 0.02, max: 1, step: 0.02 }), field('b-n', WORDS['genome.4189'], 'number', 1000, { min: 10, max: 20000 }), field('b-g', 'Generations', 'number', 15, { min: 1, max: 100 }), field('b-seed', 'Seed', 'number', 1, { class: 'lab-only' }), button('Breed', run)));
    const c1 = canvas('b-c1', 700, 230, WORDS['genome.4219']), c2 = canvas('b-c2', 700, 150, WORDS['genome.4220']); const o = out(); body.append(c1, c2, o);
    async function run() {
      o.replaceChildren(); try {
        const g = num('b-g'); const r = await api('breeding', { n: num('b-n'), mean0: 100, sd: 10, heritability: num('b-h'), selected: num('b-s'), generations: g, seed: num('b-seed') | 0 });
        lineChart(c1, [{ name: 'average in the herd or crop', color: C.blue, ys: r.mean, width: 2.5 }, { name: 'breeder’s equation prediction', color: C.red, ys: r.predicted, dash: [6, 3], width: 2 }], { ymin: 95, xmax: g, xlabel: 'generations', label: WORDS['genome.4221'] });
        lineChart(c2, [{ name: 'inbreeding', color: C.orange, ys: r.inbreeding, width: 2 }], { ymin: 0, ymax: Math.max(0.1, ...r.inbreeding), xmax: g, yfmt: v => pct(v, 0), xlabel: 'generations', label: WORDS['genome.4220'] });
        say(o, r.reading);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 11. Tree lab ----------
  lab('tree', WORDS['genome.4222'], WORDS['genome.4223'], body => {
    body.append(h('p', {}, WORDS['genome.4224'] + (window.GL_WEB ? WORDS['genome.4225'] : WORDS['genome.4226']) + WORDS['genome.4227']),
      h('div', { class: 'row' }, field('t-sym', WORDS['genome.4228'], 'text', 'CYCS', { size: 10 }), button(WORDS['genome.4229'], run)));
    const cv = canvas('t-chart', 700, 340, WORDS['genome.4230']); const o = out(); body.append(cv, o);
    function draw(t) {
      const x = GLH.prep(cv); x.font = '13px sans-serif'; const leaves = []; (function w(n) { n.children.length ? n.children.forEach(w) : leaves.push(n); })(t);
      const L = 10, Rr = 150, W = cv.width - L - Rr, H = cv.height - 20, root = Math.max(t.height, 1e-9); let i = 0;
      const X = n => L + (1 - n.height / root) * W;
      (function pos(n) { if (!n.children.length) { n.y = 12 + (i++ + 0.5) * H / leaves.length; return n.y; } const ys = n.children.map(pos); n.y = (ys[0] + ys[ys.length - 1]) / 2; return n.y; })(t);
      x.strokeStyle = '#333'; x.lineWidth = 1.5;
      (function drawn(n) { if (!n.children.length) { x.fillStyle = '#111'; x.fillText(n.name, X(n) + 6, n.y + 4); return; } const ys = n.children.map(c => c.y); x.beginPath(); x.moveTo(X(n), Math.min(...ys)); x.lineTo(X(n), Math.max(...ys)); x.stroke(); n.children.forEach(c => { x.beginPath(); x.moveTo(X(n), c.y); x.lineTo(X(c), c.y); x.stroke(); drawn(c); }); })(t);
      cv.setAttribute('aria-label', WORDS['genome.4231'] + leaves.length + ' species: ' + leaves.map(l => l.name).join(', '));
    }
    async function run() {
      o.replaceChildren(h('div', { text: WORDS['genome.4232'] })); try {
        const r = await invoke('species_tree', { symbol: val('t-sym').trim() }); o.replaceChildren(); draw(r.tree.tree);
        say(o, `Based on ${r.tree.names.length} species. Distance = share of letters that differ after aligning (a simple teaching measure).`);
        if (window.GL_WEB) say(o, WORDS['genome.4233']);
        if (r.missing.length) say(o, WORDS['genome.4234'] + r.missing.join(', ') + '.');
        o.append(table([''].concat(r.tree.names), r.tree.distances.map((row, i) => [r.tree.names[i]].concat(row.map(v => v.toFixed(2))))), h('p', { class: 'mono', text: 'Newick: ' + r.tree.newick }));
      } catch (e) { fail(o, e); }
    }
  });

  // ---------- 12. Align ----------
  lab('align', WORDS['genome.4235'], WORDS['genome.4236'], body => {
    body.append(h('p', {}, WORDS['genome.4237']),
      field('a-a', 'Sequence 1', 'area', 'MVHLTPEEKSAVTALWGKV', { rows: 2 }), field('a-b', 'Sequence 2', 'area', 'MVHLTPVEKSAVTALWGKV', { rows: 2 }), button('Align', run));
    const o = out(); body.append(o);
    async function run() {
      o.replaceChildren(); try {
        const r = await api('align', { a: val('a-a').replace(/\s/g, '').toUpperCase(), b: val('a-b').replace(/\s/g, '').toUpperCase() });
        const mid = [...r.a].map((c, i) => (c === r.b[i] ? '|' : ' ')).join('');
        o.append(h('pre', { class: 'mono align', text: r.a + '\n' + mid + '\n' + r.b }));
        say(o, `${r.matches} of ${r.length} positions match (${pct(r.identity, 0)} identity). Gaps are shown as dashes; a bar marks an exact match.`);
      } catch (e) { fail(o, e); }
    }
    run();
  });

  // ---------- 13. Gel, PCR and DNA profiles ----------
  function drawGel(cv, ladder, lanes, o) {
    o = o || {}; const x = GLH.prep(cv), all = [ladder].concat(lanes), lw = cv.width / (all.length + 1), top = 24, hh = cv.height - 56;
    x.fillStyle = '#111'; x.fillRect(0, 0, cv.width, cv.height);
    all.forEach((l, i) => { const cx = lw * (i + 1); x.fillStyle = '#333'; x.fillRect(cx - lw * 0.32, top - 8, lw * 0.64, 6); x.fillStyle = '#ddd'; x.fillText(l.label.slice(0, 14), cx - lw * 0.4, cv.height - 6);
      l.bands.forEach(b => { x.fillStyle = i === 0 ? '#8ab4ff' : '#f2f2f2'; x.fillRect(cx - lw * 0.3, top + b.position * hh, lw * 0.6, 3); if (i === 0) { x.fillStyle = '#8ab4ff'; x.font = '10px sans-serif'; x.fillText(String(b.length), cx - lw * 0.3 - 28, top + b.position * hh + 4); x.font = '12px sans-serif'; } }); });
    cv.setAttribute('aria-label', o.label || WORDS['genome.4238'] + all.map(l => l.label + ' (' + l.bands.map(b => b.length).join(', ') + ' letters)').join('; '));
  }
  lab('gel', WORDS['genome.4239'], WORDS['genome.4240'], body => {
    const r = rnd(7); let dna = ''; for (let i = 0; i < 1500; i++) dna += 'ACGT'[Math.floor(r() * 4)];
    dna = dna.slice(0, 300) + 'GAATTC' + dna.slice(306, 700) + 'GGATCC' + dna.slice(706, 1100) + 'GAATTC' + dna.slice(1106);
    body.append(section(WORDS['genome.4241'], note(WORDS['genome.4242']),
      field('g-dna', 'DNA (A, C, G, T)', 'area', dna, { rows: 4 }), h('div', { class: 'row' }, field('g-e1', WORDS['genome.4243'], 'check', true), field('g-e2', WORDS['genome.4244'], 'check', false), field('g-e3', WORDS['genome.4245'], 'check', false), ),
      canvas('g-c1', 480, 250, WORDS['genome.4247']), h('div', { id: 'g-o1', class: 'out', 'aria-live': 'polite' })));
    async function digest() {
      const o = $('g-o1'); o.replaceChildren(); try {
        const en = [['g-e1', 'EcoRI'], ['g-e2', 'BamHI'], ['g-e3', 'HindIII']].filter(([i]) => val(i)).map(([, n]) => n);
        const r = await api('gel_digest', { seq: val('g-dna'), enzymes: en }); drawGel($('g-c1'), r.ladder, [{ label: 'Uncut', bands: [{ length: r.total, position: Math.max(0, (4 - Math.log10(r.total)) / 2) }] }, r.lane]);
        say(o, `Total length ${r.total} letters. ${r.cuts.length} cut(s) at ${r.cuts.join(', ') || 'none'}. Pieces: ${r.fragments.join(', ')} letters.`);
      } catch (e) { fail(o, e); }
    }
    body.append(section(WORDS['genome.4248'], note(WORDS['genome.4249']),
      h('div', { class: 'row' }, button(WORDS['genome.4250'], () => { setv('g-f', dna.slice(20, 40)); const t = dna.slice(380, 400); setv('g-rv', [...t].reverse().map(c => ({ A: 'T', T: 'A', C: 'G', G: 'C' }[c])).join('')); }), button(WORDS['genome.4251'], pcr)),
      field('g-f', WORDS['genome.4252'], 'text', '', { size: 28 }), field('g-rv', WORDS['genome.4253'], 'text', '', { size: 28 }), h('div', { id: 'g-o2', class: 'out', 'aria-live': 'polite' })));
    async function pcr() {
      const o = $('g-o2'); o.replaceChildren(); try {
        const r = await api('gel_pcr', { template: val('g-dna'), forward: val('g-f'), reverse: val('g-rv') });
        say(o, r ? `Product found: ${r.length} letters (from position ${r.start + 1} to ${r.end}).` : WORDS['genome.4254']);
      } catch (e) { fail(o, e); }
    }
    body.append(section(WORDS['genome.4255'], note(WORDS['genome.4256']),
      h('div', { class: 'row' }, field('g-seed', WORDS['genome.4257'], 'number', 3, { min: 0 }), button(WORDS['genome.4258'], loadCase), button(WORDS['genome.4259'], () => { if (window.__case) { $('g-o3').append(h('div', { text: 'Answer: ' + window.__case.case.suspects[window.__case.case.answer].name })); } })),
      canvas('g-c3', 700, 280, WORDS['genome.4260']), h('div', { id: 'g-o3', class: 'out', 'aria-live': 'polite' })));
    async function loadCase() {
      const o = $('g-o3'); o.replaceChildren(); try {
        const r = await api('gel_case', { seed: num('g-seed') | 0 }); window.__case = r; drawGel($('g-c3'), r.ladder, r.lanes, { label: WORDS['genome.4261'] });
        say(o, r.case.story); const c = r.case; o.append(table(['Sample'].concat(c.loci_names), [c.scene].concat(c.suspects).map(p => [p.name].concat(p.loci.map(l => l[1] + ' / ' + l[2])))), note(WORDS['genome.4262']));
      } catch (e) { fail(o, e); }
    }
    digest(); loadCase();
    KIT_TOUCH.follow(body, 'g-e1 g-e2 g-e3 g-dna', digest);
  });

  // ---------- 14. Enzymes: lock and key ----------
  lab('enzyme', WORDS['genome.4263'], WORDS['genome.4264'], body => {
    body.append(h('p', {}, WORDS['genome.4265']),
      h('div', { class: 'row' }, field('z-t', 'Temperature (°C)', 'number', 37, { min: 0, max: 90 }), field('z-ph', 'pH', 'number', 7, { min: 1, max: 13, step: 0.5 }), field('z-to', WORDS['genome.4266'], 'number', 37, { min: 10, max: 80, class: 'lab-only' }), field('z-po', WORDS['genome.4267'], 'number', 7, { min: 1, max: 13, step: 0.5, class: 'lab-only' }), field('z-sub', WORDS['genome.4268'], 'select', '0', { options: [['0', WORDS['genome.4269']], ['1', WORDS['genome.4270']]] }), button('Update', run)));
    const cv = h('div'), c2 = canvas('z-c2', 340, 200, WORDS['genome.4271']), c3 = canvas('z-c3', 340, 200, WORDS['genome.4272']); const o = out(); body.append(cv, h('div', { class: 'row' }, c2, c3), o);
    const sig = (t, m) => 1 / (1 + Math.exp((t - m) / 2));
    const aT = (T, To) => { const sp = Math.pow(2, (T - To) / 10); return Math.min(1.6, sp) * sig(T, To + 8) / 1.0; };
    const aP = (P, Po) => Math.exp(-Math.pow((P - Po) / 1.6, 2));
    function run() {
      const T = num('z-t'), P = num('z-ph'), To = num('z-to'), Po = num('z-po');
      const norm = Math.max(...Array.from({ length: 91 }, (_, i) => aT(i, To))); const act = Math.min(1, aT(T, To) / norm) * aP(P, Po);
      const shape = sig(T, To + 8) * aP(P, Po); const warp = (1 - shape) * 26; const wrong = val('z-sub') === '1';
      const fits = !wrong && warp < 8; cv.replaceChildren(GLART('enzyme', { v: wrong ? 'wrong' : fits ? 2 : 'hot' }), h('p', { text: fits ? WORDS['genome.4273'] : wrong ? WORDS['genome.4274'] : WORDS['genome.4275'] }));
      const gc = (c, f, v, xl) => { const g = GLH.prep(c); g.strokeStyle = '#999'; g.strokeRect(34, 10, c.width - 44, c.height - 40); g.strokeStyle = C.blue; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 100; i++) { const xv = xl[0] + (xl[1] - xl[0]) * i / 100, yy = 10 + (c.height - 40) * (1 - Math.min(1, f(xv))); const X = 34 + (c.width - 44) * i / 100; i ? g.lineTo(X, yy) : g.moveTo(X, yy); } g.stroke(); const vx = 34 + (c.width - 44) * (v - xl[0]) / (xl[1] - xl[0]); g.strokeStyle = C.red; g.beginPath(); g.moveTo(vx, 10); g.lineTo(vx, c.height - 30); g.stroke(); g.fillStyle = '#444'; g.fillText(xl[0] + '', 34, c.height - 16); g.fillText(xl[1] + '', c.width - 30, c.height - 16); g.fillText('activity', 4, 24); };
      gc(c2, t => aT(t, To) / norm, T, [0, 90]); gc(c3, p => aP(p, Po), P, [1, 13]);
      o.replaceChildren(h('div', { text: `Activity now: ${pct(act, 0)} of the best possible.` }), h('div', { text: fits ? WORDS['genome.4276'] : WORDS['genome.4277'] }), note(WORDS['genome.4278']));
    }
    ['z-t', 'z-ph', 'z-to', 'z-po', 'z-sub'].forEach(i => $(i).oninput = run); run();
  });

  // ---------- 15. Lac operon ----------
  lab('lac', WORDS['genome.4279'], WORDS['genome.4280'], body => {
    body.append(h('p', {}, WORDS['genome.4281']),
      h('div', { class: 'row' }, field('l-lac', WORDS['genome.4282'], 'check', true), field('l-glu', WORDS['genome.4283'], 'check', false)));
    const box = h('div', { style: 'overflow-x:auto', tabindex: '0', role: 'group', 'aria-label': WORDS['genome.4284'] }); body.append(box);
    function run() {
      const lac = val('l-lac'), glu = val('l-glu'); const repOn = !lac, cap = !glu; const level = repOn ? WORDS['genome.4285'] : cap ? 'HIGH' : WORDS['genome.4286']; const lvl = repOn ? 0 : cap ? 1 : 0.15;
      const s = GLART('operon', { cap, rep: repOn, pol: !repOn, rna: lvl, label: WORDS['genome.4287'] + level, text: WORDS['genome.4288'] + level }); s.style.minWidth = '520px';
      box.replaceChildren(s, h('ul', {}, h('li', { text: lac ? WORDS['genome.4289'] : WORDS['genome.4290'] }), h('li', { text: glu ? WORDS['genome.4291'] : WORDS['genome.4292'] })));
    }
    ['l-lac', 'l-glu'].forEach(i => $(i).onchange = run); run();
  });

  // ---------- 16. Zoom journey ----------
  const ZOOM = [
    [0.34e-9, WORDS['genome.4293'], WORDS['genome.4294']],
    [2e-9, WORDS['genome.4295'], WORDS['genome.4296']],
    [5e-9, 'A protein', WORDS['genome.4297']],
    [11e-9, WORDS['genome.4298'], WORDS['genome.4299']],
    [5.4e-7, WORDS['genome.4300'], WORDS['genome.4301']],
    [5e-6, 'A chromosome', WORDS['genome.4302']],
    [7.5e-6, WORDS['genome.4303'], WORDS['genome.4304']],
    [1e-5, WORDS['genome.4305'], WORDS['genome.4306']],
    [1e-3, 'Tissue', WORDS['genome.4307']],
    [1.2e-1, WORDS['genome.4308'], WORDS['genome.4309']],
    [1.7, 'A body', WORDS['genome.4310']],
  ];
  lab('zoom', WORDS['genome.4311'], WORDS['genome.4312'], body => {
    body.append(h('p', {}, WORDS['genome.4313']),
      h('div', { class: 'row' }, button('Smaller', () => step(-1)), field('zm-i', 'Scale', 'number', 1, { min: 0, max: ZOOM.length - 1 }), button('Bigger', () => step(1))));
    const cv = canvas('zm-c', 700, 190, WORDS['genome.4314']); const o = out(); body.append(cv, o);
    const step = d => { setv('zm-i', Math.max(0, Math.min(ZOOM.length - 1, num('zm-i') + d))); run(); };
    function run() {
      const i = num('zm-i') | 0, [sz, name, txt] = ZOOM[i]; const x = GLH.prep(cv), lo = -10, hi = 1, W = cv.width - 60, X = e => 30 + (e - lo) / (hi - lo) * W;
      x.strokeStyle = '#999'; x.beginPath(); x.moveTo(30, 100); x.lineTo(cv.width - 30, 100); x.stroke(); x.fillStyle = '#444';
      [['0.1 nm', -10], ['1 nm', -9], ['1 µm', -6], ['1 mm', -3], ['1 m', 0]].forEach(([l, e], i, all) => { x.beginPath(); x.moveTo(X(e), 94); x.lineTo(X(e), 106); x.stroke(); if (!i) window.KIT.ticks(x, all.map(([l, e]) => [l, X(e)]), 122); });
      ZOOM.forEach((z, j) => { x.fillStyle = j === i ? C.red : '#9db7e8'; x.beginPath(); x.arc(X(Math.log10(z[0])), 100, j === i ? 8 : 4, 0, 7); x.fill(); });
      x.fillStyle = '#111'; x.font = '14px sans-serif'; x.fillText(name, 30, 40); x.font = '12px sans-serif'; x.fillText(WORDS['genome.4315'] + (sz >= 1 ? sz + ' m' : sz >= 1e-3 ? (sz * 1e3) + ' mm' : sz >= 1e-6 ? (sz * 1e6).toPrecision(2) + ' µm' : (sz * 1e9).toPrecision(2) + ' nm'), 30, 60);
      o.replaceChildren(h('div', { text: `${name}: ${txt}` }), h('div', { text: `Step ${i + 1} of ${ZOOM.length}.` }));
    }
    $('zm-i').oninput = run; run();
  });

  // ---------- 17. Human evolution timeline ----------
  const TL = [
    [3.5e9, WORDS['genome.4316'], WORDS['genome.4317']],
    [2.4e9, WORDS['genome.4318'], WORDS['genome.4319']],
    [5.4e8, WORDS['genome.4320'], WORDS['genome.4321']],
    [6.6e7, WORDS['genome.4322'], WORDS['genome.4323']],
    [7e6, WORDS['genome.4324'], WORDS['genome.4325']],
    [3.2e6, WORDS['genome.4326'], WORDS['genome.4327']],
    [2.8e6, WORDS['genome.4328'], WORDS['genome.4329']],
    [1.9e6, WORDS['genome.4330'], WORDS['genome.4331']],
    [4e5, 'Neanderthals', WORDS['genome.4332']],
    [3e5, WORDS['genome.4333'], WORDS['genome.4334']],
    [6e4, WORDS['genome.4335'], WORDS['genome.4336']],
  ];
  lab('timeline', WORDS['genome.4337'], WORDS['genome.4338'], body => {
    body.append(h('p', {}, WORDS['genome.4339']));
    const t = h('div', { class: 'timeline' }); const fy = v => v >= 1e9 ? (v / 1e9) + WORDS['genome.4340'] : v >= 1e6 ? (v / 1e6) + WORDS['genome.4341'] : (v / 1e3) + WORDS['genome.4342'];
    TL.forEach(([y, n, d], i) => t.append(h('div', { class: 'tl' }, h('b', { text: fy(y) }), h('div', {}, h('strong', { text: n }), h('div', { text: d })))));
    body.append(t, note(WORDS['genome.4343']));
  });

  // ---------- 18. Biotechnology stories ----------
  lab('biotech', WORDS['genome.4344'], WORDS['genome.4345'], body => {
    const steps = [[WORDS['genome.4346'], WORDS['genome.4347']], [WORDS['genome.4348'], WORDS['genome.4349']], [WORDS['genome.4350'], WORDS['genome.4351']], ['Fermenter', WORDS['genome.4352']], [WORDS['genome.4353'], WORDS['genome.4354']]];
    body.append(section(WORDS['genome.4355'], h('ul', {}, [WORDS['genome.4356'], WORDS['genome.4357'], WORDS['genome.4358'], WORDS['genome.4359']].map(x => h('li', { text: x })))));
    body.append(section(WORDS['genome.4360'], note(WORDS['genome.4361']), h('ol', {}, steps.map(([a, b]) => h('li', {}, h('b', { text: a + ': ' }), b)))),
      section(WORDS['genome.4362'], table([WORDS['genome.4363'], WORDS['genome.4364']], [[WORDS['genome.4365'], WORDS['genome.4366']], [WORDS['genome.4367'], WORDS['genome.4368']], [WORDS['genome.4369'], WORDS['genome.4370']], [WORDS['genome.4371'], WORDS['genome.4372']]]), note(WORDS['genome.4373'])),
      section(WORDS['genome.4374'], h('p', {}, WORDS['genome.4375'])));
  });

  // ---------- registry + tab ----------
  window.setupLabs = function () {
    const pick = $('lab-pick'), body = $('lab-body'), syl = $('lab-syl');
    LABS.push(...(window.GL_EXTRA_LABS || []).filter(x => !LABS.some(y => y.id === x.id)));
    pick.replaceChildren(...LABS.map(l => new Option(l.title, l.id)));
    const open = id => { const l = LABS.find(x => x.id === id) || LABS[0]; body.replaceChildren(); syl.textContent = WORDS['genome.4376'] + l.syl + WORDS['genome.4377']; try { l.build(body); for (const f of (window.GL_DEEP || {})[l.id] || []) f(body); if (window.GL_DRAW) window.GL_DRAW(l.id, body); const tr = (window.GL_TRY || {})[l.id]; if (tr) body.append(h('h3', { text: WORDS['genome.4378'] }), h('ol', {}, tr.map(t => h('li', { text: t })))); const nt = (window.GL_NOTES || {})[l.id]; if (nt) body.append(h('p', { class: 'note hint', text: nt })); const kw = (window.GL_KEYWORDS || {})[l.id]; if (kw) body.append(h('h3', { text: WORDS['genome.4379'] }), ...(window.GL_KEYDRAW && window.GL_KEYDRAW[l.id] ? [window.GL_KEYDRAW[l.id]()] : []), h('ul', { class: 'keywords' }, kw.map(t => h('li', { text: t })))); } catch (e) { body.append(h('div', { class: 'err', text: String(e) })); } try { localStorage.setItem('gl-lab', l.id); } catch (e) { } };
    pick.onchange = () => open(pick.value);
    let first = LABS[0].id; try { first = localStorage.getItem('gl-lab') || first; } catch (e) { }
    pick.value = LABS.some(l => l.id === first) ? first : LABS[0].id; // the catalogue comes first, so nothing is opened yet
    window.openLab = id => { showTab('labs'); pick.value = id; open(id); };
  };
})();
