// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('lines', { goal: 'Pass the line through both stars.', way: { name: 'move', options: { min: -2, max: 8, points: [{ name: 'A', x: 1, y: 2 }, { name: 'B', x: 4, y: 6 }], stars: [[0, 1], [3, 7]] },
  sync: s => ({ x1: s.points[0].x, y1: s.points[0].y, x2: s.points[1].x, y2: s.points[1].y }), reached: s => { const [a, b] = s.points; return (a.x !== b.x || a.y !== b.y) && [[0, 1], [3, 7]].every(([x, y]) => (b.x - a.x) * (y - a.y) === (b.y - a.y) * (x - a.x)); }, solve: { points: [{ name: 'A', x: 0, y: 1 }, { name: 'B', x: 3, y: 7 }] } },
  ask: 'What is the gradient of a flat line?', options: ['0', '1', 'It has none'], answer: 0, why: 'A flat line does not go up: rise is 0, so the gradient is 0.', proof: () => (5 - 5) / (4 - 1) === 0 });
MISSION.add('equations', { goal: 'Get x alone in four moves.', way: { name: 'next', options: { end: 'x = 6, and both sides give 20.', draw: done => { const [l, r] = [['xxx + 2', 'x + 14'], ['xx + 2', '14'], ['xx', '12'], ['x', '6'], ['x', '6']][done]; return W().plate(300, 90, 'A balance: ' + l + ' on one side, ' + r + ' on the other', path('M150 82L138 88H162ZM150 82V40M50 40H250', 'line'), rect(40, 10, 90, 28, 'block off'), rect(170, 10, 90, 28, 'block off'), txt(85, 29, l), txt(215, 29, r)); }, steps: [
  { show: '3x + 2 = x + 14', ask: 'What first?', choices: [{ text: 'Take x from both sides', right: true }, { text: 'Take x from the left only', why: 'The sides stop being equal. Do the same to both.' }, { text: 'Divide by 3', why: 'That is allowed, but x stays on both sides. Get x to one side first.' }] },
  { show: '2x + 2 = 14', ask: 'What next?', choices: [{ text: 'Take 2 from both sides', right: true }, { text: 'Add 2 to both sides', why: 'That gives 2x + 4. We want the 2 to go.' }] },
  { show: '2x = 12', ask: 'What next?', choices: [{ text: 'Divide both sides by 2', right: true }, { text: 'Take 2 from both sides', why: '2x means 2 times x. Undo times with divide.' }] },
  { show: 'x = 6', ask: 'Last move: check it.', choices: [{ text: '3 × 6 + 2 and 6 + 14 are both 20', right: true }, { text: '3 × 6 + 2 is 20, so stop there', why: 'Check both sides.' }] }] },
  reached: s => s.done === 4, solve: { done: 4 } },
  ask: 'You add 1 to one side only. Does x stay the same?', options: ['Yes', 'No'], answer: 1, why: 'The two sides are only equal when you do the same to both.', proof: () => 3 * 7 + 0 === 21 && 7 + 5 === 12 });

