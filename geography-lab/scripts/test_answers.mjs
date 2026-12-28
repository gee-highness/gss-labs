// Every exam question: marks add up, topics are real, ids differ; every calculated answer is worked out again here from the figures in the question.
// Run: node scripts/test_answers.mjs [--topics]   --topics lists topics with fewer than three questions; --all-topics makes that a failure
import { expand } from '../../scripts/words.mjs';
import { readFileSync, readdirSync } from 'node:fs';
const ui = new URL('../ui/', import.meta.url), win = {};
const read = f => expand(readFileSync(new URL(f, ui), 'utf8'));
const noop = () => ({}), labs = [];
win.window = win; win.GEO = { svg: (tag, a, ...k) => ({ tag, a, k }), h: noop, $: noop, note: noop, field: noop, num: noop, out: noop }; win.GEO_CHECKPOINTS = {}; win.GEO_LABS = labs;
win.geoLab = (id, title, syl, build) => labs.push({ id, title, build });
const files = ['models.js', 'unit.js', ...[...read('index.html').matchAll(/src="(labs-u-[a-z0-9-]+\.js)"/g)].map(m => m[1])];
files.push('exam-long.js', 'exam-labs.js', 'exam-figs-data.js', 'exam-figs.js');
for (const f of readdirSync(ui).filter(f => /^labs-(?!u-).*\.js$/.test(f))) for (const m of read(f).matchAll(/geoLab\('([a-z0-9]+)'/g)) labs.push({ id: m[1], build: noop });
for (const f of files) new Function('window', 'geoLab', 'geoUnit', 'geoExtend', `with (window) { ${read(f)} }`)(win, win.geoLab, (...a) => win.geoUnit(...a), (...a) => win.geoExtend(...a));
new Function('window', read('topics.js'))(win);
const SHORT = { igcse: 'IG', egcse: 'EG' }, count = new Map();
for (const [s, grades] of Object.entries(win.GSS_TOPICS)) for (const [g, rows] of Object.entries(grades)) for (const r of rows) count.set(`${SHORT[s] || 'C' + g} ${r[0]}`, 0);
let bad = 0; const fail = m => { bad++; console.log('FAIL', m); }, ids = new Set();
// independent working: id -> [answer worked out here, the text that must appear in the marking points]
const near = (a, b) => Math.abs(a - b) < 0.005, CALC = (await import('./answer_cases.mjs')).calc;
const exams = win.GEO_UNIT_EXAMS;
// every answer read from a figure is worked out again here from the figure's own numbers, and the climate and age figures match the bundled data
const bundled = JSON.parse(read('climate.json')).places, wb = JSON.parse(read('worldbank.json')).countries, months = 'January February March April May June July August September October November December'.split(' ');
const most = a => a.indexOf(Math.max(...a)), least = a => a.indexOf(Math.min(...a));
for (const e of exams.filter(x => x.fig)) {
  const d = e.data, ms = e.ms.join(' '), has = s => { if (!ms.includes(s)) fail(`${e.id}: the figure gives "${s}", the marking points do not`); };
  if (d.type === 'climate') { const p = bundled.find(x => x.name === d.place); if (String(p.rain) !== String(d.rain) || String(p.temp) !== String(d.temp)) fail(e.id + ': figure differs from climate.json (run make_exam_figs.mjs)');
    if (d.kind === 0) { has(months[most(d.rain)]); has(months[least(d.rain)]); has(Math.max(...d.rain) + ' mm'); } else if (d.kind === 1) { has((Math.max(...d.temp) - Math.min(...d.temp)).toFixed(1) + ' °C'); has(months[most(d.temp)]); } else has([...d.rain].sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b) + ' mm'); }
  else if (d.type === 'age') { if (!Object.values(wb).some(c => c.name === d.place && c.data['2023'].u15 === d.u15 && c.data['2023'].o65 === d.o65)) fail(e.id + ': figure differs from worldbank.json'); has(`About ${Math.round(100 * (d.u15 + d.o65) / d.w)} dependants`); has(d.u15 > d.o65 ? 'The young' : 'The old'); }
  else if (d.type === 'hydro') { has('Peak ' + Math.max(...d.flow) + ' '); has('Lag time ' + (most(d.flow) - d.rainAt) + ' hours'); }
  else if (d.type === 'contour') { has('Interval ' + (d.heights[1] - d.heights[0]) + ' m'); has('A is at ' + d.heights[d.at] + ' m'); const [a, b] = [d.centres[0], d.centres.at(-1)]; has(Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? (b[0] > a[0] ? 'The east side' : 'The west side') : (b[1] > a[1] ? 'The south side' : 'The north side')); }
  else if (d.type === 'synoptic') { const high = d.ps[0] > d.ps[1]; has(high ? 'A high' : 'A low'); has('Interval ' + Math.abs(d.ps[0] - d.ps[1]) + ' hPa'); has(high ? 'anticlockwise' : 'turn clockwise'); }
  else if (d.type === 'shaded') { has('Most crowded: ' + 'PQRSTU'[most(d.v)]); has('Least crowded: ' + 'PQRSTU'[least(d.v)]); has('Difference ' + (Math.max(...d.v) - Math.min(...d.v))); }
  else if (d.type === 'landuse') has('Ring ' + d.ring);
  else if (!['bend', 'coast'].includes(d.type)) fail(e.id + ': no check for this kind of figure');
}
if (exams.filter(x => x.fig).length < 100) fail('only ' + exams.filter(x => x.fig).length + ' questions have a figure');
for (const e of exams) {
  if (ids.has(e.id)) fail('two questions called ' + e.id); ids.add(e.id);
  const sum = e.ms.reduce((a, p) => a + +(p.match(/\((\d)\)\.?$/) || [0, NaN])[1], 0);
  if (sum !== e.marks) fail(`${e.id}: marking points add to ${sum}, not ${e.marks}`);
  for (const t of e.topics) if (count.has(t)) count.set(t, count.get(t) + 1); else fail(`${e.id}: no topic "${t}"`);
  if (/calculate|work out|how (far|long|many|much)/i.test(e.q) && !CALC[e.id] && !e.data) fail(e.id + ' asks for a figure but has no case in answer_cases.mjs');
}
for (const [id, list] of Object.entries(CALC)) { const e = exams.find(x => x.id === id); if (!e) { fail('case for a missing question ' + id); continue; } for (const [got, want, shown] of list) { if (!near(got, want)) fail(`${id}: worked ${got}, expected ${want}`); if (!e.ms.join(' ').includes(shown)) fail(`${id}: marking points do not show "${shown}"`); } }
for (const [id, q] of Object.entries(win.GEO_CHECKPOINTS)) if (q.length !== 2 || q.some(x => new Set(x[1]).size !== 4)) fail('checkpoint ' + id + ' needs 2 questions with 4 different options');
for (const l of win.GEO_UNIT_LESSONS) for (const [t, ok, wrong] of l.quiz) if (wrong.includes(ok) || new Set(wrong).size !== wrong.length) fail(`${l.id}: repeated answer in "${t}"`);
// the labs' own formulas must give the worked cases of docs/BUILD_PLAN.md, and survive extreme figures
const M = win.GEO_MODEL;
for (const [what, got, want, tol = 0.5] of [
  ['magnetic bearing', M.magnetic(60, 18), 78], ['ground km', M.groundKm(4, 50000), 2, 0.001], ['square km', M.groundKm2(4, 50000), 1, 0.001], ['exaggeration', M.exaggeration(1, 100, 50000), 5, 0.001],
  ['time', M.time(12, 30), 14, 0.001], ['solstice day', M.dayLength(-26, -23.44), 13.6, 0.05], ['equinox day', M.dayLength(-26, 0), 12, 0.001], ['polar night', M.dayLength(90, -23.44), 0, 0.001],
  ['buffer', M.bufferKm2(1, 100), 0.2314, 0.001], ['stratified', M.strata([600, 400], 50)[0], 30, 0], ['humidity dew', M.humidityFromDew(25, 15), 54], ['humidity wet', M.humidityFromWet(25, 20, 1013), 63], ['cloud base', M.cloudBase(25, 15), 1250],
  ['strahler equal', M.strahler(2, 2), 3, 0], ['strahler unequal', M.strahler(2, 1), 2, 0], ['density', M.drainageDensity(24, 8), 3, 0.001], ['manning', M.manning(1, 0.001, 0.03), 1.05, 0.01], ['neighbour', M.nearestNeighbour(1, 25, 100), 1, 0.001],
  ['bid rent', M.bidRent(100, 20, 60, 5), 2.67, 0.01], ['yield', M.farm(80, 50, 100, 8, 5000, 12000).yield, 4, 0.001], ['profit', M.farm(80, 50, 100, 8, 5000, 12000).profit, 8000], ['multiplier stays', M.tourism(100, 40, 25).total, 80], ['hydro', M.hydro(10, 50, 85), 4.17, 0.01],
  ['coal', M.coalKg(1, 35, 20), 514], ['co2', M.co2Kg(1, 35), 988], ['herd', M.herd(3) * 100, 66.7, 0.05], ['no herd', M.herd(0.9), 0, 0], ['doubling', M.doubling(2), 35, 0.1], ['quake energy', M.quakeEnergy(7, 5), 1000], ['shaking', M.quakeShaking(7, 5), 100],
  ['slope north', M.slopeSun(30, 20).north, 0.98, 0.01], ['slope south', M.slopeSun(30, 20).south, 0.64, 0.01], ['multiplier', M.multiplier(0.8), 5, 0.001], ['break even', M.breakEven(500, 200, 50), 6, 0.001],
  ['isa 11', M.isa(11), -56.5, 0.05], ['isa 47', M.isa(47), -2.5, 0.05], ['isa 85', M.isa(84.852), -86.2, 0.05], ['sun equator', M.insolation(0), 433], ['sun 60', M.insolation(60), 217, 1], ['coriolis', -M.coriolis(-30, 10) * 1e5, 72.9, 0.1],
  ['soil full', M.soilMonth(100, 500, 0, 150), 150, 0], ['soil empty', M.soilMonth(50, 0, 500, 150), 0, 0], ['dependency', M.dependency(40, 55, 5), 81.8, 0.05], ['hdi', M.hdi(65, 12, 7.5, 8000), 0.644, 0.001], ['gini', M.gini([1, 1, 1, 1, 6]), 0.4, 0.001], ['terms', M.termsOfTrade(110, 125), 88], ['fish gone', M.fishStock(500, 20, 100, 1000, 20), 0, 0]
]) if (!(Math.abs(got - want) <= tol)) fail(`lab formula ${what}: ${got}, the plan says ${want}`);

