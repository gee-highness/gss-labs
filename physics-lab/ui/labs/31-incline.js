PL.lab({ id: 'incline', area: 'mech', title: 'Friction and slopes',
  about: 'Tilt a ramp until the block slips. Compare static and kinetic friction.',
  leaves: 'rolling and air resistance; friction here does not depend on the contact area',
  in: [['m', 'Mass of the block in kg', 10, 0.1, 1000, 0.1], ['th', 'Angle of the ramp in degrees', 30, 0, 80, 0.5], ['us', 'Coefficient of static friction', 0.6, 0, 2, 0.01], ['uk', 'Coefficient of kinetic friction', 0.5, 0, 2, 0.01]],
  run: v => { const { f, need } = PL.u, g = 9.8, R = v.th * Math.PI / 180, N = v.m * g * Math.cos(R), along = v.m * g * Math.sin(R), max = v.us * N, slip = along > max + 1e-9; need(v.uk <= v.us, 'Kinetic friction should not be more than static friction.');
    const fr = slip ? v.uk * N : along, a = slip ? (along - fr) / v.m : 0;
    return { say: ['Weight = ' + f(v.m * g, 1) + ' N. Along the slope: mg sin θ = ' + f(along, 1) + ' N. Into the slope: mg cos θ = ' + f(N, 1) + ' N.', 'Normal force = ' + f(N, 1) + ' N. Most static friction = μN = ' + f(max, 1) + ' N. Friction while sliding would be ' + f(v.uk * N, 1) + ' N.', slip ? 'The block slips. Kinetic friction = ' + f(fr, 1) + ' N, so it speeds up at ' + f(a, 2) + ' m/s².' : 'The block stays. Friction is only ' + f(fr, 1) + ' N, just enough.', 'It starts to slip at an angle of ' + f(Math.atan(v.us) * 180 / Math.PI, 1) + '°, whatever its mass.'],
      svg: { box: [0, -1, 12, 8], alt: 'Block on a tilted ramp', items: [['line', 0, 0, 12, 0, 'x'], ['line', 1, 0, 1 + 9 * Math.cos(Math.min(R, 0.8)), 9 * Math.sin(Math.min(R, 0.8)), 'l'], ['dot', 1 + 6 * Math.cos(Math.min(R, 0.8)), 6 * Math.sin(Math.min(R, 0.8))], ['text', 3, 0.5, f(v.th, 0) + '°']] } };
  },
  steps: ['On a slope, split the weight: mg sin θ along the slope and mg cos θ at right angles to it.', 'The normal force is at right angles to the surface. On a slope with no other forces it is mg cos θ, not mg.', 'Static friction matches the push up to its most: f ≤ μsN.', 'Kinetic friction while sliding is f = μkN, usually less than the largest static friction.', 'The block slips when tan θ is more than μs.'],
  cp: [['On a slope the normal force is', ['less than the weight', 'equal to the weight', 'more than the weight', 'zero']], ['A block on a ramp has not slipped. The friction on it is', ['equal to mg sin θ', 'always μsN', 'zero', 'equal to its weight']]],
  qs: ['incline.slope|11|A 10 kg block is on a 30° slope. Find the part of its weight along the slope. Use g = 9.8 m/s².|49 N|mg sin θ;98 × 0.5',
    'incline.slope|11|For that block, find the normal force, to 1 decimal.|84.9 N|mg cos θ;98 × 0.866',
    'incline.friction|11|With μk = 0.5 and N = 84.9 N, find the kinetic friction, to 1 decimal.|42.4 N|f = μN;0.5 × 84.87',
    'incline.friction|11|A box on a flat floor has N = 200 N and μs = 0.4. Find the most static friction.|80 N|μsN;0.4 × 200',
    'incline.friction|11|Which is usually larger: static or kinetic friction?|static|It takes more force to start than to keep moving'] });