// the other labs: the goal is reached by setting the lab's own controls
const M = (id, goal, reached, solve, ask, options, answer, why) => MISSION.add(id, { goal, reached: s => !!reached(s.v, s.text, s.seen), solve, ask, options, answer, why });
const near = (a, b) => Math.abs(a - b) < 1e-9;
// ---------- hands-on. Each `proof` works the follow-up answer out again; the mission check runs it ----------
const W = () => window.WAY;
const G = (id, goal, way, ask, options, answer, why, proof, art) => { MISSION.add(id, { goal, way, won: way.won, ask, options, answer, why, proof, art }); };
const count = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const txt = (x, y, t, cls) => W().word(x, y, typeof t === 'number' && t < 0 ? '−' + -t : t, cls ? { class: cls } : {});
const rect = (x, y, w, h, cls) => W().svg('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), class: cls || 'block' });
const line = (x1, y1, x2, y2, cls) => W().svg('line', { x1, y1, x2, y2, class: cls || 'axis' });
const dot = (x, y, r, cls) => W().svg('circle', { cx: x, cy: y, r: r || 6, class: cls || 'dot' });
const path = (d, cls) => W().svg('path', { d, class: cls || 'line' });
const curve = (fn, x0, x1, X, Y, cls) => path(count(81, i => x0 + (x1 - x0) * i / 80).map((x, i) => (i ? 'L' : 'M') + X(x) + ' ' + Math.max(-200, Math.min(600, Y(fn(x))))).join(''), cls);
const axes = (X, Y, x0, x1, y0, y1, step) => [count(Math.floor((x1 - x0) / step) + 1, i => line(X(x0 + i * step), Y(y0), X(x0 + i * step), Y(y1), 'grid')), count(Math.floor((y1 - y0) / step) + 1, i => line(X(x0), Y(y0 + i * step), X(x1), Y(y0 + i * step), 'grid')), x0 <= 0 && x1 >= 0 ? line(X(0), Y(y0), X(0), Y(y1)) : null, y0 <= 0 && y1 >= 0 ? line(X(x0), Y(0), X(x1), Y(0)) : null];
// drag points on a picture
const move = (won, board, reached, solve, extra) => Object.assign({ name: 'move', won, options: { board }, reached: s => !!reached(s.points), solve: { points: solve } }, extra);
// build with + and − buttons while the picture answers. keys: [[key, label, min, max, start, step]]
const build = (won, keys, draw, reached, solve, extra) => Object.assign({ name: 'build', won, options: { start: Object.fromEntries(keys.map(k => [k[0], k[4]])), scene: (s, change) => [
  W().plate(300, extra && extra.h || 170, keys.map(k => k[1] + ' ' + s[k[0]]).join(', '), draw(s)),
  keys.map(([k, label, lo, hi, , st]) => W().el('div', { class: 'way-parts stepper', role: 'group', 'aria-label': label }, W().el('button', { type: 'button', 'data-k': k + '-', text: '−', 'aria-label': 'less ' + label, onclick: () => change({ [k]: Math.max(lo, +(s[k] - (st || 1)).toFixed(6)) }) }), W().el('span', { text: label + ': ' + s[k] }), W().el('button', { type: 'button', 'data-k': k + '+', text: '+', 'aria-label': 'more ' + label, onclick: () => change({ [k]: Math.min(hi, +(s[k] + (st || 1)).toFixed(6)) }) })))].flat() }, reached: s => !!reached(s), solve }, extra);
const sortW = (won, key, groups, peek, items, extra) => Object.assign({ name: 'sort', won, options: { items: items || Object.keys(key), groups, peek }, reached: s => Object.keys(key).every(k => s.in[k] === key[k]), solve: { in: key } }, extra);
const step = (show, ask, right, ...wrong) => ({ show, ask, choices: [{ text: right, right: true }, ...wrong.map(([text, why]) => ({ text, why }))] });
const next = (won, draw, end, steps, extra) => Object.assign({ name: 'next', won, options: { draw, end, steps }, reached: s => s.done === steps.length, solve: { done: steps.length } }, extra);
const note = words => W().plate(300, 64, words, txt(150, 38, words));

// ---------- batch 1: numbers ----------
const words8 = k => (typeof WORDS === 'undefined' ? '' : WORDS[k]); // the checking scripts read this file without the words
// the lab below shows the same case as the picture, from the start
const following = (sync, way) => Object.assign(way, { sync, start: sync(way.options.board ? { points: way.options.board.points } : way.options.start || {}) });
const DIGITS = [2, 7, 4, 9, 5], digits = p => p.map((q, i) => [q.x, DIGITS[i]]).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('');
G('places', 'Drag the digit cards into the largest possible number.', following(s => (new Set(s.points.map(q => q.x)).size === 5 ? { n: digits(s.points) } : {}), move('Largest digit first: each place to the left is worth ten times more.',
  { xr: [0.5, 5.5], yr: [0, 2], h: 130, label: 'Five digit cards in five places', swap: true, points: DIGITS.map((d, i) => ({ name: 'card ' + d, x: i + 1, y: 0.4, fixY: true })),
    draw: (p, X) => [count(5, i => [rect(X(i + 1) - 26, 22, 52, 82, 'block off'), txt(X(i + 1), 118, ['10 000', '1 000', '100', '10', '1'][i])]), p.map((q, i) => [rect(X(q.x) - 22, 30 + i * 2, 44, 62), txt(X(q.x), 56 + i * 2, String(DIGITS[i]), 'on-dark big')])],
    say: p => new Set(p.map(q => q.x)).size < 5 ? 'Two cards share a place. Give each its own.' : 'Your number: ' + p.map((q, i) => [q.x, DIGITS[i]]).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('') },
  p => p.map((q, i) => [q.x, DIGITS[i]]).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('') === '97542' && new Set(p.map(q => q.x)).size === 5, DIGITS.map(d => ({ name: 'card ' + d, x: [...DIGITS].sort((a, b) => b - a).indexOf(d) + 1, y: 0.4 })))),
  'What does 4 567 round to, to the nearest 100?', ['4 500', '4 600'], 1, '67 is more than half of 100, so round up.', () => Math.round(4567 / 100) * 100 === 4600,
  '<rect x="50" y="30" width="40" height="55"/><rect x="100" y="30" width="40" height="55"/><rect x="150" y="30" width="40" height="55"/><rect x="200" y="30" width="40" height="55"/>');

const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
G('operations', 'Hit 72 using two number tiles and one sign.', { name: 'build', won: '8 × 9 = 72. Other pairs may work too: any sum that makes 72 counts.', sync: s => (s.a && s.o && s.b ? { a: s.a, op: s.o, b: s.b } : {}), options: { start: { a: 0, o: '', b: 0 }, scene: (s, change) => {
  const v = s.a && s.o && s.b ? OPS[s.o](s.a, s.b) : null, tiles = (k, list) => W().el('div', { class: 'way-parts', role: 'group', 'aria-label': k === 'o' ? 'sign' : k === 'a' ? 'first number' : 'second number' }, list.map(x => W().el('button', { type: 'button', 'data-k': k + x, 'aria-pressed': String(s[k] === x), text: String(x), onclick: () => change({ [k]: x }) })));
  return [W().plate(300, 70, 'Your sum', txt(150, 44, (s.a || '?') + ' ' + (s.o || '?') + ' ' + (s.b || '?') + ' = ' + (v == null ? '?' : +v.toFixed(2)))), tiles('a', [6, 8, 12, 24, 36, 100]), tiles('o', Object.keys(OPS)), tiles('b', [2, 3, 6, 9, 28, 30])];
} }, reached: s => !!(s.a && s.o && s.b) && OPS[s.o](s.a, s.b) === 72, solve: { a: 8, o: '×', b: 9 } },
  'Without working it out: is 49 × 21 nearer 1 000 or 10 000?', ['1 000', '10 000'], 0, '50 × 20 = 1 000.', () => Math.abs(49 * 21 - 1000) < Math.abs(49 * 21 - 10000),
  '<rect x="60" y="30" width="55" height="55" rx="8" fill="none"/><path d="M140 57h30M155 42v30" fill="none"/><rect x="195" y="30" width="55" height="55" rx="8" fill="none"/>');

const factorsOf = n => count(n, i => i + 1).filter(d => n % d === 0);
G('factors', 'Find a number with exactly three factors.', following(s => ({ a: s.n }), build('A square of a prime has exactly three factors: 1, the prime, and itself.', [['n', 'number', 2, 60, 12]],
  s => { const f = factorsOf(s.n); return [txt(150, 22, 'Factors of ' + s.n + ': ' + f.join(', ')), count(s.n, i => rect(20 + (i % 15) * 18, 40 + Math.floor(i / 15) * 18, 15, 15, f.includes(i + 1) ? 'block alt' : 'block')), txt(150, 150, f.length + ' factors')]; }, s => factorsOf(s.n).length === 3, { n: 9 })),
  'Can a highest common factor be bigger than the smaller number?', ['No', 'Yes'], 0, 'A factor of a number is never bigger than it.', () => factorsOf(12).every(d => d <= 12),
  '<circle cx="110" cy="60" r="7"/><circle cx="135" cy="60" r="7"/><circle cx="160" cy="60" r="7"/><circle cx="185" cy="60" r="7"/><circle cx="210" cy="60" r="7"/>');

const SETS = { '7': 'Natural', '0': 'Whole', '−3': 'Integer', '1/2': 'Rational', '√2': 'Irrational' };
G('realnums', 'Put each number in the smallest set it fits.', sortW('Natural counts, whole adds 0, integers add negatives, rationals add fractions.', SETS, ['Natural', 'Whole', 'Integer', 'Rational', 'Irrational'], h => note(h ? 'Where does ' + h + ' belong?' : 'Tap a number, then its set'), ['√2', '−3', '7', '1/2', '0'], { sync: s => ({ '√2': { n: 2, form: 'the square root of n' }, '−3': { n: -3, form: 'n itself' }, '7': { n: 7, form: 'n itself' }, '0': { n: 0, form: 'n itself' } }[s.held] || {}) }),
  'Is the square root of 16 rational?', ['Yes', 'No'], 0, 'It is 4, a whole number.', () => Number.isInteger(Math.sqrt(16)),
  '<circle cx="160" cy="60" r="55" fill="none"/><circle cx="150" cy="65" r="35" fill="none"/><circle cx="140" cy="70" r="16"/>');

const numline = (lo, hi, tick, fmt) => (p, X) => [line(X(lo), 70, X(hi), 70), count(Math.round((hi - lo) / tick) + 1, i => { const v = +(lo + i * tick).toFixed(2); return [line(X(v), 64, X(v), 76), txt(X(v), 96, fmt ? fmt(v) : String(v).replace('-', '−'))]; })];
G('integers', 'Start at −3. Land on the number that is 4 less than 9.', following(s => ({ a: -3, op: '+', b: s.points[0].x + 3 }), move('4 less than 9 is 5, and from −3 that is a jump of 8.', { xr: [-6, 6], yr: [0, 2], h: 120, label: 'Number line', points: [{ name: 'the jumper', x: -3, y: 1, fixY: true }],
  draw: (p, X, Y) => [numline(-6, 6, 2)(p, X), path('M' + X(-3) + ' ' + Y(1) + 'Q' + (X(-3) + X(p[0].x)) / 2 + ' 0 ' + X(p[0].x) + ' ' + Y(1), 'ghost')], say: p => 'Jump: ' + (p[0].x + 3 >= 0 ? '+' : '−') + Math.abs(p[0].x + 3) + ', landing on ' + p[0].x }, p => p[0].x === 5, [{ name: 'the jumper', x: 5, y: 1 }])),
  'Taking away a negative number: which way do you move?', ['Right', 'Left'], 0, '−3 − (−5) = 2, which is to the right of −3.', () => -3 - -5 > -3 && 9 - 4 === 5 && 5 - -3 === 8,
  '<path d="M30 80h260M60 72v16M110 72v16M160 72v16M210 72v16M260 72v16" fill="none"/><path d="M110 70q55-60 110 0" fill="none"/><circle cx="220" cy="70" r="8"/>');

const bar = (y, n, d, cls) => count(d, i => rect(20 + i * 260 / d, y, 260 / d - 2, 30, i < n ? cls : 'block off'));
G('fractions', 'Make two fractions that fill one whole.', following(s => ({ a: s.a, b: s.b, c: s.c, d: s.d }), build('The two shaded parts fill the bar exactly, so they add to 1.', [['a', 'top of first', 0, 8, 1], ['b', 'bottom of first', 1, 8, 4], ['c', 'top of second', 0, 8, 1], ['d', 'bottom of second', 1, 8, 2]],
  s => [txt(150, 18, s.a + '/' + s.b), bar(26, s.a, s.b, 'block'), txt(150, 78, s.c + '/' + s.d), bar(86, s.c, s.d, 'block alt'), txt(150, 150, s.a * s.d + s.c * s.b === s.b * s.d ? 'Together: exactly 1' : 'Together: ' + (s.a / s.b + s.c / s.d).toFixed(2))], s => s.a > 0 && s.c > 0 && s.a * s.d + s.c * s.b === s.b * s.d, { a: 1, b: 4, c: 3, d: 4 })),
  'Which is bigger: two thirds or three quarters?', ['Two thirds', 'Three quarters'], 1, '8 twelfths against 9 twelfths.', () => 3 / 4 > 2 / 3,
  '<rect x="30" y="40" width="65" height="40"/><rect x="97" y="40" width="65" height="40"/><rect x="164" y="40" width="65" height="40"/><rect x="231" y="40" width="65" height="40" fill="none"/>');

G('fracops', 'Add two fractions to make exactly one half.', following(s => ({ a: s.a, b: 4, op: '+', c: s.c, d: 8 }), build('The two parts together reach the half mark.', [['a', 'quarters', 0, 4, 0], ['c', 'eighths', 0, 8, 0]],
  s => [txt(150, 18, s.a + '/4 + ' + s.c + '/8'), bar(30, s.a, 4, 'block'), bar(70, s.c, 8, 'block alt'), line(150, 24, 150, 108, 'ghost'), txt(150, 130, 'half mark'), txt(150, 156, 'Sum: ' + (s.a * 2 + s.c) + '/8')], s => s.a > 0 && s.c > 0 && s.a * 2 + s.c === 4, { a: 1, c: 2 })),
  'Divide 3 by one half. Is the answer bigger or smaller than 3?', ['Bigger', 'Smaller'], 0, 'There are 6 halves in 3.', () => 3 / 0.5 > 3,
  '<rect x="60" y="40" width="50" height="40"/><rect x="112" y="40" width="50" height="40"/><rect x="164" y="40" width="50" height="40" fill="none"/><rect x="216" y="40" width="50" height="40" fill="none"/>');

// the line from 0.44 to 0.47 is the small piece of 0 to 1 that the two sloping lines open up
G('decimals', 'Find a number between 0.45 and 0.46.', following(s => ({ a: s.points[0].x, b: 0.46 }), move('0.455 is one: 0.450 < 0.455 < 0.460. There is always room for more decimals.', { xr: [0.44, 0.47], yr: [0, 2], h: 130, label: 'A magnified number line from 0.44 to 0.47', points: [{ name: 'the marker', x: 0.442, y: 1, step: 0.001, fixY: true }],
  draw: (p, X) => [line(22, 12, 298, 12), txt(22, 9, '0'), txt(298, 9, '1'), line(147, 12, X(0.44), 66, 'ghost'), line(155, 12, X(0.47), 66, 'ghost'), numline(0.44, 0.47, 0.01)(p, X)], say: p => 'Marker at ' + p[0].x }, p => p[0].x > 0.45 && p[0].x < 0.46, [{ name: 'the marker', x: 0.455, y: 1 }])),
  'Which is bigger: 0.45 or 0.5?', ['0.45', '0.5'], 1, '0.5 is 0.50, and 50 hundredths is more than 45.', () => 0.5 > 0.45 && 0.45 < 0.455 && 0.455 < 0.46,
  '<path d="M30 70h260M60 62v16M160 62v16M260 62v16" fill="none"/><circle cx="185" cy="55" r="9"/>');

// ---------- batch 2: money, powers and bounds ----------
// lessons played with the lab's own sliders: the goal is a result to work out, and a picture follows
const T = (id, goal, won, reached, solve, pic, ask, options, answer, why, proof) => MISSION.add(id, { goal, won, reached: s => !!reached(s.v, s.text), solve, pic: s => pic(s.v), ask, options, answer, why, proof });
const hbar = (i, label, value, max, cls) => [txt(150, 20 + i * 46, label + ': ' + +(+value).toFixed(2)), rect(20, 26 + i * 46, Math.max(2, Math.min(260, value / max * 260)), 18, cls)];
const changed = v => v.how.startsWith('increase') ? v.a * (1 + v.p / 100) : v.how.startsWith('decrease') ? v.a * (1 - v.p / 100) : v.how.startsWith('find the percentage') ? v.a * v.p / 100 : null;
T('percent', 'Turn 150 into 180 with one percentage change.', 'Adding 20% of 150 is adding 30, which gives 180.', v => v.a === 150 && changed(v) !== null && near(changed(v), 180), { how: 'increase by the percentage', p: 20 },
  v => W().plate(300, 100, 'Before and after', hbar(0, 'start', v.a, 300, 'block'), hbar(1, 'after', changed(v) || 0, 300, 'block alt')),
  'A price goes up 20%, then down 20%. Is it back where it began?', ['Yes', 'No'], 1, 'The 20% taken off is from the bigger price, so it ends lower.', () => 100 * 1.2 * 0.8 < 100);
T('money', 'Set a selling price that makes exactly 40% profit.', 'Profit ÷ cost = 0.4: 40 out of every 100 spent.', v => v.c > 0 && near((v.s - v.c) / v.c, 0.4), { c: 200, s: 280 },
  v => W().plate(300, 100, 'Cost and selling price', hbar(0, 'cost', v.c, 400, 'block'), hbar(1, 'selling price', v.s, 400, 'block alt')),
  'Cost 200, sold at 250. What is the profit as a percentage of cost?', ['25%', '20%'], 0, '50 ÷ 200 = 25%.', () => (250 - 200) / 200 === 0.25);
const grown = (v, n) => v.how === 'compound growth' ? v.P * Math.pow(1 + v.r / 100 / +v.m, n * +v.m) : v.P * (1 + v.r / 100 * n);
T('growth', 'At 7% compound interest, find the first year the money has doubled.', 'After 11 years it has passed double; after 10 it had not.', v => v.how === 'compound growth' && v.r === 7 && v.m === '1' && v.n === 11, { r: 7, n: 11 },
  v => W().plate(300, 92, 'Money over the years', line(20, 88, 290, 88), line(20, 48, 290, 48, 'ghost'), txt(260, 42, 'double'), count(Math.min(30, v.n) + 1, i => rect(22 + i * 8.6, 88 - Math.min(84, grown(v, i) / v.P * 20), 6, Math.min(84, grown(v, i) / v.P * 20)))),
  'After 30 years at 10%, which is more: simple or compound?', ['Simple', 'Compound'], 1, 'Compound interest also earns on the interest.', () => Math.pow(1.1, 30) > 1 + 30 * 0.1);
const pay = (L, r, n) => L * (r / 1200) / (1 - Math.pow(1 + r / 1200, -n));
T('annuity', 'Borrow 100 000 at 12%: find the fewest months with payments under 10 000.', '11 months needs about 9 645 a month; 10 months would need over 10 000.', v => v.loan === 100000 && v.r === 12 && v.n === 11, { n: 11 },
  v => W().plate(300, 100, 'Monthly payment against the limit', hbar(0, 'payment', pay(v.loan, v.r, v.n), 20000, pay(v.loan, v.r, v.n) <= 10000 ? 'block' : 'block alt'), line(150, 26, 150, 80, 'ghost'), txt(150, 94, 'limit 10 000')),
  'Over more months, is the total paid back more or less?', ['More', 'Less'], 0, 'Interest has longer to build up.', () => pay(100000, 12, 24) * 24 > pay(100000, 12, 12) * 12);
T('bounds', 'Sides are measured to the nearest 1. Pick two so the true area might be over 100, or under 60.', '40 by 2 could be as big as 101 or as small as 59: long thin shapes are touchy.', v => v.u === '1' && (v.a + 0.5) * (v.b + 0.5) >= 100 && (v.a - 0.5) * (v.b - 0.5) < 60, { a: 40, b: 2 },
  v => W().plate(300, 100, 'Smallest and largest area', hbar(0, 'smallest area', (v.a - v.u / 2) * (v.b - v.u / 2), 150, 'block'), hbar(1, 'largest area', (v.a + +v.u / 2) * (v.b + +v.u / 2), 150, 'block alt')),
  'A length is 7 to the nearest 1. What is the smallest it can be?', ['6.5', '6.9'], 0, 'Anything from 6.5 up to 7.5 rounds to 7.', () => Math.round(6.5) === 7 && Math.round(6.4999) === 6);

const SHARE = 'Share 40 counters so that Ana gets 15.';
G('ratio', SHARE, build('3 : 5 means 8 equal parts of 5 counters: 15 and 25.', [['a', 'parts for Ana', 1, 9, 1], ['b', 'parts for Ben', 1, 9, 1]],
  s => { const A = 40 * s.a / (s.a + s.b); return [count(40, i => dot(28 + (i % 10) * 27, 26 + Math.floor(i / 10) * 24, 9, i < A ? 'dot' : 'block alt')), txt(150, 136, 'Ana ' + +A.toFixed(1) + ', Ben ' + +(40 - A).toFixed(1)), txt(150, 158, 'ratio ' + s.a + ' : ' + s.b)]; }, s => near(40 * s.a / (s.a + s.b), 15), { a: 3, b: 5 }),
  'The total doubles and the ratio stays. What happens to each share?', ['It doubles', 'It stays the same'], 0, 'Each part is twice as big.', () => 80 * 3 / 8 === 2 * 15,
  '<circle cx="80" cy="60" r="14"/><circle cx="115" cy="60" r="14"/><circle cx="150" cy="60" r="14"/><circle cx="185" cy="60" r="14" fill="none"/><circle cx="220" cy="60" r="14" fill="none"/>');

G('powers', 'Write 64 as a power in three different ways.', { name: 'build', won: '2⁶, 4³ and 8² are all 64. (64¹ counts too.)', options: { start: { b: 2, e: 1, got: [] }, scene: (s, change) => {
  const v = Math.pow(s.b, s.e), name = s.b + '^' + s.e, row = (k, label, list) => W().el('div', { class: 'way-parts', role: 'group', 'aria-label': label }, W().el('span', { text: label }), list.map(x => W().el('button', { type: 'button', 'data-k': k + x, 'aria-pressed': String(s[k] === x), text: String(x), onclick: () => change({ [k]: x }) })));
  return [W().plate(300, 90, s.b + ' to the power ' + s.e + ' is ' + v, txt(130, 56, String(s.b), 'huge'), txt(160, 36, String(s.e), 'big'), txt(225, 56, '= ' + v, 'big')), row('b', 'base', [2, 4, 8, 16, 64]), row('e', 'power', [1, 2, 3, 4, 5, 6]),
    W().el('button', { type: 'button', class: 'primary', 'data-k': 'keep', text: 'Keep it', onclick: () => { if (v === 64 && !s.got.includes(name)) change({ got: s.got.concat(name) }); else change({ say: v === 64 ? 'You have that one already.' : 'That makes ' + v + ', not 64.' }); } }),
    W().el('p', { role: 'status', text: 'Kept: ' + (s.got.join(', ') || 'none') + '. ' + (s.say || '') })];
} }, reached: s => s.got.length >= 3, solve: { got: ['2^6', '4^3', '8^2'] } },
  'What is any number (not 0) to the power 0?', ['1', '0'], 0, '2³ ÷ 2³ is 2⁰, and it is also 1.', () => [2, 7, 100].every(x => Math.pow(x, 0) === 1),
  '<rect x="110" y="30" width="60" height="60"/><rect x="190" y="30" width="25" height="25"/>');

const squares = d => { const n = d > 1 ? 5 : 10; return W().plate(300, 130, d > 1 ? 'A square of area 50 is 25 small squares of area 2' : 'A square of area 50', d < 1 ? [rect(100, 10, 100, 100, 'block off'), txt(150, 65, 'area 50')] : count(d > 1 ? 25 : 2, i => d > 1 ? rect(100 + (i % 5) * 20, 10 + Math.floor(i / 5) * 20, 19, 19) : rect(100 + i * 50, 10, 48, 100, i ? 'block alt' : 'block')), txt(150, 126, d > 2 ? 'side 5 × √2' : 'side √50')); };
G('surds', 'Simplify √50, one move at a time.', next('√50 = √25 × √2 = 5√2.', squares, '√50 = 5√2.', [
  step('√50', 'Which split helps?', '√(25 × 2)', ['√(10 × 5)', 'Neither 10 nor 5 is a square number.'], ['√(40 + 10)', 'A root does not split over adding.']),
  step('√(25 × 2)', 'Split the root.', '√25 × √2', ['√25 + √2', 'Roots split over multiplying, not adding.']),
  step('√25 × √2', 'Finish it.', '5√2', ['25√2', 'Take the root of 25.'])]),
  'Which square number is hidden in 72, the biggest one?', ['36', '9'], 0, '72 = 36 × 2, so √72 = 6√2.', () => Math.max(...[4, 9, 16, 25, 36, 49, 64].filter(q => 72 % q === 0)) === 36,
  '<rect x="60" y="20" width="90" height="90" fill="none"/><path d="M90 20v90M120 20v90M60 50h90M60 80h90" fill="none"/>');

// ---------- batch 3: sets, patterns and algebra ----------
const NUMS = { 2: 'Only even', 3: 'Only in 3s', 6: 'Both', 7: 'Neither', 9: 'Only in 3s', 10: 'Only even', 12: 'Both' };
const venn = h => W().plate(300, 120, 'Two circles: even numbers, and numbers in the 3 times table', W().svg('circle', { cx: 120, cy: 62, r: 52, class: 'ghost' }), W().svg('circle', { cx: 180, cy: 62, r: 52, class: 'ghost' }), txt(80, 16, 'even'), txt(225, 16, 'in 3s'), txt(150, 70, h || ''));
G('sets', 'Drop each number in the right part of the two circles.', sortW('6 and 12 sit in the overlap: they are even and in the 3 times table.', NUMS, ['Only even', 'Only in 3s', 'Both', 'Neither'], venn),
  'With 30 learners, 25 are in at least one of the two sets. How many in neither?', ['5', '25'], 0, '30 − 25 = 5.', () => 30 - 25 === 5,
  '<circle cx="130" cy="60" r="48" fill="none"/><circle cx="190" cy="60" r="48" fill="none"/><circle cx="160" cy="55" r="7"/><circle cx="160" cy="78" r="7"/>');

G('patterns', 'Build a rule whose sixth term is 31.', build('Start plus five steps makes 31. Many rules can do it.', [['a', 'start', 0, 20, 3], ['d', 'step', 0, 10, 4]],
  s => [count(6, i => { const v = s.a + i * s.d; return [rect(20 + i * 46, 130 - Math.min(110, v * 3), 36, Math.min(110, v * 3), i === 5 ? 'block alt' : 'block'), txt(38 + i * 46, 150, String(v))]; }), line(16, 37, 290, 37, 'ghost'), txt(30, 30, '31')], s => s.a + 5 * s.d === 31, { a: 6, d: 5 }),
  'In 3, 7, 11, 15, what is the tenth number?', ['39', '43'], 0, '3 and nine steps of 4.', () => 3 + 9 * 4 === 39,
  '<rect x="60" y="80" width="30" height="25"/><rect x="110" y="65" width="30" height="40"/><rect x="160" y="50" width="30" height="55"/><rect x="210" y="35" width="30" height="70"/>');

const squareDots = [1, 2, 3, 4].map(n => ({ name: 'dot ' + n, x: n, y: 1, fixY: false }));
G('sequences', 'Drag the dots to match the rule n².', move('1, 4, 9, 16: the gaps grow by 2 each time.', { xr: [0, 5], yr: [0, 18], h: 210, label: 'Terms of a sequence', points: squareDots,
  draw: (p, X, Y) => [axes(X, Y, 0, 5, 0, 18, 1), p.map(q => txt(X(q.x) + 16, Y(q.y) - 8, String(q.y))), txt(230, 24, 'rule: n²')], say: p => 'Your terms: ' + p.map(q => q.y).join(', ') },
  p => p.every((q, i) => q.x === i + 1 && q.y === (i + 1) * (i + 1)), squareDots.map(q => ({ name: q.name, x: q.x, y: q.x * q.x }))),
  'In 1, 4, 9, 16, do the second differences stay the same?', ['Yes', 'No'], 0, 'The gaps are 3, 5, 7: each grows by 2.', () => (9 - 4) - (4 - 1) === (16 - 9) - (9 - 4),
  '<circle cx="60" cy="100" r="6"/><circle cx="110" cy="88" r="6"/><circle cx="160" cy="65" r="6"/><circle cx="210" cy="30" r="6"/>');

T('series', 'Make a series that creeps up to 20 but never passes it.', 'With a ratio below 1 the terms shrink, so the sum closes in on a ÷ (1 − r).', v => v.kind === 'geometric' && v.d > 0 && v.d < 1 && near(v.a / (1 - v.d), 20), { a: 10, d: 0.5 },
  v => { let sum = 0; const sums = count(10, i => (sum += v.a * Math.pow(v.d, i))); return W().plate(300, 90, 'Running totals', line(16, 26, 290, 26, 'ghost'), txt(276, 20, '20'), sums.map((x, i) => rect(20 + i * 27, 84 - Math.max(0, Math.min(80, x * 2.9)), 20, Math.max(0, Math.min(80, x * 2.9))))); },
  'If the ratio is bigger than 1, can the series stop growing?', ['No', 'Yes'], 0, 'Each term is bigger than the one before.', () => Math.pow(1.5, 20) > Math.pow(1.5, 19));

const tiles = d => W().plate(300, 130, 'Area model of (x + 3)(x − 5)', rect(60, 20, 90, 60, d > 0 ? 'block' : 'block off'), rect(150, 20, 70, 60, d > 1 ? 'block alt' : 'block off'), rect(60, 80, 90, 36, d > 2 ? 'block alt' : 'block off'), rect(150, 80, 70, 36, d > 3 ? 'block' : 'block off'),
  txt(105, 14, 'x'), txt(185, 14, '−5'), txt(42, 56, 'x'), txt(42, 102, '+3'), d > 0 ? txt(105, 56, 'x²', 'on-dark') : null, d > 1 ? txt(185, 56, '−5x') : null, d > 2 ? txt(105, 103, '3x') : null, d > 3 ? txt(185, 103, '−15', 'on-dark') : null);
G('expressions', 'Multiply out (x + 3)(x − 5), one tile at a time.', next('x² − 5x + 3x − 15 = x² − 2x − 15.', tiles, '(x + 3)(x − 5) = x² − 2x − 15', [
  step('First tile: x × x', 'What goes in it?', 'x²', ['2x', 'x times x is x squared.']), step('Next: x × (−5)', 'What goes in it?', '−5x', ['x − 5', 'These are multiplied.'], ['5x', 'A plus times a minus is a minus.']),
  step('Next: 3 × x', 'What goes in it?', '3x', ['x + 3', 'These are multiplied.']), step('Last: 3 × (−5)', 'What goes in it?', '−15', ['−2', 'Multiply, do not add.'], ['15', 'A plus times a minus is a minus.'])]),
  'In (x − 2)(x − 7), what sign has the last term?', ['Plus', 'Minus'], 0, 'A minus times a minus is a plus.', () => -2 * -7 > 0,
  '<rect x="80" y="20" width="90" height="60"/><rect x="172" y="20" width="60" height="60" fill="none"/><rect x="80" y="82" width="90" height="30" fill="none"/>');

const rectFactors = d => W().plate(300, 100, 'x² + 5x + 6 as a rectangle', d > 1 ? [rect(70, 8, 80, 56), rect(150, 8, 45, 56, 'block alt'), rect(70, 64, 80, 30, 'block alt'), rect(150, 64, 45, 30), txt(230, 40, 'x + 2'), txt(230, 82, 'x + 3')] : txt(150, 55, 'two numbers: add to 5, multiply to 6'));
G('factorising', 'Find the two numbers that factorise x² + 5x + 6.', next('2 + 3 = 5 and 2 × 3 = 6, so (x + 2)(x + 3).', rectFactors, 'x² + 5x + 6 = (x + 2)(x + 3)', [
  step('x² + 5x + 6', 'Two numbers must multiply to what?', '6', ['5', 'The last number is the product.']), step('They multiply to 6 and add to 5.', 'Which pair?', '2 and 3', ['1 and 6', '1 + 6 is 7.'], ['1 and 4', '1 × 4 is 4.']),
  step('2 and 3', 'Write the brackets.', '(x + 2)(x + 3)', ['(x + 5)(x + 6)', 'Use the pair you found.'])]),
  'Which pair multiplies to 12 and adds to 7?', ['3 and 4', '2 and 6'], 0, '3 × 4 = 12 and 3 + 4 = 7.', () => 3 * 4 === 12 && 3 + 4 === 7,
  '<rect x="90" y="20" width="80" height="60"/><rect x="172" y="20" width="45" height="60" fill="none"/><rect x="90" y="82" width="80" height="30" fill="none"/>');

G('quadratics', 'Drag the curve until it touches the x-axis exactly once.', following(s => ({ a: 1, b: -2 * s.points[0].x, c: s.points[0].x ** 2 + s.points[0].y }), move('The lowest point sits on the axis, so both roots are the same: one root.', { xr: [-5, 5], yr: [-6, 8], h: 210, label: 'A parabola', points: [{ name: 'turning point', x: 1, y: -4 }],
  draw: (p, X, Y) => [axes(X, Y, -5, 5, -6, 8, 1), curve(x => (x - p[0].x) * (x - p[0].x) + p[0].y, -5, 5, X, Y)], say: p => p[0].y < 0 ? 'It crosses the axis twice.' : p[0].y > 0 ? 'It never reaches the axis.' : 'It touches once, at x = ' + p[0].x },
  p => p[0].y === 0, [{ name: 'turning point', x: 1, y: 0 }])),
  'A parabola opening upwards floats above the axis. How many real roots?', ['None', 'Two'], 0, 'It never meets the axis.', () => [-5, -1, 0, 2, 5].every(x => x * x + 1 > 0),
  '<path d="M20 90h280M90 20q70 140 140 0" fill="none"/>');

// ---------- batch 4: lines, curves and matrices ----------
const balance = d => W().plate(300, 90, 'Two equations', txt(150, 28, d ? '2x = 8' : 'x + y = 7'), txt(150, 58, d > 1 ? 'x = 4, y = 3' : d ? 'the y terms have gone' : 'x − y = 1'));
G('simultaneous', 'Make one letter disappear, then find both.', next('Adding the equations removed y. Then x = 4 and y = 3.', balance, 'x = 4 and y = 3', [
  step('x + y = 7 and x − y = 1', 'How do you lose y?', 'Add the two equations', ['Subtract them', 'Then x disappears, not y.'], ['Multiply them', 'That makes it harder.']),
  step('2x = 8', 'So x is?', '4', ['16', 'Divide both sides by 2.']), step('x = 4 and x + y = 7', 'So y is?', '3', ['11', '4 + y = 7.'])]),
  'Two lines are parallel and apart. How many solutions?', ['None', 'One'], 0, 'They never meet.', () => [0, 1, 5, -3].every(x => x + 1 !== x + 4),
  '<path d="M40 100L280 20M40 20L280 100" fill="none"/><circle cx="160" cy="60" r="8"/>');

const region = [{ name: 'the point', x: 1, y: 1 }];
G('inequalities', 'Move to the best point: make 3x + 2y as big as you can.', move('The best point is a corner of the region: (6 ; 4) gives 26.', { xr: [0, 10], yr: [0, 10], h: 220, label: 'Region: x from 0 to 6, y from 0, and x + y at most 10', points: region,
  draw: (p, X, Y) => [axes(X, Y, 0, 10, 0, 10, 1), path('M' + [[0, 0], [6, 0], [6, 4], [0, 10]].map(c => X(c[0]) + ' ' + Y(c[1])).join('L') + 'Z', 'area')], say: p => { const [x, y] = [p[0].x, p[0].y]; return x > 6 || x + y > 10 ? 'Outside the region.' : '3x + 2y = ' + (3 * x + 2 * y); } },
  p => p[0].x === 6 && p[0].y === 4, [{ name: 'the point', x: 6, y: 4 }]),
  'You divide both sides of an inequality by a negative. What happens to the sign?', ['It turns round', 'It stays'], 0, '2 < 3, but −2 > −3.', () => 2 < 3 && -2 > -3,
  '<path d="M60 100V20L160 60V100z"/><path d="M40 100h240M60 10v100" fill="none"/>');

const car = [{ name: 'top speed', x: 10, y: 10 }, { name: 'start of braking', x: 30, y: 0, fixY: true }];
const distance = p => { const v = p[0].y, t1 = p[0].x, t2 = Math.max(t1, p[1].x); return v * t1 / 2 + v * (t2 - t1) + v * (40 - t2) / 2; };
G('travel', 'Shape the speed graph so the car goes exactly 700 m in 40 s.', move('The area under the graph is the distance: 700 m.', { xr: [0, 40], yr: [0, 30], h: 200, label: 'Speed against time', points: car.map(c => Object.assign({ step: 5, stepY: 1 }, c)),
  draw: (p, X, Y) => { const v = p[0].y; return [axes(X, Y, 0, 40, 0, 30, 5), path('M' + X(0) + ' ' + Y(0) + 'L' + X(p[0].x) + ' ' + Y(v) + 'L' + X(Math.max(p[0].x, p[1].x)) + ' ' + Y(v) + 'L' + X(40) + ' ' + Y(0) + 'Z', 'area')]; }, say: p => 'Reaches ' + p[0].y + ' m/s. Distance ' + distance(p) + ' m.' },
  p => p[1].x >= p[0].x && near(distance(p), 700), [{ name: 'top speed', x: 5, y: 20 }, { name: 'start of braking', x: 35, y: 0 }]),
  'On a speed-time graph, where is the steepest line?', ['Where speed changes fastest', 'Where the car is fastest'], 0, 'Steepness is acceleration.', () => (10 - 0) / 5 > (10 - 0) / 20,
  '<path d="M40 100h250M40 20v80M40 100l50-60h120l60 60" fill="none"/>');

G('functions', 'Find the input that makes f(x) = 2x + 3 give 11.', following(s => ({ kind: words8('math.726'), a: 2, b: 3, x: s.points[0].x }), move('f(4) = 11. Undoing f: (11 − 3) ÷ 2 = 4.', { xr: [-1, 8], yr: [-1, 20], h: 210, label: 'The function 2x + 3', points: [{ name: 'the input', x: 1, y: 0, fixY: true }],
  draw: (p, X, Y) => [axes(X, Y, -1, 8, -1, 20, 1), line(X(-1), Y(11), X(8), Y(11), 'ghost'), txt(X(7), Y(11) - 6, '11'), curve(x => 2 * x + 3, -1, 8, X, Y), line(X(p[0].x), Y(0), X(p[0].x), Y(2 * p[0].x + 3), 'ghost'), dot(X(p[0].x), Y(2 * p[0].x + 3))], say: p => 'f(' + p[0].x + ') = ' + (2 * p[0].x + 3) },
  p => 2 * p[0].x + 3 === 11, [{ name: 'the input', x: 4, y: 0 }])),
  'f adds 5 to a number. What does the inverse of f do?', ['Takes 5 away', 'Adds 5'], 0, 'The inverse undoes what f did.', () => (7 + 5) - 5 === 7,
  '<path d="M40 100L280 20" fill="none"/><path d="M40 60h240" fill="none"/><circle cx="160" cy="60" r="8"/>');

G('curves', 'Fit your curve exactly over the dotted one.', following(s => ({ kind: 'parabola a(x − p)² + q', a: 1, p: s.points[0].x, q: s.points[0].y }), move('Moving p slides the curve sideways, q slides it up: (x + 2)² + 1.', { xr: [-6, 6], yr: [-2, 10], h: 210, label: 'Your parabola and a dotted one', points: [{ name: 'turning point', x: 2, y: 3 }],
  draw: (p, X, Y) => [axes(X, Y, -6, 6, -2, 10, 1), curve(x => (x + 2) * (x + 2) + 1, -6, 6, X, Y, 'ghost'), curve(x => (x - p[0].x) * (x - p[0].x) + p[0].y, -6, 6, X, Y)], say: p => 'Your turning point: (' + p[0].x + ' ; ' + p[0].y + ')' },
  p => p[0].x === -2 && p[0].y === 1, [{ name: 'turning point', x: -2, y: 1 }])),
  'In y = (x − p)² + q, p grows. Which way does the curve move?', ['Right', 'Left'], 0, 'The bottom is at x = p.', () => [1, 3].every(p => [-5, -3, -1, 0, 1, 2, 3, 4, 5].sort((a, b) => (a - p) ** 2 - (b - p) ** 2)[0] === p),
  '<path d="M90 20q50 130 100 0" fill="none"/><path d="M120 20q50 130 100 0" fill="none"/>');

const roots = [{ name: 'first root', x: 0, y: 0, fixY: true }, { name: 'second root', x: 0, y: 0, fixY: true }, { name: 'third root', x: 0, y: 0, fixY: true }];
G('cubics', 'Make the curve cross the axis three separate times.', move('Three different roots give three crossings.', { xr: [-4, 4], yr: [-12, 12], h: 200, label: 'A cubic with your three roots', points: roots.map((r, i) => Object.assign({}, r, { x: [-1, 0, 0][i] })),
  draw: (p, X, Y) => [axes(X, Y, -4, 4, -12, 12, 2), curve(x => p.reduce((a, r) => a * (x - r.x), 1), -4, 4, X, Y)], say: p => 'Roots: ' + p.map(r => r.x).sort((a, b) => a - b).join(', ') },
  p => new Set(p.map(r => r.x)).size === 3, [{ name: 'first root', x: -2, y: 0 }, { name: 'second root', x: 0, y: 0 }, { name: 'third root', x: 3, y: 0 }]),
  'f(2) = 0 for a cubic f. Which is a factor?', ['(x − 2)', '(x + 2)'], 0, 'The factor theorem.', () => (2 - 2) === 0 && (2 + 2) !== 0,
  '<path d="M20 60h280M40 100c50-120 90-90 120-40s70 60 120-40" fill="none"/>');

G('calculus', 'Slide the tangent along y = x² until it is flat.', following(s => ({ a: 0, b: 1, c: 0, d: 0, x: s.points[0].x }), move('The tangent is flat where the gradient 2x is 0: at the turning point.', { xr: [-4, 4], yr: [-4, 16], h: 210, label: 'The curve x squared and its tangent', points: [{ name: 'the touching point', x: 2, y: 0, fixY: true, step: 0.5 }],
  draw: (p, X, Y) => { const a = p[0].x; return [axes(X, Y, -4, 4, -4, 16, 2), curve(x => x * x, -4, 4, X, Y), curve(x => 2 * a * x - a * a, -4, 4, X, Y, 'ghost'), dot(X(a), Y(a * a))]; }, say: p => 'Gradient here: ' + 2 * p[0].x },
  p => p[0].x === 0, [{ name: 'the touching point', x: 0, y: 0 }])),
  'What is the gradient of y = x² at x = 3?', ['6', '9'], 0, 'The derivative is 2x.', () => Math.abs(((3.000001) ** 2 - 9) / 0.000001 - 6) < 0.001,
  '<path d="M90 20q70 150 140 0M60 90h200" fill="none"/>');

const M22 = ['a', 'b', 'c', 'd'], mul = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];
const grid2 = (x, m, label) => [txt(x + 40, 18, label), count(4, i => [rect(x + (i % 2) * 42, 28 + Math.floor(i / 2) * 42, 38, 38, 'block off'), txt(x + 19 + (i % 2) * 42, 53 + Math.floor(i / 2) * 42, String(m[i]))])];
G('matrices', 'Build a matrix that leaves A unchanged when multiplied.', build('This is the identity matrix: 1s on the diagonal, 0s elsewhere.', M22.map((k, i) => [k, ['top left', 'top right', 'bottom left', 'bottom right'][i], -2, 3, 0]),
  s => { const m = M22.map(k => s[k]), A = [2, 1, 5, 3]; return [grid2(8, A, 'A'), grid2(108, m, 'yours'), grid2(208, mul(A, m), 'A × yours'), txt(150, 128, 'top row: 2×' + m[0] + ' + 1×' + m[2] + ',  2×' + m[1] + ' + 1×' + m[3], 'small'), txt(150, 146, 'bottom row: 5×' + m[0] + ' + 3×' + m[2] + ',  5×' + m[1] + ' + 3×' + m[3], 'small')]; }, s => mul([2, 1, 5, 3], M22.map(k => s[k])).join() === '2,1,5,3', { a: 1, b: 0, c: 0, d: 1 }, { h: 154 }),
  'Is A × B always the same as B × A for matrices?', ['No', 'Yes'], 0, 'The order matters.', () => mul([1, 1, 0, 1], [1, 0, 1, 1]).join() !== mul([1, 0, 1, 1], [1, 1, 0, 1]).join(),
  '<path d="M80 20h-10v80h10M140 20h10v80h-10M180 20h-10v80h10M240 20h10v80h-10" fill="none"/><circle cx="95" cy="40" r="7"/><circle cx="125" cy="80" r="7"/>');

