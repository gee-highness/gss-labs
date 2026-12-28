// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('metalsort', { goal: 'Look at all six samples.', reached: s => (s.seen.s || new Set()).size >= 6, solve: { s: ['iron', 'aluminium', 'sulfur', 'graphite', 'mercury'] },
  ask: 'Is graphite a metal?', options: ['Yes', 'No'], answer: 1, why: 'Graphite conducts, but it is dull and breaks. It is a non-metal.' });
MISSION.add('iontests', { goal: 'Find the unknown that fizzes in dilute acid.', reached: s => s.v.x === 'G' && s.v.test === 'add dilute acid', solve: { x: 'G', test: 'add dilute acid' },
  ask: 'Aluminium ions give a white solid with sodium hydroxide. Add more. What happens?', options: ['It dissolves', 'It stays'], answer: 0, why: 'The white solid is soluble in excess. Test unknown E to see it.' });
