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
const ends = s => { const near = fits(s), gx = near ? 160 : 120, px = near ? 160 : 190;
  // a plasmid is a ring of DNA; cutting it leaves a gap with two sticky ends
  return [path('M30 75H' + gx + up(s.g) + 'H30Z', 'area'), s.p ? path('M' + px + ' 75' + up(s.p), 'ghost') : null, path(s.p ? 'M' + px + ' 35C' + (px + 110) + ' -5 ' + (px + 110) + ' 115 ' + px + ' 75' : 'M' + px + ' 55C' + px + ' -5 ' + (px + 90) + ' -5 ' + (px + 90) + ' 55C' + (px + 90) + ' 115 ' + px + ' 115 ' + px + ' 55Z', 'line'), txt(65, 100, 'gene'), txt(232, 60, 'plasmid'), near && s.j === 'ligase' ? dot(172, 55, 7, 'block alt') : null].filter(Boolean); };
const ENZ = ['EcoRI', 'another enzyme'], JOIN = ['ligase', 'polymerase'], fits = s => !!s.g && s.g === s.p;
G('biotech', 'Cut the gene and the plasmid so their ends match, then join them.', { name: 'build', won: 'The same enzyme leaves matching sticky ends, and ligase seals them.', options: { start: { g: '', p: '', j: '' }, scene: (s, change) => [
  W().plate(300, 115, !s.g || !s.p ? 'A gene and a plasmid, waiting to be cut' : fits(s) ? 'The cut ends fit' + (s.j === 'ligase' ? ' and are sealed' : '') : 'The cut ends do not fit', ...ends(s)),
  chips('Cut the gene with', ENZ, s.g, 'g', x => change({ g: x })), chips('Cut the plasmid with', ENZ, s.p, 'p', x => change({ p: x })), chips('Join with', JOIN, s.j, 'j', x => change({ j: x }))] }, reached: s => fits(s) && s.j === 'ligase', solve: { g: 'EcoRI', p: 'EcoRI', j: 'ligase' } },
  'The two cut ends do not match. What happens?', ['They will not join well', 'Ligase changes their letters'], 0, 'Sticky ends pair by their bases first.', null);

const KARY = { a: 1, b: 1, c: 21, d: 18, e: 21, f: 18, g: 21, h: 'X', i: 'X' }, LONG = { 1: 110, 18: 50, 21: 30, X: 80 };
const BANDS = { 1: [0.15, 0.3, 0.68, 0.82], 18: [0.3, 0.72], 21: [0.65], X: [0.2, 0.62, 0.8] }, WAIST = { 1: 0.5, 18: 0.3, 21: 0.28, X: 0.4 };
const chromosome = k => { const n = KARY[k], h = LONG[n], y = 4 + 110 - h, w = WAIST[n] * h;
  const s = W().svg('svg', { viewBox: '0 0 26 118', width: 18, height: 80, class: 'way-plate', 'aria-hidden': 'true' }, rect(7, y, 12, w - 2, 'block'), rect(7, y + w + 2, 12, h - w - 2, 'block'), dot(13, y + w, 4), ...BANDS[n].map(b => rect(7, y + b * h, 12, 4, 'block alt'))); return s; };
