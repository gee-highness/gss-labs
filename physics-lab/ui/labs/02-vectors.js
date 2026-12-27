PL.lab({ id: 'vectors', area: 'mech', title: 'Vectors: adding and splitting',
  about: 'Add two forces or two moves. Split one into two parts at right angles.',
  leaves: 'vectors out of the flat page (three dimensions)',
  in: [['a', 'Size of the first vector', 6, 0, 1000, 0.1], ['ta', 'Its angle in degrees, anticlockwise from east', 0, -360, 360, 1], ['b', 'Size of the second vector', 8, 0, 1000, 0.1], ['tb', 'Its angle in degrees', 90, -360, 360, 1]],
  run: v => { const { f } = PL.u, R = d => d * Math.PI / 180, ax = v.a * Math.cos(R(v.ta)), ay = v.a * Math.sin(R(v.ta)), bx = v.b * Math.cos(R(v.tb)), by = v.b * Math.sin(R(v.tb)), x = ax + bx, y = ay + by, r = Math.hypot(x, y), t = Math.atan2(y, x) * 180 / Math.PI;
    const m = Math.max(1, v.a, v.b, r) * 1.15, cl = n => Math.abs(n) < 1e-9 ? 0 : n;
    return { say: [r < 1e-9 ? 'The two vectors cancel. The resultant is zero.' : 'Resultant: ' + f(r, 2) + ' at ' + f(cl(t), 1) + '° from east.', 'x parts: ' + f(cl(ax), 2) + ' + ' + f(cl(bx), 2) + ' = ' + f(cl(x), 2) + '. y parts: ' + f(cl(ay), 2) + ' + ' + f(cl(by), 2) + ' = ' + f(cl(y), 2) + '.'],
      svg: { box: [-m, -m * 0.7, m, m * 0.7], alt: 'The two vectors head to tail, with the resultant dashed', items: [['line', -m, 0, m, 0, 'x'], ['line', 0, -m * 0.7, 0, m * 0.7, 'x'], ['line', 0, 0, ax, ay, 'a'], ['line', ax, ay, x, y, 'l'], ['line', 0, 0, x, y, 'd'], ['dot', x, y], ['text', ax / 2, ay / 2 + m * 0.04, 'first'], ['text', ax + bx / 2 + m * 0.1, ay + by / 2, 'second']] },
      table: { head: ['Vector', 'Size', 'x part', 'y part'], rows: [['first', f(v.a, 2), f(cl(ax), 2), f(cl(ay), 2)], ['second', f(v.b, 2), f(cl(bx), 2), f(cl(by), 2)], ['resultant', f(r, 2), f(cl(x), 2), f(cl(y), 2)]] } };
  },
  steps: ['A scalar has size only: mass, time, distance, speed. A vector has size and direction: force, velocity, displacement.', 'In one line, choose a positive direction. Then add with signs.', 'To draw a sum, put the tail of the next arrow on the head of the last one. The resultant goes from the first tail to the last head.', 'A vector F at angle θ to the x-axis has parts F cos θ and F sin θ.', 'For two parts at right angles, the resultant is √(x² + y²) and tan θ = y ÷ x.'],
  cp: [['Which one is a vector?', ['velocity', 'mass', 'time', 'distance']], ['Forces of 3 N and 4 N act at right angles. The resultant is', ['5 N', '7 N', '1 N', '12 N']]],
  qs: ['vectors.add|10|Forces of 7 N east and 3 N west act on a box. Find the resultant.|4 N east|Take east as positive;7 − 3',
    'vectors.add|10|Name the vector in this list: speed, mass, displacement, energy.|displacement|It has a direction',
    'vectors.add|10|A girl walks 40 m north and then 15 m south. Find the size of her displacement.|25 m|Take north as positive;40 − 15',
    'vectors.add|10|Define a resultant vector.|the single vector with the same effect as all the vectors together|It replaces them;It has the same effect',
    'vectors.comp|11 I|Forces of 6 N and 8 N act at right angles. Find the size of the resultant.|10 N|R² = 6² + 8²;R = √100',
    'vectors.comp|11 I|A force of 50 N acts at 30° to the ground. Find its horizontal part, to 1 decimal.|43.3 N|Use F cos θ;50 × cos 30°',
    'vectors.comp|11 I|A force of 50 N acts at 30° to the ground. Find its vertical part.|25 N|Use F sin θ;50 × sin 30°',
    'vectors.comp|11 I|A boat goes 12 km east and 5 km north. Find the angle of its displacement north of east, to 1 decimal.|22.6°|tan θ = 5 ÷ 12;θ = tan⁻¹(0.4167)'] });
