// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('metalsort', { won: 'Most metals are shiny, bend and conduct. Mercury is a liquid metal. Graphite conducts but is not a metal.', goal: 'Test each sample below, then sort it.', way: { name: 'sort', options: { items: ['copper', 'iron', 'aluminium', 'sulfur', 'graphite', 'mercury'], groups: ['Metal', 'Not a metal'] }, sync: s => (s.held ? { s: s.held } : {}),
  reached: s => ['copper', 'iron', 'aluminium', 'mercury'].every(x => s.in[x] === 'Metal') && ['sulfur', 'graphite'].every(x => s.in[x] === 'Not a metal'), solve: { in: { copper: 'Metal', iron: 'Metal', aluminium: 'Metal', mercury: 'Metal', sulfur: 'Not a metal', graphite: 'Not a metal' } } },
  ask: 'A new element is shiny, bends and conducts. Metal or not?', options: ['Metal', 'Not a metal'], answer: 0, why: 'Those three together are the signs of a metal.' });
MISSION.add('iontests', { won: 'A white solid that dissolves in extra alkali but not in extra ammonia: aluminium.', goal: 'Name unknown E with as few tests as you can.', way: { name: 'case', options: { prompt: 'Which salt is it?', answer: 'Aluminium chloride', suspects: ['Zinc chloride', 'Aluminium chloride', 'Aluminium sulfate', 'Calcium chloride'], tests: [
  { name: 'Sodium hydroxide', clue: 'white solid, dissolves in extra' }, { name: 'Ammonia', clue: 'white solid, stays in extra' }, { name: 'Silver nitrate', clue: 'white solid' }, { name: 'Barium nitrate', clue: 'no solid' }, { name: 'Flame', clue: 'no useful colour' }] },
  reached: s => s.guess === 'Aluminium chloride' && s.used.length > 0, solve: { used: [1, 2], guess: 'Aluminium chloride' } },
  ask: 'Sodium hydroxide gives a blue solid. Which ion is it?', options: ['Copper', 'Calcium'], answer: 0, why: 'Copper(II) ions give a pale blue solid.' });

const M = (id, goal, reached, solve, ask, options, answer, why) => MISSION.add(id, { goal, reached: s => !!reached(s.v, s.text, s.seen), solve, ask, options, answer, why });
const has = (s, k, n) => (s[k] || new Set()).size >= n;
M('states', 'Heat iron until it is a liquid.', (v, t) => v.s === 'iron' && /iron is a liquid/i.test(t), { s: 'iron', T: 1600 },
  'Is bromine a solid, liquid or gas at 25 °C?', ['Liquid', 'Gas'], 0, 'Choose bromine at 25 °C to see it.');
M('separate', 'Get the salt out of salt water.', v => v.mix === 'salt water' && v.how === 'evaporating', { mix: 'salt water', how: 'evaporating' },
  'Will a filter catch dissolved salt?', ['Yes', 'No'], 1, 'Dissolved particles go through the filter paper.');
M('solutions', 'Make a solution of exactly 0.4 mol/dm³ salt.', v => Math.abs(v.m / 58.5 / v.V - 0.4) < 0.001, { m: 11.7 },
  'Does stirring dissolve more salt, or only faster?', ['More', 'Only faster'], 1, 'Stirring changes the speed, not how much can dissolve.');
M('metallic', 'Make copper harder by adding other atoms.', v => v.base === 'copper' && v.add >= 20 && v.push === 'yes', { base: 'copper', add: 30, push: 'yes' },
  'Why do layers slide in a pure metal?', ['The atoms are all the same size', 'The atoms have no electrons'], 0, 'Equal atoms sit in neat layers. A different size gets in the way.');
M('idealgas', 'Fill 24 dm³ with one mole of gas, near 101 kPa.', v => v.n === 1 && Math.abs(v.V - 24) < 0.05 && v.T >= 290 && v.T <= 297, { T: 293, V: 24 },
  'You cool the gas and keep its volume. What happens to the pressure?', ['It rises', 'It falls'], 1, 'Cooler particles hit the walls less hard and less often.');
M('energychange', 'Find a reaction that gives out heat.', (v, t) => /Exothermic/.test(t) && v.r !== 'H₂ + Cl₂ → 2HCl', { r: 'H₂ + Br₂ → 2HBr' },
  'Does breaking a bond take in energy or give it out?', ['Takes in', 'Gives out'], 0, 'Breaking bonds takes energy. Making bonds gives it out.');
M('rate', 'Finish the reaction in 15 seconds or less.', (v, t) => { const m = t.match(/stops at about ([\d.]+) s/); return !!m && +m[1] <= 15; }, { T: 40, cat: 'yes' },
  'You use big lumps in place of powder. Faster or slower?', ['Faster', 'Slower'], 1, 'Lumps have less surface for the acid to reach.');
M('equilibrium', 'Make more SO₃ by pushing the balance right.', (v, t) => /Shifts right/.test(t) && v.what !== 'add SO₂', { what: 'raise the pressure' },
  'What does a catalyst do to the balance point?', ['Moves it', 'Leaves it'], 1, 'It speeds up both directions equally.');
M('ph', 'Dilute a strong acid to raise its pH to 3.', (v, t) => v.kind === 'strong acid' && /pH = 3\b/.test(t), { c: 0.001 },
  'To raise a strong acid’s pH by 1, how much do you dilute it?', ['2 times', '10 times'], 1, 'The pH scale counts in powers of ten.');
M('titration', 'Stop exactly at the end point.', (v, t) => { const m = t.match(/end point is at ([\d.]+) cm/); return !!m && Math.abs(v.vb - +m[1]) < 0.05; }, { vb: 20 },
  'Before the end point, is the flask still acidic?', ['Yes', 'No'], 0, 'There is not yet enough alkali to use up the acid.');
M('electrolysis', 'Make chlorine from strong salt water.', (v, t) => v.e.startsWith('brine') && v.I > 0 && v.t > 0 && /chlorine/i.test(t), { e: 'brine (strong salt water), carbon' },
  'Molten sodium chloride: which electrode gets the sodium?', ['Cathode (−)', 'Anode (+)'], 0, 'Sodium ions are positive, so they move to the negative side.');
M('fuelcell', 'Make exactly 72 g of water in the fuel cell.', (v, t) => v.do === 'run the fuel cell' && /\(72 g\)/.test(t), { n: 4 },
  'Which two gases feed a hydrogen fuel cell?', ['Hydrogen and oxygen', 'Hydrogen and nitrogen'], 0, 'Hydrogen is the fuel and oxygen comes from the air.');
M('air', '200 cm³ of air passes over hot copper. What will the syringe read?', v => v.do === 'find the oxygen' && v.start === 200 && v.end === 158, { start: 200, end: 158 },
  'Which gas makes up most of the air?', ['Nitrogen', 'Oxygen'], 0, 'About 78 in every 100 parts are nitrogen.');
M('fertiliser', 'Find the bag size that holds 22 kg of nitrogen.', (v, t) => v.do === 'read a bag' && /Nitrogen 22 kg/.test(t), { do: 'read a bag', bag: 300 },
  'At a much higher temperature, does the Haber process give more or less ammonia?', ['More', 'Less'], 1, 'Heat favours the backward reaction, though it goes faster.');
// ---------- hands-on: the learner acts on a picture and the lab below follows ----------
const W = () => window.WAY, G = (id, goal, way, ask, options, answer, why, art) => MISSION.add(id, { goal, way, won: way.won, ask, options, answer, why, art });
const dot = (x, y, r, cls) => W().svg('circle', { cx: x, cy: y, r, class: cls });
const ring = (i, n, r, cx, cy) => [cx + r * Math.cos(2 * Math.PI * i / n - Math.PI / 2), cy + r * Math.sin(2 * Math.PI * i / n - Math.PI / 2)];
const count = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const more = (text, key, fn) => W().el('button', { type: 'button', 'data-k': key, text, onclick: fn });

G('atom', 'Build a neutral atom of carbon-14.', { won: '6 protons make it carbon, 8 neutrons make it carbon-14, and 6 electrons leave no charge.', name: 'build', options: { start: { p: 1, n: 0, e: 1 }, scene: (s, change) => {
  const shells = [2, 8, 8, 18], parts = [], N = s.p + s.n;
  let left = s.e;
  for (let k = 0; k < 4 && left > 0; k++) { const m = Math.min(left, shells[k]), r = 62 + 28 * k; parts.push(W().svg('circle', { cx: 150, cy: 150, r, class: 'orbit' })); for (let i = 0; i < m; i++) { const [x, y] = ring(i, m, r, 150, 150); parts.push(W().hit(dot(x, y, 9, 'el'), 'Take out an electron', 'e' + k + i, () => change({ e: s.e - 1 }))); } left -= m; }
  let np = s.p, nn = s.n;
  for (let i = 0; i < N; i++) { const t = i * 2.4, r = 8.5 * Math.sqrt(i), isP = np > 0 && (nn === 0 || i % 2 === 0); isP ? np-- : nn--; parts.push(W().hit(dot(150 + r * Math.cos(t), 150 + r * Math.sin(t), 9, isP ? 'pr' : 'ne'), 'Take out a ' + (isP ? 'proton' : 'neutron'), 'n' + i, () => change(isP ? { p: Math.max(1, s.p - 1) } : { n: s.n - 1 }))); }
  return [W().plate(300, 300, count(s.p, 'proton') + ', ' + count(s.n, 'neutron') + ', ' + count(s.e, 'electron'), parts),
    W().el('div', { class: 'way-parts' }, more('+ proton (red)', 'ap', () => change({ p: Math.min(36, s.p + 1) })), more('+ neutron (grey)', 'an', () => change({ n: Math.min(50, s.n + 1) })), more('+ electron (blue)', 'ae', () => change({ e: Math.min(36, s.e + 1) }))),
    W().el('p', { class: 'hint', role: 'status', text: count(s.p, 'proton') + ', ' + count(s.n, 'neutron') + ', ' + count(s.e, 'electron') + '. Tap a particle to take it out.' })];
} }, sync: s => ({ p: s.p, n: s.n, e: s.e }), reached: s => s.p === 6 && s.n === 8 && s.e === 6, solve: { p: 6, n: 8, e: 6 } },
  'You add one more electron. What do you get?', ['A negative ion', 'A new element'], 0, 'The protons name the element, so it is still carbon, now with one negative charge.',
  '<circle cx="160" cy="60" r="50" fill="none"/><circle cx="160" cy="60" r="14"/><circle cx="160" cy="10" r="8"/><circle cx="160" cy="110" r="8"/>');