G('karyotype', 'Pair up these chromosomes and find which there are three of.', sortW('Three copies of chromosome 21: this is trisomy 21, Down syndrome. People with it have an extra chromosome.', Object.fromEntries(Object.entries(KARY).map(([k, n]) => [k, n === 'X' ? 'X' : 'number ' + n])), ['number 1', 'number 18', 'number 21', 'X'], h => W().plate(300, 130, h ? 'Chromosome ' + h + ' beside the four sizes' : 'Chromosome sizes', ...Object.entries(LONG).map(([n, l], i) => [rect(80 + i * 55, 110 - l, 14, l, 'block off'), txt(87 + i * 55, 126, n)]), h ? [rect(20, 110 - LONG[KARY[h]], 14, LONG[KARY[h]], 'block'), txt(27, 126, h)] : null), Object.keys(KARY), { options: { items: Object.keys(KARY), groups: ['number 1', 'number 18', 'number 21', 'X'], bare: true, art: chromosome, tight: true, peek: h => W().plate(300, 138, 'The four kinds to compare with', ...Object.entries(LONG).map(([n, l], i) => [rect(50 + i * 62, 116 - l, 14, l * WAIST[n] - 2, 'block off'), rect(50 + i * 62, 116 - l * (1 - WAIST[n]), 14, l * (1 - WAIST[n]), 'block off'), ...BANDS[n].map(b => rect(50 + i * 62, 116 - l + b * l, 14, 4, 'block alt')), txt(57 + i * 62, 132, n)])) } }),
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
G('organisms', 'Find a living thing with a bigger genome than ours, about 3 100 million letters.', kase('Bread wheat: about 14 500 million letters, over four times ours.', Object.entries(BIG).map(([n, [mb]]) => ({ name: n.replace('Bread ', ''), clue: 'about ' + mb + ' million letters' })), Object.keys(BIG), 'Bread wheat', 'Which is bigger than ours?', s => W().plate(300, 92, 'Genome sizes, in millions of letters', txt(40, 17, 'ours'), rect(80, 6, 3100 / 110, 14, 'block alt'), txt(265, 17, '3 100'), ...Object.entries(BIG).map(([n, [mb]], i) => [txt(40, 39 + i * 22, n.replace('Bread ', '')), rect(80, 28 + i * 22, s.used.includes(i) ? mb / 110 : 0, 14, 'block'), txt(265, 39 + i * 22, s.used.includes(i) ? mb.toLocaleString('en').replace(',', ' ') : '?')])), { reached: s => s.guess === 'Bread wheat' && s.used.includes(1), solve: { used: [1], guess: 'Bread wheat' } }),
  'Does a bigger genome always mean more genes?', ['No', 'Yes'], 0, 'Soybean has far more genes than cattle in a smaller genome. Size says nothing about cleverness.', () => BIG.Soybean[0] < BIG.Cattle[0] && BIG.Soybean[1] > BIG.Cattle[1]);

const PLANT = ['cell wall', 'chloroplast', 'large vacuole'];
const cell = (s, change) => { const tap = (name, key, ...shapes) => { const on = s.picked.includes(name), g = W().svg('g', { class: on ? 'on' : '' }, ...shapes); return W().hit(g, 'Part: ' + name, key, () => change({ picked: on ? s.picked.filter(x => x !== name) : s.picked.concat(name).slice(-3) })); };
  const oval = (cx, cy, rx, ry, cls) => W().svg('ellipse', { cx, cy, rx, ry, class: cls }), hi = (n, cls) => s.picked.includes(n) ? 'block alt' : cls;
  return [W().plate(300, 230, 'A plant cell. Tap its parts.',
    tap('cell wall', 'wall', rect(20, 10, 260, 210, hi('cell wall', 'block'))), tap('cell membrane', 'mem', rect(36, 26, 228, 178, hi('cell membrane', 'area'))), rect(44, 34, 212, 162, 'block off'),
    tap('large vacuole', 'vac', oval(118, 122, 62, 56, hi('large vacuole', 'area'))), tap('nucleus', 'nuc', oval(212, 72, 30, 28, hi('nucleus', 'block')), dot(218, 66, 8, 'block off')),
    tap('chloroplast', 'chl', ...[[80, 52], [222, 152], [160, 184]].map(([x, y]) => [oval(x, y, 24, 13, hi('chloroplast', 'gas')), line(x - 14, y - 4, x + 14, y - 4), line(x - 14, y + 4, x + 14, y + 4)])),
    tap('mitochondrion', 'mit', ...[[220, 112], [66, 180]].map(([x, y]) => [oval(x, y, 24, 14, hi('mitochondrion', 'metal')), path('M' + (x - 16) + ' ' + y + 'l6-7 6 12 6-12 6 12 6-6', 'line')]))),
  W().el('p', { role: 'status', text: s.picked.length ? s.picked.join(', ') + ' (' + s.picked.length + ' of 3 chosen)' : 'Tap a part of the cell to see its name.' })]; };
G('cellbasics', 'Tap three parts of this plant cell that an animal cell does not have.', { name: 'touch', won: 'Wall, chloroplasts and a large vacuole. Both kinds of cell have mitochondria.', options: { scene: cell, start: { picked: [] } }, reached: s => PLANT.every(x => s.picked.includes(x)) && s.picked.length === 3, solve: { picked: PLANT } },
  'Which of these cells has no nucleus when mature?', ['A human red blood cell', 'A plant root cell'], 0, 'It loses its nucleus as it matures.', null);

const ANIMALS = { frog: 'Amphibian', crocodile: 'Reptile', ostrich: 'Bird', lion: 'Mammal', tilapia: 'Fish' }, SIGNS = { frog: 'a backbone, moist skin, young live in water', crocodile: 'a backbone and dry scales', ostrich: 'a backbone and feathers', lion: 'a backbone, hair and milk', tilapia: 'a backbone, fins and gills all its life' };
const BEAST = { frog: 'M32 26c-12 0-20 9-20 18h40c0-9-8-18-20-18zM22 30a6 6 0 1 1 8-5M34 25a6 6 0 1 1 8 5M12 44L3 40l4 14h10M52 44l9-4-4 14H47M26 40q6 4 12 0', crocodile: 'M2 42l18-10h22l20 8-20 4H20zM24 32l4-6 4 6 4-6 4 6M22 44v8M40 44v8', ostrich: 'M22 34a12 10 0 1 0 20 0zM40 30q8-4 6-22l8 4M26 44l-4 14M36 44l4 14', lion: 'M20 8l6 4 6-6 6 6 6-4v10l6 6-6 6 2 10-10-2-4 8-4-8-10 2 2-10-6-6 6-6zM26 22h2M36 22h2M28 30q4 4 8 0M32 26v4M44 40q14 0 14 14M24 40v18M38 40v18', tilapia: 'M8 34q18-20 38 0q-20 20-38 0zM46 34l14-12v24zM16 31h1' };
const beast = k => W().svg('svg', { viewBox: '0 0 64 62', width: 64, height: 62, class: 'way-plate', 'aria-hidden': 'true' }, path(BEAST[k], 'area'));
G('classify', 'Use the clues to put each animal in its group.', sortW('Backbone first, then hair, feathers, scales or gills.', ANIMALS, ['Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish'], h => note(h ? h + ': ' + SIGNS[h] : 'Tap an animal to see its clues'), Object.keys(ANIMALS), { options: { items: Object.keys(ANIMALS), groups: ['Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish'], art: beast, peek: h => note(h ? h + ': ' + SIGNS[h] : 'Tap an animal to see its clues') } }),
  'By shared ancestors, is a crocodile closer to a frog or a lizard?', ['A lizard', 'A frog'], 0, 'DNA and fossils show this. Crocodiles are closer still to birds than to lizards.', null);

// ---------- genome, batches 3 and 4: every one drawn ----------
const svg = (t, a, ...k) => W().svg(t, a, ...k), oval = (cx, cy, rx, ry, cls) => svg('ellipse', { cx, cy, rx, ry, class: cls });
const ICON = {
  dog: 'M10 28h28l8-10 8 4v10l-8 2v18h-6V40H22v12h-6V36l-8-8zM52 24h1', tree: 'M28 56V38a16 16 0 1 1 8 0v18zM32 30v8', chair: 'M18 8v48M18 34h26v22M18 22h4', paper: 'M16 6h24l10 10v40H16zM40 6v10h10M24 28h18M24 38h18', stone: 'M8 50l8-20 18-8 20 14 4 14z', 'water drop': 'M32 8c12 18 18 26 18 34a18 16 0 0 1-36 0c0-8 6-16 18-34z', shirt: 'M22 8l-16 10 6 12 8-4v30h24V26l8 4 6-12-16-10q-10 10-20 0z',
  spider: 'M32 24a10 10 0 1 0 1 0M22 28L8 18M22 34H6M24 40L10 52M28 44l-4 12M42 28l14-10M42 34h16M40 40l14 12M36 44l4 12', grasshopper: 'M10 36q18-18 40 0q-20 10-40 0zM50 34l8-8M22 40L14 54M32 40l14-20 8 34M44 30h1', earthworm: 'M6 44q10-22 24-8t28-10M16 34v10M28 32v10M40 36v10M50 28v10', leech: 'M8 40q24-24 48 0q-24 14-48 0zM20 32v14M32 28v18M44 32v14', snail: 'M14 50h40q6-8 0-16M40 48a18 18 0 1 1 1-1M40 40a10 10 0 1 1 1-1M54 34l4-12M50 34l-2-10', octopus: 'M18 30a14 16 0 0 1 28 0v6H18zM20 36q-4 12-14 12M26 36q0 14-8 20M32 36v22M38 36q0 14 8 20M44 36q4 12 14 12M26 26h1M38 26h1',
  frog: 'M32 26c-12 0-20 9-20 18h40c0-9-8-18-20-18zM22 30a6 6 0 1 1 8-5M34 25a6 6 0 1 1 8 5M12 44L3 40l4 14h10M52 44l9-4-4 14H47', zebra: 'M10 30h30l8-18 10 6-6 8-4 2v26M14 30v26M22 34v22M38 32v24M18 30v8M28 30v10M36 30v8', monkey: 'M32 14a10 10 0 1 0 1 0M22 24a4 4 0 1 0 0-8M42 24a4 4 0 1 0 0-8M26 34q-8 10 0 20M38 34q8 10 0 20M38 50q20 6 18-16q-2-8-8-4', welwitschia: 'M28 36h8v8h-8zM28 38Q8 30 4 52M36 38q20-8 24 14M30 44Q18 52 16 58M34 44q12 8 14 14',
  biltong: 'M10 8h44M20 8v8M42 8v8M14 16h12l-2 36h-8zM36 16h12l-2 36h-8z', milk: 'M22 6h20v10l6 10v30H16V26l6-10zM16 34h32', 'salt fish': 'M8 30q18-18 36 0q-18 18-36 0zM44 30l12-10v20zM12 52h1M24 54h1M36 52h1M48 54h1M18 46h1', jam: 'M18 14h28v6l4 6v30H14V26l4-6zM18 14h28M22 36h20v12H22z',
  'maize pap': 'M8 34h48q-4 22-24 22T8 34zM16 34q4-14 16-14t16 14', sorghum: 'M32 58V26M32 26a3 3 0 1 0 0-1M26 18a3 3 0 1 0 1 0M38 18a3 3 0 1 0 1 0M32 10a3 3 0 1 0 1 0M24 30a3 3 0 1 0 1 0M40 30a3 3 0 1 0 1 0M32 44q-14 0-18-10', beans: 'M14 20q14-10 16 4q-2 12-14 8q-8-4-2-12zM36 34q16-8 18 6q-4 14-16 8q-8-6-2-14z', eggs: 'M20 20c8 0 12 16 12 24a12 12 0 0 1-24 0c0-8 4-24 12-24zM46 28c6 0 10 12 10 18a10 10 0 0 1-20 0c0-6 4-18 10-18z', spinach: 'M32 58V30M32 30Q10 28 12 8q22 0 20 22zM32 38q20-2 22-20q-20-2-22 20z', mango: 'M20 16q28-6 34 18q0 24-24 24q-22-2-22-20q0-14 12-22zM34 14q2-8 10-8',
  protea: 'M32 58V34M32 34L14 14l12 8 6-16 6 16 12-8zM32 46q-12 0-16-8', thorntree: 'M32 58V26M32 30L18 18M32 36l16-16M6 18h24M38 16h22M14 12h14M40 10h14', succulent: 'M32 56q-22-4-22-24q14 2 22 14q8-12 22-14q0 20-22 24zM32 46V14q-10 12 0 32', yellowwood: 'M30 58V42h4v16zM32 6L14 30h10L10 44h44L40 30h10z',
  egg: 'M32 26a8 10 0 1 0 1 0M8 46q24-14 48 0q-24 14-48 0z', caterpillar: 'M10 40a7 7 0 1 0 1 0M22 38a8 8 0 1 0 1 0M36 40a8 8 0 1 0 1 0M50 34a8 8 0 1 0 1 0M52 34l4-10M46 34l-2-10', chrysalis: 'M8 8h48M32 8v8M32 16q14 10 10 26l-10 16-10-16q-4-16 10-26zM24 28h16M24 38h16', butterfly: 'M32 16v36M32 26Q12 0 6 18t26 20M32 26q20-26 26-8T32 38M32 38q-22 0-20 14t20-6M32 38q22 0 20 14t-20-6M32 16l-8-10M32 16l8-10',
  grass: 'M10 56q4-24 0-36q10 14 8 36M26 56q0-30 8-46q0 26 2 46M46 56q-2-22 10-34q-4 18-2 34M6 56h52', snake: 'M8 52q14 8 22-4t20-4q10-8-4-14t-2-18q10-6 16 2M56 12l6 2',
  thorn: 'M14 56V30l6 6V20l6 8V14M26 28l20-4-12 10', sensory: 'M6 32h20M26 32l-8-10M26 32l-8 10M26 32h32M58 32l-4-6M58 32l-4 6M40 32a5 5 0 1 0 1 0', relay: 'M22 8h20v48H22zM22 32h6M36 32h6M28 32a4 4 0 1 0 8 0a4 4 0 1 0-8 0', motor: 'M10 26a6 6 0 1 0 1 0M10 26l-6-8M10 38l-6 8M16 32h42M58 32l-4-6M58 32l-4 6', muscle: 'M8 44q6-28 28-26q16 2 22 14q-10 16-26 14q-14 4-24-2zM20 34q14-8 28 0'
};
const ico = k => svg('svg', { viewBox: '0 0 64 62', width: 56, height: 54, class: 'way-plate', 'aria-hidden': 'true' }, path(ICON[k], 'line'));
const put = (k, x, y, s) => svg('g', { transform: 'translate(' + (x - 32 * s) + ' ' + (y - 31 * s) + ') scale(' + s + ')' }, path(ICON[k], 'line'));
// Sort it, with a drawing on every card
const cards = (won, key, groups, items, art) => ({ name: 'sort', won, options: { items, groups, art: art || ico }, reached: s => Object.keys(key).every(k => s.in[k] === key[k]), solve: { in: key } });
// Touch the picture: each job in turn, answered by tapping the drawing
const hunt = (won, label, h, jobs, draw) => ({ name: 'touch', won, options: { start: { done: 0, miss: false }, scene: (s, change) => {
  const job = jobs[s.done], tap = (name, key, ...shapes) => W().hit(svg('g', {}, ...shapes), 'Part: ' + name, key, () => { if (job) change(job[1] === name ? { done: s.done + 1, miss: false } : { miss: true }); });
  return [W().el('p', { class: 'way-show', text: job ? job[0] : 'All found.' }), W().plate(300, h, label, ...draw(tap, jobs.slice(0, s.done).map(j => j[1]))), W().el('p', { role: 'status', text: s.miss ? 'Not that one. Try again.' : s.done + ' of ' + jobs.length })]; } }, reached: s => s.done === jobs.length, solve: { done: jobs.length } });
// Build it: tap the pictures in order into the drawn places
const chain = (won, label, h, places, items, answer, joins) => ({ name: 'build', won, options: { start: { slots: answer.map(() => '') }, scene: (s, change) => {
  const free = s.slots.indexOf('');
  return [W().plate(300, h, label, ...(joins || []).map(d => path(d, 'axis')), ...places.map(([x, y], i) => W().hit(svg('g', {}, rect(x - 32, y - 32, 64, 64, s.slots[i] ? 'area' : 'block off'), s.slots[i] ? put(s.slots[i], x, y, 0.8) : txt(x, y + 6, i + 1), s.slots[i] ? txt(x, y + 46, s.slots[i], 'small') : null), 'Place ' + (i + 1) + ': ' + (s.slots[i] || 'empty'), 's' + i, () => { const slots = s.slots.slice(); slots[i] = ''; change({ slots }); }))),
    W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Pictures to place' }, items.filter(n => !s.slots.includes(n)).map(n => W().el('button', { type: 'button', 'data-k': 'p' + n, onclick: () => { if (free < 0) return; const slots = s.slots.slice(); slots[free] = n; change({ slots }); } }, ico(n), W().el('span', { text: n }))))]; } }, reached: s => s.slots.join() === answer.join(), solve: { slots: answer } });
const g = (id, goal, way, ask, options, answer, why) => G(id, goal, way, ask, options, answer, why, null);

// a cell with two pairs of chromosomes, drawn at each stage of division
const X = (x, y, c) => path('M' + (x - 4) + ' ' + (y - 7) + 'l8 14M' + (x + 4) + ' ' + (y - 7) + 'l-8 14', c), V = (x, y, d, c) => path('M' + (x - 4) + ' ' + (y + 6 * d) + 'l4 ' + -12 * d + 'l4 ' + 12 * d, c);
const STAGE = { prophase: () => [oval(32, 31, 28, 28, 'axis'), X(22, 22, 'line'), X(42, 26, 'ghost'), X(26, 42, 'ghost'), X(42, 44, 'line')], metaphase: () => [oval(32, 31, 28, 28, 'axis'), line(6, 31, 58, 31, 'grid'), X(14, 31, 'line'), X(26, 31, 'line'), X(38, 31, 'ghost'), X(50, 31, 'ghost')], anaphase: () => [oval(32, 31, 28, 28, 'axis'), ...[14, 26, 38, 50].flatMap((x, i) => [V(x, 16, 1, i < 2 ? 'line' : 'ghost'), V(x, 46, -1, i < 2 ? 'line' : 'ghost')])], telophase: () => [oval(17, 31, 15, 24, 'axis'), oval(47, 31, 15, 24, 'axis'), ...[17, 47].flatMap(x => [X(x - 5, 24, 'line'), X(x + 5, 40, 'ghost')])] };
g('mitosis', 'Put the pictures of a dividing cell in order.', cards('The chromosomes show, line up, pull apart, and two cells form. Each gets the same number as the parent.', { prophase: '1st', metaphase: '2nd', anaphase: '3rd', telophase: '4th' }, ['1st', '2nd', '3rd', '4th'], ['anaphase', 'prophase', 'telophase', 'metaphase'], k => svg('svg', { viewBox: '0 0 64 62', width: 72, height: 70, class: 'way-plate', 'aria-hidden': 'true' }, ...STAGE[k]())),
  'A cell has 46 chromosomes. After mitosis each new cell has?', ['46', '23'], 0, 'Every chromosome is copied first, then shared out equally.');

g('tissues', 'Tap the tissue that does each job.', hunt('Xylem carries water, phloem carries sugar, and meristem makes new cells.', 'Three plant tissues under a microscope', 150, [['Which one carries water up?', 'xylem'], ['Which one carries sugar?', 'phloem'], ['Which one makes new cells?', 'meristem']], (tap, got) => [
  tap('xylem', 'x', rect(10, 10, 80, 120, got.includes('xylem') ? 'area' : 'clear'), line(30, 15, 30, 125, 'line'), line(45, 15, 45, 125, 'line'), line(55, 15, 55, 125, 'line'), line(70, 15, 70, 125, 'line'), ...[30, 60, 90].map(y => [line(30, y, 45, y), line(55, y, 70, y)]), txt(50, 147, got.includes('xylem') ? 'xylem' : 'A')),
  tap('phloem', 'p', rect(110, 10, 80, 120, got.includes('phloem') ? 'area' : 'clear'), line(132, 15, 132, 125), line(158, 15, 158, 125), line(172, 15, 172, 125), ...[45, 90].map(y => [line(132, y, 158, y, 'ghost')]), ...[30, 75, 108].map(y => dot(165, y, 4)), txt(150, 147, got.includes('phloem') ? 'phloem' : 'B')),
  tap('meristem', 'm', rect(210, 10, 80, 120, got.includes('meristem') ? 'area' : 'clear'), ...count(20, i => [rect(218 + (i % 4) * 17, 24 + Math.floor(i / 4) * 19, 15, 17, 'block off'), dot(225 + (i % 4) * 17, 32 + Math.floor(i / 4) * 19, 4)]), txt(250, 147, got.includes('meristem') ? 'meristem' : 'C'))]),
  'Why do xylem tubes have strong walls?', ['So they do not collapse', 'To store sugar'], 0, 'Water is pulled up them, and they hold the plant up too.');

g('animals', 'Put each animal with its own kind.', cards('Jointed legs, rings along the body, or a soft body.', { spider: 'Jointed legs', grasshopper: 'Jointed legs', earthworm: 'Body in rings', leech: 'Body in rings', snail: 'Soft body', octopus: 'Soft body' }, ['Jointed legs', 'Body in rings', 'Soft body'], ['snail', 'spider', 'earthworm', 'octopus', 'grasshopper', 'leech']),
  'Does a jellyfish have a backbone?', ['No', 'Yes'], 0, 'Most animals have none.');

g('living', 'Living, once living, or never living?', cards('Once living things came from something alive. A stone never was.', { dog: 'Living', tree: 'Living', chair: 'Once living', paper: 'Once living', stone: 'Never living', 'water drop': 'Never living' }, ['Living', 'Once living', 'Never living'], ['chair', 'dog', 'stone', 'paper', 'tree', 'water drop']),
  'A cotton shirt is?', ['Once living', 'Never living'], 0, 'Cotton grows on a plant.');

g('parts', 'Tap the part of the plant that does each job.', hunt('Roots drink, the stem holds, leaves make food, the flower makes seeds.', 'A plant with roots, a stem, leaves and a flower', 240, [['Which part drinks water?', 'root'], ['Which part holds the plant up?', 'stem'], ['Which part makes food from sunlight?', 'leaf'], ['Which part makes seeds?', 'flower']], tap => [line(20, 180, 280, 180),
  tap('root', 'r', rect(100, 182, 100, 56, 'clear'), path('M150 180v50M150 190l-34 30M150 190l34 30M150 204l-20 30M150 204l20 30', 'line')),
  tap('stem', 's', rect(132, 70, 36, 108, 'clear'), rect(145, 60, 10, 120, 'gas')),
  tap('leaf', 'l', oval(105, 118, 42, 20, 'gas'), oval(195, 138, 42, 20, 'gas'), line(72, 118, 145, 122), line(228, 138, 155, 142)),
  tap('flower', 'f', ...[0, 1, 2, 3, 4].map(i => oval(150 + 24 * Math.cos(i * 1.26), 42 + 24 * Math.sin(i * 1.26), 17, 17, 'block')), dot(150, 42, 13, 'block alt'))]),
  'A seed falls on wet ground. What grows out first?', ['A root', 'A flower'], 0, 'It needs water before anything else.');

g('habitats', 'Take each one home.', cards('Each home gives food, water, shelter and space.', { frog: 'Pond', zebra: 'Grassland', monkey: 'Forest', welwitschia: 'Desert' }, ['Pond', 'Grassland', 'Forest', 'Desert'], ['monkey', 'welwitschia', 'frog', 'zebra']),
  'Why do most frogs live near water?', ['Their eggs and tadpoles need it', 'They cannot walk far'], 0, 'Tadpoles breathe in water.');

g('lifecycle', 'Put the butterfly’s life in a circle.', chain('Egg, caterpillar, chrysalis, butterfly, and round again.', 'A circle of four places', 250, [[150, 40], [244, 116], [150, 188], [56, 116]], ['butterfly', 'egg', 'chrysalis', 'caterpillar'], ['egg', 'caterpillar', 'chrysalis', 'butterfly'], ['M186 40q54 8 58 40', 'M244 166q-12 22-58 24', 'M114 190q-48-4-58-38', 'M56 74q8-32 58-34']),
  'Who lays the butterfly’s eggs?', ['The adult butterfly', 'The caterpillar'], 0, 'Only the adult can.');

g('foodprocess', 'Match each food to the way it was kept.', cards('Drying, cold, salt and sugar all slow germs down.', { biltong: 'Dried', milk: 'Kept cold', 'salt fish': 'Salted', jam: 'Sugared' }, ['Dried', 'Kept cold', 'Salted', 'Sugared'], ['jam', 'biltong', 'milk', 'salt fish']),
  'Which keeps food longest?', ['Freezing it', 'Leaving it warm'], 0, 'Germs hardly grow when frozen.');

g('bones', 'Tap the bone that does each job.', hunt('Skull, ribs, spine and thigh bone each have their job.', 'A skeleton', 290, [['Which bone protects your brain?', 'skull'], ['Which bones protect your heart and lungs?', 'ribs'], ['Which bones hold your back up?', 'spine'], ['Which is the longest bone?', 'thigh bone']], tap => [
  tap('skull', 'sk', oval(150, 34, 30, 30, 'block off'), dot(140, 32, 6), dot(160, 32, 6), line(138, 50, 162, 50)),
  tap('ribs', 'ri', rect(104, 76, 92, 62, 'clear'), ...[84, 98, 112, 126].map(y => path('M142 ' + y + 'q-44 0-36 18M158 ' + y + 'q44 0 36 18', 'line'))),
  tap('spine', 'sp', rect(136, 66, 28, 118, 'clear'), ...count(11, i => rect(143, 70 + i * 10, 14, 8, 'block'))),
  path('M122 188q28 26 56 0M108 80l-30 50-4 40M192 80l30 50 4 40', 'axis'),
  tap('thigh bone', 'th', line(132, 200, 118, 258, 'line'), line(168, 200, 182, 258, 'line'), rect(100, 196, 100, 64, 'clear')), line(118, 258, 116, 286), line(182, 258, 184, 286)]),
  'What moves your bones?', ['Muscles pulling on them', 'The bones move themselves'], 0, 'Muscles pull in pairs.');

g('foodchain', 'Build the food chain. Start where the energy comes in.', chain('Grass, grasshopper, frog, snake: the arrows show where the energy goes.', 'Four places joined by arrows', 120, [[36, 44], [112, 44], [188, 44], [264, 44]], ['frog', 'snake', 'grass', 'grasshopper'], ['grass', 'grasshopper', 'frog', 'snake'], [68, 144, 220].map(x => 'M' + x + ' 44h12l-6-5M' + (x + 12) + ' 44l-6 5')),
  'In a food chain, which way do the arrows point?', ['To the one that eats', 'To the one that is eaten'], 0, 'They show where the energy goes.');

g('healthyfood', 'What is each food mostly for?', cards('A good plate has all three.', { 'maize pap': 'Energy', sorghum: 'Energy', beans: 'Growing', eggs: 'Growing', spinach: 'Staying well', mango: 'Staying well' }, ['Energy', 'Growing', 'Staying well'], ['beans', 'maize pap', 'mango', 'eggs', 'spinach', 'sorghum']),
  'What is a good plate of food?', ['A mix of different foods', 'Only one kind'], 0, 'Different foods do different jobs.');

g('digestion', 'Follow the meal. Tap where it goes, in order.', hunt('Mouth, food pipe, stomach, small intestine, large intestine.', 'The path of food through the body', 270, [['The meal starts here.', 'mouth'], ['It slides down the…', 'food pipe'], ['It is churned in the…', 'stomach'], ['Most food enters the blood in the…', 'small intestine'], ['Water is taken back in the…', 'large intestine']], tap => [
  tap('mouth', 'mo', oval(150, 26, 34, 18, 'block'), line(126, 26, 174, 26, 'ghost')),
  tap('food pipe', 'fp', rect(128, 46, 44, 52, 'clear'), rect(143, 44, 14, 56, 'metal')),
  tap('stomach', 'st', path('M150 100q50-6 46 30t-52 26q-18-4-4-18t10-38z', 'area')),
  tap('large intestine', 'li', path('M92 250V170h116v80', 'line'), path('M100 250V178h100v72', 'axis'), rect(80, 170, 26, 84, 'clear'), rect(194, 170, 26, 84, 'clear')),
  tap('small intestine', 'si', rect(112, 186, 76, 62, 'clear'), path('M144 156v34h-28v14h68v14h-68v14h68v14h-50', 'line'))]),
  'What happens in the small intestine?', ['Food passes into the blood', 'Food is chewed'], 0, 'Its long folded wall has a huge surface.');

g('nerves', 'A finger touches a thorn. Build the path that pulls the hand away.', chain('The message goes to the spinal cord and straight back: a reflex.', 'Five places along a nerve path', 230, [[40, 40], [150, 40], [260, 40], [204, 152], [94, 152]], ['motor', 'thorn', 'muscle', 'relay', 'sensory'], ['thorn', 'sensory', 'relay', 'motor', 'muscle'], ['M74 40h42', 'M184 40h42', 'M262 100v30l-22 14', 'M170 152h-42']),
  'Does the hand move before or after you feel the pain?', ['Before', 'After'], 0, 'The reflex goes through the spinal cord, while the message is still on its way to the brain.');

const sight = lens => [W().plate(300, 150, 'An eye that brings the light together ' + (lens === 'concave' ? 'on the retina' : 'too soon'), oval(200, 75, 68, 58, 'axis'), path('M135 55q-14 20 0 40', 'line'), line(268, 40, 268, 110, 'ghost'), txt(262, 24, 'retina'),
  lens === 'concave' ? path('M88 40h24q-12 35 0 70H88q12-35 0-70z', 'area') : lens === 'convex' ? path('M100 40q26 35 0 70q-26-35 0-70z', 'area') : null,
  ...[-1, 1].map(k => path('M10 ' + (75 + k * 26) + 'H100L135 ' + (75 + k * (lens === 'concave' ? 30 : 22)) + 'L' + (lens === 'concave' ? 268 : lens === 'convex' ? 200 : 222) + ' 75', 'line')))];
g('eyeear', 'This eye is short-sighted. Tap the lens that brings far things into focus.', { name: 'touch', won: 'A concave lens spreads the light a little, so it meets on the retina.', options: { start: { lens: '' }, scene: (s, change) => [...sight(s.lens),
  W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Lenses' }, [['convex', 'M22 6q24 25 0 50q-24-25 0-50z'], ['concave', 'M10 6h24q-12 25 0 50H10q12-25 0-50z']].map(([n, d]) => W().el('button', { type: 'button', 'data-k': n, 'aria-label': n + ' lens', 'aria-pressed': String(s.lens === n), onclick: () => change({ lens: n }) }, svg('svg', { viewBox: '0 0 44 62', width: 44, height: 62, class: 'way-plate', 'aria-hidden': 'true' }, path(d, 'area'))))),
  W().el('p', { role: 'status', text: s.lens === 'convex' ? 'The light now meets even sooner. Still blurry.' : s.lens === 'concave' ? 'It meets on the retina: sharp.' : 'The light meets too soon: blurry.' })] }, reached: s => s.lens === 'concave', solve: { lens: 'concave' } },
  'What does the coloured ring of the eye, the iris, do?', ['Sets how much light gets in', 'Makes the picture sharp'], 0, 'It opens and closes the pupil.');

g('bodysystems', 'Tap the organ that does each job.', hunt('Heart, lungs, stomach and brain each belong to a system.', 'The plain outline of a body with organs', 290, [['Which one pumps blood?', 'heart'], ['Which ones take in oxygen?', 'lungs'], ['Which one churns food?', 'stomach'], ['Which one is in charge?', 'brain']], tap => [
  path('M150 6a30 30 0 1 0 1 0M132 62L90 80L70 180l18 6L108 110v72l8 102h24l10-86 10 86h24l8-102v-72l20 76 18-6-20-100-42-18z', 'axis'),
  tap('brain', 'br', oval(150, 28, 22, 17, 'block'), path('M136 26q7-8 14 0t14 0', 'axis')),
  tap('lungs', 'lu', oval(127, 108, 15, 30, 'metal'), oval(173, 108, 15, 30, 'metal')),
  tap('heart', 'he', path('M150 128c-22-14-16-34 0-22c16-12 22 8 0 22z', 'block alt')),
  tap('stomach', 'so', oval(160, 156, 22, 17, 'gas'))]),
  'Which system carries oxygen round the body?', ['The blood system', 'The food system'], 0, 'Blood picks it up in the lungs.');

g('biomes', 'Which place does each plant come from?', cards('Fynbos, savanna, karoo and forest each have their own weather.', { protea: 'Fynbos', thorntree: 'Savanna', succulent: 'Succulent Karoo', yellowwood: 'Forest' }, ['Fynbos', 'Savanna', 'Succulent Karoo', 'Forest'], ['succulent', 'yellowwood', 'protea', 'thorntree']),
  'Which of these gets most of its rain in winter?', ['Fynbos', 'Savanna'], 0, 'The south-western Cape has wet winters and dry summers.');

// follow-up answers that are facts, not sums. No outside source has been opened for them yet; docs/CHECKS.tsv lists them.
for (const m of Object.values(MISSION.list())) if (!m.proof) { delete m.proof; m.fact = 'source not yet opened'; }
})();
