PL.lab({ id: 'circular', area: 'mech', title: 'Moving in a circle',
  about: 'Swing a stone, or drive a car round a bend. Then cut the string.',
  safety: 'Do not swing objects near people.',
  leaves: 'gravity on the stone and the lean of a real car',
  in: [['m', 'Mass in kg', 1000, 0.01, 100000, 0.01], ['v', 'Speed in m/s', 10, 0, 100, 0.5], ['r', 'Radius in m', 50, 0.1, 1000, 0.1], ['cut', 'The string', ['holds', 'is cut']]],
  run: v => { const { f } = PL.u, F = v.m * v.v * v.v / v.r, items = [['circle', 0, 0, 3, 'd'], ['dot', 3, 0], ['line', 3, 0, 3, 2.5, 'a'], ['text', 4.3, 2.6, 'velocity']];
    if (v.cut === 'holds') items.push(['line', 3, 0, 1, 0, 'l'], ['text', 1.2, 0.5, 'force']);
    return { say: v.cut === 'is cut' ? ['With no string there is no force to the centre.', 'The stone leaves along the tangent at ' + f(v.v, 1) + ' m/s, in a straight line (before gravity bends it).'] : ['Force towards the centre F = mv² ÷ r = ' + f(F, 2) + ' N.', 'Acceleration towards the centre = v² ÷ r = ' + f(v.v * v.v / v.r, 2) + ' m/s².', 'The speed stays the same but the direction changes, so the velocity changes. There is no outward force on the stone.'], svg: { box: [-6, -4, 6, 4], items, alt: 'A circle with the velocity along the tangent' } };
  },
  steps: ['Going round a circle means the direction keeps changing, so there is an acceleration even at steady speed.', 'The acceleration and the net force point to the centre.', 'F = mv² ÷ r. Faster speed, more mass or a tighter bend need more force.', 'For a car on a flat bend, friction gives the force. For a planet, gravity does.', 'If the force stops, the body moves on in a straight line along the tangent.'],
  cp: [['The net force on a body in steady circular motion points', ['to the centre', 'outwards', 'along the motion', 'backwards']], ['The string of a swung stone breaks. The stone goes', ['along the tangent', 'straight outwards', 'to the centre', 'in the same circle']]],
  qs: ['circular.motion|I|A 1 000 kg car takes a bend of radius 50 m at 10 m/s. Find the force needed.|2000 N|F = mv² ÷ r;1 000 × 100 ÷ 50',
    'circular.motion|I|The speed of the car doubles. By what factor does the force grow?|4|v is squared',
    'circular.motion|I|Which force keeps a car moving round a flat bend?|friction|It acts from the road on the tyres, towards the centre',
    'circular.motion|I|Why is a body in steady circular motion accelerating?|its direction keeps changing|Velocity includes direction;The velocity changes'] });
