PL.lab({ id: 'pulses', area: 'waves', title: 'Pulses that meet',
  about: 'Send two pulses along a rope from each end. Watch them add.',
  leaves: 'fading of the pulses and reflection at the ends',
  in: [['a', 'Height of the left pulse in cm', 3, -10, 10, 0.5], ['b', 'Height of the right pulse in cm', -2, -10, 10, 0.5], ['t', 'Time in s', 4, 0, 8, 0.5]],
  run: v => { const { f, range } = PL.u, bump = (x, c, h) => Math.abs(x - c) < 1 ? h * (1 - Math.abs(x - c)) : 0, c1 = v.t, c2 = 8 - v.t, xs = range(-1, 9, 100), ys = xs.map(x => bump(x, c1, v.a) + bump(x, c2, v.b)), peak = v.a + v.b;
    return { say: [v.t === 4 ? 'The pulses are on top of each other. Height here = ' + f(v.a, 1) + ' + (' + f(v.b, 1) + ') = ' + f(peak, 1) + ' cm.' : Math.abs(c1 - c2) < 2 ? 'The pulses overlap, so their heights add.' : v.t < 4 ? 'The pulses move towards each other.' : 'After meeting, each pulse carries on unchanged.', v.a * v.b > 0 ? 'Same side: constructive interference.' : v.a * v.b < 0 ? 'Opposite sides: destructive interference.' : 'One pulse has no height.'],
      line: { series: [{ name: 'Rope displacement in cm', xs, ys }], o: { xlabel: 'Position in m', label: 'Shape of the rope', ymin: -20, ymax: 20 } } };
  },
  steps: ['A pulse is a single disturbance that moves through a medium.', 'In a transverse pulse the medium moves at right angles to the travel. In a longitudinal pulse, along it.', 'Superposition: where pulses overlap, their displacements add.', 'Same side gives constructive interference, opposite sides give destructive interference.', 'After they pass, each pulse continues unchanged.'],
  cp: [['Pulses of +3 cm and −3 cm meet exactly. The rope there is', ['flat for a moment', '6 cm up', '3 cm down', 'broken']], ['After two pulses pass through each other they', ['carry on unchanged', 'stop', 'swap sizes', 'disappear']]],
  qs: ['pulses.super|10 11|A pulse of 3 cm meets one of −2 cm. Find the height where they fully overlap.|1 cm|Add the displacements;3 + (−2)',
    'pulses.super|10 11|Name the addition of two pulses of the same side.|constructive interference|The result is bigger',
    'pulses.super|10 11|State the principle of superposition.|the displacement is the sum of the displacements of the pulses|Add them;At the same place and time',
    'pulses.super|10 11|Define a transverse pulse.|a pulse where the particles move at right angles to the direction of travel|Particles;Move at right angles'] });