// ---------- batch 5: shapes, solids, angles and circles ----------
const RAD = Math.PI / 180;
G('shapes', 'Turn the square into a rhombus that is not a square.', build('All four sides are still equal, but the corners are no longer right angles: a rhombus.', [['angle', 'corner angle', 30, 90, 90, 10], ['b', 'second side', 2, 6, 4]],
  s => { const u = 24, dx = s.b * u * Math.cos(s.angle * RAD), dy = s.b * u * Math.sin(s.angle * RAD); return [path('M70 150h96l' + dx + ' ' + -dy + 'h-96z', 'area'), txt(150, 18, s.b === 4 && s.angle === 90 ? 'square' : s.b === 4 ? 'rhombus' : s.angle === 90 ? 'rectangle' : 'parallelogram'), txt(150, 166, 'sides 4 and ' + s.b + ', corners ' + s.angle + '° and ' + (180 - s.angle) + '°')]; }, s => s.b === 4 && s.angle !== 90, { angle: 60, b: 4 }, { h: 174 }),
  'Is every square also a rectangle?', ['Yes', 'No'], 0, 'A square has four right angles, which is all a rectangle needs.', () => [90, 90, 90, 90].every(a => a === 90),
  '<path d="M60 90h60V30H60zM170 90h60l30-52h-60z" fill="none"/>');