const CAPS = [2, 8, 8, 2];
G('electrons', 'Put all of calcium’s 20 electrons in their shells.', { won: 'Calcium’s 20 electrons sit in shells of 2, 8, 8 and 2.', name: 'build', options: { start: { sh: [0, 0, 0, 0], say: 'Tap a ring to add an electron.' }, scene: (s, change) => {
  const add = k => { if (s.sh[k] >= CAPS[k]) return change({ say: 'Shell ' + (k + 1) + ' is full. It holds ' + CAPS[k] + '.' }); if (k && s.sh[k - 1] < CAPS[k - 1]) return change({ say: 'Fill the inner shell first.' }); const sh = s.sh.slice(); sh[k]++; change({ sh, say: 'Shell ' + (k + 1) + ' has ' + sh[k] + '.' }); };
  const take = k => { const sh = s.sh.slice(); sh[k]--; change({ sh, say: 'Taken out.' }); };
  const parts = [dot(150, 150, 24, 'pr'), W().word(150, 156, 'Ca', { class: 'on-dark' })];
  s.sh.forEach((n, k) => { const r = 48 + 30 * k; parts.push(W().hit(W().svg('circle', { cx: 150, cy: 150, r, class: 'orbit wide' }), 'Add an electron to shell ' + (k + 1), 'r' + k, () => add(k))); for (let i = 0; i < n; i++) { const [x, y] = ring(i, CAPS[k], r, 150, 150); parts.push(W().hit(dot(x, y, 9, 'el'), 'Take out an electron from shell ' + (k + 1), 'e' + k + i, () => take(k))); } });
  return [W().plate(300, 300, 'Shells holding ' + s.sh.join(', ') + ' electrons', parts), W().el('div', { class: 'way-parts' }, CAPS.map((c, k) => more('+ shell ' + (k + 1), 's' + k, () => add(k)))), W().el('p', { role: 'status', text: s.say + ' Total: ' + s.sh.reduce((a, b) => a + b, 0) + '.' })];
} }, sync: s => ({ z: s.sh.reduce((a, b) => a + b, 0) || 1 }), reached: s => s.sh.join() === '2,8,8,2', solve: { sh: [2, 8, 8, 2] } },
  'How many electrons are in potassium’s outer shell?', ['1', '9'], 0, 'Potassium has 19: 2, 8, 8 and then 1.',
  '<circle cx="160" cy="60" r="20" fill="none"/><circle cx="160" cy="60" r="40" fill="none"/><circle cx="160" cy="60" r="56" fill="none"/><circle cx="160" cy="40" r="7"/><circle cx="160" cy="100" r="7"/><circle cx="216" cy="60" r="7"/>');

G('ionic', 'Give away magnesium’s outer electrons until every atom is full.', { won: 'Magnesium lost 2 electrons and two chlorines took one each: MgCl₂.', name: 'build', options: { start: { cl: 1, got: [0, 0], say: 'Tap an electron on magnesium to give it away.' }, scene: (s, change) => {
  const given = s.got[0] + s.got[1];
  const give = () => { const to = s.got.findIndex((g, i) => i < s.cl && !g); if (to < 0) return change({ say: 'That chlorine is full. Add another chlorine atom.' }); const got = s.got.slice(); got[to] = 1; change({ got, say: 'Magnesium gives one. Chlorine now has 8.' }); };
  const parts = [dot(70, 110, 34, 'metal'), W().word(70, 117, given ? 'Mg' + (given === 1 ? '⁺' : '²⁺') : 'Mg')];
  for (let i = given; i < 2; i++) { const [x, y] = ring(i * 4, 8, 50, 70, 110); parts.push(W().hit(dot(x, y, 11, 'el'), 'Give this electron to chlorine', 'g' + i, give)); }
  for (let c = 0; c < s.cl; c++) { const cy = s.cl === 1 ? 110 : 55 + 110 * c; parts.push(dot(225, cy, 30, 'gas'), W().word(225, cy + 7, s.got[c] ? 'Cl⁻' : 'Cl')); for (let i = 0; i < 7 + s.got[c]; i++) { const [x, y] = ring(i, 8, 44, 225, cy); parts.push(dot(x, y, 7, i === 7 ? 'el' : 'own')); } }
  return [W().plate(300, 220, 'Magnesium and ' + s.cl + ' chlorine', parts), W().el('div', { class: 'way-parts' }, s.cl < 2 ? more('Add a chlorine atom', 'add', () => change({ cl: 2, say: 'Now there are two chlorine atoms.' })) : null), W().el('p', { role: 'status', text: s.say })];
} }, sync: s => (s.got[0] && s.got[1] ? { m: 'Mg', x: 'Cl' } : {}), reached: s => s.got[0] === 1 && s.got[1] === 1, solve: { cl: 2, got: [1, 1] } },
  'How many sodium atoms does one oxygen atom need?', ['1', '2'], 1, 'Each sodium gives one electron and oxygen takes two.',
  '<circle cx="90" cy="60" r="30" fill="none"/><circle cx="230" cy="60" r="30" fill="none"/><circle cx="140" cy="60" r="9"/><path d="M155 60h25m-8-8 8 8-8 8" fill="none"/>');

G('formulas', 'Build aluminium oxide with no charge left over.', { won: 'Two Al³⁺ and three O²⁻ cancel: Al₂O₃.', name: 'build', options: { start: { al: 0, ox: 0 }, scene: (s, change) => {
  const plus = 3 * s.al, minus = 2 * s.ox, parts = [W().word(150, 20, 'Positive charge: ' + plus), W().word(150, 112, 'Negative charge: ' + minus)];
  for (let i = 0; i < 4; i++) parts.push(W().svg('rect', { x: 6 + i * 72, y: 30, width: 69, height: 46, rx: 6, class: 'slot' })); for (let i = 0; i < 6; i++) parts.push(W().svg('rect', { x: 6 + i * 48, y: 122, width: 45, height: 46, rx: 6, class: 'slot' }));
  for (let i = 0; i < s.al; i++) parts.push(W().hit(W().svg('g', {}, W().svg('rect', { x: 6 + i * 72, y: 30, width: 69, height: 46, rx: 6, class: 'metal' }), W().word(40 + i * 72, 60, 'Al³⁺')), 'Take out an aluminium ion', 'a' + i, () => change({ al: s.al - 1 })));
  for (let i = 0; i < s.ox; i++) parts.push(W().hit(W().svg('g', {}, W().svg('rect', { x: 6 + i * 48, y: 122, width: 45, height: 46, rx: 6, class: 'gas' }), W().word(28 + i * 48, 152, 'O²⁻')), 'Take out an oxide ion', 'o' + i, () => change({ ox: s.ox - 1 })));
  return [W().plate(300, 175, s.al + ' aluminium ions and ' + s.ox + ' oxide ions', parts),
    W().el('div', { class: 'way-parts' }, more('+ Al³⁺', 'aa', () => change({ al: Math.min(4, s.al + 1) })), more('+ O²⁻', 'ao', () => change({ ox: Math.min(6, s.ox + 1) }))),
    W().el('p', { role: 'status', text: !plus && !minus ? 'Add ions. The two bars must be the same length.' : plus === minus ? 'The charges cancel.' : 'Charge left over: ' + (plus > minus ? '+' + (plus - minus) : '−' + (minus - plus)) + '.' })];
} }, sync: s => (s.al && 3 * s.al === 2 * s.ox ? { cat: 'aluminium Al³⁺', an: 'oxide O²⁻' } : {}), reached: s => s.al === 2 && s.ox === 3, solve: { al: 2, ox: 3 } },
  'How many chloride ions go with one calcium ion?', ['1', '2'], 1, 'Ca²⁺ needs two Cl⁻ to cancel its charge.',
  '<rect x="60" y="20" width="96" height="36" rx="6"/><rect x="164" y="20" width="96" height="36" rx="6"/><rect x="60" y="66" width="62" height="36" rx="6" fill="none"/><rect x="129" y="66" width="62" height="36" rx="6" fill="none"/><rect x="198" y="66" width="62" height="36" rx="6" fill="none"/>');

// one molecule as touching circles; C dark, H white, O red
const MOL = { CH4: [['c', 0, 0, 13], ['h', -16, -10, 7], ['h', 16, -10, 7], ['h', -16, 10, 7], ['h', 16, 10, 7]], O2: [['o', -9, 0, 11], ['o', 9, 0, 11]], CO2: [['o', -20, 0, 11], ['c', 0, 0, 13], ['o', 20, 0, 11]], H2O: [['o', 0, 0, 12], ['h', -13, 8, 7], ['h', 13, 8, 7]] };
const burn = done => { const k = [[1, 1, 1, 1], [1, 1, 1, 2], [1, 2, 1, 2]][Math.min(done, 2)], parts = [W().svg('path', { d: 'M145 62h16m-6-6 6 6-6 6', class: 'arrow' })];
  [['CH4', 40, 36], ['O2', 108, 36], ['CO2', 196, 36], ['H2O', 265, 36]].forEach(([m, x, y], i) => { for (let j = 0; j < k[i]; j++) for (const [c, dx, dy, r] of MOL[m]) parts.push(dot(x + dx, y + dy + 52 * j, r, 'atom-' + c)); });
  const left = [k[0], 4 * k[0], 2 * k[1]], right = [k[2], 2 * k[3], 2 * k[2] + k[3]];
  ['C', 'H', 'O'].forEach((a, i) => parts.push(W().word(150, 148 + 22 * i, a + ':  ' + left[i] + ' before, ' + right[i] + ' after ' + (left[i] === right[i] ? '✓' : ''))));
  return W().plate(300, 200, 'Methane and oxygen make carbon dioxide and water', parts); };
G('balance', 'Balance methane burning, one move at a time.', { won: 'CH₄ + 2O₂ → CO₂ + 2H₂O has the same atoms on each side.', name: 'next', hide: true, start: { pick: 'CH4 + O2 -> CO2 + H2O' }, options: { draw: burn, end: 'CH₄ + 2O₂ → CO₂ + 2H₂O. Every atom is counted.', steps: [
  { show: 'CH₄ + O₂ → CO₂ + H₂O', ask: 'There are 4 H before and 2 after. Your move?', choices: [{ text: '2 in front of H₂O', right: true }, { text: 'Change H₂O to H₄O', why: 'A small number changes the substance. Water is H₂O.' }, { text: '2 in front of CH₄', why: 'Then there are even more H before.' }] },
  { show: 'CH₄ + O₂ → CO₂ + 2H₂O', ask: 'There are 2 O before and 4 after. Your move?', choices: [{ text: '2 in front of O₂', right: true }, { text: 'Take away a water', why: 'Then H no longer balances.' }] },
  { show: 'CH₄ + 2O₂ → CO₂ + 2H₂O', ask: 'Last move: count. Is it balanced?', choices: [{ text: 'Yes: 1 C, 4 H, 4 O on each side', right: true }, { text: 'No: O₂ and water differ', why: 'Count atoms, not molecules.' }] }] },
  reached: s => s.done === 3, solve: { done: 3 } },
  'When methane burns, is any mass lost?', ['Yes', 'No'], 1, 'Every atom is still there, so the mass is the same.',
  '<path d="M60 100h200M160 100V40M80 40h160" fill="none"/><circle cx="80" cy="60" r="18"/><circle cx="240" cy="60" r="18"/>');

