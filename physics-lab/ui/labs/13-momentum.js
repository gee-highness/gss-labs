PL.lab({ id: 'momentum', area: 'mech', title: 'Momentum, impulse and collisions',
  about: 'Crash two trolleys. Let them bounce or stick. Then stop one softly or hard.',
  leaves: 'friction and outside pushes during the crash; bouncing here is perfectly elastic',
  in: [['what', 'Try', ['two trolleys collide', 'stop with a padded or hard stop']], ['m1', 'Mass of trolley A in kg', 2, 0.1, 10000, 0.1], ['u1', 'Velocity of A in m/s, right is positive', 3, -100, 100, 0.5], ['m2', 'Mass of trolley B in kg', 1, 0.1, 10000, 0.1], ['u2', 'Velocity of B in m/s', 0, -100, 100, 0.5], ['how', 'After the hit they', ['stick together', 'bounce']], ['dt', 'Stopping time in s', 0.1, 0.001, 20, 0.001]],
  only: { m2: ['two trolleys collide'], u2: ['two trolleys collide'], how: ['two trolleys collide'], dt: ['stop with a padded or hard stop'] },
  run: v => { const { f, need } = PL.u;
    if (v.what !== 'two trolleys collide') { const dp = -v.m1 * v.u1, F = dp / v.dt || 0;
      return { say: ['Momentum before: p = mv = ' + f(v.m1 * v.u1, 2) + ' kg·m/s.', 'Impulse needed to stop: FΔt = Δp = ' + f(dp, 2) + ' N·s.', 'Average force = Δp ÷ Δt = ' + f(F, 1) + ' N. The minus sign shows it points against the motion.', 'Make the stopping time longer and the force gets smaller. Airbags and crumple zones do this.'] }; }
    need(v.u1 > v.u2, 'A must move towards B: give A a larger velocity than B.');
    const M = v.m1 + v.m2, p = v.m1 * v.u1 + v.m2 * v.u2, stick = v.how === 'stick together', v1 = stick ? p / M : ((v.m1 - v.m2) * v.u1 + 2 * v.m2 * v.u2) / M, v2 = stick ? p / M : ((v.m2 - v.m1) * v.u2 + 2 * v.m1 * v.u1) / M, ke = (a, b) => (v.m1 * a * a + v.m2 * b * b) / 2;
    return { say: ['Total momentum before = ' + f(p, 2) + ' kg·m/s. After = ' + f(v.m1 * v1 + v.m2 * v2, 2) + ' kg·m/s.', stick ? 'They move together at ' + f(v1, 2) + ' m/s.' : 'A moves at ' + f(v1, 2) + ' m/s and B at ' + f(v2, 2) + ' m/s.', 'Kinetic energy before = ' + f(ke(v.u1, v.u2), 2) + ' J and after = ' + f(ke(v1, v2), 2) + ' J.', stick ? 'Momentum is kept but some kinetic energy becomes heat and sound. This is inelastic.' : 'Both momentum and kinetic energy are kept. This is elastic.'],
      bars: { label: 'Momentum of each trolley before and after', cats: ['A', 'B'], series: [{ name: 'Before', values: [v.m1 * v.u1, v.m2 * v.u2] }, { name: 'After', values: [v.m1 * v1, v.m2 * v2] }] } };
  },
  steps: ['Momentum p = mv. It is a vector, so choose a positive direction first.', 'A net force changes momentum: F = Δp ÷ Δt. The product FΔt is the impulse, and FΔt = Δp.', 'In a system with no outside net force, total momentum stays the same.', 'Elastic collisions also keep kinetic energy. Inelastic ones do not.', 'A longer stopping time means a smaller force.'],
  cp: [['Two skaters push apart from rest. Their total momentum is', ['zero', 'positive', 'negative', 'growing']], ['An airbag helps because it', ['makes the stop last longer', 'removes momentum without force', 'makes you lighter', 'makes the stop shorter']]],
  qs: ['momentum.define|12 I|Find the momentum of a 3 kg ball moving at 4 m/s.|12 kg·m/s|p = mv;3 × 4',
    'momentum.define|12 I|Is momentum a vector or a scalar?|vector|It has the direction of the velocity',
    'momentum.define|12 I|A 0.5 kg ball goes from 6 m/s to −6 m/s. Find the change in momentum.|−6 kg·m/s|Final minus start;0.5 × (−6) − 0.5 × 6',
    'momentum.conserve|12 I|A 2 kg trolley at 3 m/s hits a 1 kg trolley at rest and they stick. Find their speed.|2 m/s|6 = 3v;v = 2',
    'momentum.conserve|12 I|A 4 kg gun at rest fires a 0.02 kg pellet at 200 m/s. Find the speed of the gun.|1 m/s|Total momentum stays zero;4v = 0.02 × 200',
    'momentum.conserve|12 I|What is kept in an elastic collision besides momentum?|kinetic energy|No energy becomes heat or sound',
    'momentum.impulse|12 I|A 1 000 kg car at 20 m/s stops in 0.1 s. Find the size of the average force.|200000 N|Δp = 20 000 kg·m/s;20 000 ÷ 0.1',
    'momentum.impulse|12 I|A 5 N force acts for 3 s. Find the impulse.|15 N·s|FΔt;5 × 3',
    'momentum.impulse|12 I|Why does a padded mat protect a falling gymnast?|it makes the stopping time longer so the force is smaller|The change in momentum is the same;A longer time means less force'] });