// a set of squares folds into a cube when rolling a cube over them puts each on a different face
const folds = cells => { if (cells.length !== 6) return false; const at = new Set(cells), seen = new Map(), roll = (f, d) => d === 0 ? [f[4], f[5], f[2], f[3], f[1], f[0]] : d === 1 ? [f[5], f[4], f[2], f[3], f[0], f[1]] : d === 2 ? [f[2], f[3], f[1], f[0], f[4], f[5]] : [f[3], f[2], f[0], f[1], f[4], f[5]], q = [[cells[0], [0, 1, 2, 3, 4, 5]]]; seen.set(cells[0], 0);
  while (q.length) { const [c, f] = q.pop(), x = c % 4, y = (c - x) / 4; [[1, 0, 0], [-1, 0, 1], [0, 1, 2], [0, -1, 3]].forEach(([dx, dy, d]) => { const n = (y + dy) * 4 + x + dx; if (x + dx >= 0 && x + dx < 4 && at.has(n) && !seen.has(n)) { const g = roll(f, d); seen.set(n, g[0]); q.push([n, g]); } }); }
  return seen.size === 6 && new Set(seen.values()).size === 6; };
G('solids', 'Choose six squares that fold up into a cube.', { name: 'build', won: 'Those six fold into a cube. There are eleven different nets that do.', options: { start: { on: [] }, scene: (s, change) => [
  W().plate(200, 150, s.on.length + ' of 6 squares chosen', count(12, i => W().hit(rect(10 + (i % 4) * 46, 6 + Math.floor(i / 4) * 46, 42, 42, s.on.includes(i) ? 'block' : 'block off'), (s.on.includes(i) ? 'Take away square ' : 'Add square ') + (i + 1), 'n' + i, () => change({ on: s.on.includes(i) ? s.on.filter(j => j !== i) : s.on.length < 6 ? s.on.concat(i) : s.on })))),
  W().el('p', { role: 'status', text: s.on.length < 6 ? s.on.length + ' of 6 chosen.' : folds(s.on) ? 'It folds.' : 'Two squares would land on the same face. Try another shape.' })] }, reached: s => folds(s.on), solve: { on: [1, 4, 5, 6, 7, 9] } },
  'How many edges does a cube have?', ['12', '8'], 0, '4 round the top, 4 round the bottom, 4 upright.', () => 6 * 4 / 2 === 12,
  '<path d="M140 10h30v30h-30zM110 40h120v30H110zM140 70h30v30h-30z" fill="none"/>');