// particle boxes: what each of six samples looks like close up
const BOX = { A: ['iron', 'Element', [['a', 14, 14], ['a', 30, 14], ['a', 46, 14], ['a', 14, 30], ['a', 30, 30], ['a', 46, 30], ['a', 14, 46], ['a', 30, 46], ['a', 46, 46]]],
  B: ['water', 'Compound', [['o', 16, 16], ['h', 8, 24], ['h', 24, 24], ['o', 44, 32], ['h', 36, 40], ['h', 52, 40], ['o', 18, 46], ['h', 10, 53], ['h', 26, 53]]],
  C: ['air', 'Mixture', [['n', 10, 12], ['n', 20, 12], ['o', 42, 20], ['o', 52, 20], ['a', 26, 34], ['n', 40, 46], ['n', 50, 46], ['o', 10, 48], ['o', 19, 52]]],
  D: ['oxygen', 'Element', [['o', 10, 14], ['o', 21, 14], ['o', 40, 26], ['o', 50, 32], ['o', 14, 42], ['o', 25, 46], ['o', 44, 50], ['o', 44, 10]]],
  E: ['carbon dioxide', 'Compound', [['o', 8, 16], ['c', 19, 16], ['o', 30, 16], ['o', 28, 36], ['c', 39, 36], ['o', 50, 36], ['o', 8, 50], ['c', 19, 50], ['o', 30, 50]]],
  F: ['salt water', 'Mixture', [['a', 14, 14], ['n', 44, 16], ['o', 30, 30], ['h', 22, 38], ['h', 38, 38], ['o', 12, 46], ['h', 4, 53], ['h', 20, 53], ['a', 48, 46]]] };
const boxArt = k => W().svg('svg', { viewBox: '0 0 60 60', class: 'way-box', 'aria-hidden': 'true' }, BOX[k.slice(-1)][2].map(([c, x, y]) => dot(x, y, c === 'h' ? 4 : 6, 'atom-' + c)));
const BOXES = Object.keys(BOX).map(k => 'Box ' + k);
G('classify', 'Sort six samples by looking only at their particles.', { won: 'One kind of atom: element. Joined kinds: compound. Not joined: mixture.', name: 'sort', options: { items: BOXES, groups: ['Element', 'Compound', 'Mixture'], art: boxArt },
  sync: s => { const last = Object.keys(s.in).pop(); return last ? { s: BOX[last.slice(-1)][0] } : {}; }, reached: s => BOXES.every(b => s.in[b] === BOX[b.slice(-1)][1]), solve: { in: Object.fromEntries(BOXES.map(b => [b, BOX[b.slice(-1)][1]])) } },
  'Is brass, a mix of copper and zinc, a compound?', ['Yes', 'No'], 1, 'The atoms are mixed, not joined in a fixed ratio. Brass is a mixture.',
  '<rect x="40" y="15" width="90" height="90" rx="8" fill="none"/><rect x="190" y="15" width="90" height="90" rx="8" fill="none"/><circle cx="70" cy="45" r="11"/><circle cx="100" cy="75" r="11"/><circle cx="215" cy="50" r="11"/><circle cx="232" cy="50" r="11"/><circle cx="250" cy="82" r="7"/>');

const FIZZ = { magnesium: 14, zinc: 7, iron: 3, copper: 0 }, ORDER = { magnesium: 'Fastest', zinc: 'Second', iron: 'Third', copper: 'No fizz' };
const tube = m => { const n = m ? FIZZ[m] : 0, parts = [W().svg('path', { d: 'M125 8v90a25 25 0 0 0 50 0V8', class: 'glass' }), W().svg('path', { d: 'M127 40v58a23 23 0 0 0 46 0V40z', class: 'water' })];
  if (m) parts.push(W().svg('rect', { x: 138, y: 104, width: 24, height: 10, class: 'atom-a' })); for (let i = 0; i < n; i++) parts.push(dot(134 + (i * 13) % 34, 96 - (i * 17) % 54, 3 + i % 3, 'bubble'));
  return W().plate(300, 128, m ? m + ' in dilute acid: ' + (n ? n + ' bubbles' : 'no bubbles') : 'A tube of dilute acid', parts); };
G('reactivity', 'Drop each metal in acid, then put them in order.', { won: 'The more bubbles, the more reactive: magnesium, zinc, iron, then copper.', name: 'sort', options: { items: ['iron', 'copper', 'magnesium', 'zinc'], groups: ['Fastest', 'Second', 'Third', 'No fizz'], peek: tube },
  sync: s => (s.held ? { m: s.held, into: 'dilute acid' } : {}), reached: s => Object.keys(ORDER).every(m => s.in[m] === ORDER[m]), solve: { in: ORDER } },
  'Will copper push zinc out of its solution?', ['Yes', 'No'], 1, 'Copper is below zinc in the reactivity series.',
  '<path d="M80 15v70a18 18 0 0 0 36 0V15M200 15v70a18 18 0 0 0 36 0V15" fill="none"/><circle cx="92" cy="50" r="6"/><circle cx="104" cy="70" r="5"/><circle cx="96" cy="85" r="4"/><circle cx="218" cy="80" r="4"/>');

// periods 2 and 3 of the Periodic Table, from the lab's own data
const cells = () => CL_DATA.el.filter(e => e[0] >= 3 && e[0] <= 18).map(e => { const second = e[0] <= 10, i = e[0] - (second ? 3 : 11); return { x: i, y: second ? 0 : 1, label: e[1], name: e[2], en: e[4] }; });
G('periodic', 'Move to the element that grips electrons hardest.', { won: 'Fluorine holds electrons hardest. Grip rises across a period.', name: 'move', get options() { return { cells: cells(), start: 8, label: 'Periods 2 and 3 of the Periodic Table', show: c => W().el('div', { class: 'way-meter' }, W().el('span', { text: c.name + ': ' + (c.en == null ? 'no value' : 'electronegativity ' + c.en) }), W().el('meter', { min: 0, max: 4, value: c.en || 0 })) }; },
  sync: s => ({ along: s.at < 8 ? 'period 2' : 'period 3', prop: 'electronegativity' }), reached: s => s.at === 6, solve: { at: 6 } },
  'Across a period, do atoms get bigger or smaller?', ['Bigger', 'Smaller'], 1, 'The radius falls from sodium to chlorine.',
  '<path d="M40 20h240v80H40zM70 20v80M100 20v80M130 20v80M160 20v80M190 20v80M220 20v80M250 20v80M40 60h240" fill="none"/><circle cx="235" cy="40" r="12"/>');

// ---------- batch 2 ----------
const sortG = (id, goal, key, groups, extra, ask, options, answer, why, won, art) => G(id, goal, Object.assign({ name: 'sort', won, options: Object.assign({ items: Object.keys(key), groups }, extra.options), reached: s => Object.keys(key).every(k => s.in[k] === key[k]), solve: { in: key } }, extra.way), ask, options, answer, why, art);
const held = f => s => (s.held ? f(s.held) : {});
// what a test shows: a thermometer, a beaker, or a few words on a card
const card = (label, ...parts) => W().plate(300, 130, label, parts);
const thermo = (name, t, lo, hi, extra) => { const x = 20 + 260 * (t - lo) / (hi - lo); return card(name + ': ' + t + ' °C. ' + (extra || ''), W().word(150, 28, name + ': ' + t + ' °C'), W().svg('rect', { x: 20, y: 46, width: 260, height: 18, rx: 9, class: 'slot' }), W().svg('rect', { x: 20, y: 46, width: Math.max(12, x - 20), height: 18, rx: 9, class: 'pr' }), extra ? W().word(150, 100, extra) : null); };
const blank = words => W().plate(300, 64, words, W().word(150, 38, words));
const beaker = (label, n, flame) => card(label, W().svg('path', { d: 'M80 14v90a12 12 0 0 0 12 12h116a12 12 0 0 0 12-12V14', class: 'glass' }), W().svg('rect', { x: 82, y: 56, width: 136, height: 56, class: 'water' }), flame ? W().svg('path', { d: 'M150 20q-20 24 0 36q20-12 0-36', class: 'lilac' }) : null, Array.from({ length: n }, (_, i) => dot(96 + (i * 23) % 112, 66 + (i * 13) % 40, 3 + i % 3, 'bubble')), W().word(150, 127, label));

// the tube: ten marks, one for each 10 cm
G('diffusion', 'Mark where the two gases will meet, before the ring shows.', { name: 'move', hide: true, won: 'The ring forms about 59 cm from the ammonia end, because ammonia is lighter and faster.',
  options: { label: 'A 100 cm tube. Ammonia enters at the left, hydrogen chloride at the right.', cells: Array.from({ length: 10 }, (_, i) => ({ x: i, y: 0, label: String(i * 10 + 10), name: (i * 10) + ' to ' + (i * 10 + 10) + ' cm from the ammonia end' })), check: 'The ring will form here',
    say: i => i === 5 ? 'Yes.' : i < 5 ? 'Further from the ammonia end: ammonia is the faster gas.' : 'Nearer the ammonia end: the other gas also moves.', show: c => W().el('p', { text: 'NH₃ → ' + c.name + ' ← HCl' }) },
  sync: () => ({ L: 100 }), reached: s => s.put === 5, solve: { at: 5, put: 5 } },
  'Two new gases enter a tube. Which one gets further, the light one or the heavy one?', ['The light one', 'The heavy one'], 0, 'Lighter molecules move faster at the same temperature.',
  '<path d="M20 45h280v30H20z" fill="none"/><path d="M190 45v30" fill="none"/><circle cx="50" cy="60" r="9"/><circle cx="270" cy="60" r="13"/>');

const JOBS = { 'a window': 'glass', 'a raincoat': 'plastic', 'a cooking pot': 'steel', 'an electric wire': 'copper' }, NEEDS = { 'a window': 'see-through and waterproof', 'a raincoat': 'waterproof and able to bend', 'a cooking pot': 'strong and passes heat', 'an electric wire': 'carries electricity and bends' };
sortG('materials', 'Choose the right material for each job.', JOBS, ['glass', 'plastic', 'steel', 'copper'], { options: { peek: h => blank(h ? h + ' must be ' + NEEDS[h] : 'Tap a job to see what it needs') }, way: { hide: true, sync: held(h => ({ job: h })) } },
  'Would you make a bendy bridge from glass?', ['Yes', 'No'], 1, 'Glass breaks instead of bending.', 'Each material was chosen for its properties.',
  '<rect x="50" y="25" width="70" height="70" fill="none"/><path d="M85 25v70M50 60h70" fill="none"/><path d="M190 95l20-70h40l20 70z" fill="none"/>');

const WATER = { lithium: [5, 0], sodium: [10, 0], potassium: [18, 1] };
sortG('groups', 'Drop three metals in water, then rank how hard they react.', { lithium: 'Gentlest', sodium: 'Middle', potassium: 'Fiercest' }, ['Gentlest', 'Middle', 'Fiercest'],
  { options: { peek: h => beaker(h ? h + ' in water' : 'A beaker of water', h ? WATER[h][0] : 0, h && WATER[h][1]) }, way: { sync: held(h => ({ do: 'group 1 in water', m: h })) } },
  'Rubidium is below potassium in group 1. How will it react?', ['More fiercely', 'More gently'], 0, 'Reactivity rises down group 1.', 'Lithium, sodium, potassium: reactivity rises down the group.',
  '<path d="M90 30v65h60V30M180 30v65h60V30" fill="none"/><circle cx="110" cy="70" r="5"/><circle cx="205" cy="55" r="7"/><circle cx="220" cy="75" r="6"/>');

