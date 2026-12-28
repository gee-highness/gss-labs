// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
const PAIRED = { A: 'T', T: 'A', G: 'C', C: 'G' }, TOP = 'ATGGTGCAT';
const ladder = (s, change) => { const W = window.WAY, sv = (t, a) => W.svg(t, a), word = (x, y, v, c) => W.word(x, y, v, c ? { class: c } : {});
  // two short lengths of ladder, so every place is wide enough to tap
  const rail = (from, to, y0) => { const out = [word(12, y0 + 15, '5′'), word(288, y0 + 15, '3′'), word(12, y0 + 75, '3′'), word(288, y0 + 75, '5′'), sv('line', { x1: 28, x2: 272, y1: y0 + 2, y2: y0 + 2, class: 'line' }), sv('line', { x1: 28, x2: 272, y1: y0 + 88, y2: y0 + 88, class: 'line' })];
    for (let i = from; i < to; i++) { const x = 52 + (i - from) * 49, b = s.slots[i], ok = b && PAIRED[TOP[i]] === b;
      out.push(sv('rect', { x: x - 19, y: y0 + 4, width: 38, height: 28, class: 'block' }), word(x, y0 + 24, TOP[i], 'on-dark'), b ? sv('line', { x1: x, x2: x, y1: y0 + 32, y2: y0 + 56, class: ok ? 'line' : 'ghost' }) : null,
        W.hit(W.svg('g', {}, sv('rect', { x: x - 22, y: y0 + 42, width: 44, height: 44, class: b ? (ok ? 'block alt' : 'block off') : i === s.at ? 'area' : 'block off' }), word(x, y0 + 71, b || (i === s.at ? '?' : ''))), 'Place ' + (i + 1) + ' beside ' + TOP[i] + ', ' + (b || 'empty'), 's' + i, () => change({ at: i }))); }
    return out; };
  return [W.plate(300, 204, 'A DNA ladder: one strand is given, build its partner', ...rail(0, 5, 4), ...rail(5, 9, 110)),
    W.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Bases' }, ['A', 'T', 'G', 'C'].map(b => W.el('button', { type: 'button', 'data-k': 'p' + b, text: b, onclick: () => { const slots = s.slots.slice(); slots[s.at] = b; change({ slots, at: Math.min(8, s.at + 1) }); } })))]; };
MISSION.add('dna', { art: '<g fill="none"><path d="M20 30q35 60 70 0t70 0 70 0 70 0"/><path d="M20 90q35-60 70 0t70 0 70 0 70 0"/></g><path d="M55 47v26M125 47v26M195 47v26M265 47v26"/>', goal: 'Build the partner strand with every pair right.', way: { name: 'build', options: { scene: ladder, start: { slots: Array(9).fill(''), at: 0 } }, reached: s => s.slots.join('') === 'TACCACGTA', solve: { slots: [...'TACCACGTA'] } },
  ask: 'Which base pairs with G?', options: ['A', 'C', 'T'], answer: 1, why: 'C pairs with G, with three hydrogen bonds.', won: 'Every pair fits. The partner runs the opposite way, from its 3′ end to its 5′ end.' });
MISSION.add('selection', { art: '<path d="M20 105h280M20 105V15" fill="none"/><path d="M20 30q70 50 140 45t140 5" fill="none"/><circle cx="60" cy="55" r="7"/><circle cx="160" cy="75" r="7"/><circle cx="260" cy="78" r="7"/>', goal: 'Take malaria away, then run it again.', reached: s => s.v['s-pre'] === 'nomalaria' && /pushes one allele towards loss/.test(s.text), solve: { 's-pre': 'nomalaria', press: 'Run' },
  ask: 'In a small population, do the separate lines differ more or less?', options: ['More', 'Less'], answer: 0, why: 'Chance counts for more when there are few breeders. This is called drift.' });
// in a block of its own: other pages of this app use some of the same short names
(() => {
const near = (a, b) => Math.abs(a - b) < 1e-9;
const W = () => window.WAY;
const G = (id, goal, way, ask, options, answer, why, proof, art) => { MISSION.add(id, { goal, way, won: way.won, ask, options, answer, why, proof, art }); };
const count = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const txt = (x, y, t, cls) => W().word(x, y, typeof t === 'number' && t < 0 ? '−' + -t : t, cls ? { class: cls } : {});
const rect = (x, y, w, h, cls) => W().svg('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), class: cls || 'block' });
const line = (x1, y1, x2, y2, cls) => W().svg('line', { x1, y1, x2, y2, class: cls || 'axis' });
const dot = (x, y, r, cls) => W().svg('circle', { cx: x, cy: y, r: r || 6, class: cls || 'dot' });
const path = (d, cls) => W().svg('path', { d, class: cls || 'line' });
const move = (won, board, reached, solve, extra) => Object.assign({ name: 'move', won, options: { board }, reached: s => !!reached(s.points), solve: { points: solve } }, extra);
const build = (won, keys, draw, reached, solve, extra) => Object.assign({ name: 'build', won, options: { start: Object.fromEntries(keys.map(k => [k[0], k[4]])), scene: (s, change) => [
  W().plate(300, extra && extra.h || 170, keys.map(k => k[1] + ' ' + s[k[0]]).join(', '), draw(s)),
  keys.map(([k, label, lo, hi, , st]) => W().el('div', { class: 'way-parts stepper', role: 'group', 'aria-label': label }, W().el('button', { type: 'button', 'data-k': k + '-', text: '−', 'aria-label': 'less ' + label, onclick: () => change({ [k]: Math.max(lo, +(s[k] - (st || 1)).toFixed(6)) }) }), W().el('span', { text: label + ': ' + s[k] }), W().el('button', { type: 'button', 'data-k': k + '+', text: '+', 'aria-label': 'more ' + label, onclick: () => change({ [k]: Math.min(hi, +(s[k] + (st || 1)).toFixed(6)) }) })))].flat() }, reached: s => !!reached(s), solve }, extra);
const sortW = (won, key, groups, peek, items, extra) => Object.assign({ name: 'sort', won, options: { items: items || Object.keys(key), groups, peek }, reached: s => Object.keys(key).every(k => s.in[k] === key[k]), solve: { in: key } }, extra);
const kase = (won, tests, suspects, answer, prompt, art, extra) => Object.assign({ name: 'case', won, options: { tests, suspects, answer, prompt, art }, reached: s => s.guess === answer && s.used.length > 0, solve: { used: [0], guess: answer } }, extra);

// ---------- genome, batches 1 and 2 ----------
const note = words => W().plate(300, 64, words, txt(150, 38, words));
const chip = (label, on, key, fn) => W().el('button', { type: 'button', 'data-k': key, 'aria-pressed': String(on), text: label, onclick: fn });
const chips = (name, list, cur, key, fn) => W().el('div', { class: 'way-parts', role: 'group', 'aria-label': name }, W().el('span', { text: name + ': ' }), ...list.map(x => chip(x, cur === x, key + x, () => fn(x))));
// gametes of a two-gene parent when the genes are not linked, and the kinds of young (full dominance)
const gametes = g => [g[0], g[1]].flatMap(a => [g[2], g[3]].map(b => a + b)), kinds = (f, mo) => gametes(f).flatMap(x => gametes(mo).map(y => (/A/.test(x[0] + y[0]) ? 'A' : 'a') + (/B/.test(x[1] + y[1]) ? 'B' : 'b'))), PARENTS = ['AABB', 'AaBb', 'Aabb', 'aaBb', 'aabb'];
const tally = (f, mo) => ['AB', 'Ab', 'aB', 'ab'].map(k => kinds(f, mo).filter(x => x === k).length);
G('dihybrid', 'Choose two parents whose young can show all four types.', { name: 'build', won: 'Both genes can give either form. These genes are not linked, and A and B are fully dominant.', options: { start: { m: 'AABB', f: 'aabb' }, scene: (s, change) => [
  W().plate(300, 110, 'Young out of 16', ...tally(s.m, s.f).map((n, i) => [rect(20 + i * 70, 80 - n * 4, 50, n * 4, n ? 'block' : 'block off'), txt(45 + i * 70, 96, ['A B', 'A b', 'a B', 'a b'][i]), txt(45 + i * 70, 74 - n * 4, n)])),
  chips('Mother', PARENTS, s.m, 'm', x => change({ m: x })), chips('Father', PARENTS, s.f, 'f', x => change({ f: x }))] }, reached: s => tally(s.m, s.f).every(n => n), solve: { m: 'AaBb', f: 'AaBb' } },
  'The two genes sit close together on one chromosome. What changes?', ['Parents’ pairs of alleles tend to stay together', 'Nothing changes'], 0, 'Linked genes are inherited together more often.', null);

const ORDER = ['Chimpanzee', 'House mouse', 'Chicken', 'Fruit fly'], PID = { Chimpanzee: 100, 'House mouse': 91.4, Chicken: 87.6, 'Fruit fly': 66.7 }; // cytochrome c against ours, from orthologs.json
const tree = (s, change) => { const tipY = [62, 100, 138, 176], join = [134, 104, 74, 44];
  // the further left a branch joins ours, the longer ago we shared that ancestor
  const bits = [path('M14 112H' + join[3]), path('M' + join[0] + ' 24V' + tipY[0]), path('M' + join[0] + ' 24H166'), path('M' + join[0] + ' ' + tipY[0] + 'H166'), txt(190, 29, 'us')];
  let y = (24 + tipY[0]) / 2; bits.push(path('M' + join[1] + ' ' + y + 'H' + join[0]), path('M' + join[1] + ' ' + y + 'V' + tipY[1] + 'H166'));
  y = (y + tipY[1]) / 2; bits.push(path('M' + join[2] + ' ' + y + 'H' + join[1]), path('M' + join[2] + ' ' + y + 'V' + tipY[2] + 'H166'));
  y = (y + tipY[2]) / 2; bits.push(path('M' + join[3] + ' ' + y + 'H' + join[2]), path('M' + join[3] + ' ' + y + 'V' + tipY[3] + 'H166'));
  const tips = tipY.map((ty, i) => W().hit(W().svg('g', {}, rect(166, ty - 17, 130, 34, i === s.at && !s.slots[i] ? 'area' : 'block off'), txt(231, ty + 5, s.slots[i] || '?')), 'Tip ' + (i + 1) + ': ' + (s.slots[i] || 'empty'), 's' + i, () => change({ at: i })));
  return [W().plate(300, 200, 'A family tree with our tip and four empty ones', ...bits, ...tips),
    W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Species' }, ['Chicken', 'Fruit fly', 'Chimpanzee', 'House mouse'].map(n => chip(n, s.slots.includes(n), 'p' + n, () => { const slots = s.slots.map(x => x === n ? '' : x); slots[s.at] = n; change({ slots, at: Math.min(3, s.at + 1) }); })))]; };
G('tree', 'Put each species on its tip: the closer its cytochrome c, the nearer to us.', { name: 'build', won: 'Match with our cytochrome c: chimpanzee 100%, mouse 91%, chicken 88%, fruit fly 67%.', options: { scene: tree, start: { slots: ['', '', '', ''], at: 0 } }, reached: s => s.slots.join() === ORDER.join(), solve: { slots: ORDER } },
  'Did humans come from chimpanzees?', ['No, we share an ancestor', 'Yes'], 0, 'No living species came from another living one.', null);

const S1 = 'MVHLTPEEK', S2 = 'HLTPVEK', misses = d => [...S2].filter((c, i) => S1[i + d] !== c).length;
G('align', 'Slide the lower sequence until the fewest letters mismatch.', move('Shifted by 2, only one letter differs: E against V.', { xr: [-1, 9], yr: [0, 3], h: 130, label: 'Two protein sequences, the lower one sliding', points: [{ name: 'the start of the lower sequence', x: 0, y: 0.4, fixY: true }],
  draw: (p, X) => [...[...S1].map((c, i) => txt(X(i), 30, c)), ...[...S2].map((c, i) => [rect(X(i + p[0].x) - 11, 48, 22, 26, S1[i + p[0].x] === c ? 'block off' : 'block alt'), txt(X(i + p[0].x), 66, c)])], say: p => 'Mismatches: ' + misses(p[0].x) }, p => p[0].x === 2, [{ name: 'the start of the lower sequence', x: 2, y: 0.4 }]),
  'MVHLT and MVLT: does a gap (MV-LT) give more matching letters than sliding?', ['Yes, four instead of two', 'No'], 0, 'The gap lets L and T line up again.', () => { const a = 'MVHLT', gap = [...'MV-LT'].filter((c, i) => c === a[i]).length, slid = Math.max(...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(d => [...'MVLT'].filter((c, i) => a[i + d] === c).length)); return gap === 4 && slid === 2; });

const EVENTS = { 'first life': 'life', 'oxygen builds up': 'oxygen', 'Cambrian explosion': 'animals', 'mass extinction': 'die-off', 'human and chimp split': 'apes split' }, PLACES = ['1st', '2nd', '3rd', '4th', '5th'];
const RIGHT = { 'first life': '1st', 'oxygen builds up': '2nd', 'Cambrian explosion': '3rd', 'mass extinction': '4th', 'human and chimp split': '5th' };
const timeline = (s, change) => { const at = p => Object.keys(s.in).find(k => s.in[k] === p);
  return [W().plate(300, 112, 'A line of time from long ago to now', path('M10 44H290M282 38l8 6-8 6'), txt(30, 16, 'long ago'), txt(276, 16, 'now'), ...PLACES.map((p, i) => { const x = 32 + i * 59, e = at(p); return W().hit(W().svg('g', {}, rect(x - 24, 24, 48, 44, e ? 'block' : 'block off'), txt(x, 52, e ? '✓' : i + 1, e ? 'on-dark' : ''), e ? txt(x, i % 2 ? 104 : 88, EVENTS[e], 'small') : null), p + ' place: ' + (e || 'empty'), 's' + i, () => { if (s.held) { const n = Object.assign({}, s.in); if (e) delete n[e]; n[s.held] = p; change({ in: n, held: null }); } else if (e) { const n = Object.assign({}, s.in); delete n[e]; change({ in: n }); } }); })),
    W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Events' }, Object.keys(EVENTS).filter(e => !s.in[e]).map(e => chip(EVENTS[e], s.held === e, 'i' + e, () => change({ held: e })))),
    W().el('p', { role: 'status', text: s.held ? 'Now tap a place on the line for: ' + s.held + '.' : 'Tap an event, then its place on the line.' })]; };
G('timeline', 'Put these five events in order on the line of time.', { name: 'sort', won: 'Life, oxygen in the air, the Cambrian explosion, the end of the dinosaurs, then our split from chimpanzees.', options: { scene: timeline, start: { in: {}, held: null } }, reached: s => Object.keys(RIGHT).every(k => s.in[k] === RIGHT[k]), solve: { in: RIGHT } },
  'Which came first: land plants or dinosaurs?', ['Land plants', 'Dinosaurs'], 0, 'Plants were on land long before the dinosaurs.', null);

// each enzyme leaves its own shape of step: the same shape fits, a different one leaves a hole
const STEP = { EcoRI: 'v-20h24v-20', 'another enzyme': 'v-10h-18v-10h42v-20' }, up = e => STEP[e] || 'v-40';
const ends = s => { const near = fits(s), gx = near ? 150 : 115, px = near ? 150 : 185;
  return [path('M30 75H' + gx + up(s.g) + 'H30Z', 'area'), path('M270 75H' + px + up(s.p) + 'H270Z', 'area'), txt(65, 100, 'gene'), txt(235, 100, 'plasmid'), near && s.j === 'ligase' ? dot(162, 55, 7, 'block alt') : null]; };
const ENZ = ['EcoRI', 'another enzyme'], JOIN = ['ligase', 'polymerase'], fits = s => !!s.g && s.g === s.p;
G('biotech', 'Cut the gene and the plasmid so their ends match, then join them.', { name: 'build', won: 'The same enzyme leaves matching sticky ends, and ligase seals them.', options: { start: { g: '', p: '', j: '' }, scene: (s, change) => [
  W().plate(300, 110, !s.g || !s.p ? 'A gene and a plasmid, waiting to be cut' : fits(s) ? 'The cut ends fit' + (s.j === 'ligase' ? ' and are sealed' : '') : 'The cut ends do not fit', ...ends(s)),
  chips('Cut the gene with', ENZ, s.g, 'g', x => change({ g: x })), chips('Cut the plasmid with', ENZ, s.p, 'p', x => change({ p: x })), chips('Join with', JOIN, s.j, 'j', x => change({ j: x }))] }, reached: s => fits(s) && s.j === 'ligase', solve: { g: 'EcoRI', p: 'EcoRI', j: 'ligase' } },
  'The two cut ends do not match. What happens?', ['They will not join well', 'Ligase changes their letters'], 0, 'Sticky ends pair by their bases first.', null);

const KARY = { a: 1, b: 1, c: 21, d: 18, e: 21, f: 18, g: 21, h: 'X', i: 'X' }, LONG = { 1: 110, 18: 50, 21: 30, X: 80 };
const BANDS = { 1: [0.15, 0.3, 0.68, 0.82], 18: [0.3, 0.72], 21: [0.65], X: [0.2, 0.62, 0.8] }, WAIST = { 1: 0.5, 18: 0.3, 21: 0.28, X: 0.4 };
const chromosome = k => { const n = KARY[k], h = LONG[n], y = 4 + 110 - h, w = WAIST[n] * h;
  const s = W().svg('svg', { viewBox: '0 0 26 118', width: 26, height: 118, class: 'way-plate', 'aria-hidden': 'true' }, rect(7, y, 12, w - 2, 'block'), rect(7, y + w + 2, 12, h - w - 2, 'block'), dot(13, y + w, 4), ...BANDS[n].map(b => rect(7, y + b * h, 12, 4, 'block alt'))); return s; };
G('karyotype', 'Pair up these chromosomes and find which there are three of.', sortW('Three copies of chromosome 21: this is trisomy 21, Down syndrome. People with it have an extra chromosome.', Object.fromEntries(Object.entries(KARY).map(([k, n]) => [k, n === 'X' ? 'X' : 'number ' + n])), ['number 1', 'number 18', 'number 21', 'X'], h => W().plate(300, 130, h ? 'Chromosome ' + h + ' beside the four sizes' : 'Chromosome sizes', ...Object.entries(LONG).map(([n, l], i) => [rect(80 + i * 55, 110 - l, 14, l, 'block off'), txt(87 + i * 55, 126, n)]), h ? [rect(20, 110 - LONG[KARY[h]], 14, LONG[KARY[h]], 'block'), txt(27, 126, h)] : null), Object.keys(KARY), { options: { items: Object.keys(KARY), groups: ['number 1', 'number 18', 'number 21', 'X'], bare: true, art: chromosome, peek: h => W().plate(300, 138, 'The four kinds to compare with', ...Object.entries(LONG).map(([n, l], i) => [rect(50 + i * 62, 116 - l, 14, l * WAIST[n] - 2, 'block off'), rect(50 + i * 62, 116 - l * (1 - WAIST[n]), 14, l * (1 - WAIST[n]), 'block off'), ...BANDS[n].map(b => rect(50 + i * 62, 116 - l + b * l, 14, 4, 'block alt')), txt(57 + i * 62, 132, n)])) } }),
  'This set has two X chromosomes. What can you say?', ['Usually a female pattern, but that is not the whole story', 'This is certainly a female'], 0, 'Sex development involves genes too, and there are more patterns than XX and XY.', null);

G('fix', 'One DNA letter changed here. Test the three letters and name the change.', kase('GAG became GTG: an A became T, so glutamic acid became valine.', [{ name: 'First letter', clue: 'normal G, changed G' }, { name: 'Second letter', clue: 'normal A, changed T' }, { name: 'Third letter', clue: 'normal G, changed G' }], ['A became T', 'G became C', 'T became A'], 'A became T', 'What changed?', () => W().plate(300, 90, 'One codon, normal and changed', txt(80, 35, 'normal'), txt(200, 35, 'G A G'), txt(80, 70, 'changed'), txt(200, 70, '? ? ?')), { reached: s => s.guess === 'A became T' && s.used.includes(1), solve: { used: [1], guess: 'A became T' } }),
  'One letter is swapped for another, with no stop made. The protein is?', ['The same length', 'Shorter'], 0, 'One amino acid is swapped for another.', () => Math.floor('CCTGTGGAG'.length / 3) === Math.floor('CCTGAGGAG'.length / 3));

const person = (x, y, sq, fill) => sq ? rect(x - 15, y - 15, 30, 30, fill ? 'block' : 'block off') : W().svg('ellipse', { cx: x, cy: y, rx: 16, ry: 16, class: fill ? 'block' : 'block off' });
const family = () => W().plate(300, 120, 'Two unaffected parents with an affected daughter and an unaffected son', person(100, 30, true), person(200, 30, false), line(115, 30, 184, 30), line(150, 30, 150, 65), line(110, 65, 190, 65), line(110, 65, 110, 75), line(190, 65, 190, 75), person(110, 92, false, true), person(190, 92, true));
G('pedigree', 'Who in this family must be a carrier? The condition is recessive.', kase('The daughter got one copy from each parent, so both must carry it. Her brother might or might not.', [{ name: 'Look at the daughter', clue: 'affected, so she has two copies' }, { name: 'Look at the parents', clue: 'neither is affected' }, { name: 'Look at the son', clue: 'unaffected: he may carry one copy or none' }], ['both parents', 'only the mother', 'the son'], 'both parents', 'Who must be a carrier?', family, { reached: s => s.guess === 'both parents' && s.used.includes(0), solve: { used: [0, 1], guess: 'both parents' } }),
  'Can two unaffected parents have an affected child?', ['Yes', 'No'], 0, 'If both carry a recessive allele.', () => { const young = [...'Aa'].flatMap(x => [...'Aa'].map(y => x + y)); return young.length === 4 && young.filter(g => g === 'aa').length === 1; });

const LEN = { 'chromosome 1': 249, 'chromosome 2': 242, 'chromosome 11': 135, 'chromosome 21': 47, 'chromosome X': 156 };
const CHR = [['1', 249, 0.5], ['2', 242, 0.39], ['11', 135, 0.4], ['21', 47, 0.28], ['X', 156, 0.39]];
const chromosomes = (s, change) => [W().plate(300, 210, 'Five human chromosomes drawn to scale', ...[0, 100, 200].map(m => [line(34, 180 - m * 0.66, 296, 180 - m * 0.66, 'grid'), txt(16, 184 - m * 0.66, m)]), txt(22, 14, 'million', 'small'),
  ...CHR.map(([n, len, c], i) => { const x = 62 + i * 52, h = len * 0.66, y = 180 - h, on = s.picked === 'chromosome ' + n, cls = on ? 'block alt' : 'block';
    return W().hit(W().svg('g', {}, rect(x - 22, 8, 44, 196, 'clear'), rect(x - 8, y, 16, h * c - 2, cls), rect(x - 8, y + h * c + 2, 16, h * (1 - c) - 2, cls), dot(x, y + h * c, 5), rect(x - 8, y + h * 0.15, 16, 3, 'block off'), rect(x - 8, y + h * 0.75, 16, 3, 'block off'), txt(x, 200, n)), 'Chromosome ' + n, 'c' + n, () => change({ picked: 'chromosome ' + n })); })),
  W().el('p', { role: 'status', text: s.picked ? s.picked + ' is about ' + LEN[s.picked] + ' million letters long.' : 'Tap a chromosome.' })];
G('browser', 'INS, the insulin gene, is on a chromosome about 135 million letters long. Tap it.', { name: 'touch', won: 'INS is near one end of chromosome 11.', options: { scene: chromosomes, start: { picked: null } }, reached: s => s.picked === 'chromosome 11', solve: { picked: 'chromosome 11' } },
  'Which of these chromosomes is the longest?', ['Chromosome 1', 'Chromosome X'], 0, 'About 249 million letters.', () => Math.max(...Object.values(LEN)) === LEN['chromosome 1']);

G('pgx', 'Which gene’s enzyme turns codeine into morphine? A teaching model, not medical advice.', kase('CYP2D6. Versions of it work faster or slower in different people.', [{ name: 'Clopidogrel', clue: 'activated by CYP2C19' }, { name: 'Codeine', clue: 'the CYP2D6 enzyme turns it into morphine' }, { name: 'Carbamazepine', clue: 'the HLA-B*15:02 version is linked to skin reactions' }], ['CYP2D6', 'CYP2C19', 'HLA-B*15:02'], 'CYP2D6', 'Which gene? Not medical advice.', () => note('Test the medicines to find the gene'), { reached: s => s.guess === 'CYP2D6' && s.used.includes(1), solve: { used: [1], guess: 'CYP2D6' } }),
  'Why can two people break down one drug at different speeds?', ['Their genes make different versions of an enzyme', 'One of them swallows it faster'], 0, 'Never change a medicine without your own health worker.', null);

G('cases', 'A made-up family: two healthy parents, a child with cystic fibrosis. What is the chance for the next child?', kase('Both parents must be carriers, so each child has a 1 in 4 chance.', [{ name: 'Look at the child', clue: 'has two copies of the changed gene' }, { name: 'Look at the parents', clue: 'healthy, so each has one working copy too' }], ['1 in 4', '1 in 2', 'none'], '1 in 4', 'What is the chance? Made-up family, not medical advice.', () => W().plate(300, 120, 'Each parent gives one of two copies: four equal ways', ...['AA', 'Aa', 'aA', 'aa'].map((g, i) => [rect(30 + i * 62, 30, 52, 52, 'block off'), txt(56 + i * 62, 62, g)]), txt(150, 108, 'a is the changed copy')), { reached: s => s.guess === '1 in 4' && s.used.length === 2, solve: { used: [0, 1], guess: '1 in 4' } }),
  'Their next two children are healthy. The chance for one more child is?', ['Still 1 in 4', 'Now zero'], 0, 'Chance does not remember: it is the same for every child.', () => gametes('AaAa').length === 4 && ['AA', 'Aa', 'aA', 'aa'].filter(g => g === 'aa').length / 4 === 0.25);

const SAME = [0.96, 1, 1, 0.83, 1, 0.96, 1, 1, 0.96, 1, 1, 0.29, 0.17, 0.96, 1, 0.29, 0.96, 1, 0.96, 0.96]; // cytochrome c, share of 24 species matching ours, from orthologs.json
G('conservation', 'Find a position in cytochrome c that is the same in every species here.', move('Every species here has the same amino acid at this place.', { xr: [0, 21], yr: [0, 1.2], h: 160, label: 'Share of species that match ours at positions 1 to 20', points: [{ name: 'the position', x: 13, y: 1.12, fixY: true }],
  draw: (p, X, Y) => [...SAME.map((v, i) => [rect(X(i + 1) - 5, Y(v), 10, Y(0) - Y(v), i + 1 === p[0].x ? 'block alt' : 'block'), i % 2 ? null : txt(X(i + 1), Y(0) + 16, i + 1)])], say: p => 'Position ' + p[0].x + ': ' + Math.round((SAME[p[0].x - 1] || 0) * 100) + '% match ours.' }, p => SAME[p[0].x - 1] === 1, [{ name: 'the position', x: 2, y: 1.12 }]),
  'A part a protein cannot do without. Over time it usually changes?', ['Less', 'More'], 0, 'Changes there tend to be lost.', null);

const BIG = { Cattle: [2700, 21000], 'Bread wheat': [14500, 107000], Soybean: [1100, 56000] };
G('organisms', 'Find a living thing with a bigger genome than ours, about 3 100 million letters.', kase('Bread wheat: about 14 500 million letters, over four times ours.', Object.entries(BIG).map(([n, [mb]]) => ({ name: 'Measure ' + n.toLowerCase(), clue: 'about ' + mb + ' million letters' })), Object.keys(BIG), 'Bread wheat', 'Which is bigger than ours?', s => W().plate(300, 40 + 34 * 3, 'Genome sizes, in millions of letters', txt(40, 20, 'ours'), rect(80, 8, 3100 / 70, 16, 'block alt'), txt(250, 21, '3 100'), ...Object.entries(BIG).map(([n, [mb]], i) => [txt(40, 54 + i * 34, n.replace('Bread ', '')), rect(80, 42 + i * 34, s.used.includes(i) ? mb / 70 : 0, 16, 'block'), txt(250, 55 + i * 34, s.used.includes(i) ? mb.toLocaleString('en').replace(',', ' ') : '?')])), { reached: s => s.guess === 'Bread wheat' && s.used.includes(1), solve: { used: [1], guess: 'Bread wheat' } }),
  'Does a bigger genome always mean more genes?', ['No', 'Yes'], 0, 'Soybean has far more genes than cattle in a smaller genome. Size says nothing about cleverness.', () => BIG.Soybean[0] < BIG.Cattle[0] && BIG.Soybean[1] > BIG.Cattle[1]);

const PLANT = ['cell wall', 'chloroplast', 'large vacuole'];
const cell = (s, change) => { const tap = (name, key, ...shapes) => { const on = s.picked.includes(name), g = W().svg('g', { class: on ? 'on' : '' }, ...shapes); return W().hit(g, 'Part: ' + name, key, () => change({ picked: on ? s.picked.filter(x => x !== name) : s.picked.concat(name).slice(-3) })); };
  const oval = (cx, cy, rx, ry, cls) => W().svg('ellipse', { cx, cy, rx, ry, class: cls }), hi = (n, cls) => s.picked.includes(n) ? 'block alt' : cls;
  return [W().plate(300, 230, 'A plant cell. Tap its parts.',
    tap('cell wall', 'wall', rect(20, 10, 260, 210, hi('cell wall', 'block'))), tap('cell membrane', 'mem', rect(36, 26, 228, 178, hi('cell membrane', 'area'))), rect(44, 34, 212, 162, 'block off'),
    tap('large vacuole', 'vac', oval(118, 122, 62, 56, hi('large vacuole', 'area'))), tap('nucleus', 'nuc', oval(212, 72, 30, 28, hi('nucleus', 'block')), dot(218, 66, 8, 'block off')),
    tap('chloroplast', 'chl', ...[[80, 52], [222, 152], [160, 184]].map(([x, y]) => [oval(x, y, 24, 13, hi('chloroplast', 'metal')), line(x - 14, y - 4, x + 14, y - 4), line(x - 14, y + 4, x + 14, y + 4)])),
    tap('mitochondrion', 'mit', ...[[220, 112], [66, 180]].map(([x, y]) => [oval(x, y, 24, 14, hi('mitochondrion', 'gas')), path('M' + (x - 16) + ' ' + y + 'l6-7 6 12 6-12 6 12 6-6', 'line')]))),
  W().el('p', { role: 'status', text: s.picked.length ? s.picked.join(', ') + ' (' + s.picked.length + ' of 3 chosen)' : 'Tap a part of the cell to see its name.' })]; };
G('cellbasics', 'Tap three parts of this plant cell that an animal cell does not have.', { name: 'touch', won: 'Wall, chloroplasts and a large vacuole. Both kinds of cell have mitochondria.', options: { scene: cell, start: { picked: [] } }, reached: s => PLANT.every(x => s.picked.includes(x)) && s.picked.length === 3, solve: { picked: PLANT } },
  'Which of these cells has no nucleus when mature?', ['A human red blood cell', 'A plant root cell'], 0, 'It loses its nucleus as it matures.', null);

const ANIMALS = { frog: 'Amphibian', crocodile: 'Reptile', ostrich: 'Bird', lion: 'Mammal', tilapia: 'Fish' }, SIGNS = { frog: 'a backbone, moist skin, young live in water', crocodile: 'a backbone and dry scales', ostrich: 'a backbone and feathers', lion: 'a backbone, hair and milk', tilapia: 'fins and gills all its life' };
const BEAST = { frog: 'M14 40q-10-4-6 4zM20 38a20 12 0 1 0 24 0zM22 30a5 5 0 1 0 1 0M42 30a5 5 0 1 0 1 0M14 50l-8 6M50 50l8 6', crocodile: 'M2 42l18-10h22l20 8-20 4H20zM24 32l4-6 4 6 4-6 4 6M22 44v8M40 44v8', ostrich: 'M22 34a12 10 0 1 0 20 0zM40 30q8-4 6-22l8 4M26 44l-4 14M36 44l4 14', lion: 'M32 16a16 16 0 1 0 1 0M32 24a8 8 0 1 0 1 0M28 30h1M36 30h1M22 48v10M42 48v10', tilapia: 'M8 34q18-20 38 0q-20 20-38 0zM46 34l14-12v24zM16 31h1' };
const beast = k => W().svg('svg', { viewBox: '0 0 64 62', width: 64, height: 62, class: 'way-plate', 'aria-hidden': 'true' }, path(BEAST[k], 'area'));
G('classify', 'Use the clues to put each animal in its group.', sortW('Backbone first, then hair, feathers, scales or gills.', ANIMALS, ['Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish'], h => note(h ? h + ': ' + SIGNS[h] : 'Tap an animal to see its clues'), Object.keys(ANIMALS), { options: { items: Object.keys(ANIMALS), groups: ['Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish'], art: beast, peek: h => note(h ? h + ': ' + SIGNS[h] : 'Tap an animal to see its clues') } }),
  'By shared ancestors, is a crocodile closer to a frog or a lizard?', ['A lizard', 'A frog'], 0, 'DNA and fossils show this. Crocodiles are closer still to birds than to lizards.', null);

// follow-up answers that are facts, not sums. No outside source has been opened for them yet; docs/CHECKS.tsv lists them.
for (const m of Object.values(MISSION.list())) if (!m.proof) { delete m.proof; m.fact = 'source not yet opened'; }
})();