const turn = p => ((Math.atan2(p[0].y, p[0].x) / RAD) + 360) % 360;
G('angles', 'Open the angle until it is a reflex angle.', move('A reflex angle is more than 180° and less than 360°.', { xr: [-5, 5], yr: [-5, 5], h: 320, label: 'An angle with a moving arm', points: [{ name: 'the moving arm', x: 3, y: 3 }],
  draw: (p, X, Y) => { const a = turn(p), r = 40, end = [X(0) + r * Math.cos(a * RAD), Y(0) - r * Math.sin(a * RAD)]; return [line(X(0), Y(0), X(5), Y(0), 'line'), line(X(0), Y(0), X(p[0].x), Y(p[0].y), 'line'), path('M' + (X(0) + r) + ' ' + Y(0) + 'A' + r + ' ' + r + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + end.join(' '), 'ghost')]; }, say: p => Math.round(turn(p)) + '°' },
  p => turn(p) > 180, [{ name: 'the moving arm', x: 0, y: -4 }]),
  'What do the outside angles of any polygon add up to?', ['360°', '180°'], 0, 'Walking all the way round turns you once.', () => [3, 4, 6, 10].every(n => near(n * (180 - (n - 2) * 180 / n), 360)),
  '<path d="M160 60h90M160 60l-40 45" fill="none"/><path d="M195 60a35 35 0 1 0-58 26" fill="none"/>');

const gap = (p, x, y) => Math.hypot(p[0].x - x, p[0].y - y);
G('construct', 'Find the third corner: 4 from A and 5 from B.', move('The corner is where the two compass arcs cross.', { xr: [-5, 12], yr: [-5.2, 5.2], h: 213, label: 'Points A and B, 6 apart, and two compass circles', points: [{ name: 'corner C', x: 1, y: 1, step: 0.25 }],
  draw: (p, X, Y) => { const u = X(1) - X(0); return [W().svg('ellipse', { cx: X(0), cy: Y(0), rx: 4 * u, ry: Y(0) - Y(4), class: 'ghost' }), W().svg('ellipse', { cx: X(6), cy: Y(0), rx: 5 * u, ry: Y(0) - Y(5), class: 'ghost' }), path('M' + X(0) + ' ' + Y(0) + 'L' + X(6) + ' ' + Y(0) + 'L' + X(p[0].x) + ' ' + Y(p[0].y) + 'Z', 'area'), txt(X(0) - 10, Y(0) + 4, 'A'), txt(X(6) + 10, Y(0) + 4, 'B')]; }, say: p => 'From A: ' + gap(p, 0, 0).toFixed(1) + '. From B: ' + gap(p, 6, 0).toFixed(1) + '.' },
  p => Math.abs(gap(p, 0, 0) - 4) < 0.2 && Math.abs(gap(p, 6, 0) - 5) < 0.2, [{ name: 'corner C', x: 2.25, y: 3.25 }]),
  'Can sides of 2, 3 and 6 make a triangle?', ['No', 'Yes'], 0, '2 and 3 together cannot reach across 6.', () => 2 + 3 < 6,
  '<path d="M60 100h200L130 30z" fill="none"/><path d="M110 20q30 5 45 30M160 20q-30 10-45 35" fill="none"/>');

G('similarity', 'Drag the corner until the area is four times as big.', move('Both sides doubled, so the area is 2 × 2 = 4 times as big.', { xr: [0, 10], yr: [0, 8], h: 265, label: 'A 3 by 2 rectangle and its enlargement', points: [{ name: 'the corner', x: 3, y: 2, step: 0.5 }],
  draw: (p, X, Y) => { const k = p[0].x / 3; return [axes(X, Y, 0, 10, 0, 8, 1), path('M' + X(0) + ' ' + Y(0) + 'H' + X(3 * k) + 'V' + Y(2 * k) + 'H' + X(0) + 'Z', 'area'), path('M' + X(0) + ' ' + Y(0) + 'H' + X(3) + 'V' + Y(2) + 'H' + X(0) + 'Z', 'ghost')]; }, say: p => { const k = p[0].x / 3; return 'Scale ' + +k.toFixed(2) + ', area ' + +(6 * k * k).toFixed(1) + ' (was 6)'; } },
  p => p[0].x === 6, [{ name: 'the corner', x: 6, y: 4 }]),
  'All sides of a shape are doubled. The area is multiplied by?', ['4', '2'], 0, 'Two lengths are multiplied for area.', () => (2 * 3) * (2 * 2) === 4 * (3 * 2),
  '<path d="M60 70h60v30H60zM160 40h120v60H160z" fill="none"/>');

const onRing = p => Math.atan2(p[0].y, p[0].x) / RAD, AB = [220, 320], minor = a => { const d = (a + 360) % 360; return d > AB[0] && d < AB[1]; };
G('circles', 'Move P until the angle at P is 130°.', move('On the short arc the angle is 130°. Everywhere on the long arc it is 50°.', { xr: [-6, 6], yr: [-6, 6], h: 320, label: 'A circle with chord AB and a point P', points: [{ name: 'point P', x: 0, y: 5, step: 0.5 }],
  draw: (p, X, Y) => { const a = onRing(p), P = [X(5 * Math.cos(a * RAD)), Y(5 * Math.sin(a * RAD))], E = AB.map(d => [X(5 * Math.cos(d * RAD)), Y(5 * Math.sin(d * RAD))]); return [W().svg('ellipse', { cx: X(0), cy: Y(0), rx: X(5) - X(0), ry: Y(0) - Y(5), class: 'axis' }), path('M' + E[0].join(' ') + 'L' + P.join(' ') + 'L' + E[1].join(' '), 'line'), line(...E[0], ...E[1]), dot(...P), txt(E[0][0] - 8, E[0][1] + 16, 'A'), txt(E[1][0] + 8, E[1][1] + 16, 'B')]; }, say: p => 'Angle at P: ' + (minor(onRing(p)) ? 130 : 50) + '°' },
  p => minor(onRing(p)), [{ name: 'point P', x: 0, y: -5 }]),
  'P is on a circle and AB is a diameter. What is the angle at P?', ['90°', '180°'], 0, 'Half of the 180° at the centre.', () => 180 / 2 === 90,
  '<circle cx="160" cy="60" r="55" fill="none"/><path d="M115 92L150 7l55 85z" fill="none"/>');

G('circlegeom', 'Move the circle so it passes through the star.', move('The star is exactly one radius, 3, from the centre.', { xr: [-4, 8], yr: [-4, 6], h: 274, label: 'A circle of radius 3 and a marked point at 4, 1', points: [{ name: 'the centre', x: -1, y: 0 }],
  draw: (p, X, Y) => [axes(X, Y, -4, 8, -4, 6, 1), W().svg('ellipse', { cx: X(p[0].x), cy: Y(p[0].y), rx: X(3) - X(0), ry: Y(0) - Y(3), class: 'line' }), txt(X(4), Y(1) + 6, '★')], say: p => 'Centre (' + p[0].x + ' ; ' + p[0].y + '), distance to the star ' + +gap(p, 4, 1).toFixed(2) },
  p => near(gap(p, 4, 1), 3), [{ name: 'the centre', x: 1, y: 1 }]),
  'What angle does a tangent make with the radius where they meet?', ['90°', '45°'], 0, 'The tangent only touches, square to the radius.', () => [-2, -1, 1, 2].every(t => Math.hypot(3, t) > 3), // a tangent's nearest point is where it touches
  '<circle cx="140" cy="60" r="45" fill="none"/><circle cx="140" cy="60" r="4"/><path d="M185 10v100" fill="none"/>');

G('transforms', 'Translate the triangle by (5 ; 2).', move('A slide is a translation: every corner moved 5 right and 2 up.', { xr: [-5, 6], yr: [-4, 5], h: 270, label: 'A triangle on a grid', points: [{ name: 'the triangle', x: -3, y: -2 }],
  draw: (p, X, Y) => { const tri = (x, y, cls) => path('M' + X(x) + ' ' + Y(y) + 'L' + X(x + 2) + ' ' + Y(y) + 'L' + X(x) + ' ' + Y(y + 2) + 'Z', cls); return [axes(X, Y, -5, 6, -4, 5, 1), tri(p[0].x, p[0].y, 'area')]; }, say: p => 'Moved ' + (p[0].x + 3) + ' right and ' + (p[0].y + 2) + ' up.' },
  p => p[0].x === 2 && p[0].y === 0, [{ name: 'the triangle', x: 2, y: 0 }]),
  'Does a reflection change the size of a shape?', ['No', 'Yes'], 0, 'It only flips it over.', () => Math.hypot(2 - 0, 0) === Math.hypot(-2 - 0, 0),
  '<path d="M60 100h50L60 50z"/><path d="M200 70h50l-50-50z" fill="none"/>');

for (const id of ['solids', 'simultaneous', 'inequalities', 'functions', 'expressions', 'factorising', 'surds']) MISSION.list()[id].way.hide = true; // the lab below would give the answer away

// ---------- batch 6: position, vectors, measuring and triangles ----------
const spot = (name, x, y) => [{ name, x, y }], square = (p, X, Y) => axes(X, Y, -1, 9, -1, 7, 1);
G('position', 'Put the point exactly halfway between A and B.', move('(5 ; 3): halfway across and halfway up.', { xr: [-1, 9], yr: [-1, 7], h: 265, label: 'Points A at 1, 1 and B at 9, 5', points: spot('the midpoint', 1, 5),
  draw: (p, X, Y) => [square(p, X, Y), dot(X(1), Y(1)), dot(X(9), Y(5)), txt(X(1), Y(1) + 18, 'A (1 ; 1)'), txt(X(9) - 14, Y(5) - 10, 'B (9 ; 5)')], say: p => 'Your point: (' + p[0].x + ' ; ' + p[0].y + ')' },
  p => p[0].x === 5 && p[0].y === 3, spot('the midpoint', 5, 3)),
  'What is the distance from (0 ; 0) to (3 ; 4)?', ['5', '7'], 0, 'It is the long side of a 3, 4, 5 triangle.', () => Math.hypot(3, 4) === 5,
  '<path d="M60 100L260 30" fill="none"/><circle cx="60" cy="100" r="6"/><circle cx="160" cy="65" r="6"/><circle cx="260" cy="30" r="6"/>');