const SOLID = { diamond: [3500, 'does not conduct', 'Giant covalent'], graphite: [3500, 'conducts', 'Giant covalent'], 'silicon dioxide': [1700, 'does not conduct', 'Giant covalent'], 'sodium chloride': [800, 'conducts only when melted', 'Giant ionic'], ice: [0, 'does not conduct', 'Small molecules'], iodine: [114, 'does not conduct', 'Small molecules'] };
sortG('structures', 'Test each solid, then sort it by what holds it together.', Object.fromEntries(Object.entries(SOLID).map(([k, v]) => [k, v[2]])), ['Giant covalent', 'Giant ionic', 'Small molecules'],
  { options: { peek: h => h ? thermo(h + ' melts at', SOLID[h][0], 0, 3600, 'It ' + SOLID[h][1] + '.') : blank('Tap a solid to melt it and test it') }, way: { hide: true, sync: held(h => ({ s: h })) } },
  'A solid melts at 90 °C and does not conduct. What is it likely to be?', ['Small molecules', 'Giant ionic'], 0, 'Weak forces between molecules break at low temperatures.', 'High melting: giant. Conducts when melted: ionic. Low melting: small molecules.',
  '<path d="M60 90l30-60 30 60zM90 30v60M190 30h60v60h-60zM190 60h60M220 30v60" fill="none"/><circle cx="90" cy="30" r="8"/><circle cx="220" cy="60" r="8"/>');

const INK = { 'Pen A': 0.3, 'Pen B': 0.6, 'Pen C': 0.8 };
const paper = st => { const col = (x, name, rf, on) => [dot(x, 104, 5, 'atom-c'), on ? dot(x, 104 - 90 * rf, 9, 'atom-n') : null, W().word(x, 126, name)]; return W().plate(300, 134, 'Chromatography paper. The note’s ink rose to 0.6.', [W().svg('path', { d: 'M10 104h280M10 14h280', class: 'orbit' }), col(45, 'note', 0.6, true), Object.entries(INK).map(([n, rf], i) => col(115 + 70 * i, n, rf, st.used.includes(i)))]); };
G('purity', 'Which pen wrote the note? Run inks and compare.', { name: 'case', won: 'Pen B’s spot rose as far as the note’s: the same Rf, 0.6.', options: { art: paper, prompt: 'Which pen wrote it?', answer: 'Pen B', suspects: Object.keys(INK), tests: Object.entries(INK).map(([n, rf]) => ({ name: 'Run ' + n, clue: 'spot rose ' + rf + ' of the way' })) },
  sync: s => (s.used.length ? { spot: +(7 * Object.values(INK)[s.used[s.used.length - 1]]).toFixed(1), front: 7 } : {}), reached: s => s.guess === 'Pen B' && s.used.includes(1), solve: { used: [1], guess: 'Pen B' } },
  'A solid melts anywhere from 76 to 80 °C. Is it pure?', ['Yes', 'No'], 1, 'A pure solid melts sharply at one temperature.',
  '<path d="M80 15h160v90H80z" fill="none"/><circle cx="120" cy="50" r="10"/><circle cx="160" cy="70" r="10"/><circle cx="200" cy="35" r="10"/>');

const STEPS = ['Settle', 'Filter', 'Chlorine'];
G('water', 'Build a line that makes river water clear and safe.', { name: 'build', won: 'Settle, filter, then kill germs: clear and safe, though salt stays in.', options: { start: { line: [] }, scene: (s, change) => {
  const has = n => s.line.includes(n), mud = has('Settle') ? (has('Filter') ? 0 : 6) : has('Filter') ? 4 : 18, germs = has('Chlorine') && s.line.indexOf('Chlorine') > s.line.indexOf('Filter') && has('Filter') ? 0 : 7;
  const parts = [W().svg('rect', { x: 205, y: 20, width: 80, height: 100, class: 'water' }), Array.from({ length: mud }, (_, i) => dot(212 + (i * 29) % 68, 40 + (i * 17) % 74, 4, 'mud')), Array.from({ length: germs }, (_, i) => dot(215 + (i * 41) % 62, 30 + (i * 23) % 80, 3, 'pr')), W().word(245, 136, 'your water')];
  [0, 1, 2].forEach(i => parts.push(W().hit(W().svg('g', {}, W().svg('rect', { x: 6 + i * 64, y: 45, width: 58, height: 46, rx: 6, class: s.line[i] ? 'metal' : 'slot' }), W().word(35 + i * 64, 73, s.line[i] || String(i + 1))), s.line[i] ? 'Take out ' + s.line[i] : 'Empty step ' + (i + 1), 'w' + i, () => change({ line: s.line.filter((_, j) => j !== i) }))));
  return [W().plate(300, 142, 'Treatment line: ' + (s.line.join(', ') || 'empty') + '. Brown dots are mud, red dots are germs.', parts), W().el('div', { class: 'way-parts' }, STEPS.filter(n => !has(n)).map(n => more('+ ' + n, 'p' + n, () => change({ line: s.line.concat(n) })))), W().el('p', { role: 'status', text: s.line.length === 3 ? (s.line.join() === STEPS.join() ? 'Clear and safe.' : 'Not yet. Tap a step to take it out and try another order.') : 'Add three steps in order. Brown dots: mud. Red dots: germs.' })];
} }, sync: s => ({ settle: s.line.includes('Settle') ? 'yes' : 'no', filter: s.line.includes('Filter') ? 'yes' : 'no', kill: s.line.includes('Chlorine') ? 'add chlorine' : 'nothing' }), reached: s => s.line.join() === STEPS.join(), solve: { line: STEPS } },
  'Sea water is boiled. Is it still salty?', ['Yes', 'No'], 0, 'Boiling kills germs, but the salt stays in the pot.',
  '<path d="M20 40h70v50H20zM125 40h70v50h-70zM230 40h70v50h-70zM90 65h35M195 65h35" fill="none"/>');

G('covalent', 'Share electrons until water is built.', { name: 'build', won: 'Two shared pairs join two hydrogens to oxygen: H₂O.', options: { start: { h: 0, bond: [0, 0], say: 'Add a hydrogen atom.' }, scene: (s, change) => {
  const parts = [dot(150, 100, 30, 'gas'), W().word(150, 107, 'O')], at = [[62, 100], [238, 100]];
  for (let i = 0; i < 6 - s.bond[0] - s.bond[1]; i++) { const [x, y] = [[120, 58], [145, 50], [170, 56], [120, 142], [145, 150], [170, 144]][i]; parts.push(dot(x, y, 6, 'own')); }
  for (let i = 0; i < s.h; i++) { const [x, y] = at[i], side = i ? 1 : -1; parts.push(dot(x, y, 20, 'metal'), W().word(x, y + 6, 'H'));
    if (s.bond[i]) parts.push(dot(150 + 48 * side, 92, 7, 'el'), dot(150 + 48 * side, 108, 7, 'own'));
    else parts.push(W().hit(dot(x - 32 * side, y, 11, 'el'), 'Share this electron with oxygen', 'b' + i, () => { const bond = s.bond.slice(); bond[i] = 1; change({ bond, say: 'One pair is shared.' }); })); }
  return [W().plate(300, 190, 'Oxygen with ' + s.h + ' hydrogen atoms, ' + (s.bond[0] + s.bond[1]) + ' shared pairs', parts), W().el('div', { class: 'way-parts' }, s.h < 2 ? more('+ hydrogen', 'ah', () => change({ h: s.h + 1, say: 'Tap the blue electron to share it.' })) : null), W().el('p', { role: 'status', text: s.say })];
} }, sync: s => (s.bond[0] && s.bond[1] ? { s: 'H2O' } : {}), reached: s => s.bond[0] === 1 && s.bond[1] === 1, solve: { h: 2, bond: [1, 1] } },
  'Chlorine has 7 outer electrons. How many pairs join two chlorine atoms?', ['1', '2'], 0, 'Each needs one more, so they share one pair.',
  '<circle cx="160" cy="60" r="28" fill="none"/><circle cx="95" cy="60" r="18" fill="none"/><circle cx="225" cy="60" r="18" fill="none"/><circle cx="122" cy="52" r="6"/><circle cx="122" cy="68" r="6"/><circle cx="198" cy="52" r="6"/><circle cx="198" cy="68" r="6"/>');

G('shapes', 'Three electron pairs push apart. Place them as far apart as they go.', { name: 'build', won: 'Three pairs sit 120° apart: a flat triangle, as in BF₃.', options: { start: { at: [] }, scene: (s, change) => {
  const parts = [dot(110, 110, 22, 'metal'), W().word(110, 117, 'B')];
  for (let i = 0; i < 12; i++) { const [x, y] = ring(i, 12, 80, 110, 110), on = s.at.includes(i); if (on) parts.push(W().svg('line', { x1: 110, y1: 110, x2: x, y2: y, class: 'arrow' })); parts.push(W().hit(dot(x, y, 15, on ? 'el' : 'slot'), (on ? 'Take out the pair at ' : 'Put a pair at ') + (i || 12) + ' o’clock', 'o' + i, () => change({ at: on ? s.at.filter(j => j !== i) : s.at.length < 3 ? s.at.concat(i) : s.at }))); }
  const a = s.at.slice().sort((x, y) => x - y), gap = a.length > 1 ? Math.min(...a.map((v, i) => ((a[(i + 1) % a.length] - v + 12) % 12) * 30)) : 360;
  return [W().plate(220, 220, s.at.length + ' pairs placed, closest ' + gap + ' degrees apart', parts), W().el('p', { role: 'status', text: s.at.length < 3 ? 'Placed ' + s.at.length + ' of 3.' : gap === 120 ? 'As far apart as they go.' : 'Two pairs are only ' + gap + '° apart. They would push further.' })];
} }, sync: s => (s.at.length === 3 ? { mol: 'BF3' } : {}), reached: s => s.at.length === 3 && s.at.every(i => s.at.includes((i + 4) % 12)), solve: { at: [0, 4, 8] } },
  'Two pairs push apart. What angle is between them?', ['180°', '90°'], 0, 'Opposite sides are as far apart as possible.',
  '<circle cx="160" cy="60" r="16"/><path d="M160 60V8M160 60l45 35M160 60l-45 35" fill="none"/><circle cx="160" cy="10" r="9"/><circle cx="208" cy="97" r="9"/><circle cx="112" cy="97" r="9"/>');

// ---------- batch 3 ----------
const SIZE = { fluorine: 9, chlorine: 15, bromine: 20, iodine: 25 };
const pair = h => card(h ? h + ' molecule, drawn to size' : 'Tap a molecule to see its size', h ? [dot(150 - SIZE[h], 60, SIZE[h], 'atom-a'), dot(150 + SIZE[h], 60, SIZE[h], 'atom-a'), W().word(150, 118, h + ' molecule')] : W().word(150, 70, 'Tap a molecule to see its size'));
sortG('imf', 'Rank four elements by boiling point, using only molecule size.', { fluorine: 'Boils lowest', chlorine: 'Second', bromine: 'Third', iodine: 'Boils highest' }, ['Boils lowest', 'Second', 'Third', 'Boils highest'],
  { options: { items: ['bromine', 'fluorine', 'iodine', 'chlorine'], peek: pair }, way: { hide: true, sync: () => ({ fam: 'halogens' }) } },
  'Butane is a longer molecule than methane. Which boils higher?', ['Butane', 'Methane'], 0, 'Longer molecules touch more, so they hold each other more strongly.', 'Bigger molecules have more electrons, so stronger forces and higher boiling points.',
  '<circle cx="60" cy="60" r="9"/><circle cx="78" cy="60" r="9"/><circle cx="135" cy="60" r="16"/><circle cx="167" cy="60" r="16"/><circle cx="235" cy="60" r="26"/><circle cx="285" cy="60" r="26"/>');

