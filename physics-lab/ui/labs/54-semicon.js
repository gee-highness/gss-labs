PL.lab({ id: 'semicon', area: 'elec', title: 'Semiconductors, diodes and LEDs',
  about: 'Turn a diode round, rectify a wave and light an LED with a resistor.',
  safety: 'Use a resistor with every LED, and cells only.',
  leaves: 'heat in the parts; the drop is a fixed value, not a curve',
  in: [['what', 'Build', ['diode or LED with a resistor', 'rectifier']], ['way', 'Direction of the diode', ['forwards', 'backwards']], ['V', 'Supply in V', 5, 0, 24, 0.5], ['Vf', 'Forward voltage of the diode or LED in V', 2, 0.2, 4, 0.1], ['R', 'Resistor in Ω', 150, 1, 100000, 1]],
  only: { way: ['diode or LED with a resistor'], R: ['diode or LED with a resistor'] },
  run: v => { const { f, range } = PL.u;
    if (v.what === 'rectifier') { const xs = range(0, 40, 160), src = xs.map(t => v.V * Math.sin(2 * Math.PI * t / 20)); return { say: ['A diode lets current go one way only. The bottom halves of the wave are cut off (half-wave rectification).', 'What is left is one-way current that rises and falls. A capacitor can smooth it.'], line: { series: [{ name: 'Input in V', xs, ys: src }, { name: 'Output in V', xs, ys: src.map(s => Math.max(0, s - v.Vf)) }], o: { xlabel: 'Time in ms', label: 'Input and output of a half-wave rectifier' } } }; }
    const fwd = v.way === 'forwards', s = PL.sim.circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: v.V }, { id: 'R', type: 'R', a: 'p', b: 'm', value: v.R }, { id: 'D', type: 'D', a: fwd ? 'm' : 'n', b: fwd ? 'n' : 'm', value: v.Vf }]), I = Math.abs(s.i.R);
    return { say: ['Current = ' + f(I * 1000, 2) + ' mA.', !fwd ? 'Backwards, the diode blocks. The LED stays dark.' : I < 1e-9 ? 'The supply is less than the forward voltage, so almost no current flows.' : 'Resistor voltage = ' + f(v.V - v.Vf, 1) + ' V, so I = (V − Vf) ÷ R.' + (I > 0.025 ? ' Above about 25 mA a small LED will burn out. Use a larger resistor.' : ' The LED glows.'), ...(fwd && v.V > v.Vf ? ['For about 20 mA the resistor should be (V − Vf) ÷ 0.02 = ' + f((v.V - v.Vf) / 0.02, 0) + ' Ω.'] : []), 'In a screen, each dot is a set of tiny LEDs or colour filters in red, green and blue.'] };
  },
  steps: ['A semiconductor such as silicon conducts a little. Pure silicon is intrinsic.', 'Doping adds a few other atoms. n-type has extra electrons, p-type has holes. The material stays neutral overall.', 'A p-n junction is a diode: it conducts one way once the voltage is above about 0.7 V for silicon.', 'An LED is a diode that gives out light. It uses less energy than a filament lamp.', 'A diode in a circuit can turn AC into one-way current: rectification.'],
  cp: [['A diode lets current flow', ['one way only', 'both ways', 'never', 'only in AC']], ['An LED needs a resistor to', ['limit the current', 'raise the current', 'make it brighter', 'store charge']]],
  qs: ['semicon.diode|12 E I|A 5 V supply, a 2 V LED and a resistor carry 20 mA. Find the resistance.|150 Ω|3 V across the resistor;3 ÷ 0.02',
    'semicon.diode|12 E I|What is a semiconductor?|a material that conducts better than an insulator but worse than a conductor|Between the two;Silicon is one',
    'semicon.diode|12 E I|Name the kind of doped silicon with extra electrons.|n-type|n for negative',
    'semicon.diode|12 E I|What does a diode do in a rectifier?|turns alternating current into one-way current|It blocks one direction;Current flows one way only',
    'semicon.led|E|What does LED stand for?|light-emitting diode|It gives out light',
    'semicon.led|E|State one advantage of LED lamps over filament lamps.|they use less energy|Less is wasted as heat',
    'semicon.led|E|Name the three colours of the dots in a colour screen.|red, green and blue|Mix them for other colours'] });