const arrow = (X, Y, x0, y0, x1, y1, cls) => { const a = Math.atan2(Y(y1) - Y(y0), X(x1) - X(x0)), tip = d => (X(x1) - 10 * Math.cos(a + d)) + ' ' + (Y(y1) - 10 * Math.sin(a + d)); return path('M' + X(x0) + ' ' + Y(y0) + 'L' + X(x1) + ' ' + Y(y1) + 'M' + tip(0.45) + 'L' + X(x1) + ' ' + Y(y1) + 'L' + tip(-0.45), cls); };
G('vectors', 'Add the vector b to a. Drag the end to where they finish.', move('a + b = (3 ; 1) + (1 ; 4) = (4 ; 5).', { xr: [-1, 9], yr: [-1, 7], h: 265, label: 'Vectors a and b from the origin', points: spot('the end of a + b', 6, 2),
  draw: (p, X, Y) => [square(p, X, Y), arrow(X, Y, 0, 0, 3, 1, 'line'), arrow(X, Y, 0, 0, 1, 4, 'line'), arrow(X, Y, 0, 0, p[0].x, p[0].y, 'ghost'), txt(X(3) + 12, Y(1) + 4, 'a'), txt(X(1) - 12, Y(4), 'b')], say: p => 'Your arrow: (' + p[0].x + ' ; ' + p[0].y + ')' },
  p => p[0].x === 4 && p[0].y === 5, spot('the end of a + b', 4, 5)),
  'What is the length of the vector (6 ; 8)?', ['10', '14'], 0, '36 + 64 = 100, and the root is 10.', () => Math.hypot(6, 8) === 10,
  '<path d="M80 100L180 75L240 20M80 100L240 20" fill="none"/>');

G('units', 'Sort the lengths: shorter than a metre, or longer.', sortW('1 m is 100 cm, or 1 000 mm. 1 km is 1 000 m.', { '90 cm': 'Under 1 m', '1 200 mm': 'Over 1 m', '0,002 km': 'Over 1 m', '450 mm': 'Under 1 m' }, ['Under 1 m', 'Over 1 m'], h => note(h ? 'Where does ' + h + ' belong?' : 'Tap a length, then its box'), ['90 cm', '1 200 mm', '0,002 km', '450 mm']),
  'How many square centimetres are in one square metre?', ['10 000', '100'], 0, '100 cm along and 100 cm across: 100 × 100.', () => 100 * 100 === 10000 && 0.002 * 1000 > 1 && 450 / 1000 < 1);

const hand = (x, mins) => { const a = mins / 1440 * 2 * Math.PI; return [W().svg('ellipse', { cx: x, cy: 60, rx: 45, ry: 45, class: 'axis' }), line(x, 60, x + 28 * Math.sin(a), 60 - 28 * Math.cos(a), 'line'), txt(x, 28, '0'), txt(x + 34, 65, '6'), txt(x, 101, '12'), txt(x - 32, 65, '18')]; };
const clock = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
T('time', 'Make the journey finish on the next day.', 'Past midnight the clock starts again at 00:00.', v => v.h2 * 60 + +v.m2 < v.h1 * 60 + +v.m1, { h1: 23, m1: 30, h2: 1, m2: 0 },
  v => W().plate(300, 120, 'Start and finish on a 24-hour dial', hand(80, v.h1 * 60 + +v.m1), hand(220, v.h2 * 60 + +v.m2), txt(150, 14, '24-hour clock', 'small'), txt(80, 118, 'start ' + clock(v.h1, v.m1)), txt(220, 118, 'finish ' + clock(v.h2, v.m2))),
  'How many minutes is 2 h 45 min?', ['165', '245'], 0, '2 × 60 = 120, and 45 more.', () => 2 * 60 + 45 === 165 && (60 - (23 * 60 + 30) + 1440) % 1440 === 90);

G('area', 'Stretch the triangle until its area is 12 squares.', following(s => ({ s: 'triangle', a: 6, b: Math.max(0.1, Math.abs(s.points[0].y)) }), move('Half of the base times the height. Moving the top sideways changes nothing.', { xr: [-1, 9], yr: [-1, 7], h: 265, label: 'A triangle with base 6', points: spot('the top corner', 2, 2),
  draw: (p, X, Y) => [square(p, X, Y), path('M' + X(1) + ' ' + Y(0) + 'H' + X(7) + 'L' + X(p[0].x) + ' ' + Y(p[0].y) + 'Z', 'area'), txt(X(4), Y(0) + 17, 'base 6')], say: p => 'Area: ' + 3 * Math.abs(p[0].y) + ' squares' },
  p => Math.abs(p[0].y) === 4 && p[0].y > 0, spot('the top corner', 2, 4))),
  'A square has a perimeter of 20. What is its area?', ['25', '400'], 0, 'Each side is 5.', () => (20 / 4) ** 2 === 25 && 6 * 4 / 2 === 12,
  '<path d="M60 100h200L110 30z"/>');

G('volume', 'Build a box that holds exactly 24 cubes, with more than one layer.', build('Volume is length × width × height, however you stack it.', [['l', 'length', 1, 6, 6], ['w', 'width', 1, 4, 4], ['t', 'height', 1, 4, 1]],
  s => [count(s.t, k => count(s.w, j => count(s.l, i => rect(60 + i * 26 + (s.w - j) * 10, 150 - k * 24 - (s.w - j) * 8 - 22, 24, 22, 'block')))), txt(150, 16, s.l * s.w * s.t + ' cubes')], s => s.l * s.w * s.t === 24 && s.t > 1, { l: 3, w: 4, t: 2 }),
  'Every side of a box is doubled. The volume is multiplied by?', ['8', '2'], 0, '2 × 2 × 2 = 8.', () => (2 * 2) * (2 * 3) * (2 * 4) === 8 * (2 * 3 * 4),
  '<path d="M90 45h100v60H90zM90 45l40-25h100l-40 25M230 20v60l-40 25" fill="none"/>');

G('pythagoras', 'Make the longest side exactly 10.', move('6² + 8² = 36 + 64 = 100 = 10².', { xr: [0, 10], yr: [0, 9], h: 292, label: 'A right-angled triangle', points: spot('the far corner', 3, 3),
  draw: (p, X, Y) => [axes(X, Y, 0, 10, 0, 9, 1), path('M' + X(0) + ' ' + Y(0) + 'H' + X(p[0].x) + 'V' + Y(p[0].y) + 'Z', 'area')], say: p => 'Sides ' + p[0].x + ' and ' + p[0].y + '. Longest: ' + +Math.hypot(p[0].x, p[0].y).toFixed(2) },
  p => near(Math.hypot(p[0].x, p[0].y), 10), spot('the far corner', 8, 6)),
  'The two short sides are 5 and 12. What is the longest?', ['13', '17'], 0, '25 + 144 = 169, the square of 13.', () => Math.hypot(5, 12) === 13,
  '<path d="M80 100h160V20z" fill="none"/><path d="M225 100V85h15" fill="none"/>');

const slope = p => Math.atan2(p[0].y, p[0].x) / RAD;
G('trigright', 'Make the angle at the corner 45°.', move('At 45° the two short sides are equal, so tan 45° = 1.', { xr: [0, 10], yr: [0, 9], h: 292, label: 'A right-angled triangle with a movable corner', points: spot('the far corner', 8, 3),
  draw: (p, X, Y) => [axes(X, Y, 0, 10, 0, 9, 1), path('M' + X(0) + ' ' + Y(0) + 'H' + X(p[0].x) + 'V' + Y(p[0].y) + 'Z', 'area')], say: p => 'Angle: ' + Math.round(slope(p)) + '°. Opposite ' + p[0].y + ', next to it ' + p[0].x },
  p => p[0].x > 0 && p[0].x === p[0].y, spot('the far corner', 5, 5)),
  'Opposite 3 and hypotenuse 6. What is the angle?', ['30°', '45°'], 0, 'sin 30° is a half.', () => near(Math.asin(3 / 6) / RAD, 30) && near(Math.tan(45 * RAD), 1),
  '<path d="M80 100h160V20z" fill="none"/><path d="M115 100a35 35 0 0 0-4-16" fill="none"/>');

// ---------- batch 7: trigonometry, data and chance ----------
const wave = (a, b) => x => a * Math.sin(b * x * RAD), peak = p => ({ a: p[0].y, b: 90 / p[0].x });
G('trigfunctions', 'Drag the first peak: height 3, and repeating every 180°.', move('y = 3 sin 2x: the 3 sets the height and the 2 halves the period.', { xr: [0, 360], yr: [-4, 4], h: 220, label: 'A sine wave from 0 to 360 degrees', points: [{ name: 'the first peak', x: 90, y: 1, step: 15, stepY: 1 }],
  draw: (p, X, Y) => [axes(X, Y, 0, 360, -4, 4, 90), p[0].x > 0 ? curve(wave(peak(p).a, peak(p).b), 0, 360, X, Y) : null].filter(Boolean), say: p => p[0].x > 0 ? 'Height ' + p[0].y + ', repeats every ' + 4 * p[0].x + '°' : 'Drag the peak to the right.' },
  p => p[0].x === 45 && p[0].y === 3, [{ name: 'the first peak', x: 45, y: 3 }]),
  'What is the period of y = cos x?', ['360°', '180°'], 0, 'It takes one full turn to repeat.', () => near(Math.cos(1), Math.cos(1 + 2 * Math.PI)) && near(wave(3, 2)(45), 3));

const third = p => Math.sqrt(89 - 80 * Math.cos(slope(p) * RAD));
G('trigrules', 'Swing the side of 8 until the third side is 7.', move('c² = 25 + 64 − 2 × 5 × 8 × cos 60° = 49.', { xr: [-9, 9], yr: [0, 9], h: 182, label: 'A triangle with sides 5 and 8', points: [{ name: 'the end of the side of 8', x: -2, y: 6, step: 0.25 }],
  draw: (p, X, Y) => { const a = slope(p) * RAD, P = [X(8 * Math.cos(a)), Y(8 * Math.sin(a))]; return [path('M' + X(0) + ' ' + Y(0) + 'H' + X(5) + 'L' + P.join(' ') + 'Z', 'area'), txt(X(2.5), Y(0) - 6, '5'), txt(P[0], P[1] - 8, '8')]; }, say: p => 'Angle ' + Math.round(slope(p)) + '°, third side ' + third(p).toFixed(1) },
  p => Math.abs(third(p) - 7) < 0.15, [{ name: 'the end of the side of 8', x: 4, y: 7 }]),
  'Which rule do you use with two angles and one side?', ['Sine rule', 'Cosine rule'], 0, 'It pairs each side with the angle facing it.', () => Math.sqrt(25 + 64 - 80 * 0.5) === 7,
  '<path d="M70 100h180L120 20z" fill="none"/>');

const unit = done => W().plate(300, 120, 'A right-angled triangle inside a circle of radius 1', path('M90 100H190V40Z', 'area'), txt(140, 115, 'cos x'), txt(215, 75, 'sin x'), txt(128, 62, '1'));
G('trigidentities', 'Show why sin²x + cos²x = 1, one step at a time.', next('Pythagoras in a triangle with longest side 1.', unit, 'sin²x + cos²x = 1', [
  step('The longest side is 1.', 'What is the side next to x?', 'cos x', ['sin x', 'That is the side facing x.'], ['tan x', 'tan is one side divided by another.']),
  step('The sides are cos x and sin x.', 'Which rule joins the three sides?', 'Pythagoras', ['Sine rule', 'That needs a second angle.']),
  step('Pythagoras', 'Write it for this triangle.', 'sin²x + cos²x = 1²', ['sin x + cos x = 1', 'The sides must be squared.'])]),
  'cos x = 0,6 and x is acute. What is sin x?', ['0,8', '0,4'], 0, '1 − 0,36 = 0,64, and its root is 0,8.', () => near(Math.sqrt(1 - 0.36), 0.8) && near(Math.sin(1) ** 2 + Math.cos(1) ** 2, 1));

G('datacharts', 'Build the bar chart: 5 red, 2 blue, 4 green.', build('The height of each bar is the count.', [['r', 'red', 0, 6, 1], ['b', 'blue', 0, 6, 1], ['g', 'green', 0, 6, 1]],
  s => [line(30, 140, 270, 140), ...[1, 2, 3, 4, 5, 6].map(k => [line(30, 140 - k * 20, 270, 140 - k * 20, 'ghost'), txt(20, 144 - k * 20, k)]), ...['r', 'b', 'g'].map((c, i) => [rect(50 + i * 80, 140 - s[c] * 20, 40, s[c] * 20, i % 2 ? 'block alt' : 'block'), txt(70 + i * 80, 156, ['red', 'blue', 'green'][i])])], s => s.r === 5 && s.b === 2 && s.g === 4, { r: 5, b: 2, g: 4 }, { h: 164 }),
  'Which chart shows parts of one whole best?', ['Pie chart', 'Line graph'], 0, 'The whole circle is the total.', () => 5 + 2 + 4 === 11);

