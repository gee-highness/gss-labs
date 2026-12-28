PL.lab({ id: 'energycons', area: 'energy', title: 'Potential and kinetic energy',
  about: 'Drop a ball or roll it down a ramp. Watch one kind of energy turn into the other.',
  leaves: 'air resistance; spin of a rolling ball; how friction really varies',
  in: [['m', 'Mass in kg', 2, 0.1, 1000, 0.1], ['h0', 'Start height in m', 5, 0.1, 500, 0.1], ['h', 'Look at the ball at height in m', 0, 0, 500, 0.1], ['lost', 'Energy lost to friction on the whole drop, in %', 0, 0, 100, 1]],
  run: v => { const { f, need } = PL.u, g = 9.8; need(v.h <= v.h0, 'The height you look at must not be above the start.');
    const E = v.m * g * v.h0, Ep = v.m * g * v.h, heat = (E - Ep) * v.lost / 100, Ek = E - Ep - heat, speed = Math.sqrt(2 * Ek / v.m);
    return { say: ['At the start all the energy is potential: Ep = mgh = ' + f(E, 1) + ' J.', 'At ' + f(v.h, 1) + ' m: Ep = ' + f(Ep, 1) + ' J, Ek = ' + f(Ek, 1) + ' J and heat = ' + f(heat, 1) + ' J.', 'Speed there = √(2Ek ÷ m) = ' + f(speed, 2) + ' m/s.', v.lost ? 'The missing energy is not gone. It warms the ball, the ramp and the air.' : 'With no friction, Ep + Ek stays ' + f(E, 1) + ' J, and the speed does not depend on the mass.'],
      bars: { label: 'Energy in joules at the start and at your height', cats: ['At the start', 'At your height'], series: [{ name: 'Potential', values: [E, Ep] }, { name: 'Kinetic', values: [0, Ek] }] } };
  },
  steps: ['Energy is measured in joules. A raised body has gravitational potential energy: Ep = mgh.', 'A moving body has kinetic energy: Ek = ½mv².', 'Mechanical energy is Ep + Ek.', 'Energy is never made or destroyed. It moves from one store to another. This is the law of conservation of energy.', 'With friction, some mechanical energy warms things. The total energy is still the same.'],
  cp: [['A falling ball has no air resistance. Its Ep + Ek', ['stays the same', 'grows', 'falls', 'is zero']], ['Double the speed of a car. Its kinetic energy is', ['4 times as big', '2 times as big', 'the same', 'half as big']]],
  qs: ['energycons.energy|7 10 12 E I|Name the energy a body has because it is moving.|kinetic energy|Movement is the clue',
    'energycons.energy|7 10 12 E I|Name the energy stored in a stretched rubber band.|elastic potential energy|It is stored by changing the shape',
    'energycons.energy|7 10 12 E I|A 2 kg bag is 5 m up. Use g = 9.8 m/s². Find its potential energy.|98 J|Ep = mgh;2 × 9.8 × 5',
    'energycons.energy|7 10 12 E I|A 4 kg cat runs at 5 m/s. Find its kinetic energy.|50 J|Ek = ½mv²;½ × 4 × 25',
    'energycons.energy|7 10 12 E I|Define mechanical energy.|the sum of kinetic and potential energy|Name both kinds;Add them',
    'energycons.conserve|7 10|State the law of conservation of energy.|energy cannot be made or destroyed, only changed from one form to another|It is not made or destroyed;It only changes form',
    'energycons.conserve|7 10|A ball falls from 5 m with no air resistance. Use g = 9.8 m/s². Find its speed at the bottom, to 1 decimal.|9.9 m/s|mgh = ½mv²;v = √(2 × 9.8 × 5)',
    'energycons.conserve|7 10|A torch gives 100 J. 10 J leaves as light. How much leaves as heat?|90 J|The total stays the same;100 − 10',
    'energycons.conserve|7 10|Where does the lost kinetic energy go when a bicycle brakes?|it becomes heat in the brakes|Friction acts;The brakes warm up'] });