const nextG = (id, goal, won, draw, end, steps, start, ask, options, answer, why, art) => G(id, goal, { name: 'next', won, hide: true, start, options: { draw, end, steps }, reached: s => s.done === steps.length, solve: { done: steps.length } }, ask, options, answer, why, art);
const step = (show, ask, right, ...wrong) => ({ show, ask, choices: [{ text: right, right: true }, ...wrong.map(([text, why]) => ({ text, why }))] });
const heap = (x, y, n, cls, w) => Array.from({ length: n }, (_, i) => dot(x + (i % w) * 13, y + Math.floor(i / w) * 13, 5, cls));

nextG('mole', 'Count the particles in 36 g of water, move by move.', '36 g of water is 2 moles, which is about 1.2 × 10²⁴ molecules.',
  d => card('36 g of water', W().word(60, 30, '36 g'), W().svg('path', { d: 'M25 45v60h70V45', class: 'glass' }), W().svg('rect', { x: 27, y: 68, width: 66, height: 35, class: 'water' }), d > 1 ? [W().word(190, 30, '2 moles'), heap(150, 50, 24, 'atom-o', 4), heap(215, 50, 24, 'atom-o', 4)] : d ? W().word(190, 70, '1 mole = 18 g') : null), 'N = 2 × 6.02 × 10²³ = 1.2 × 10²⁴ molecules.',
  [step('36 g of H₂O. H = 1, O = 16.', 'What is one mole of water?', '18 g', ['17 g', 'Water has two hydrogen atoms: 1 + 1 + 16.'], ['36 g', 'That is the sample, not one mole.']), step('1 mole = 18 g', 'How many moles are in 36 g?', '36 ÷ 18 = 2', ['36 × 18', 'Divide the mass by the mass of one mole.'], ['18 ÷ 36', 'That is upside down.']), step('2 moles', 'How many molecules?', '2 × 6.02 × 10²³', ['6.02 × 10²³ ÷ 2', 'Two moles hold twice as many.'], ['36 × 6.02 × 10²³', 'Use moles, not grams.'])],
  { f: 'H2O', m: 36 }, 'Which has more molecules: 18 g of water or 44 g of carbon dioxide?', ['Water', 'They have the same number'], 1, 'Each is one mole.',
  '<path d="M60 40v60h70V40" fill="none"/><circle cx="190" cy="55" r="8"/><circle cx="215" cy="55" r="8"/><circle cx="240" cy="55" r="8"/><circle cx="200" cy="80" r="8"/><circle cx="230" cy="80" r="8"/>');

const TWO = d => card('10 moles of hydrogen and 3 of oxygen', W().word(75, 20, '10 mol H₂'), heap(20, 34, d > 2 ? 4 : 10, 'atom-h', 10), W().word(75, 78, '3 mol O₂'), heap(50, 92, d > 2 ? 0 : 3, 'atom-o', 3), d > 2 ? W().word(240, 20, '6 mol H₂O') : null, d > 2 ? heap(215, 40, 6, 'water-dot', 3) : null);
nextG('limiting', 'Find which gas runs out, and how much water you get.', 'Oxygen runs out first: 6 mol of water, with 4 mol of hydrogen left over.', TWO, '6 mol of water. 4 mol of H₂ are left.',
  [step('2H₂ + O₂ → 2H₂O. You have 10 mol H₂ and 3 mol O₂.', 'How many times can the reaction run on the hydrogen?', '10 ÷ 2 = 5', ['10', 'Each run uses 2 H₂.']), step('Hydrogen: 5 runs.', 'And on the oxygen?', '3 ÷ 1 = 3', ['3 ÷ 2 = 1.5', 'Each run uses only 1 O₂.']), step('H₂: 5 runs. O₂: 3 runs.', 'Which runs out first?', 'Oxygen', ['Hydrogen', 'Hydrogen could run 5 times, oxygen only 3.']), step('3 runs happen.', 'How much water?', '3 × 2 = 6 mol', ['3 mol', 'Each run makes 2 H₂O.'])],
  { a: 10, b: 3 }, 'N₂ + 3H₂ → 2NH₃. With 1 mol N₂ and 6 mol H₂, which runs out?', ['Nitrogen', 'Hydrogen'], 0, '1 mol of nitrogen needs only 3 mol of hydrogen.',
  '<circle cx="60" cy="40" r="9"/><circle cx="85" cy="40" r="9"/><circle cx="110" cy="40" r="9"/><circle cx="135" cy="40" r="9"/><circle cx="72" cy="80" r="11"/><path d="M180 60h60m-10-10 10 10-10 10" fill="none"/>');

const move = d => card('Electrons moving from zinc to copper ions', dot(70, 65, 34, 'metal'), W().word(70, 71, d ? 'Zn²⁺' : 'Zn'), dot(230, 65, 34, 'gas'), W().word(230, 71, d > 1 ? 'Cu' : 'Cu²⁺'), [0, 1].map(i => dot(d > 1 ? 196 : d ? 140 + i * 20 : 104, d > 1 ? 45 + i * 40 : 45 + i * 40, 9, 'el')), d === 1 ? W().word(150, 118, '2 electrons on the move') : null);
nextG('redox', 'Move the electrons from zinc to copper, step by step.', 'Zinc lost 2 electrons (oxidised). Copper ions gained them (reduced).', move, 'Zn + Cu²⁺ → Zn²⁺ + Cu.',
  [step('Zinc is dropped into blue copper sulfate solution.', 'What does a zinc atom do?', 'Loses 2 electrons', ['Gains 2 electrons', 'Zinc becomes Zn²⁺, which is positive.'], ['Loses 2 protons', 'Protons never leave in a chemical change.']), step('Zn → Zn²⁺ + 2e⁻', 'Where do the electrons go?', 'To the copper ion', ['To the water', 'The copper ion takes them.']), step('Cu²⁺ + 2e⁻ → Cu', 'Which one was oxidised?', 'Zinc', ['Copper', 'Oxidation is losing electrons.'])],
  { r: 'zinc in copper sulfate' }, 'Magnesium burns to Mg²⁺. Is magnesium oxidised or reduced?', ['Oxidised', 'Reduced'], 0, 'It loses two electrons.',
  '<circle cx="80" cy="60" r="30" fill="none"/><circle cx="240" cy="60" r="30" fill="none"/><circle cx="140" cy="50" r="7"/><circle cx="165" cy="70" r="7"/><path d="M180 40l20 10-20 10" fill="none"/>');

const LITMUS = { 'soap water': { 'Red litmus': ['turns blue', 'water'], 'Blue litmus': ['stays blue', 'water'], 'Universal indicator': ['turns blue: pH about 10', 'atom-n'] } };
const tubeOf = st => { const t = ['Red litmus', 'Blue litmus', 'Universal indicator'], last = t[st.used[st.used.length - 1]], cls = last ? (last === 'Universal indicator' || last === 'Red litmus' ? 'atom-n' : 'atom-n') : 'water'; return W().plate(300, 150, last ? last + ' ' + LITMUS['soap water'][last][0] : 'An unknown liquid', W().svg('path', { d: 'M130 10v80a20 20 0 0 0 40 0V10', class: 'glass' }), W().svg('path', { d: 'M132 45v45a18 18 0 0 0 36 0V45z', class: cls }), W().word(150, 126, last ? last : 'Unknown liquid'), last ? W().word(150, 144, LITMUS['soap water'][last][0]) : null); };
G('acids', 'Name the mystery liquid from the colours it makes.', { name: 'case', hide: true, won: 'Blue universal indicator means pH about 10: soap water.', options: { art: tubeOf, prompt: 'What is the liquid?', answer: 'Soap water', suspects: ['Lemon juice', 'Vinegar', 'Pure water', 'Soap water', 'Oven cleaner'], tests: Object.entries(LITMUS['soap water']).map(([name, v]) => ({ name, clue: v[0] })) },
  sync: s => (s.guess === 'Soap water' ? { liq: 'soap water', ind: 'universal indicator' } : {}), reached: s => s.guess === 'Soap water' && s.used.includes(2), solve: { used: [2], guess: 'Soap water' } },
  'A liquid turns universal indicator red. What is it?', ['An acid', 'An alkali'], 0, 'Red means strongly acidic.',
  '<path d="M140 15v70a20 20 0 0 0 40 0V15" fill="none"/><path d="M142 55h36v30a18 18 0 0 1-36 0z"/>');

G('kc', 'Mark where the HI line will level off.', { name: 'move', hide: true, won: 'HI levels off at 0.4 mol/dm³: then Kc = 0.4² ÷ (0.2 × 0.2) = 4.', start: { h: 0.4, i: 0.4, p: 0, K: 4 },
  options: { label: 'HI concentration at the end. Start: 0.4 of hydrogen and 0.4 of iodine. Kc = 4.', cells: Array.from({ length: 9 }, (_, i) => ({ x: i, y: 0, label: '.' + i, name: 'HI ends at 0.' + i })), check: 'The line levels off here', say: i => i === 4 ? 'Yes.' : i < 4 ? 'Higher: Kc above 1 means plenty of product.' : 'Lower: each HI uses up H₂ and I₂.',
    show: c => { const v = +c.label.slice(1) || 0, y = 110 - v * 0.1 * 110; return card('H₂ + I₂ ⇌ 2HI. ' + c.name, W().svg('path', { d: 'M20 10v100h260', class: 'orbit' }), W().svg('path', { d: 'M20 110C60 ' + y + ' 120 ' + y + ' 280 ' + y, class: 'curve' }), W().word(150, 126, 'Start 0.4 + 0.4. HI ends at 0.' + v)); } },
  reached: s => s.put === 4, solve: { at: 4, put: 4 } },
  'Kc is very large. At the end, is there mostly product or reactant?', ['Product', 'Reactant'], 0, 'A large Kc means the balance lies to the right.',
  '<path d="M40 15v90h250" fill="none"/><path d="M40 105C90 40 160 40 290 40" fill="none"/>');

const TEST = { magnesium: ['yes', 'no', 'Basic'], sodium: ['yes', 'no', 'Basic'], sulfur: ['no', 'yes', 'Acidic'], 'carbon (plenty of air)': ['no', 'yes', 'Acidic'], aluminium: ['yes', 'yes', 'Both'] };
sortG('oxides', 'Burn each element, test its oxide, then sort it.', Object.fromEntries(Object.entries(TEST).map(([k, v]) => [k, v[2]])), ['Acidic', 'Basic', 'Both'],
  { options: { peek: h => blank(h ? 'Reacts with acid: ' + TEST[h][0] + '. With alkali: ' + TEST[h][1] + '.' : 'Tap an element to burn it') }, way: { hide: true, sync: held(h => ({ x: h })) } },
  'Calcium is a metal. What kind of oxide does it make?', ['Basic', 'Acidic'], 0, 'Most metal oxides are basic.', 'Reacts with acid: basic. With alkali: acidic. With both: amphoteric.',
  '<path d="M60 90q-10-40 30-70q0 30 20 30q10 30-20 45z"/><path d="M190 40h90v20h-90z" fill="none"/><path d="M190 70h90v20h-90z"/>');

