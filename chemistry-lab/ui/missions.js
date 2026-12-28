// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('metalsort', { won: 'Metals are shiny, bend and conduct. Graphite conducts but is not a metal.', goal: 'Test each sample below, then sort it.', way: { name: 'sort', options: { items: ['copper', 'iron', 'aluminium', 'sulfur', 'graphite', 'mercury'], groups: ['Metal', 'Not a metal'] }, sync: s => (s.held ? { s: s.held } : {}),
  reached: s => ['copper', 'iron', 'aluminium', 'mercury'].every(x => s.in[x] === 'Metal') && ['sulfur', 'graphite'].every(x => s.in[x] === 'Not a metal'), solve: { in: { copper: 'Metal', iron: 'Metal', aluminium: 'Metal', mercury: 'Metal', sulfur: 'Not a metal', graphite: 'Not a metal' } } },
  ask: 'A new element is shiny, bends and conducts. Metal or not?', options: ['Metal', 'Not a metal'], answer: 0, why: 'Those three together are the signs of a metal.' });
MISSION.add('iontests', { won: 'A white solid that dissolves in extra alkali but not in extra ammonia: aluminium.', goal: 'Name unknown E with as few tests as you can.', way: { name: 'case', options: { answer: 'Aluminium chloride', suspects: ['Zinc chloride', 'Aluminium chloride', 'Aluminium sulfate', 'Calcium chloride'], tests: [
  { name: 'Sodium hydroxide', clue: 'white solid, dissolves in extra' }, { name: 'Ammonia', clue: 'white solid, stays in extra' }, { name: 'Silver nitrate', clue: 'white solid' }, { name: 'Barium nitrate', clue: 'no solid' }, { name: 'Flame', clue: 'no useful colour' }] },
  reached: s => s.guess === 'Aluminium chloride' && s.used.length > 0, solve: { used: [1, 2], guess: 'Aluminium chloride' } },
  ask: 'Sodium hydroxide gives a blue solid. Which ion is it?', options: ['Copper', 'Calcium'], answer: 0, why: 'Copper(II) ions give a pale blue solid.' });

const M = (id, goal, reached, solve, ask, options, answer, why) => MISSION.add(id, { goal, reached: s => !!reached(s.v, s.text, s.seen), solve, ask, options, answer, why });
const has = (s, k, n) => (s[k] || new Set()).size >= n;
M('diffusion', 'Make the tube 200 cm long, then find the white ring.', v => v.L === 200, { L: 200 },
  'Which gas travels faster?', ['Ammonia', 'Hydrogen chloride'], 0, 'Ammonia molecules are lighter, so they move faster.');
M('materials', 'Pick a material that conducts for an electric wire.', v => v.job === 'an electric wire' && (v.mat === 'copper' || v.mat === 'aluminium'), { job: 'an electric wire', mat: 'copper' },
  'Is glass see-through and waterproof?', ['Yes', 'No'], 0, 'That is why glass can be a window.');
M('states', 'Heat iron until it is a liquid.', (v, t) => v.s === 'iron' && /iron is a liquid/i.test(t), { s: 'iron', T: 1600 },
  'Is bromine a solid, liquid or gas at 25 °C?', ['Liquid', 'Gas'], 0, 'Choose bromine at 25 °C to see it.');
M('groups', 'Try all three group 1 metals in water.', (v, t, seen) => v.do === 'group 1 in water' && has(seen, 'm', 3), { m: ['sodium', 'potassium'] },
  'Which reacts more: lithium or potassium?', ['Lithium', 'Potassium'], 1, 'Reactivity rises down group 1.');
M('separate', 'Get the salt out of salt water.', v => v.mix === 'salt water' && v.how === 'evaporating', { mix: 'salt water', how: 'evaporating' },
  'Will a filter catch dissolved salt?', ['Yes', 'No'], 1, 'Dissolved particles go through the filter paper.');