const five = p => [2, 3, 4, 6, p[0].x].sort((a, b) => a - b), avg = l => l.reduce((a, b) => a + b, 0) / l.length;
G('averages', 'Move the fifth number until the mean is 5.', move('2 + 3 + 4 + 6 + 10 = 25, and 25 ÷ 5 = 5. The median stayed at 4.', { xr: [0, 12], yr: [0, 4], h: 130, label: 'Numbers on a line: 2, 3, 4, 6 and one you move', points: [{ name: 'the fifth number', x: 5, y: 1, fixY: true }],
  draw: (p, X, Y) => [line(X(0), Y(0), X(12), Y(0)), ...[0, 2, 4, 6, 8, 10, 12].map(n => txt(X(n), Y(0) + 17, n)), ...[2, 3, 4, 6].map(n => dot(X(n), Y(1))), path('M' + X(avg(five(p))) + ' ' + Y(0) + 'V' + Y(3), 'ghost'), txt(X(avg(five(p))), Y(3) - 6, 'mean')], say: p => 'Mean ' + +avg(five(p)).toFixed(1) + ', median ' + five(p)[2] },
  p => avg(five(p)) === 5, [{ name: 'the fifth number', x: 10, y: 1 }]),
  'What is the median of 1, 9, 2?', ['2', '9'], 0, 'In order: 1, 2, 9. The middle is 2.', () => [1, 9, 2].sort((a, b) => a - b)[1] === 2);

const PTS = [[1, 2], [2, 3], [3, 4], [5, 6]];
G('scatter', 'Move the two ends until the line runs through every dot.', move('y = x + 1. Every dot sits on the line of best fit.', { xr: [0, 6], yr: [0, 7], h: 260, label: 'Four dots and a line', points: [{ name: 'the left end', x: 0, y: 4 }, { name: 'the right end', x: 6, y: 4 }],
  draw: (p, X, Y) => [axes(X, Y, 0, 6, 0, 7, 1), ...PTS.map(q => dot(X(q[0]), Y(q[1]))), line(X(p[0].x), Y(p[0].y), X(p[1].x), Y(p[1].y))], say: p => 'Ends at ' + p[0].y + ' and ' + p[1].y },
  p => PTS.every(([x, y]) => near(p[0].y + (p[1].y - p[0].y) * (x - p[0].x) / (p[1].x - p[0].x), y)), [{ name: 'the left end', x: 0, y: 1 }, { name: 'the right end', x: 6, y: 7 }]),
  'The dots rise from left to right. The correlation is?', ['Positive', 'Negative'], 0, 'As one goes up, so does the other.', () => PTS.every(([x, y]) => y === x + 1));

// a fixed, mixed run of coin tosses, so everyone sees the same thing
const heads = n => { let s = 7, h = 0; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) % 2147483648; if (s > 1073741823) h++; } return h; };
G('probability', 'Toss the coin 10, 100, then 1 000 times. Watch the share of heads.', { name: 'run', won: 'The share of heads settles near a half as the tosses pile up.', options: { art: n => { const t = n ? 10 ** Math.min(n, 3) : 0, h = heads(t); return W().plate(300, 62, 'Share of heads and tails', rect(20, 20, 260, 26, 'block off'), t ? rect(20, 20, 260 * h / t, 26, 'block') : null, line(150, 14, 150, 52, 'ghost'), txt(150, 10, 'half')); }, start: 'No tosses yet.', step: n => { const t = 10 ** Math.min(n, 3); return t + ' tosses: ' + heads(t) + ' heads, a share of ' + +(heads(t) / t).toFixed(2) + '.'; } }, reached: s => s.n >= 3, solve: { n: 3 } },
  'A fair coin has landed heads 5 times running. The chance of heads next is?', ['1 in 2', 'Less than 1 in 2'], 0, 'The coin has no memory.', () => Math.abs(heads(1000) / 1000 - 0.5) < 0.05);

const ORDER = ['red', 'red', 'blue', 'red', 'blue'];
G('combined', 'Empty the bag without putting balls back.', { name: 'run', sync: () => ({ r: 3, b: 2, back: words8('math.1585') }), start: { r: 3, b: 2, back: words8('math.1585') }, won: 'Each ball you keep out changes the chance for the next one.', options: { art: n => W().plate(300, 70, 'Five balls, the ones taken out faded', ORDER.map((c, i) => [W().svg('ellipse', { cx: 50 + i * 50, cy: 35, rx: 20, ry: 20, class: i < n ? 'block off' : c === 'red' ? 'block' : 'block alt' }), txt(50 + i * 50, 66, c)])), start: 'In the bag: 3 red, 2 blue.', step: n => { const k = Math.min(n, 5), left = ORDER.slice(k), r = left.filter(c => c === 'red').length; return k + ' out, last one ' + ORDER[k - 1] + '. ' + (left.length ? 'Chance of red next: ' + r + ' out of ' + left.length + '.' : 'The bag is empty.'); } }, reached: s => s.n >= 5, solve: { n: 5 } },
  'A ball goes back before the next draw. Are the two draws independent?', ['Yes', 'No'], 0, 'The bag is the same for the second draw.', () => ORDER.filter(c => c === 'red').length === 3 && near(3 / 5 * 3 / 5, 0.36));

// ---------- batch 8: counting and maths literacy ----------
const kase = (won, tests, suspects, answer, prompt, art, extra) => Object.assign({ name: 'case', won, options: { tests, suspects, answer, prompt, art }, reached: s => s.guess === answer && s.used.length > 0, solve: { used: [0], guess: answer } }, extra);
const turns = (won, controls, reached, extra) => Object.assign({ name: 'turn', won, options: { controls: controls.map(([key, label, min, max, value, step]) => ({ key, label, min, max, value, step })) }, reached: s => !!reached(s) }, extra);
const slip = rows => () => W().plate(300, 30 + rows.length * 24, 'A slip of paper', rect(40, 4, 220, 22 + rows.length * 24, 'block off'), rows.map((r, i) => [txt(100, 28 + i * 24, r[0]), txt(220, 28 + i * 24, r[1])]));

G('counting', 'Choose the letters and digits so there are exactly 60 codes.', build('A letter, then a digit: multiply the choices. 6 × 10 = 60.', [['l', 'letters to choose from', 1, 10, 3], ['d', 'digits to choose from', 1, 10, 4]],
  s => [count(s.l, i => count(s.d, j => rect(42 + i * 22, 30 + j * 14, 19, 11, 'block'))), txt(150, 18, s.l * s.d + ' codes')], s => s.l * s.d === 60, { l: 6, d: 10 }, { h: 175 }),
  'In how many orders can the letters A, B and C be written?', ['6', '9'], 0, '3 choices, then 2, then 1.', () => 3 * 2 * 1 === 6);

const BILL = [['2 bread', '2 × 18 = 36'], ['1 milk', '1 × 22 = 22'], ['3 eggs', '3 × 4 = 16'], ['total', '74']];
G('litdocs', 'This till slip is wrong. Find which line.', kase('3 × 4 is 12, not 16. The total should be 70.', [{ name: 'Check the bread', clue: '2 × 18 is 36. That is right.' }, { name: 'Check the eggs', clue: '3 × 4 is 12, but the slip says 16.' }, { name: 'Add the lines', clue: '36 + 22 + 16 = 74, so the adding is right.' }], ['bread', 'milk', 'eggs'], 'eggs', 'Which line is wrong?', slip(BILL)),
  'A budget has income 500 and spending 540. This is a?', ['Shortfall of 40', 'Surplus of 40'], 0, 'More goes out than comes in.', () => 3 * 4 === 12 && 36 + 22 + 12 === 70 && 540 - 500 === 40);

const bank = s => 1000 * Math.pow(1 + s.r / 100, s.t);
G('litbank', 'Set the rate and years so that 1 000 more than doubles.', turns('The interest earns interest, so it grows faster each year.', [['r', 'interest % a year', 1, 15, 5], ['t', 'years', 1, 20, 5]], s => bank(s) >= 2000, { solve: { r: 10, t: 8 }, options: { controls: [{ key: 'r', label: 'interest % a year', min: 1, max: 15, value: 5 }, { key: 't', label: 'years', min: 1, max: 20, value: 5 }], art: s => W().plate(300, 92, 'What 1 000 has grown to, against double', rect(20, 18, Math.min(270, bank(s) * 0.11), 26, 'block'), line(240, 8, 240, 56, 'ghost'), txt(240, 70, 'double'), txt(120, 88, Math.round(bank(s)))) } }),
  'You borrow 1 000 at 10% simple interest for 2 years. You pay back?', ['1 200', '1 100'], 0, '100 of interest each year.', () => 1000 + 1000 * 0.1 * 2 === 1200 && bank({ r: 10, t: 8 }) >= 2000);

G('littax', 'The price before tax was 200. Find what the shop did.', kase('230 is 200 with 15% added: VAT.', [{ name: 'Take away', clue: '230 − 200 = 30.' }, { name: 'Compare with 200', clue: '30 out of 200 is 15 out of 100.' }], ['added 15%', 'added 30%', 'took off 15%'], 'added 15%', 'What happened to the price?', slip([['before', '200'], ['you pay', '230']])),
  'With 15% VAT included, you pay 115. The price without VAT is?', ['100', '97,75'], 0, '115 ÷ 1,15 = 100.', () => 200 * 115 / 100 === 230 && near(115 / 1.15, 100));

G('litnumbers', 'Sort these into more than a half, or less.', sortW('Half of 90 is 45; half of 1 is 0,5 or 50%.', { '3 out of 4': 'More', '40%': 'Less', '0,6': 'More', '44 of 90': 'Less' }, ['More', 'Less'], h => note(h ? 'Is ' + h + ' more or less than half?' : 'Tap one, then its box'), ['3 out of 4', '40%', '0,6', '44 of 90']),
  'A recipe for 4 needs 2 cups. For 10 people you need?', ['5 cups', '8 cups'], 0, 'Half a cup each.', () => 2 / 4 * 10 === 5 && 3 / 4 > 0.5 && 44 / 90 < 0.5);

G('litgraphs', 'A taxi costs 20, plus 10 a km. Drag the line to match.', move('The line starts at the fixed fee and climbs 10 for each km.', { xr: [0, 6], yr: [0, 80], h: 220, label: 'Cost against kilometres', points: [{ name: 'the cost at 0 km', x: 0, y: 0, step: 1, stepY: 10 }, { name: 'the cost at 5 km', x: 5, y: 40, step: 1, stepY: 10 }],
  draw: (p, X, Y) => [line(X(0), Y(0), X(6), Y(0)), line(X(0), Y(0), X(0), Y(80)), ...[20, 40, 60, 80].map(n => [line(X(0), Y(n), X(6), Y(n), 'ghost'), txt(10, Y(n) + 4, n)]), txt(X(5), Y(0) + 17, '5 km'), line(X(p[0].x), Y(p[0].y), X(p[1].x), Y(p[1].y))], say: p => 'At ' + p[0].x + ' km: ' + p[0].y + '. At ' + p[1].x + ' km: ' + p[1].y + '.' },
  p => p[0].x === 0 && p[0].y === 20 && p[1].x === 5 && p[1].y === 70, [{ name: 'the cost at 0 km', x: 0, y: 20 }, { name: 'the cost at 5 km', x: 5, y: 70 }]),
  'A line on a distance graph goes flat. The traveller is?', ['Standing still', 'Going fastest'], 0, 'Time passes but the distance does not change.', () => 20 + 10 * 5 === 70);

const ruler = (X, Y) => [rect(X(0), Y(1.4), X(10) - X(0), Y(0.2) - Y(1.4), 'block off'), ...Array.from({ length: 11 }, (_, i) => [line(X(i), Y(1.4), X(i), Y(1)), txt(X(i), Y(0.45), i)]).flat()];
G('litmeasure', 'Measure out 45 mm with the marker.', move('45 mm is 4,5 cm.', { xr: [-0.5, 10.5], yr: [0, 3], h: 130, label: 'A ruler marked in centimetres', points: [{ name: 'the marker', x: 1, y: 2, step: 0.5, fixY: true }],
  draw: (p, X, Y) => [ruler(X, Y), path('M' + X(p[0].x) + ' ' + Y(2) + 'V' + Y(1.4), 'line')], say: p => 'The marker is at ' + p[0].x + ' cm.' },
  p => p[0].x === 4.5, [{ name: 'the marker', x: 4.5, y: 2 }]),
  'How many millilitres are in 2,5 litres?', ['2 500', '250'], 0, '1 litre is 1 000 ml.', () => 2.5 * 1000 === 2500 && 45 / 10 === 4.5);

