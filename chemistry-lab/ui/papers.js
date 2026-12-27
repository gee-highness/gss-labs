// Longer exam-style questions and practice papers. All original.
// Marks, times and topic weights: CAPS Physical Sciences (2011) section 4, Paper 2 (Grades 10, 11, 12); EGCSE 6888 (2027-2029), chemistry half of Papers 1 and 2; Cambridge 0620 (2026-2028), theory Papers 3 and 4.
(function () {
  const extra = CL.extra = [];
  // part: 'question|answer|step;step'  (marks = steps + 1)
  const X = (grade, topic, title, intro, ...parts0) => { const id = 'p' + (extra.length + 1); const q = { id, grade: grade === 'E' || grade === 'I' ? grade : 'Grade ' + grade, level: 'Practice papers', grades: [grade], topic, title, intro, parts: parts0.map((s, i) => { const [t, a, st] = s.split('|'); return CL.part({ id: id + '.' + (i + 1), q: t, a, steps: st.split(';') }, i + 1); }) }; extra.push(q); GL_NSC.push(q); };

  X('10', 'Sys', 'Water from a river (Grade 10)', 'A town takes its water from a river that runs past farms and homes.', 'Name the process by which river water becomes water vapour.|evaporation|Energy comes from the Sun;Liquid changes to gas', 'Name the sphere that holds all the water on Earth.|hydrosphere|Rivers, oceans, ice and groundwater', 'Name one way farming can pollute the river.|fertiliser washing in|Rain carries it off the fields', 'Which substance is added to the water to kill germs?|chlorine|It is added after filtering', 'The town uses 2000 m³ a day. How much is that in 30 days, in m³?|60 000 m³|2000 × 30', 'Which ions make water hard?|calcium and magnesium|They come from rocks;Soap forms scum with them', 'Give one reason not to pour oil down a drain.|it pollutes water|It is hard to remove later');
  X('11', 'Sys', 'A gold mine (Grade 11)', 'A mine takes out rock that holds 4 g of gold in every tonne. It mines 5000 t a day.', 'What name is given to rock worth mining for a metal?|ore|It has enough of the mineral', 'Find the mass of gold in one day’s rock, in kg.|20 kg|5000 × 4 = 20 000 g;Divide by 1000', 'Why is gold found as the metal and not as a compound?|it is very unreactive|It stays uncombined', 'Give one harm the mine can do to water.|it can pollute it|Dumps leak acid and metals', 'Give one benefit of the mine to people nearby.|jobs|Wages support families', 'Name one other metal mined in South Africa.|platinum|Iron and manganese are others', 'How many kg of rock are in the 5000 t mined each day?|5 000 000 kg|1 t = 1000 kg;5000 × 1000');
  X('12', 'Sys', 'A fertiliser works (Grade 12)', 'A works makes ammonia and then ammonium nitrate, NH₄NO₃ (M = 80).', 'Name the process that makes ammonia.|Haber process|N₂ and H₂ react over iron', 'Name the catalyst used.|iron|It speeds up both directions', 'Which acid reacts with ammonia to make ammonium nitrate?|nitric acid|Acid plus base gives a salt;Nitrate comes from nitric acid', 'Find the percentage of nitrogen in NH₄NO₃.|35%|Two N weigh 28;28 ÷ 80', 'What mass of nitrogen is in 200 kg of NH₄NO₃?|70 kg|35% of 200', 'Name the problem caused when it washes into a dam.|eutrophication|Algae grow;Oxygen runs out');
  X('11', 'MM', 'Three small molecules (Grade 11)', 'Look at CH₄, NH₃ and H₂O.', 'Give the shape of CH₄.|tetrahedral|Four bonding pairs;No lone pair', 'Give the number of lone pairs on the N in NH₃.|1|5 outer electrons, 3 shared', 'Give the shape of H₂O.|bent|Two bonding and two lone pairs', 'Which of the three is non-polar?|CH₄|Its bond pulls cancel by symmetry', 'Which of the three has the highest boiling point?|H₂O|Two hydrogen bonds per molecule on average', 'Name the force between CH₄ molecules.|London forces|The molecule is non-polar', 'Find the number of moles in 34 g of NH₃ (M = 17).|2 mol|34 ÷ 17');
  X('11', 'MM', 'A gas in a cylinder (Grade 11)', 'A cylinder holds 2 mol of gas at 300 K. R = 8.31.', 'The volume is 0.05 m³. Find the pressure in Pa.|99 720 Pa|p = nRT ÷ V;2 × 8.31 × 300 ÷ 0.05', 'The gas is squashed to half the volume at the same temperature. Find the new pressure in Pa.|199 440 Pa|Boyle’s law;Double it', 'Change 300 K to °C.|27 °C|300 − 273', 'At which kind of temperature does a real gas stray most: high or low?|low|Particles are slow and attract', 'State Boyle’s law.|pressure is inversely proportional to volume|At fixed temperature and amount', 'Name the law that links volume and temperature at fixed pressure.|Charles’s law|Volume grows with kelvin temperature', 'Find the mass of 2 mol of CO₂ (M = 44) in g.|88 g|m = nM;2 × 44');

  const NAMES = { MM: 'Matter and materials', CC: 'Chemical change', Sys: 'Chemical systems', Chem: 'Chemistry' };
  const LABS = {
    '10': { MM: ['materials', 'states', 'classify', 'atom', 'electrons', 'periodic', 'ionic', 'covalent', 'metallic', 'structures'], CC: ['reactions', 'balance', 'mole', 'solutions', 'iontests'], Sys: ['water'] },
    '11': { MM: ['shapes', 'imf', 'idealgas'], CC: ['mole', 'limiting', 'energychange', 'acids', 'titration', 'redox'], Sys: ['extraction'] },
    '12': { MM: ['organicnames', 'organicprops', 'organicreact', 'alcohols', 'polymers', 'imf'], CC: ['rate', 'equilibrium', 'kc', 'titration', 'ph', 'galvanic', 'electrolysis', 'balance', 'limiting', 'energychange', 'redox'], Sys: ['fertiliser'] }
  };
  window.GL_PAPERS = [
    { id: 'g10p2', grade: '10', name: 'Grade 10 Chemistry paper (CAPS and IEB content)', marks: 150, minutes: 120, split: { MM: 70, CC: 60, Sys: 20 } },
    { id: 'g11p2', grade: '11', name: 'Grade 11 Chemistry paper (CAPS and IEB content)', marks: 150, minutes: 180, split: { MM: 60, CC: 70, Sys: 20 } },
    { id: 'g12p2', grade: '12', name: 'Grade 12 Paper 2: Chemistry (CAPS and IEB content)', marks: 150, minutes: 180, split: { MM: 48, CC: 84, Sys: 18 } },
    { id: 'eg1', grade: 'E', name: 'EGCSE 6888 Paper 1, chemistry half', marks: 20, minutes: 30, split: { Chem: 20 } },
    { id: 'eg2', grade: 'E', name: 'EGCSE 6888 Paper 2, chemistry half', marks: 40, minutes: 38, split: { Chem: 40 } },
    { id: 'ig3', grade: 'I', name: 'IGCSE 0620 theory practice A (Paper 3 length)', marks: 80, minutes: 75, split: { Chem: 80 } },
    { id: 'ig4', grade: 'I', name: 'IGCSE 0620 theory practice B (Paper 4 length)', marks: 80, minutes: 75, split: { Chem: 80 } }];
  // pick parts that add up to the target exactly (or as near below as they can)
  function pick(pool, target) {
    const best = [[]]; pool.forEach(x => { for (let s = target; s >= x.p.m; s--) if (!best[s] && best[s - x.p.m]) best[s] = [...best[s - x.p.m], x]; });
    for (let s = target; s >= 0; s--) if (best[s]) return best[s];
  }
  const group = chosen => { const out = []; for (const x of chosen) { let q = out.find(o => o.id === x.q.id); if (!q) out.push(q = Object.assign({}, x.q, { parts: [] })); q.parts.push(x.p); } out.forEach((q, k) => q.parts = q.parts.map((p, i) => Object.assign({}, p, { n: 'Question ' + (k + 1) + '.' + (i + 1) }))); return out; };
  // a fixed shuffle: the same paper is the same every time, and two versions differ
  const mix = (list, seed) => list.map((x, i) => [((i + 1) * 2654435761 + seed * 40503) % 4294967291, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  window.GL_COMPOSE = (paper, version) => {
    const V = version || 1, lab = new Map(CL.labs.flatMap(l => l.q.map(q => [q.id, q])));
    const all = GL_NSC.flatMap(q => q.parts.map(p => ({ q, p, src: lab.get(p.src), long: extra.includes(q) })));
    // EGCSE and IGCSE papers of one syllabus draw from one pool, so a question does not appear twice in the set
    const taken = new Set(), idx = GL_PAPERS.indexOf(paper), before = paper.grade === 'E' || paper.grade === 'I' ? GL_PAPERS.slice(0, idx).filter(p => p.grade === paper.grade) : [];
    for (const p of before) GL_COMPOSE(p, V).forEach(q => q.parts.forEach(x => taken.add(x.src)));
    return group(Object.entries(paper.split).flatMap(([name, marks]) => {
      const exam = paper.grade === '12' ? ['10', '11', '12'] : [paper.grade], ids = (LABS[paper.grade] || {})[name];
      const fits = x => x.long ? x.q.grades[0] === paper.grade && (x.q.topic === name) : x.src && (!ids || ids.includes(x.src.lab)) && x.src.grades.some(g => exam.includes(g));
      const pool = all.filter(x => fits(x) && !taken.has(x.p.src));
      const got = pick([...mix(pool.filter(x => x.long), V), ...mix(pool.filter(x => !x.long), 7 * V + idx)], marks); got.forEach(x => taken.add(x.p.src)); return got;
    }));
  };
  window.GL_PAPER_TOPICS = NAMES;
})();