// every practice paper must reach its full marks from the bank
win.GEO_EXAMS = exams; new Function('window', `with (window) { ${read('papers.js')} }`)(win);
for (const p of win.GEO_PAPERS) { const used = new Set(); for (const [name, target, keys] of p.sections) { const got = win.GEO_MODEL.pickMarks(exams.filter(e => !used.has(e.id) && e.topics.some(t => keys.includes(t))), target, () => 0.5); got.forEach(q => used.add(q.id)); const sum = got.reduce((a, q) => a + q.marks, 0); if (sum !== target) fail(`${p.id} "${name}": ${sum} of ${target} marks`); } }
const asked = new Map(); for (const e of exams) { const k = e.q.toLowerCase().replace(/\W+/g, ' '); if (asked.has(k)) fail(`${e.id} asks the same question as ${asked.get(k)}`); asked.set(k, e.id); }
// the three towns must differ, in the right order, and station figures must add up to the published year
const clim = JSON.parse(read('climate.json')).places, stations = JSON.parse(readFileSync(new URL('../data/stations.json', import.meta.url))).places, sum = a => a.reduce((x, y) => x + y, 0), town = n => clim.find(p => p.name === n);
const [mb, mz, bb] = ['Mbabane', 'Manzini', 'Big Bend'].map(town);
if (!(sum(mb.rain) > sum(mz.rain) && sum(mz.rain) > sum(bb.rain))) fail('rain must be Mbabane > Manzini > Big Bend');
if (!(sum(mb.temp) < sum(mz.temp) && sum(mz.temp) < sum(bb.temp))) fail('temperature must be Mbabane < Manzini < Big Bend');
for (const [i, p] of clim.entries()) for (const q of clim.slice(i + 1)) if (String(p.rain) === String(q.rain)) fail(`${p.name} and ${q.name} have the same rain figures`);
for (const [n, s] of Object.entries(stations)) { const p = town(n); if (p.src !== s.src) fail(n + ': climate.json does not carry the station figures'); if (Math.abs(sum(p.rain) - s.yearRain) > 2) fail(`${n}: ${sum(p.rain)} mm, published ${s.yearRain}`); }
const short = [...count].filter(([, n]) => n < 3);
if (process.argv.includes('--topics')) for (const [t, n] of short) console.log(n, t);
if (process.argv.includes('--all-topics') && short.length) fail(short.length + ' topics have fewer than three questions');
console.log(bad ? bad + ' problem(s)' : `answers OK: ${exams.length} questions, ${Object.keys(CALC).length} with figures, ${count.size - short.length} of ${count.size} topics have three or more`); process.exit(bad ? 1 : 0);
