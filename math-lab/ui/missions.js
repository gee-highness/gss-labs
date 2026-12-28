// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('lines', { goal: 'Pass the line through both stars.', way: { name: 'move', options: { min: -2, max: 8, points: [{ name: 'A', x: 1, y: 2 }, { name: 'B', x: 4, y: 6 }], stars: [[0, 1], [3, 7]] },
  sync: s => ({ x1: s.points[0].x, y1: s.points[0].y, x2: s.points[1].x, y2: s.points[1].y }), reached: s => { const [a, b] = s.points; return (a.x !== b.x || a.y !== b.y) && [[0, 1], [3, 7]].every(([x, y]) => (b.x - a.x) * (y - a.y) === (b.y - a.y) * (x - a.x)); }, solve: { points: [{ name: 'A', x: 0, y: 1 }, { name: 'B', x: 3, y: 7 }] } },
  ask: 'What is the gradient of a flat line?', options: ['0', '1', 'It has none'], answer: 0, why: 'A flat line does not go up: rise is 0, so the gradient is 0.' });
MISSION.add('equations', { goal: 'Get x alone in four moves.', way: { name: 'next', options: { end: 'x = 6, and both sides give 20.', steps: [
  { show: '3x + 2 = x + 14', ask: 'What first?', choices: [{ text: 'Take x from both sides', right: true }, { text: 'Take x from the left only', why: 'The sides stop being equal. Do the same to both.' }, { text: 'Divide by 3', why: 'That is allowed, but x stays on both sides. Get x to one side first.' }] },
  { show: '2x + 2 = 14', ask: 'What next?', choices: [{ text: 'Take 2 from both sides', right: true }, { text: 'Add 2 to both sides', why: 'That gives 2x + 4. We want the 2 to go.' }] },
  { show: '2x = 12', ask: 'What next?', choices: [{ text: 'Divide both sides by 2', right: true }, { text: 'Take 2 from both sides', why: '2x means 2 times x. Undo times with divide.' }] },
  { show: 'x = 6', ask: 'Last move: check it.', choices: [{ text: '3 × 6 + 2 and 6 + 14 are both 20', right: true }, { text: '3 × 6 + 2 is 20, so stop there', why: 'Check both sides.' }] }] },
  reached: s => s.done === 4, solve: { done: 4 } },
  ask: 'You add 1 to one side only. Does x stay the same?', options: ['Yes', 'No'], answer: 1, why: 'The two sides are only equal when you do the same to both.' });