M('purity', 'Find a spot with an Rf of 0.5.', v => Math.abs(v.spot / v.front - 0.5) < 0.005, { spot: 3.5 },
  'How does a pure solid melt?', ['At one temperature', 'Over a wide range'], 0, 'A wide melting range is a sign that something else is mixed in.');
M('solutions', 'Make a solution of exactly 0.4 mol/dm³ salt.', v => Math.abs(v.m / 58.5 / v.V - 0.4) < 0.001, { m: 11.7 },
  'Does stirring dissolve more salt, or only faster?', ['More', 'Only faster'], 1, 'Stirring changes the speed, not how much can dissolve.');
M('water', 'Make river water clear and safe from germs.', v => v.settle === 'yes' && v.filter === 'yes' && v.kill !== 'nothing', { settle: 'yes', filter: 'yes', kill: 'boil' },
  'Does clear water mean safe water?', ['Yes', 'No'], 1, 'Germs can be too small to see.');
M('covalent', 'Share electrons to make water.', v => v.s === 'H2O', { s: 'H2O' },
  'How many shared pairs join two nitrogen atoms?', ['1', '3'], 1, 'Choose N₂ to count them: a triple bond.');
M('metallic', 'Make copper harder by adding other atoms.', v => v.base === 'copper' && v.add >= 20 && v.push === 'yes', { base: 'copper', add: 30, push: 'yes' },
  'Why do layers slide in a pure metal?', ['The atoms are all the same size', 'The atoms have no electrons'], 0, 'Equal atoms sit in neat layers. A different size gets in the way.');
M('structures', 'Find a solid form of carbon that conducts.', v => v.s === 'graphite', { s: 'graphite' },
  'Which one conducts electricity: diamond or graphite?', ['Diamond', 'Graphite'], 1, 'Graphite has electrons that can move between its layers.');
M('shapes', 'Find a molecule shaped by four bonding pairs.', v => v.mol === 'CH4', { mol: 'CH4' },
  'Is a water molecule straight or bent?', ['Straight', 'Bent'], 1, 'Its two lone pairs push the bonds together.');
M('imf', 'Compare water with hydrogen sulfide.', v => v.fam === 'water and hydrogen sulfide', { fam: 'water and hydrogen sulfide' },
  'Why does water boil so high for its size?', ['Hydrogen bonds', 'It is very heavy'], 0, 'Water molecules hold each other with hydrogen bonds.');
M('idealgas', 'Fill 24 dm³ with one mole of gas, near 101 kPa.', v => v.n === 1 && Math.abs(v.V - 24) < 0.05 && v.T >= 290 && v.T <= 297, { T: 293, V: 24 },
  'You cool the gas and keep its volume. What happens to the pressure?', ['It rises', 'It falls'], 1, 'Cooler particles hit the walls less hard and less often.');
M('mole', 'Weigh out exactly one mole of water.', v => v.f === 'H2O' && v.m === 18, { m: 18 },
  'Which has more particles: 18 g of water or 18 g of salt?', ['Water', 'Salt'], 0, 'A water particle is lighter, so 18 g holds more of them.');
M('reactions', 'Find a change that makes a new substance.', v => ['iron rusting', 'wood burning', 'egg frying', 'milk turning sour', 'magnesium burning', 'vinegar on baking soda'].includes(v.s), { s: 'iron rusting' },
  'Is melting ice a chemical change?', ['Yes', 'No'], 1, 'The water is still water. No new substance forms.');
M('limiting', 'Use up both gases with nothing left over.', v => v.do === 'which runs out' && v.a === 2 * v.b && v.a > 0, { a: 6, b: 3 },
  'With 10 mol of H₂ and 3 mol of O₂, which runs out first?', ['H₂', 'O₂'], 1, 'Each O₂ needs two H₂, and there is more than enough H₂.');