// before and after, as particles: the same ones rearranged, or joined into something new
const CHANGE = { 'ice melting': 0, 'glass breaking': 0, 'salt dissolving': 0, 'iron rusting': 1, 'wood burning': 1, 'milk turning sour': 1 };
const before = h => { const n = CHANGE[h], parts = [W().svg('path', { d: 'M135 60h30m-8-8 8 8-8 8', class: 'arrow' }), W().word(65, 122, 'before'), W().word(230, 122, 'after')];
  for (let i = 0; i < 4; i++) { const x = 30 + (i % 2) * 45, y = 25 + Math.floor(i / 2) * 45; parts.push(dot(x, y, 10, 'atom-a'), dot(x + 16, y, 10, 'atom-a'), dot(x + 8, y + 18, 7, 'atom-o')); }
  for (let i = 0; i < 4; i++) { const x = 195 + (i % 2) * 55 + (n ? 0 : i * 4), y = 25 + Math.floor(i / 2) * 45; if (n) parts.push(dot(x, y, 10, 'atom-a'), dot(x + 14, y, 7, 'atom-o'), dot(x + 6, y + 18, 10, 'atom-a')); else parts.push(dot(x, y + 6, 10, 'atom-a'), dot(x + 16, y + 6, 10, 'atom-a'), dot(x + 8, y - 12, 7, 'atom-o')); }
  return card(h + (n ? ': the particles have joined in a new way' : ': the same groups, only moved'), h ? parts : W().word(150, 70, 'Tap a change to look closely')); };
sortG('reactions', 'Look closely at each change: is anything new made?', Object.fromEntries(Object.entries(CHANGE).map(([k, v]) => [k, v ? 'New substance' : 'Same substance'])), ['Same substance', 'New substance'],
  { options: { peek: before }, way: { hide: true, sync: held(h => ({ s: h })) } },
  'Water boils into steam. Is a new substance made?', ['Yes', 'No'], 1, 'Steam is still water, with its particles further apart.', 'When particles join in new ways, a new substance is made. Otherwise the change is physical.',
  '<circle cx="70" cy="50" r="10"/><circle cx="90" cy="50" r="10"/><path d="M140 60h40m-10-10 10 10-10 10" fill="none"/><circle cx="230" cy="70" r="10"/><circle cx="246" cy="55" r="8"/>');

// ---------- batch 4 ----------
const caseG = (id, goal, won, c, extra, ask, options, answer, why, art) => G(id, goal, Object.assign({ name: 'case', won, hide: true, options: { prompt: c.prompt, answer: c.answer, suspects: c.suspects, tests: c.tests, art: c.art }, reached: s => s.guess === c.answer && s.used.length > 0, solve: { used: [c.tests.length - 1], guess: c.answer } }, extra), ask, options, answer, why, art);
const last = (st, c) => c.tests[st.used[st.used.length - 1]];
// a jar, a tube or a card that shows the latest clue
const shows = (start, cls) => c => st => { const t = last(st, c); return card(t ? t.name + ': ' + t.clue : start, W().svg('path', { d: 'M125 8v70a25 25 0 0 0 50 0V8', class: 'glass' }), W().svg('path', { d: 'M127 40v38a23 23 0 0 0 46 0V40z', class: t && t.cls || cls }), t && t.solid ? W().svg('path', { d: 'M132 88a19 14 0 0 0 36 0z', class: 'atom-a' }) : null, t && t.bubbles ? Array.from({ length: 8 }, (_, i) => dot(134 + (i * 13) % 34, 84 - (i * 11) % 38, 3, 'bubble')) : null, W().word(150, 122, t ? t.clue : start)); };
const made = c => { c.art = c.make(c); return c; };

caseG('salts', 'A salt will not dissolve. Choose how to make it, after testing.', 'Barium sulfate is insoluble, so it is made by precipitation: mix two solutions, filter, wash, dry.',
  made({ make: shows('Barium sulfate in water', 'water'), prompt: 'How should it be made?', answer: 'Precipitation', suspects: ['Titration', 'Excess solid', 'Precipitation'], tests: [{ name: 'Shake with water', clue: 'it stays as a white solid', solid: true }, { name: 'Add more water', clue: 'still a solid', solid: true }] }), { sync: s => (s.guess === 'Precipitation' ? { s: 'barium sulfate' } : {}) },
  'Sodium chloride dissolves and comes from an acid and an alkali. Method?', ['Titration', 'Precipitation'], 0, 'Both starting liquids dissolve, so measure them exactly.',
  '<path d="M100 20v60a30 30 0 0 0 60 0V20M200 40l30 40 30-40z" fill="none"/><path d="M110 85a20 15 0 0 0 40 0z"/>');

caseG('carbonates', 'Which gas makes limewater milky? Test the clues.', 'Carbon dioxide turns limewater milky, as solid calcium carbonate forms.',
  made({ make: shows('A tube of clear limewater', 'water'), prompt: 'Which gas is it?', answer: 'Carbon dioxide', suspects: ['Oxygen', 'Hydrogen', 'Carbon dioxide'], tests: [{ name: 'Lighted splint', clue: 'the flame goes out' }, { name: 'Glowing splint', clue: 'it does not relight' }, { name: 'Bubble into limewater', clue: 'it turns milky', cls: 'milky', bubbles: true }] }), { sync: s => (s.used.includes(2) ? { step: 'bubble carbon dioxide through limewater' } : {}) },
  'Limestone is heated strongly. What is left behind?', ['Quicklime', 'Salt'], 0, 'Calcium carbonate breaks into quicklime and carbon dioxide.',
  '<path d="M130 15v70a30 30 0 0 0 60 0V15" fill="none"/><circle cx="150" cy="75" r="5"/><circle cx="168" cy="55" r="6"/><circle cx="155" cy="40" r="4"/>');

const EN = { Mg: -2.36, Zn: -0.76, Fe: -0.44, Cu: 0.34, Ag: 0.8 };
const volts = s => (s.left && s.right ? +(EN[s.right] - EN[s.left]).toFixed(2) : 0);
G('galvanic', 'Build a cell with more than 3 volts.', { name: 'build', won: 'Magnesium and silver are far apart in the series, so the voltage is high: 3.16 V.', hide: true, options: { start: { left: '', right: '' }, scene: (s, change) => {
  const jar = (x, m, side) => [W().svg('path', { d: 'M' + (x - 45) + ' 55v70h90V55', class: 'glass' }), W().svg('rect', { x: x - 43, y: 80, width: 86, height: 43, class: 'water' }), W().svg('rect', { x: x - 11, y: 45, width: 22, height: 62, class: m ? 'atom-a' : 'slot' }), W().word(x, 142, m || side)];
  return [W().plate(300, 150, 'Cell with ' + (s.left || 'no metal') + ' and ' + (s.right || 'no metal') + ': ' + volts(s) + ' volts', [W().svg('path', { d: 'M75 45V22h150v23', class: 'orbit' }), dot(150, 22, 18, 'metal'), W().word(150, 27, 'V'), jar(75, s.left, 'left (−)'), jar(225, s.right, 'right (+)'), W().word(150, 70, s.left && s.right ? volts(s) + ' V' : '')]),
    ...['left', 'right'].map(side => W().el('div', { class: 'way-parts', role: 'group', 'aria-label': side + ' metal' }, W().el('span', { text: side + ': ' }), Object.keys(EN).map(m => more(m, side + m, () => change({ [side]: m })))))];
} }, sync: s => (s.left && s.right && s.left !== s.right ? { a: s.left, b: s.right } : {}), reached: s => volts(s) > 3, solve: { left: 'Mg', right: 'Ag' } },
  'In a zinc and copper cell, which metal dissolves?', ['Zinc', 'Copper'], 0, 'Zinc gives up its electrons more readily.',
  '<path d="M40 40v60h80V40M200 40v60h80V40M80 40V15h160v25" fill="none"/><path d="M72 30h16v55H72zM232 30h16v55h-16z"/>');

G('organicnames', 'Build butan-2-ol: four carbons, with OH on the second.', { name: 'build', won: 'Four carbons is "but", a single bond is "an", and OH on carbon 2 is "2-ol".', hide: true, options: { start: { n: 1, oh: 0 }, scene: (s, change) => {
  const parts = []; for (let i = 0; i < s.n; i++) { const x = 30 + i * 46; if (i) parts.push(W().svg('line', { x1: x - 46, y1: 70, x2: x, y2: 70, class: 'arrow' })); parts.push(W().hit(W().svg('g', {}, dot(x, 70, 18, 'metal'), W().word(x, 76, 'C')), 'Put the OH on carbon ' + (i + 1), 'c' + i, () => change({ oh: i + 1 }))); if (s.oh === i + 1) parts.push(W().svg('line', { x1: x, y1: 52, x2: x, y2: 32, class: 'arrow' }), dot(x, 22, 16, 'gas'), W().word(x, 27, 'OH')); parts.push(W().word(x, 112, String(i + 1))); }
  return [W().plate(300, 122, s.n + ' carbons' + (s.oh ? ', OH on carbon ' + s.oh : ''), parts), W().el('div', { class: 'way-parts' }, more('+ carbon', 'ac', () => change({ n: Math.min(6, s.n + 1) })), more('− carbon', 'rc', () => change({ n: Math.max(1, s.n - 1), oh: s.oh >= s.n ? 0 : s.oh }))), W().el('p', { role: 'status', text: 'Tap a carbon to give it the OH group.' })];
} }, sync: s => (s.n === 4 && s.oh ? { mode: 'a molecule', kind: 'alcohol', n: 4, pos: s.oh > 2 ? 5 - s.oh : s.oh } : {}), reached: s => s.n === 4 && (s.oh === 2 || s.oh === 3), solve: { n: 4, oh: 2 } },
  'Three carbons with OH on the end one. What is its name?', ['Propan-1-ol', 'Propan-3-ol'], 0, 'Count from the end nearer the group.',
  '<circle cx="80" cy="70" r="16"/><circle cx="130" cy="70" r="16"/><circle cx="180" cy="70" r="16"/><circle cx="230" cy="70" r="16"/><path d="M80 70h150M130 70V30" fill="none"/><circle cx="130" cy="25" r="10"/>');

const BRANCH = { pentane: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], '2-methylbutane': [[0, 0], [1, 0], [2, 0], [3, 0], [1, -1]], '2,2-dimethylpropane': [[0, 0], [1, 0], [2, 0], [1, -1], [1, 1]] };
const shape = h => card(h ? h : 'Tap a molecule to see its shape', h ? [BRANCH[h].map(([x, y]) => dot(90 + x * 34, 60 + y * 34, 16, 'atom-c')), W().word(150, 126, h)] : W().word(150, 70, 'Tap a molecule to see its shape'));
sortG('organicprops', 'Rank three C₅H₁₂ liquids by boiling point, from their shapes.', { pentane: 'Boils highest', '2-methylbutane': 'Middle', '2,2-dimethylpropane': 'Boils lowest' }, ['Boils lowest', 'Middle', 'Boils highest'],
  { options: { items: ['2-methylbutane', '2,2-dimethylpropane', 'pentane'], peek: shape }, way: { hide: true, sync: () => ({ set: 'branching (C₅H₁₂)' }) } },
  'Which boils higher: methane or octane?', ['Octane', 'Methane'], 0, 'A longer chain has more contact between molecules.', 'Long straight chains touch more. Branched balls touch less and boil lower.',
  '<circle cx="50" cy="60" r="12"/><circle cx="74" cy="60" r="12"/><circle cx="98" cy="60" r="12"/><circle cx="220" cy="60" r="12"/><circle cx="220" cy="36" r="12"/><circle cx="244" cy="60" r="12"/><circle cx="196" cy="60" r="12"/>');

