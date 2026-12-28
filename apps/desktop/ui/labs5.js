// L4 population scenarios, L5 medicine concepts, G5 organisms, G2/R4 content packs, G3 region finder, P3 challenges, plain words for young grades, P4 read aloud.
(function () {
  const { h, field, num, canvas, lineChart, table, note, out, button, $ } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } return null; };
  const rng = seed => { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };

  // ---------- G2 / R4: checksummed content packs (declarative only: no code from a pack is ever run) ----------
  async function sha256(text) { if (!(window.crypto && crypto.subtle)) return null; const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  async function readPack(pack) {
    if (!pack || pack.format !== 1 || !Array.isArray(pack.sections)) throw new Error(WORDS['genome.6510']);
    const data = {}; let checked = true;
    for (const s of pack.sections) { const d = await sha256(s.text); if (d === null) checked = false; else if (d !== s.sha256) throw new Error(WORDS['genome.6511'] + s.name + WORDS['genome.6512']); data[s.name] = JSON.parse(s.text); }
    return { name: pack.name || 'pack', version: pack.version || '?', verified: checked, data };
  }
  window.GL_PACKS = { readPack, sha256 };
  const installed = () => store('gl-packs') || [];
  const bundled = async name => readPack(await (await fetch('pack-' + name + '.json')).json());

  lab('packs', WORDS['genome.6513'], WORDS['genome.6514'], body => {
    body.append(h('p', {}, WORDS['genome.6515']));
    const o = out(), f = h('input', { type: 'file', accept: '.json', 'aria-label': WORDS['genome.6516'] }), list = h('div');
    const draw = () => { const ps = installed(); list.replaceChildren(ps.length ? table(['Pack', 'Version', WORDS['genome.6517'], ''], ps.map((p, i) => [p.name, p.version, ((p.data.labs || {}).labs || []).length, button('Remove', () => { ps.splice(i, 1); store('gl-packs', ps); draw(); })])) : note(WORDS['genome.6518']), ...ps.flatMap(p => ((p.data.labs || {}).labs || []).map(l => h('section', {}, h('h3', { text: l.title }), h('small', { text: WORDS['genome.4376'] + (l.syl || '') }), ...(l.cards || []).map(c => h('p', {}, h('b', { text: c[0] + ': ' }), c[1])))))); };
    f.onchange = async () => { try { const p = await readPack(JSON.parse(await f.files[0].text())); const ps = installed().filter(x => x.name !== p.name); ps.push(p); store('gl-packs', ps); o.textContent = 'Installed ' + p.name + ' ' + p.version + (p.verified ? WORDS['genome.6519'] : WORDS['genome.6520']); draw(); } catch (e) { o.textContent = String(e.message || e); } };
    body.append(h('label', {}, WORDS['genome.6521'], f), o, list); draw();
  });

  // ---------- G5: organism packs ----------
  lab('organisms', WORDS['genome.6522'], WORDS['genome.6523'], body => {
    body.append(h('p', {}, WORDS['genome.6524']));
    const o = out(), cv = canvas('og-cv', 700, 360, WORDS['genome.6525']), sel = h('select', { 'aria-label': 'Group' }), tbl = h('div');
    body.append(h('label', {}, 'Group ', sel), cv, o, tbl);
    bundled('organisms').then(P => {
      const D = P.data.organisms, COL = { Crops: GLH.C.green, Livestock: GLH.C.orange, Microbes: GLH.C.blue, Viruses: GLH.C.red, Parasites: GLH.C.purple };
      ['All', ...Object.keys(COL)].forEach(g => sel.append(new Option(g, g)));
      const draw = () => {
        const rows = D.organisms.filter(r => sel.value === 'All' || r.group === sel.value), x = GLH.prep(cv), W = cv.width, H = cv.height, l = 70, b = H - 34, t = 14, r = W - 30;
        const lx = v => l + (Math.log10(v) + 3) / 7.4 * (r - l), ly = v => b - (Math.log10(v) - 0.7) / 5.2 * (b - t); // genome Mb 0.001..10,000 ; genes 5..1e5
        x.strokeStyle = '#999'; x.strokeRect(l, t, r - l, b - t); x.fillStyle = '#444';
        window.KIT.ticks(x, [-3, -2, -1, 0, 1, 2, 3, 4].map(e => [String(10 ** e), lx(10 ** e)]), b + 14);
        for (let e = 1; e <= 5; e++) { x.textAlign = 'right'; x.fillText((10 ** e).toLocaleString('en'), l - 6, ly(10 ** e) + 4); x.textAlign = 'left'; }
        x.fillText(WORDS['genome.6526'], l, H - 4); x.save(); x.translate(12, t + 130); x.rotate(-Math.PI / 2); x.fillText(WORDS['genome.6527'], 0, 0); x.restore();
        rows.forEach(q => { x.fillStyle = COL[q.group]; x.beginPath(); x.arc(lx(q.genome_mb), ly(q.genes), 6, 0, 7); x.fill(); });
        let k = 0; Object.entries(COL).forEach(([g, c]) => { x.fillStyle = c; x.fillRect(l + 8, t + 6 + k * 15, 10, 10); x.fillStyle = '#222'; x.fillText(g, l + 24, t + 15 + k * 15); k++; });
        tbl.replaceChildren(table(['Organism', 'Chromosomes', WORDS['genome.6528'], WORDS['genome.6529'], WORDS['genome.6530'], 'Record'], rows.map(q => [q.name, q.chromosomes, q.genome_mb, q.genes.toLocaleString(), q.note, h('a', { href: q.link, target: '_blank', rel: 'noopener', text: 'NCBI' })])));
      };
      sel.onchange = draw; draw(); o.append(note(D.intro + ' Pack ' + P.name + ' ' + P.version + (P.verified ? WORDS['genome.6531'] : '.')));
    }).catch(e => { o.textContent = WORDS['genome.6532'] + e; });
  });

  // ---------- G3: region finder using the bundled gene library ----------
  lab('region', WORDS['genome.6533'], WORDS['genome.6534'], body => {
    body.append(h('p', {}, WORDS['genome.6535']));
    const inp = h('input', { type: 'text', value: '11:5,200,000-5,300,000', size: 30, 'aria-label': 'Region' }), o = out(), cv = canvas('rg-cv', 700, 90, WORDS['genome.6536']);
    const getGenes = () => window.__TAURI__ ? window.__TAURI__.core.invoke('list_genes') : fetch('genes.json').then(r => r.json()).then(j => j.genes);
    const go = async () => {
      o.replaceChildren(); const m = inp.value.replace(/[,\s]/g, '').match(/^(?:chr)?([0-9]{1,2}|X|Y|MT?):(\d+)-(\d+)$/i); if (!m) { o.textContent = WORDS['genome.6537']; return; }
      const chr = m[1].toUpperCase(), a = +m[2], b = +m[3]; if (b <= a) { o.textContent = WORDS['genome.6538']; return; }
      const gs = (await getGenes().catch(() => [])).filter(g => g.start && String(g.chromosome).toUpperCase() === chr && g.end >= a && g.start <= b).sort((p, q) => p.start - q.start), x = GLH.prep(cv), W = cv.width;
      x.fillStyle = '#ccd'; x.fillRect(20, 44, W - 40, 3); gs.forEach((g, i) => { const s = 20 + Math.max(0, (g.start - a) / (b - a)) * (W - 40), e = 20 + Math.min(1, (g.end - a) / (b - a)) * (W - 40); x.fillStyle = GLH.C.blue; x.fillRect(s, 36, Math.max(2, e - s), 18); x.fillStyle = '#222'; x.fillText(g.symbol, s, i % 2 ? 78 : 28); });
      o.append(h('div', { text: 'Chromosome ' + chr + ', ' + (b - a + 1).toLocaleString() + ' letters: ' + gs.length + WORDS['genome.6539'] }), gs.length ? table(['Gene', 'Start', 'End', ''], gs.map(g => [g.symbol, g.start.toLocaleString(), g.end.toLocaleString(), button(WORDS['genome.6540'], () => { try { showTab('gene'); $('gene').value = g.symbol; $('gene').onchange(); } catch (e) { } })])) : note(WORDS['genome.6541']));
    };
    body.append(h('label', {}, 'Region ', inp), ' ', button(WORDS['genome.6542'], go), cv, o); go();
  });

  // ---------- L4: more population scenarios ----------
  const POP = {
    moth: [WORDS['genome.6543'], 2000, 0.01, 0.15, 0, 0, 80, WORDS['genome.6544']],
    clean: [WORDS['genome.6545'], 2000, 0.9, -0.1, 0, 0, 80, WORDS['genome.6546']],
    lactase: [WORDS['genome.6547'], 1000, 0.01, 0.04, 0, 0, 300, WORDS['genome.6548']],
    bottle: [WORDS['genome.6549'], 12, 0.5, 0, 0, 0, 60, WORDS['genome.6550']],
    founder: [WORDS['genome.6551'], 30, 0.5, 0, 0, 0, 100, WORDS['genome.6552']],
    migration: [WORDS['genome.6553'], 400, 0.05, 0, 0.02, 0.8, 120, WORDS['genome.6554']],
    custom: [WORDS['genome.6555'], 500, 0.1, 0, 0, 0.5, 100, WORDS['genome.6556']]
  };
  lab('popscenarios', WORDS['genome.6557'], WORDS['genome.6558'], body => {
    body.append(h('p', {}, WORDS['genome.6559']));
    const o = out(), cv = canvas('pp-cv', 700, 280, WORDS['genome.6560']);
    const sel = field('pp-pre', 'Scenario', 'select', 'moth', { options: Object.entries(POP).map(([k, v]) => [k, v[0]]) });
    const ids = [['pp-n', WORDS['genome.6561'], 500, { min: 2, max: 5000, step: 1 }], ['pp-p', WORDS['genome.6562'], 0.1, { min: 0, max: 1, step: 0.01 }], ['pp-s', WORDS['genome.6563'], 0, { min: -0.5, max: 0.5, step: 0.01 }], ['pp-m', WORDS['genome.6564'], 0, { min: 0, max: 0.5, step: 0.01 }], ['pp-pm', WORDS['genome.6565'], 0.5, { min: 0, max: 1, step: 0.01 }], ['pp-g', 'Generations', 100, { min: 10, max: 500, step: 10 }]];
    body.append(h('div', { class: 'row' }, sel, ...ids.map(([i, l, v, op]) => field(i, l, 'number', v, op))), button(WORDS['genome.6566'], () => run(true)), cv, o);
    let seed = 7;
    function run(reseed) {
      if (reseed) seed += 11; const N = num('pp-n') | 0, p0 = num('pp-p'), s = num('pp-s'), m = num('pp-m'), pm = num('pp-pm'), G = num('pp-g') | 0, lines = [];
      for (let r = 0; r < 6; r++) { const R = rng(seed * 100 + r), ys = [p0]; let p = p0; for (let g = 0; g < G; g++) { p = (1 - m) * p + m * pm; const w = p * (1 + s) / (p * (1 + s) + (1 - p)); let k = 0; for (let i = 0; i < 2 * N; i++) if (R() < w) k++; p = k / (2 * N); ys.push(p); } lines.push(ys); }
      const avg = lines[0].map((_, i) => lines.reduce((a, l) => a + l[i], 0) / lines.length);
      lineChart(cv, [...lines.map(ys => ({ color: '#bbb', ys, width: 1 })), { name: 'average of the 6 runs', color: GLH.C.blue, ys: avg, width: 3 }], { ymin: 0, ymax: 1, xlabel: 'generations' });
      const fixed = lines.filter(l => l[G] >= 0.999).length, lost = lines.filter(l => l[G] <= 0.001).length;
      o.replaceChildren(h('div', { text: 'After ' + G + ' generations: ' + fixed + WORDS['genome.6567'] + lost + WORDS['genome.6568'] + avg[G].toFixed(2) + '.' }), note(POP[sel.querySelector('select').value][7]));
    }
    const apply = () => { const v = POP[sel.querySelector('select').value]; ['pp-n', 'pp-p', 'pp-s', 'pp-m', 'pp-pm', 'pp-g'].forEach((i, k) => $(i).value = v[1 + k]); run(); };
    sel.querySelector('select').onchange = apply; body.querySelectorAll('input').forEach(i => i.oninput = () => run()); apply();
  });

  // ---------- L5: more medicine concepts ----------
  const MED = [
    [WORDS['genome.6569'], WORDS['genome.6570'], WORDS['genome.6571']],
    [WORDS['genome.6572'], WORDS['genome.6573'], WORDS['genome.6574']],
    [WORDS['genome.6575'], WORDS['genome.6576'], WORDS['genome.6577']],
    [WORDS['genome.6578'], WORDS['genome.6579'], WORDS['genome.6580']],
    [WORDS['genome.6581'], WORDS['genome.6582'], WORDS['genome.6583']],
    [WORDS['genome.6584'], WORDS['genome.6585'], WORDS['genome.6586']],
    [WORDS['genome.6587'], WORDS['genome.6588'], WORDS['genome.6589']],
    [WORDS['genome.6590'], WORDS['genome.6591'], WORDS['genome.6592']],
    [WORDS['genome.6593'], WORDS['genome.6594'], WORDS['genome.6595']]
  ];
  lab('medconcepts', WORDS['genome.6596'], WORDS['genome.6597'], body => {
    body.append(h('p', {}, WORDS['genome.6598']));
    MED.forEach(([t, d, q]) => body.append(h('details', {}, h('summary', { text: t }), h('p', { text: d }), h('p', {}, h('b', { text: 'Discuss: ' }), q))));
  });

  // ---------- P3: challenges ----------
  const B = 'TCAG', AAS = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', CODON = {}; { let n = 0; for (const a of B) for (const b of B) for (const c of B) CODON[a + b + c] = AAS[n++]; }
  const AA_NAME = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', '*': 'Stop', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly' };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  lab('challenges', WORDS['genome.6599'], WORDS['genome.6600'], body => {
    const best = store('gl-game-best') || {}, o = out(), area = h('div'), score = h('div', { 'aria-live': 'polite' });
    body.append(h('p', {}, WORDS['genome.6601']), h('div', { class: 'row' }, button(WORDS['genome.6602'], () => game('codon')), button(WORDS['genome.6603'], () => game('mut')), button(WORDS['genome.6604'], () => game('cross'))), score, area, o);
    function q(kind) {
      if (kind === 'codon') { const c = pick(Object.keys(CODON)), ans = AA_NAME[CODON[c]], opts = new Set([ans]); while (opts.size < 4) opts.add(pick(Object.values(AA_NAME))); return { t: WORDS['genome.6605'] + c + WORDS['genome.6606'], opts: [...opts].sort(() => Math.random() - 0.5), ans }; }
      if (kind === 'mut') { let c, d; do { c = pick(Object.keys(CODON)); const i = Math.floor(Math.random() * 3); d = c.slice(0, i) + pick(['A', 'C', 'G', 'T'].filter(x => x !== c[i])) + c.slice(i + 1); } while (CODON[c] === '*' && false); const a = CODON[c], b = CODON[d], ans = a === b ? 'Silent' : b === '*' ? 'Nonsense' : a === '*' ? WORDS['genome.6607'] : 'Missense'; return { t: WORDS['genome.6608'] + c + ' (' + AA_NAME[a] + ') to ' + d + ' (' + AA_NAME[b] + WORDS['genome.6609'], opts: ['Silent', 'Missense', 'Nonsense', WORDS['genome.6607']], ans }; }
      const cr = pick([[WORDS['genome.6610'], '25% recessive', WORDS['genome.6611']], [WORDS['genome.6612'], '50% recessive', WORDS['genome.6613']], [WORDS['genome.6614'], '0% recessive', WORDS['genome.6615']], [WORDS['genome.6616'], '100% recessive', WORDS['genome.6617']]]); return { t: 'Cross ' + cr[0] + WORDS['genome.6618'], opts: ['0% recessive', '25% recessive', '50% recessive', '100% recessive'], ans: cr[1], why: cr[2] };
    }
    function game(kind) {
      let n = 0, pts = 0; const next = () => {
        if (n === 10) { const bk = kind, prev = best[bk] || 0; if (pts > prev) { best[bk] = pts; store('gl-game-best', best); } area.replaceChildren(h('h3', { text: 'Score: ' + pts + ' / 10' }), note(WORDS['genome.6619'] + (best[bk] || 0) + ' / 10')); return; }
        const Q = q(kind); n++; score.textContent = 'Question ' + n + WORDS['genome.6620'] + pts;
        area.replaceChildren(h('p', { text: Q.t }), h('div', { class: 'row' }, ...Q.opts.map(op => button(op, () => { const good = op === Q.ans; if (good) pts++; area.replaceChildren(h('p', { text: (good ? 'Correct. ' : WORDS['genome.6621'] + Q.ans + '. ') + (Q.why || '') }), button('Next', next)); }))));
      }; next();
    }
  });

  // ---------- wrap setupLabs: plain words for young grades and P4 read aloud ----------
  const PLAIN = { skeleton: WORDS['genome.6622'], foodweb: WORDS['genome.6623'], photosynthesis: WORDS['genome.6624'], diet: WORDS['genome.6625'], chemlife: WORDS['genome.6626'], classify: WORDS['genome.6627'], zoom: WORDS['genome.6628'], challenges: WORDS['genome.6629'], organisms: WORDS['genome.6630'], dna: WORDS['genome.6631'], breeding: WORDS['genome.6632'], timeline: WORDS['genome.6633'], variation: WORDS['genome.6634'], pedigree: WORDS['genome.6635'], course: WORDS['genome.6636'], karyotype: WORDS['genome.6637'], browser: WORDS['genome.6638'], whereexpressed: WORDS['genome.6639'], region: WORDS['genome.6640'] };
  const wrap = window.setupLabs;
  window.setupLabs = function () {
    wrap();
    const pickEl = $('lab-pick'), syl = $('lab-syl'); if (!pickEl || !syl) return;
    const hint = h('p', { class: 'note', id: 'lab-plain', 'aria-live': 'polite' });
    const apply = () => { const c = window.GSS_COURSE && GSS_COURSE.get(); hint.textContent = c && +c.g >= 4 && +c.g <= 6 && PLAIN[pickEl.value] ? WORDS['genome.6641'] + PLAIN[pickEl.value] : ''; };
    const oc = pickEl.onchange; pickEl.onchange = function () { oc.call(this); apply(); }; if (window.GSS_COURSE) GSS_COURSE.on(apply);
    if ($('lab-body')) new MutationObserver(apply).observe($('lab-body'), { childList: true }); // labs opened from the list do not fire onchange
    const say = button(WORDS['genome.6642'], () => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance($('lab-body').innerText.slice(0, 6000)); u.lang = (document.documentElement.lang || 'en'); stop.hidden = false; u.onend = u.onerror = () => { stop.hidden = true; }; speechSynthesis.speak(u); }), stop = button(WORDS['genome.6643'], () => { if (window.speechSynthesis) speechSynthesis.cancel(); stop.hidden = true; }); stop.hidden = true;
    if (!window.speechSynthesis) { say.disabled = stop.disabled = true; say.title = WORDS['genome.6644']; }
    const tools = h('div', { class: 'title-tools' }); tools.append(say, stop); syl.parentNode.parentNode.insertBefore(tools, syl.parentNode);
    // the lab view is built after this runs: then "Start again" joins the same row, so the mission starts higher
    setTimeout(function join(n) { const again = $('lab-again'); if (again) tools.prepend(again); else if (!(n > 100)) setTimeout(join, 50, (n || 0) + 1); }, 0);
    syl.parentNode.parentNode.insertBefore(hint, syl.parentNode); apply();
  };
})();