M('energychange', 'Find a reaction that gives out heat.', (v, t) => /Exothermic/.test(t) && v.r !== 'H₂ + Cl₂ → 2HCl', { r: 'H₂ + Br₂ → 2HBr' },
  'Does breaking a bond take in energy or give it out?', ['Takes in', 'Gives out'], 0, 'Breaking bonds takes energy. Making bonds gives it out.');
M('acids', 'Find a liquid that turns red litmus blue.', (v, t) => v.ind === 'red litmus' && /turns blue/i.test(t), { liq: 'baking soda water' },
  'Which gas forms when acid meets a carbonate?', ['Oxygen', 'Carbon dioxide'], 1, 'The gas turns limewater milky.');
M('rate', 'Finish the reaction in 15 seconds or less.', (v, t) => { const m = t.match(/stops at about ([\d.]+) s/); return !!m && +m[1] <= 15; }, { T: 40, cat: 'yes' },
  'Does a catalyst make more gas, or only faster?', ['More gas', 'Only faster'], 1, 'The same amounts give the same final volume.');
M('equilibrium', 'Make more SO₃ by pushing the balance right.', (v, t) => /Shifts right/.test(t) && v.what !== 'add SO₂', { what: 'raise the pressure' },
  'What does a catalyst do to the balance point?', ['Moves it', 'Leaves it'], 1, 'It speeds up both directions equally.');
M('kc', 'Start with 0.5 of H₂ and 0.5 of I₂.', v => v.h === 0.5 && v.i === 0.5 && v.p === 0, { h: 0.5, i: 0.5 },
  'Kc is much bigger than 1. Which side has more?', ['Reactants', 'Products'], 1, 'Kc above 1 means more product than reactant.');
M('ph', 'Dilute a strong acid to raise its pH to 3.', (v, t) => v.kind === 'strong acid' && /pH = 3\b/.test(t), { c: 0.001 },
  'To raise a strong acid’s pH by 1, how much do you dilute it?', ['2 times', '10 times'], 1, 'The pH scale counts in powers of ten.');
M('titration', 'Stop exactly at the end point.', (v, t) => { const m = t.match(/end point is at ([\d.]+) cm/); return !!m && Math.abs(v.vb - +m[1]) < 0.05; }, { vb: 20 },
  'Before the end point, is the flask still acidic?', ['Yes', 'No'], 0, 'There is not yet enough alkali to use up the acid.');
M('redox', 'Find the reaction where copper gives electrons to silver.', v => v.r === 'copper in silver nitrate', { r: 'copper in silver nitrate' },
  'In that reaction, which metal is oxidised?', ['Copper', 'Silver'], 0, 'Oxidation is losing electrons, and copper loses them.');
M('oxides', 'Make an oxide from a non-metal.', v => v.x.startsWith('sulfur') || v.x.startsWith('carbon'), { x: 'sulfur' },
  'Burnt sulfur dissolves in water. What colour does litmus turn?', ['Red', 'Blue'], 0, 'Non-metal oxides are usually acidic.');
M('salts', 'Find a salt that does not dissolve.', v => ['lead(II) sulfate', 'barium sulfate', 'silver chloride', 'calcium carbonate'].includes(v.s), { s: 'barium sulfate' },
  'Will copper(II) sulfate dissolve in water?', ['Yes', 'No'], 0, 'Most sulfates dissolve.');
M('carbonates', 'Bubble carbon dioxide through limewater.', v => v.step === 'bubble carbon dioxide through limewater', { step: 'bubble carbon dioxide through limewater' },
  'Which gas turns limewater milky?', ['Oxygen', 'Carbon dioxide'], 1, 'It makes solid calcium carbonate in the water.');
M('electrolysis', 'Make chlorine from strong salt water.', (v, t) => v.e.startsWith('brine') && v.I > 0 && v.t > 0 && /chlorine/i.test(t), { e: 'brine (strong salt water), carbon' },
  'With molten lead bromide, which electrode gets the lead?', ['Cathode (−)', 'Anode (+)'], 0, 'Metal ions are positive, so they move to the negative side.');