caseG('organicreact', 'Find what turns ethene into ethanol.', 'Ethene and steam, with an acid catalyst, make ethanol.',
  made({ make: shows('Ethene gas. What must be added?', 'water'), prompt: 'What should be added?', answer: 'Steam and acid catalyst', suspects: ['Hydrogen and nickel', 'Bromine', 'Steam and acid catalyst'], tests: [{ name: 'Try hydrogen with nickel', clue: 'you get ethane' }, { name: 'Try bromine water', clue: 'brown colour disappears' }, { name: 'Try steam with acid', clue: 'you get ethanol', bubbles: true }] }), { sync: s => (s.guess === 'Steam and acid catalyst' ? { r: 'ethene + steam (addition)' } : {}) },
  'Ethane reacts with chlorine. What does it need?', ['Ultraviolet light', 'Nothing'], 0, 'Light starts the reaction.',
  '<circle cx="100" cy="60" r="16"/><circle cx="135" cy="60" r="16"/><path d="M100 52h35M100 68h35M180 60h40m-10-10 10 10-10 10" fill="none"/>');

G('alcohols', 'Join an alcohol and an acid: what splits off?', { name: 'build', won: 'The alcohol and acid join into an ester, and one water molecule comes off.', hide: true, options: { start: { off: [] }, scene: (s, change) => {
  const has = n => s.off.includes(n), bit = (x, label, key, cls) => has(key) ? null : W().hit(W().svg('g', {}, dot(x, 55, 17, cls), W().word(x, 61, label)), 'Take off ' + label, key, () => change({ off: s.off.concat(key) })), done = has('oh') && has('h');
  const parts = [dot(48, 55, 30, 'metal'), W().word(48, 61, 'acid'), dot(252, 55, 30, 'gas'), W().word(252, 61, 'alcohol', { class: 'small' }), done ? W().svg('line', { x1: 78, y1: 55, x2: 222, y2: 55, class: 'arrow' }) : [bit(98, 'OH', 'oh', 'slot'), bit(202, 'H', 'h', 'slot')], done ? [dot(150, 120, 20, 'water'), W().word(150, 126, 'H₂O')] : null, W().word(150, 24, done ? 'an ester' : '')];
  return [W().plate(300, 148, done ? 'An ester and a water molecule' : 'An acid with its OH and an alcohol with its H', parts), W().el('p', { role: 'status', text: done ? 'They join, and water comes off.' : 'Tap one part off the acid and one off the alcohol.' })];
} }, sync: s => (s.off.length === 2 ? { do: 'make an ester' } : {}), reached: s => s.off.length === 2, solve: { off: ['oh', 'h'] } },
  'Glucose is fermented. Which two substances form?', ['Ethanol and carbon dioxide', 'Ethanol and oxygen'], 0, 'Yeast turns sugar into ethanol and carbon dioxide, without oxygen.',
  '<circle cx="90" cy="60" r="28"/><circle cx="230" cy="60" r="28" fill="none"/><path d="M118 60h84" fill="none"/><circle cx="160" cy="95" r="10"/>');

G('polymers', 'Open each double bond and join five units into a chain.', { name: 'build', won: 'Each double bond opens into two single bonds, one to each neighbour: a polymer.', hide: true, options: { start: { open: [0, 0, 0, 0, 0] }, scene: (s, change) => {
  const parts = []; s.open.forEach((o, i) => { const x = 8 + i * 58, unit = W().svg('g', {}, dot(x + 10, 60, 10, 'atom-c'), dot(x + 38, 60, 10, 'atom-c'), W().svg('line', { x1: x + 10, y1: o ? 60 : 55, x2: x + 38, y2: o ? 60 : 55, class: 'arrow' }), o ? null : W().svg('line', { x1: x + 10, y1: 65, x2: x + 38, y2: 65, class: 'arrow' }), W().svg('rect', { x: x - 2, y: 34, width: 52, height: 52, class: 'clear' })); parts.push(W().hit(unit, o ? 'Unit ' + (i + 1) + ' is open' : 'Open the double bond of unit ' + (i + 1), 'u' + i, () => { const open = s.open.slice(); open[i] = 1; change({ open }); })); if (i && o && s.open[i - 1]) parts.push(W().svg('line', { x1: x - 10, y1: 60, x2: x, y2: 60, class: 'arrow' })); });
  return [W().plate(300, 110, s.open.filter(Boolean).length + ' of 5 units open', parts), W().el('p', { role: 'status', text: s.open.every(Boolean) ? 'A chain of five units.' : 'Tap a unit to open its double bond.' })];
} }, sync: s => (s.open.every(Boolean) ? { m: 'ethene (poly(ethene))', n: 5 } : {}), reached: s => s.open.every(Boolean), solve: { open: [1, 1, 1, 1, 1] } },
  'Is a small molecule lost when ethene makes poly(ethene)?', ['No', 'Yes'], 0, 'In addition polymerisation every atom stays in the chain.',
  '<path d="M20 60h280" fill="none"/><circle cx="50" cy="60" r="10"/><circle cx="90" cy="60" r="10"/><circle cx="130" cy="60" r="10"/><circle cx="170" cy="60" r="10"/><circle cx="210" cy="60" r="10"/><circle cx="250" cy="60" r="10"/>');

const LEVEL = { 'refinery gas': 'Top', petrol: 'Upper', diesel: 'Lower', bitumen: 'Bottom' }, BOIL = { 'refinery gas': 'very short chains, boils very low', petrol: 'short chains, boils low', diesel: 'longer chains, boils higher', bitumen: 'very long chains, boils highest' };
const tower = h => card(h ? h + ': ' + BOIL[h] : 'A tower: cool at the top, hot at the bottom', W().svg('path', { d: 'M125 108V18q25-14 50 0v90z', class: 'glass' }), W().word(225, 30, 'cool'), W().word(225, 104, 'hot'), W().word(150, 126, h ? BOIL[h] : 'Tap a part of crude oil'));
sortG('fuels', 'Send each part of crude oil to its level in the tower.', LEVEL, ['Top', 'Upper', 'Lower', 'Bottom'],
  { options: { items: ['diesel', 'refinery gas', 'bitumen', 'petrol'], peek: tower }, way: { hide: true, sync: () => ({ do: 'split crude oil' }) } },
  'Paraffin boils between petrol and diesel. Where does it come off?', ['Between them', 'At the very bottom'], 0, 'The level depends on the boiling point.', 'Low boiling points rise to the cool top. High ones stay low.',
  '<path d="M130 110V20q30-16 60 0v90zM190 35h40M190 60h40M190 85h40" fill="none"/>');

caseG('corrosion', 'What two things does iron need to rust? Test the tubes.', 'Rust forms only where iron has both water and oxygen.',
  made({ make: shows('Iron nails in different tubes', 'water'), prompt: 'What does iron need to rust?', answer: 'Water and oxygen', suspects: ['Water only', 'Oxygen only', 'Water and oxygen'], tests: [{ name: 'Water, no air', clue: 'no rust' }, { name: 'Air, no water', clue: 'no rust', cls: 'clear' }, { name: 'Water and air', clue: 'the nail rusts', cls: 'rust' }] }), { sync: s => (s.used.includes(2) ? { tube: 'water and air' } : {}) },
  'Salty water and air. Is rusting faster or slower?', ['Faster', 'Slower'], 0, 'Salt speeds up rusting.',
  '<path d="M80 15v75a20 20 0 0 0 40 0V15M200 15v75a20 20 0 0 0 40 0V15M100 35v55M220 35v55" fill="none"/>');

caseG('extraction', 'How should aluminium be taken from its ore? Test the clues.', 'Aluminium holds oxygen more strongly than carbon does, so electricity is needed.',
  made({ make: shows('Aluminium oxide from bauxite', 'clear'), prompt: 'How should it be taken out?', answer: 'Electrolysis', suspects: ['Pick it out as metal', 'Heat with carbon', 'Electrolysis'], tests: [{ name: 'Look in the rock', clue: 'no shiny metal', solid: true }, { name: 'Heat with carbon', clue: 'nothing happens', solid: true }, { name: 'Pass electricity through it, melted', clue: 'aluminium appears', bubbles: true, solid: true }] }), { sync: s => (s.guess === 'Electrolysis' ? { m: 'aluminium' } : {}) },
  'Iron is below carbon in reactivity. How is it taken from its ore?', ['Heat with carbon', 'Pick it out as metal'], 0, 'Carbon takes the oxygen away in a blast furnace.',
  '<path d="M60 90l40-50 30 30 30-40 40 60z"/><path d="M230 30l-18 35h16l-10 30 34-45h-18l12-20z"/>');

// plain safety: every mix is "Never"; no answer can be read as permission to mix
const SAFE = { 'Use bleach on its own, window open': 'Safe', 'Lock cleaners up high, in their own bottles': 'Safe', 'Mix bleach with an acid cleaner': 'Never', 'Mix bleach with ammonia': 'Never', 'Mix bleach with any other cleaner': 'Never', 'Pour a cleaner into a drink bottle': 'Never' };
sortG('homesafety', 'Sort each action: safe, or never?', SAFE, ['Safe', 'Never'],
  { options: { items: ['Mix bleach with an acid cleaner', 'Use bleach on its own, window open', 'Pour a cleaner into a drink bottle', 'Mix bleach with any other cleaner', 'Lock cleaners up high, in their own bottles', 'Mix bleach with ammonia'], peek: h => blank(h ? 'Safe, or never?' : 'Tap an action') }, way: { sync: () => ({ what: 'cleaning with bleach' }) } },
  'A cleaner is left where a small child can reach it. What do you do?', ['Lock it up high', 'Pour it into a drink bottle'], 0, 'Keep cleaners high up or locked away, in the bottle they came in.',
  'Never mix bleach with any other cleaner. In an emergency, get into fresh air and phone for help.',
  '<path d="M80 45h20V30h20v15h8v60H80zM180 45h20V30h20v15h8v60h-48z" fill="none"/><path d="M150 40v40M150 92v6" fill="none"/>');