G('litshape', 'Fence 20 m of rope into the biggest floor you can.', turns('A square, 5 m by 5 m, gives the most floor: 25 m².', [['w', 'width in m', 1, 9, 2]], s => s.w === 5, { solve: { w: 5 }, options: { controls: [{ key: 'w', label: 'width in m', min: 1, max: 9, value: 2 }], art: s => W().plate(300, 190, 'A rectangle with a fence of 20 metres', rect(150 - s.w * 9, 95 - (10 - s.w) * 9, s.w * 18, (10 - s.w) * 18, 'area'), ...[-1, 1].flatMap(i => [-1, 1].map(j => dot(150 + i * s.w * 9, 95 + j * (10 - s.w) * 9, 5))), txt(150, 186, s.w + ' m × ' + (10 - s.w) + ' m = ' + s.w * (10 - s.w) + ' m²')) } }),
  'A tin of paint covers 8 m². A 30 m² wall needs how many tins?', ['4', '3'], 0, '3 tins cover only 24 m².', () => Math.ceil(30 / 8) === 4 && [1, 2, 3, 4, 6, 7, 8, 9].every(w => w * (10 - w) < 25));

// ---------- batch 9: maps, data, technical and advanced maths ----------
G('litmaps', 'The scale is 1 : 50 000. Walk the marker 2 km from home.', move('2 km is 200 000 cm, and that is 4 cm on the plan.', { xr: [-0.5, 8.5], yr: [0, 3], h: 130, label: 'A road on a plan, measured in centimetres', points: [{ name: 'the walker', x: 1, y: 2, step: 0.5, fixY: true }],
  draw: (p, X, Y) => [rect(X(0), Y(1.4), X(8) - X(0), Y(0.2) - Y(1.4), 'block off'), ...Array.from({ length: 9 }, (_, i) => [line(X(i), Y(1.4), X(i), Y(1)), txt(X(i), Y(0.45), i)]).flat(), txt(X(0), Y(2.6), 'home'), path('M' + X(p[0].x) + ' ' + Y(2) + 'V' + Y(1.4), 'line')], say: p => p[0].x + ' cm on the plan.' },
  p => p[0].x === 4, [{ name: 'the walker', x: 4, y: 2 }]),
  'On a 1 : 100 plan, a wall is 3 cm. How long is it really?', ['3 m', '30 m'], 0, '3 × 100 = 300 cm.', () => 4 * 50000 === 200000 && 3 * 100 === 300);

const MARKS = [50, 52, 48, 51, 99], bars = () => W().plate(300, 130, 'Five marks: ' + MARKS.join(', '), MARKS.map((m, i) => [rect(30 + i * 52, 110 - m, 34, m, 'block'), txt(47 + i * 52, 126, m)]));
G('litdata', 'The mean mark is 60, yet most got about 50. Find out why.', kase('One mark of 99 pulls the mean up. The median, 51, is fairer here.', [{ name: 'Find the median', clue: 'In order: 48, 50, 51, 52, 99. The middle is 51.' }, { name: 'Leave out 99', clue: 'The other four have a mean of 50,25.' }], ['one very high mark', 'an adding mistake', 'too few pupils'], 'one very high mark', 'What caused it?', bars),
  'Which average is least upset by one huge value?', ['Median', 'Mean'], 0, 'It looks only at the middle.', () => MARKS.reduce((a, b) => a + b) / 5 === 60 && [...MARKS].sort((a, b) => a - b)[2] === 51);

const ROLLS = [3, 6, 1, 4, 6, 2, 5, 6, 3, 1];
G('litchance', 'Roll the die until a six has come up three times.', { name: 'run', won: 'Three sixes in 8 rolls here. In the long run it is about 1 roll in 6.', options: { start: 'No rolls yet.', art: n => W().plate(300, 60, 'The rolls so far', ROLLS.map((r, i) => [rect(4 + i * 29.5, 14, 26, 30, i < n && r === 6 ? 'block alt' : 'block off'), txt(17 + i * 29.5, 35, i < n ? r : '?')])), step: n => { const k = Math.min(n, ROLLS.length); return 'Sixes: ' + ROLLS.slice(0, k).filter(r => r === 6).length + ' in ' + k + ' rolls.'; } }, reached: s => ROLLS.slice(0, s.n).filter(r => r === 6).length >= 3, solve: { n: 8 } },
  'A die has not shown a six for 20 rolls. The chance of a six now is?', ['1 in 6', 'More than 1 in 6'], 0, 'The die has no memory.', () => ROLLS.slice(0, 8).filter(r => r === 6).length === 3);

G('tmnumbers', 'Switch the bits on to make 13.', build('8 + 4 + 1 = 13, so 13 is 1101 in binary.', [['a', 'eights', 0, 1, 0], ['b', 'fours', 0, 1, 0], ['c', 'twos', 0, 1, 0], ['d', 'ones', 0, 1, 0]],
  s => [['a', 8], ['b', 4], ['c', 2], ['d', 1]].map(([k, v], i) => [rect(40 + i * 60, 20, 44, 44, s[k] ? 'block' : 'block off'), txt(62 + i * 60, 80, v)]).concat(txt(150, 100, 8 * s.a + 4 * s.b + 2 * s.c + s.d)), s => 8 * s.a + 4 * s.b + 2 * s.c + s.d === 13, { a: 1, b: 1, c: 0, d: 1 }, { h: 110 }),
  'What is binary 1010 in ordinary numbers?', ['10', '5'], 0, '8 + 2 = 10.', () => parseInt('1010', 2) === 10 && parseInt('1101', 2) === 13);

G('tmcircles', 'Turn the wheel until it has rolled more than 3 m.', turns('Each turn covers one circumference, π × diameter.', [['n', 'turns', 1, 5, 1]], s => Math.PI * 0.5 * s.n > 3, { solve: { n: 2 }, options: { controls: [{ key: 'n', label: 'turns', min: 1, max: 5, value: 1 }], art: s => { const d = Math.PI * 0.5 * s.n; return W().plate(300, 90, 'A wheel 0,5 m across rolling along a road', line(10, 70, 290, 70), line(10, 70, 10 + d * 35, 70, 'line'), W().svg('ellipse', { cx: 10 + d * 35, cy: 50, rx: 20, ry: 20, class: 'area' }), line(115, 30, 115, 76, 'ghost'), txt(115, 24, '3 m'), txt(70, 20, d.toFixed(2) + ' m')); } } }),
  'A circle has radius 7 cm and π is 22/7. Its circumference is?', ['44 cm', '154 cm'], 0, '2 × 22/7 × 7 = 44.', () => near(2 * 22 / 7 * 7, 44) && Math.PI * 0.5 * 2 > 3);

G('tmcalculus', 'Slide to where the slope of x² is 6.', move('The slope of x² is 2x, so it is 6 when x = 3.', { xr: [-1, 5], yr: [-4, 20], h: 220, label: 'The curve y = x squared with a tangent', points: [{ name: 'the touching point', x: 1, y: 1, step: 0.5, fixY: true }],
  draw: (p, X, Y) => { const a = p[0].x; return [axes(X, Y, -1, 5, -4, 20, 4), curve(x => x * x, -1, 4.4, X, Y), line(X(a - 1), Y(a * a - 2 * a), X(a + 1), Y(a * a + 2 * a), 'ghost'), dot(X(a), Y(a * a))]; }, say: p => 'At x = ' + p[0].x + ' the slope is ' + 2 * p[0].x },
  p => p[0].x === 3, [{ name: 'the touching point', x: 3, y: 9 }]),
  'What is the derivative of x³?', ['3x²', 'x²'], 0, 'Bring the power down and take one off.', () => Math.abs((8.000120001 - 8) / 0.00001 - 12) < 0.01);

const line8 = done => W().plate(300, 80, 'A number line with 1 marked, and steps of 4 to each side', line(20, 40, 280, 40), ...[-8, -6, -4, -2, 0, 2, 4, 6, 8].map(n => txt(150 + n * 16, 60, n)), dot(166, 40), done > 0 ? dot(230, 40) : null, done > 1 ? dot(102, 40) : null);
G('admodulus', 'Solve |x − 1| = 4, one step at a time.', next('x = 5 or x = −3: both are 4 steps from 1.', line8, 'x = 5 or x = −3', [
  step('|x − 1| = 4', 'What does it say?', 'x is 4 steps from 1', ['x is 1 step from 4', 'The number inside is taken from x.'], ['x is 4', 'The bars mean a distance.']),
  step('4 steps up from 1', 'Which number?', '5', ['4', 'Start at 1, not at 0.'], ['3', 'That is 4 minus 1.']),
  step('4 steps down from 1', 'Which number?', '−3', ['−5', 'Start at 1: 1 − 4.'], ['−4', 'Start at 1, not at 0.'])]),
  'How many solutions has |x| = −2?', ['None', 'Two'], 0, 'A distance is never negative.', () => Math.abs(-3 - 1) === 4 && Math.abs(5 - 1) === 4);

const triangle = done => W().plate(300, 130, "Pascal's triangle", ['1', '1  1', '1  2  1', done > 1 ? '1  3  3  1' : '?'].map((r, i) => txt(150, 22 + i * 30, r)));
G('adbinomial', 'Expand (1 + x)³, one step at a time.', next('1 + 3x + 3x² + x³.', triangle, '(1 + x)³ = 1 + 3x + 3x² + x³', [
  step('Rows: 1 · 1 1 · 1 2 1', 'What is the next row?', '1 3 3 1', ['1 2 2 1', 'Add the two numbers above each place.'], ['1 4 6 4 1', 'That is one row further.']),
  step('The row is 1 3 3 1.', 'Which powers of x go with it?', '1, x, x², x³', ['x, x², x³, x⁴', 'The first term has no x.']),
  step('Put them together.', 'Which is right?', '1 + 3x + 3x² + x³', ['1 + x³', 'The middle terms are missing.'])]),
  'What is the coefficient of x² in (1 + x)⁴?', ['6', '4'], 0, 'The row is 1 4 6 4 1.', () => near(Math.pow(1.5, 3), 1 + 3 * 0.5 + 3 * 0.25 + 0.125) && near(Math.pow(1.5, 4), 1 + 4 * 0.5 + 6 * 0.25 + 4 * 0.125 + 0.0625));

G('adcalculus', 'Drag the edge until the area under y = x from 0 is 8.', move('The area is x² ÷ 2, which is 8 when x = 4.', { xr: [0, 6], yr: [0, 6], h: 260, label: 'The area under the line y = x', points: [{ name: 'the right edge', x: 2, y: 0, step: 0.5, fixY: true }],
  draw: (p, X, Y) => [axes(X, Y, 0, 6, 0, 6, 1), path('M' + X(0) + ' ' + Y(0) + 'H' + X(p[0].x) + 'V' + Y(p[0].x) + 'Z', 'area'), line(X(0), Y(0), X(6), Y(6))], say: p => 'Area: ' + +(p[0].x ** 2 / 2).toFixed(3) },
  p => p[0].x === 4, [{ name: 'the right edge', x: 4, y: 0 }]),
  'What is the integral of 2x?', ['x² + C', '2x² + C'], 0, 'Differentiate x² and you get 2x back.', () => 4 * 4 / 2 === 8);

const wheel = () => W().plate(300, 130, 'An angle of 30 degrees in a circle of radius 1', W().svg('ellipse', { cx: 150, cy: 65, rx: 55, ry: 55, class: 'axis' }), path('M150 65H197.6V37.5Z', 'area'), txt(232, 40, '30°'));
G('adtrig', 'Find sin 150° from sin 30°, one step at a time.', next('sin 150° = sin 30° = 0,5.', wheel, 'sin 150° = 0,5', [
  step('150° = 180° − 30°', 'Which quarter is 150° in?', 'second', ['first', 'The first quarter ends at 90°.'], ['third', 'The third starts at 180°.']),
  step('In the second quarter.', 'What sign has sine there?', 'positive', ['negative', 'The point is still above the axis.']),
  step('Same height as 30°.', 'So sin 150° is?', '0,5', ['−0,5', 'It is above the axis.'], ['0,87', 'That is cos 30°.'])]),
  'What is cos 120°?', ['−0,5', '0,5'], 0, 'Second quarter, so negative: −cos 60°.', () => near(Math.sin(150 * RAD), 0.5) && near(Math.cos(120 * RAD), -0.5));

// these follow-up answers are facts, not sums: nothing here can work them out. No outside source has been opened for them yet.
for (const id of ['shapes', 'trigrules', 'datacharts', 'scatter', 'litgraphs', 'probability', 'litchance']) { const m = MISSION.list()[id]; delete m.proof; m.fact = 'source not yet opened'; }