M('galvanic', 'Build a cell with more than 3 volts.', (v, t) => { const m = t.match(/= ([\d.]+) V/); return !!m && +m[1] > 3; }, { a: 'Mg', b: 'Ag' },
  'In a zinc and copper cell, which metal dissolves?', ['Zinc', 'Copper'], 0, 'Zinc is oxidised to Zn²⁺.');
M('fuelcell', 'Run the fuel cell on 4 mol of hydrogen.', v => v.do === 'run the fuel cell' && v.n === 4, { n: 4 },
  'What comes out of a hydrogen fuel cell?', ['Carbon dioxide', 'Water'], 1, 'Hydrogen and oxygen make only water.');
M('organicnames', 'Build butan-2-ol.', (v, t) => /butan-2-ol/.test(t), { kind: 'alcohol', n: 4, pos: 2 },
  'From which end of the chain do you count?', ['The end nearer the group', 'Always the left end'], 0, 'The group gets the lowest number it can.');
M('organicprops', 'Compare branched molecules with a straight one.', v => v.set.startsWith('branching'), { set: 'branching (C₅H₁₂)' },
  'Does branching raise or lower the boiling point?', ['Raises it', 'Lowers it'], 1, 'Branched molecules touch each other less.');
M('organicreact', 'Find the reaction that turns ethene into ethanol.', v => v.r === 'ethene + steam (addition)', { r: 'ethene + steam (addition)' },
  'Ethane reacts with bromine. What does it need?', ['Ultraviolet light', 'Nothing'], 0, 'Without light, bromine water keeps its colour.');
M('alcohols', 'Join an acid and an alcohol.', v => v.do === 'make an ester', { do: 'make an ester' },
  'What small molecule is left over when an ester forms?', ['Water', 'Oxygen'], 0, 'The acid and alcohol join and water comes off.');
M('polymers', 'Join ten units into a chain.', v => v.n === 10, { n: 10 },
  'In addition polymerisation, what happens to the double bond?', ['It opens', 'It stays'], 0, 'It opens so that the units can join.');
M('fuels', 'Burn a fuel with too little air.', v => v.do === 'burn a fuel' && v.air === 'too little', { do: 'burn a fuel', air: 'too little' },
  'Which has shorter chains: petrol or diesel?', ['Petrol', 'Diesel'], 0, 'Petrol boils off higher up the tower than diesel.');
M('air', 'Start with 200 cm³ of air. Take out its oxygen.', v => v.do === 'find the oxygen' && v.start === 200 && v.end === 158, { start: 200, end: 158 },
  'About how much of the air is oxygen?', ['A fifth', 'A half'], 0, 'About 21 in every 100 parts.');
M('fertiliser', 'Run the Haber process much hotter.', v => v.do === 'Haber process' && v.T === 'much hotter', { T: 'much hotter' },
  'At a much higher temperature, is there more or less ammonia?', ['More', 'Less'], 1, 'Heat favours the backward reaction, though it goes faster.');
M('corrosion', 'Keep the nail from rusting.', (v, t) => /does not rust/i.test(t), { tube: 'dry air' },
  'Iron rusts when it has water and what else?', ['Oxygen', 'Nitrogen'], 0, 'Rust needs both water and oxygen.');
M('extraction', 'Find how aluminium is taken from its ore.', v => v.m === 'aluminium', { m: 'aluminium' },
  'Why is carbon not used to get aluminium?', ['Aluminium holds oxygen more strongly than carbon', 'Carbon is too soft'], 0, 'Aluminium is above carbon in reactivity, so electricity is used.');
M('homesafety', 'Learn what to do when someone swallows a cleaner.', v => v.what === 'someone swallowed a cleaner', { what: 'someone swallowed a cleaner' },
  'Is it safe to mix bleach with another cleaner?', ['Yes', 'No'], 1, 'Mixed with acid or ammonia it gives off a harmful gas.');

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
