// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('circuits', { goal: 'Wire the lamps so that each one gets the full 12 V.', reached: s => s.v.how === 'in parallel' && s.v.V === 12 && s.v.fault === 'none', solve: { how: 'in parallel' },
  ask: 'Lamps are in parallel. One breaks. What do the others do?', options: ['They go out', 'They stay lit'], answer: 1, why: 'Each lamp has its own path to the cell.' });
MISSION.add('projectile', { goal: 'Make the ball land after exactly 5 seconds.', reached: s => s.v.air === 'off' && s.v.h === 0 && Math.abs(2 * s.v.u / 9.8 - 5) < 0.02, solve: { u: 24.5 },
  ask: 'You throw it twice as fast. How high does it go now?', options: ['Twice as high', 'Four times as high'], answer: 1, why: 'Height is speed squared divided by 2 × 9.8, so twice the speed gives four times the height.' });
