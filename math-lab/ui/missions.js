// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('lines', { goal: 'Give the line a gradient of exactly 2.', reached: s => s.v.x2 !== s.v.x1 && Math.abs((s.v.y2 - s.v.y1) / (s.v.x2 - s.v.x1) - 2) < 1e-9, solve: { x1: 1, y1: 2, x2: 3, y2: 6 },
  ask: 'What is the gradient of a flat line?', options: ['0', '1', 'It has none'], answer: 0, why: 'A flat line does not go up: rise is 0, so the gradient is 0.' });
MISSION.add('equations', { goal: 'Change the numbers so that x equals 10.', reached: s => s.v.a !== s.v.c && Math.abs((s.v.d - s.v.b) / (s.v.a - s.v.c) - 10) < 1e-9, solve: { a: 3, b: 2, c: 0, d: 32 },
  ask: 'You add 1 to one side only. Does x stay the same?', options: ['Yes', 'No'], answer: 1, why: 'The two sides are only equal when you do the same to both.' });
