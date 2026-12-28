// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('metalsort', { goal: 'Test each sample below, then sort it.', way: { name: 'sort', options: { items: ['copper', 'iron', 'aluminium', 'sulfur', 'graphite', 'mercury'], groups: ['Metal', 'Not a metal'] }, sync: s => (s.held ? { s: s.held } : {}),
  reached: s => ['copper', 'iron', 'aluminium', 'mercury'].every(x => s.in[x] === 'Metal') && ['sulfur', 'graphite'].every(x => s.in[x] === 'Not a metal'), solve: { in: { copper: 'Metal', iron: 'Metal', aluminium: 'Metal', mercury: 'Metal', sulfur: 'Not a metal', graphite: 'Not a metal' } } },
  ask: 'Graphite conducts electricity. Is that enough to make it a metal?', options: ['Yes', 'No'], answer: 1, why: 'Graphite is dull and breaks. It is a non-metal that conducts.' });
MISSION.add('iontests', { goal: 'Name unknown E with as few tests as you can.', way: { name: 'case', options: { answer: 'Aluminium chloride', suspects: ['Zinc chloride', 'Aluminium chloride', 'Aluminium sulfate', 'Calcium chloride'], tests: [
  { name: 'Sodium hydroxide', clue: 'white solid, dissolves in extra' }, { name: 'Ammonia', clue: 'white solid, stays in extra' }, { name: 'Silver nitrate', clue: 'white solid' }, { name: 'Barium nitrate', clue: 'no solid' }, { name: 'Flame', clue: 'no useful colour' }] },
  reached: s => s.guess === 'Aluminium chloride' && s.used.length > 0, solve: { used: [1, 2], guess: 'Aluminium chloride' } },
  ask: 'Aluminium ions give a white solid with sodium hydroxide. Add more. What happens?', options: ['It dissolves', 'It stays'], answer: 0, why: 'The white solid is soluble in excess sodium hydroxide.' });

// the other labs: the goal is reached by setting the lab's own controls
const M = (id, goal, reached, solve, ask, options, answer, why) => MISSION.add(id, { goal, reached: s => !!reached(s.v, s.text, s.seen), solve, ask, options, answer, why });
const has = (s, k, n) => (s[k] || new Set()).size >= n;
M('atom', 'Build a neutral chlorine atom with 20 neutrons.', v => v.p === 17 && v.e === 17 && v.n === 20, { n: 20 },
  'You add one more electron. What do you get?', ['A negative ion', 'A new element'], 0, 'The protons name the element, so it is still chlorine, now with one more negative charge.');
M('electrons', 'Fill the shells of a calcium atom.', v => v.z === 20 && v.charge === 0, { z: 20 },
  'How many electrons are in calcium’s outer shell?', ['2', '8'], 0, 'The shells hold 2, 8, 8 and then 2.');
M('periodic', 'Along period 3, show electronegativity.', v => v.along === 'period 3' && v.prop === 'electronegativity', { prop: 'electronegativity' },
  'Across a period, do atoms get bigger or smaller?', ['Bigger', 'Smaller'], 1, 'The radius falls from sodium to chlorine.');
M('classify', 'Find a compound.', v => v.s === 'water' || v.s === 'carbon dioxide' || v.s === 'table salt', { s: 'water' },
  'Is air a compound?', ['Yes', 'No'], 1, 'The gases in air are mixed, not joined. Air is a mixture.');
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
M('ionic', 'Join magnesium with chlorine.', v => v.m === 'Mg' && v.x === 'Cl', { m: 'Mg' },
  'How many chlorine atoms does one magnesium atom need?', ['1', '2'], 1, 'Magnesium gives two electrons and each chlorine takes one.');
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
M('formulas', 'Make the formula of calcium chloride.', v => v.cat.startsWith('calcium') && v.an.startsWith('chloride'), { cat: 'calcium Ca²⁺', an: 'chloride Cl⁻' },
  'How many chloride ions go with one calcium ion?', ['1', '2'], 1, 'Ca²⁺ needs two Cl⁻ to cancel its charge.');
M('balance', 'Balance hydrogen burning in oxygen.', (v, t) => v.pick.startsWith('H2 + O2') && /2 H₂ \+ O₂ → 2 H₂O/.test(t), { pick: 'H2 + O2 -> H2O' },
  'To balance an equation, may you change the small numbers?', ['Yes', 'No'], 1, 'Changing a small number makes a different substance. Change the big numbers only.');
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
M('reactivity', 'Find a metal that does nothing in cold water.', (v, t) => v.into === 'cold water' && /No reaction|does not react/i.test(t), { m: 'copper' },
  'Will copper push zinc out of its solution?', ['Yes', 'No'], 1, 'Copper is below zinc in the reactivity series.');
M('corrosion', 'Keep the nail from rusting.', (v, t) => /does not rust/i.test(t), { tube: 'dry air' },
  'Iron rusts when it has water and what else?', ['Oxygen', 'Nitrogen'], 0, 'Rust needs both water and oxygen.');
M('extraction', 'Find how aluminium is taken from its ore.', v => v.m === 'aluminium', { m: 'aluminium' },
  'Why is carbon not used to get aluminium?', ['Aluminium holds oxygen more strongly than carbon', 'Carbon is too soft'], 0, 'Aluminium is above carbon in reactivity, so electricity is used.');
M('homesafety', 'Learn what to do when someone swallows a cleaner.', v => v.what === 'someone swallowed a cleaner', { what: 'someone swallowed a cleaner' },
  'Is it safe to mix bleach with another cleaner?', ['Yes', 'No'], 1, 'Mixed with acid or ammonia it gives off a harmful gas.');