// ---------- pictures for the lessons played with the lab's own controls ----------
const pic = (id, f) => { MISSION.list()[id].pic = s => f(s.v, s.text); };
const vessel = (label, ...parts) => W().plate(300, 144, label, [W().svg('path', { d: 'M80 14v90a12 12 0 0 0 12 12h116a12 12 0 0 0 12-12V14', class: 'glass' }), parts, W().word(150, 138, label)]);
const dots = (n, cls, r) => Array.from({ length: n }, (_, i) => dot(92 + (i * 37) % 116, 56 + (i * 23) % 52, r || 4, cls));
const water = () => W().svg('rect', { x: 82, y: 46, width: 136, height: 66, class: 'water' });
pic('separate', v => vessel(v.mix + ': ' + v.how, v.how === 'evaporating' ? [W().svg('path', { d: 'M120 40q10-15 0-28M160 40q10-15 0-28', class: 'orbit' }), dots(12, 'atom-a')] : v.how === 'filtering' ? [W().svg('path', { d: 'M100 30h100l-50 34z', class: 'slot' }), water(), dots(8, 'mud')] : [water(), dots(14, 'atom-a')]));
pic('solutions', v => { const c = v.V > 0 ? v.m / 58.5 / v.V : 0; return vessel(+c.toFixed(2) + ' mol/dm³ of salt', water(), dots(Math.min(60, Math.round(c * 40)), 'atom-n', 3)); });
pic('equilibrium', (v, t) => { const way = /Shifts right/.test(t) ? 1 : /Shifts left/.test(t) ? -1 : 0; return card('2SO₂ + O₂ ⇌ 2SO₃: ' + (way > 0 ? 'more product' : way < 0 ? 'more reactant' : 'no shift'), W().svg('path', { d: 'M40 ' + (60 + way * -18) + 'L260 ' + (60 + way * 18), class: 'curve' }), W().svg('path', { d: 'M150 60l-20 40h40z', class: 'metal' }), W().word(50, 25, 'SO₂ + O₂'), W().word(250, 25, 'SO₃'), W().word(150, 124, way > 0 ? 'shifts right' : way < 0 ? 'shifts left' : 'stays')); });
const PH = ['#c5282f', '#d8452c', '#e8662a', '#ef8a2b', '#f2b134', '#e6d13a', '#9dc43c', '#3f9d4a', '#2f9a86', '#2a86ad', '#2457d6', '#3a47b8', '#5238a0', '#5b2d91', '#4a2178'];
pic('ph', (v, t) => { const m = t.match(/pH = ([\d.]+)/), ph = m ? +m[1] : 7; return card('pH ' + ph, PH.map((c, i) => W().svg('rect', { x: 10 + i * 18.6, y: 50, width: 18.6, height: 34, fill: c })), W().svg('path', { d: 'M' + (19 + Math.max(0, Math.min(14, ph)) * 18.6) + ' 46l-9-16h18z', class: 'atom-c' }), W().word(150, 112, 'pH ' + ph + (ph < 7 ? ': acid' : ph > 7 ? ': alkali' : ': neutral'))); });
pic('electrolysis', v => vessel(v.e.startsWith('brine') ? 'Gas bubbles at both rods' : 'Electricity through ' + v.e.split(',')[0], water(), W().svg('rect', { x: 108, y: 20, width: 12, height: 80, class: 'atom-c' }), W().svg('rect', { x: 180, y: 20, width: 12, height: 80, class: 'atom-c' }), W().word(114, 16, '+'), W().word(186, 16, '−'), v.I > 0 ? Array.from({ length: 8 }, (_, i) => dot(v.e.startsWith('brine') && i % 2 ? 196 + (i % 3) * 6 : 100 - (i % 3) * 6, 90 - i * 7, 3, 'bubble')) : null));
pic('fuelcell', v => card((v.n || 0) + ' mol of hydrogen in the cell', W().svg('rect', { x: 90, y: 30, width: 120, height: 60, rx: 8, class: 'metal' }), W().word(150, 66, 'fuel cell'), W().word(40, 50, 'H₂'), W().word(40, 80, 'O₂'), Array.from({ length: Math.min(8, Math.max(0, Math.round(v.n || 0))) }, (_, i) => dot(225 + (i % 4) * 18, 55 + Math.floor(i / 4) * 24, 8, 'water-dot')), W().word(250, 110, 'water'), W().word(150, 126, (v.n || 0) * 18 + ' g of water')));
pic('air', v => { const w = 2 * Math.max(0, Math.min(110, (v.end || 0) / Math.max(1, v.start || 1) * 100)); return card('Syringe reads ' + v.end + ' of ' + v.start + ' cm³', W().svg('path', { d: 'M20 40h230v40H20z', class: 'glass' }), W().svg('rect', { x: 22, y: 42, width: w, height: 36, class: 'water' }), W().svg('rect', { x: 22 + w, y: 34, width: 10, height: 52, class: 'atom-c' }), W().word(150, 115, v.end + ' cm³ left of ' + v.start)); });
pic('fertiliser', (v, t) => { const bars = ['Nitrogen', 'phosphorus', 'potassium'].map(n => { const m = t.match(new RegExp(n + ' ([\\d.]+) kg')); return m ? +m[1] : 0; }); return card('A ' + v.bag + ' kg bag of 3:1:5', ['N', 'P', 'K'].map((n, i) => [W().word(20, 38 + i * 34, n), W().svg('rect', { x: 36, y: 24 + i * 34, width: Math.max(2, Math.min(250, bars[i] * 250 / 60)), height: 20, class: 'atom-a' })]), W().word(150, 126, bars[0] ? bars[0] + ' kg of nitrogen' : 'choose "read a bag"')); });

// pictures for the three hands-on lessons that had none
MISSION.list().diffusion.way.options.show = c => card('A tube: ' + c.name, W().svg('path', { d: 'M20 40h260v40H20z', class: 'glass' }), dot(20 + 26 * c.x + 13, 60, 16, 'slot'), W().word(24, 105, 'NH₃'), W().word(272, 105, 'HCl'), W().word(150, 124, c.name));
MISSION.list().iontests.way.options.art = st => { const list = MISSION.list().iontests.way.options.tests, t = list[st.used[st.used.length - 1]]; return card(t ? t.name + ': ' + t.clue : 'Unknown E in a tube', W().svg('path', { d: 'M125 8v70a25 25 0 0 0 50 0V8', class: 'glass' }), W().svg('path', { d: 'M127 40v38a23 23 0 0 0 46 0V40z', class: 'water' }), t && /white solid/.test(t.clue) ? W().svg('path', { d: 'M132 88a19 14 0 0 0 36 0z', class: 'milky' }) : null, W().word(150, 122, t ? t.clue : 'Unknown E')); };
MISSION.list().metalsort.way.options.peek = h => card(h ? h + ': ' + LOOK[h] : 'Tap a sample to test it', h ? [W().svg('rect', { x: 105, y: 30, width: 90, height: 50, rx: LOOK[h].includes('liquid') ? 25 : 6, class: LOOK[h].includes('shiny') ? 'metal' : 'mud' }), W().word(150, 112, LOOK[h])] : W().word(150, 70, 'Tap a sample to test it'));
const plain = MISSION.list().metalsort.way.options.peek; MISSION.list().metalsort.way.options.peek = h => (h ? plain(h) : blank('Tap a sample to test it'));
const LOOK = { copper: 'shiny, bends, conducts', iron: 'shiny, bends, conducts', aluminium: 'shiny, bends, conducts', sulfur: 'dull, breaks, does not conduct', graphite: 'dull, breaks, conducts', mercury: 'shiny liquid, conducts' };

// follow-up answers that are sums are worked out here; the rest are facts, listed in docs/CHECKS.tsv until a source is opened
const near = (a, b) => Math.abs(a - b) < 1e-9, shells = z => [2, 8, 8, 2].reduce((l, c) => { if (z > 0) { l.push(Math.min(c, z)); z -= c; } return l; }, []);
const outer = z => shells(z).at(-1), AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Cl: 35.5 }, mr = f => Object.entries(f).reduce((s, [e, n]) => s + AR[e] * n, 0);
// each goal that asks for a number, worked from its starting values, without the lab's own code
const GOAL = {
  solutions: () => near(0.4 * 0.5 * mr({ Na: 1, Cl: 1 }), 11.7), // 0.4 mol/dm³ in 0.5 dm³
  idealgas: () => Math.abs(1 * 8.314 * 293 / 0.024 / 1000 - 101) < 1, // p = nRT ÷ V in kPa
  ph: () => near(-Math.log10(0.001), 3),
  titration: () => near(0.1 * 25 / 0.125, 20), // acid used up: c₁V₁ ÷ c₂
  fuelcell: () => 72 / mr({ H: 2, O: 1 }) === 4, // 2H₂ + O₂ → 2H₂O: 4 mol water from 4 mol hydrogen
  air: () => 200 - 0.21 * 200 === 158,
  fertiliser: () => near(300 * 0.22 * 3 / (3 + 1 + 5), 22),
  galvanic: () => 0.80 - -2.37 > 3, // standard potentials of silver and magnesium
  atom: () => 14 - 6 === 8 && 6 - 6 === 0,
  electrons: () => shells(20).join() === '2,8,8,2',
  ionic: () => outer(12) / (8 - outer(17)) === 2, // one magnesium fills two chlorines
  formulas: () => { const al = outer(13), o = 8 - outer(8); return 2 * al === 3 * o; },
  covalent: () => (8 - outer(8)) / (2 - 1) === 2, // oxygen needs two more, each hydrogen shares one
  shapes: () => (8 - 0) * 30 === 240 && 4 * 30 === 360 / 3, // places 0, 4 and 8 of 12 are 120° apart
  polymers: () => 5 * 1 === 5, // one double bond opens in each of five units
  balance: () => [1, 4, 4].join() === [1, 2 * 2, 2 * 2 + 0].join() && 2 * 2 === 2 + 2 * 1,
  mole: () => near(36 / mr({ H: 2, O: 1 }) * 6.02e23, 1.204e24),
  limiting: () => { const runs = Math.min(10 / 2, 3 / 1); return 2 * runs === 6 && 10 - 2 * runs === 4; },
  diffusion: () => { const r = Math.sqrt(mr({ H: 1, Cl: 1 }) / mr({ N: 1, H: 3 })), at = 100 * r / (1 + r); return Math.floor(at / 10) === 5; },
  kc: () => { const x = 2 * 0.4 / (2 + 2); return near(2 * x, 0.4) && near((2 * x) ** 2 / (0.4 - x) ** 2, 4); } // √Kc = 2x ÷ (0.4 − x)
};
const PROOF = {
  idealgas: () => 100 * 250 / 300 < 100, // p = p1 T2 / T1 at a fixed volume
  ph: () => near(-Math.log10(0.01 / 10) - -Math.log10(0.01), 1),
  atom: () => 11 - (10 + 1) === 0 && 9 - (9 + 1) === -1, // protons stay, one more electron: charge goes down by one
  electrons: () => shells(19).join() === '2,8,8,1',
  ionic: () => (8 - outer(8)) / outer(11) === 2, // oxygen (8) needs what two sodiums (11) each give
  formulas: () => outer(20) / (8 - outer(17)) === 2, // calcium gives what two chlorines take
  balance: () => 16 + 2 * 32 === 44 + 2 * 18, // CH4 + 2 O2 and CO2 + 2 H2O weigh the same
  mole: () => near(18 / mr({ H: 2, O: 1 }), 44 / mr({ C: 1, O: 2 })),
  limiting: () => 6 / 3 > 1 / 1, // hydrogen for 2 lots, nitrogen for 1
  covalent: () => 8 - outer(17) === 1,
  shapes: () => Array.from({ length: 360 }, (_, a) => a).sort((a, b) => Math.min(b, 360 - b) - Math.min(a, 360 - a))[0] === 180, // the place furthest from a pair at 0°
  kc: () => 1000 / (1000 + 1) > 0.99,
  diffusion: () => Math.sqrt(32 / 2) === 4, // Graham: hydrogen moves 4 times as fast as oxygen
  rate: () => 8 * 6 * 1 > 6 * 4, // eight small cubes have more surface than one big one
  redox: () => 12 - 10 === outer(12) && outer(12) > 0 // the ion keeps 10 of its 12 electrons, so it has lost its outer ones
};
for (const [id, m] of Object.entries(MISSION.list())) { if (GOAL[id]) m.goalProof = GOAL[id]; if (PROOF[id]) m.proof = PROOF[id]; else m.fact = true; }
