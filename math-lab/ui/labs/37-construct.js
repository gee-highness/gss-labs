ML.lab({ id: 'construct', extra: body => ML.geo.board(body), area: 'geo', title: 'Constructions, scale and bearings',
  about: 'Build a triangle from three sides. Then turn a bearing and a map scale.',
  in: [['a', 'Side BC in cm', 6, 1, 100, 'any'], ['b', 'Side CA in cm', 5, 1, 100, 'any'], ['c', 'Side AB in cm', 4, 1, 100, 'any'], ['brg', 'Bearing of Q from P in degrees', 60, 0, 359], ['map', 'Length on the map in cm', 3, 0, 1000, 'any'], ['scale', 'Map scale 1 :', 50000, 1, 10000000]],
  run: v => { const { f } = ML.u, { a, b, c, brg, map, scale } = v, three = x => String(x).padStart(3, '0');
    const say = ['Bearing of P from Q: ' + three((brg + 180) % 360) + '°. Bearing of Q from P: ' + three(brg) + '°.', f(map) + ' cm on the map is ' + f(map * scale / 100, 2) + ' m on the ground.'];
    if (a >= b + c || b >= a + c || c >= a + b) return { say: ['No triangle: two sides must be longer together than the third.', ...say] };
    const x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)), lo = Math.min(0, x) - 1, hi = Math.max(a, x) + 1, ang = Math.atan2(y, x) * 180 / Math.PI;
    say.unshift('Steps: draw BC = ' + f(a) + ' cm. Draw an arc of ' + f(c) + ' cm from B and one of ' + f(b) + ' cm from C. A is where they cross.', 'Angle B = ' + f(ang, 1) + '°.');
    return { say, svg: { box: [lo, -1, hi, Math.max(y + 1, (hi - lo) / 3)], alt: 'Triangle ABC with construction arcs', items: [['poly', [[0, 0], [a, 0], [x, y]]], ['dot', x, y], ['text', x, y + (hi - lo) / 30, 'A'], ['text', -(hi - lo) / 30, 0, 'B'], ['text', a + (hi - lo) / 30, 0, 'C']] } };
  },
  steps: ['Use a ruler and compasses. Leave your construction arcs.', 'A perpendicular bisector cuts a line in half at 90°.', 'An angle bisector cuts an angle into two equal parts.', 'A 60° angle comes from an equilateral triangle. Halve it for 30°.', 'A scale of 1 : 50 000 means 1 cm is 50 000 cm in real life.', 'A bearing is measured clockwise from north, with three figures.'],
  cp: [['A scale is 1 : 50 000. 2 cm on the map is', ['1 km', '100 km', '500 m', '2 km']], ['The bearing of east is', ['090°', '000°', '180°', '270°']]],
  qs: ['construct|7|Which tool draws a circle?|compass|A compass keeps one distance from a point',
    'construct|8 9|You bisect an angle of 60°. What size is each part?|30°|60 ÷ 2',
    'construct|E I|Can a triangle have sides 3 cm, 4 cm and 8 cm?|no|3 + 4 is less than 8, so the arcs do not meet',
    'construct|9 E I|Which construction finds all points the same distance from A and from B?|perpendicular bisector|Draw equal arcs from A and from B;Join the crossing points',
    'scale|E I|A room 6 m long is drawn at 1 : 50. How long is it on the drawing?|12 cm|600 cm ÷ 50',
    'scale|E I|A map scale is 1 : 25 000. How many km is 8 cm?|2 km|8 × 25 000 = 200 000 cm',
    'bearing|E I|The bearing of B from A is 025°. Find the bearing of A from B.|205°|Add 180°',
    'bearing|E I|A ship sails on a bearing of 310°. What is the back bearing?|130°|310 − 180',
    'construct|7|You draw a line at 90° to another line. What is it called?|a perpendicular line|90° means perpendicular',
    'construct|8|To make a 45° angle, which angle do you bisect?|90°|Half of 90',
    'bearing|E|A man walks 3 km north and then 4 km east. On what bearing is he from the start, to the nearest degree?|053°|tan θ = 4 ÷ 3;Three figures'] });
