// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('dna', { goal: 'Build the partner strand with every pair right.', reached: s => !!s.v['d-top'] && (s.v['d-bot'] || '').replace(/\s/g, '').toUpperCase() === [...s.v['d-top']].map(c => ({ A: 'T', T: 'A', G: 'C', C: 'G' })[c]).join(''), solve: { 'd-bot': 'TACCACGTAGACTGAGGACTC' },
  ask: 'Which base pairs with G?', options: ['A', 'C', 'T'], answer: 1, why: 'C pairs with G, with three hydrogen bonds.' });
MISSION.add('selection', { goal: 'Take malaria away, then run it again.', reached: s => s.v['s-pre'] === 'nomalaria' && /pushes one allele towards loss/.test(s.text), solve: { 's-pre': 'nomalaria', press: 'Run' },
  ask: 'In a small population, do the separate lines differ more or less?', options: ['More', 'Less'], answer: 0, why: 'Chance counts for more when there are few breeders. This is called drift.' });
