PL.lab({ id: 'reflect', area: 'waves', title: 'Reflection and mirrors',
  about: 'Aim a ray at a flat mirror. Turn the mirror. Find the image.',
  safety: 'Never bounce a laser or sunlight towards anyone’s eyes.',
  leaves: 'the glass in front of a real mirror, and curved mirrors',
  in: [['g', 'Angle between the ray and the mirror in degrees', 35, 1, 90, 1], ['d', 'Object distance in front of the mirror in cm', 20, 1, 500, 1]],
  run: v => { const { f } = PL.u, i = 90 - v.g, R = i * Math.PI / 180, t = PL.sim.trace([-5 * Math.sin(R), 5 * Math.cos(R)], [Math.sin(R), -Math.cos(R)], [{ type: 'mirror', p: [-10, 0], q: [10, 0] }], { reach: 5 }), end = t.points[t.points.length - 1];
    return { say: ['Angle of incidence = 90° − ' + v.g + '° = ' + f(i, 0) + '°.', 'Angle of reflection = ' + f(i, 0) + '°. The two are equal.', 'The image is ' + f(v.d, 0) + ' cm behind the mirror, so ' + f(2 * v.d, 0) + ' cm from the object.', 'It is virtual, upright, the same size, and swapped left to right.'],
      svg: { box: [-6, -2, 6, 6], alt: 'A ray reflecting off a mirror with the normal dashed', items: [['line', -6, 0, 6, 0, 'a'], ['line', 0, 0, 0, 5.5, 'd'], ['line', t.points[0][0], t.points[0][1], 0, 0, 'l'], ['line', 0, 0, end[0], end[1], 'l'], ['text', 0.9, 5.4, 'normal'], ['text', 4, -1, 'mirror']] } };
  },
  steps: ['Light travels in straight lines. We see things because light from them reaches our eyes.', 'At a surface, the angle of incidence equals the angle of reflection. Both are measured from the normal.', 'A smooth surface reflects in one direction. A rough one scatters light in all directions.', 'A flat mirror gives a virtual image as far behind it as the object is in front.', 'The image is upright, the same size and laterally inverted.'],
  cp: [['The angle of incidence is measured from the', ['normal', 'mirror', 'floor', 'eye']], ['The image in a flat mirror is', ['virtual and the same size', 'real and smaller', 'real and the same size', 'virtual and larger']]],
  qs: ['reflect.law|8 11 12 E I|A ray makes 35° with a mirror. Find the angle of incidence.|55°|Measure from the normal;90 − 35',
    'reflect.law|8 11 12 E I|The angle of incidence is 40°. Find the angle of reflection.|40°|The two are equal',
    'reflect.law|8 11 12 E I|You stand 2 m from a mirror. How far from you is your image?|4 m|The image is 2 m behind;2 + 2',
    'reflect.law|8 11 12 E I|State the law of reflection.|the angle of incidence equals the angle of reflection|Angles from the normal;They are equal',
    'reflect.law|8 11 12 E I|Why can you not catch a mirror image on a screen?|it is virtual|No light really meets there'] });
