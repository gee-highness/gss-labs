PL.lab({ id: 'ohm', area: 'elec', title: 'Current, voltage and resistance',
  about: 'Change the voltage across a part. Plot current against voltage for a resistor, a lamp and a diode.',
  safety: 'Use cells for your own experiments. Never test anything with mains electricity.',
  leaves: 'resistance of the meters and wires; real data (the lamp and diode curves are teaching shapes)',
  in: [['part', 'Part', ['resistor', 'filament lamp', 'diode']], ['V', 'Voltage in V', 12, 0, 24, 0.1], ['R', 'Resistance in Ω (resistor, or cold lamp)', 4, 0.1, 100000, 0.1], ['t', 'Time the current flows in s', 60, 0, 3600, 1]],
  run: v => { const { f, range } = PL.u;
    // lamp: R grows with voltage (filament warms). diode: almost nothing below 0.7 V, then steep.
    const I = u => v.part === 'resistor' ? u / v.R : v.part === 'filament lamp' ? u / (v.R * (1 + 0.4 * u)) : u <= 0.6 ? 0 : (u - 0.6) ** 2 / (u - 0.6 + 0.4) / 10;
    const i = I(v.V), top = v.part === 'diode' ? Math.min(3, Math.max(1.5, v.V)) : Math.max(1, v.V), xs = range(0, top, 40);
    return { say: ['Current I = ' + f(i, 3) + ' A.', i > 0 ? 'Resistance here R = V ÷ I = ' + f(v.V / i, 2) + ' Ω.' : 'No current flows, so the part acts like a gap.', 'Charge through the part Q = It = ' + f(i * v.t, 2) + ' C.', v.part === 'resistor' ? 'A straight line through the origin: the resistor obeys Ohm’s law while its temperature stays the same.' : 'The line curves, so the part does not obey Ohm’s law.'],
      line: { series: [{ name: 'Current in A', xs, ys: xs.map(I) }], o: { xlabel: 'Voltage in V', label: 'Current against voltage for the ' + v.part, ymin: 0 } } };
  },
  steps: ['Current is the rate of flow of charge: I = Q ÷ t, in amperes.', 'In metal wires the moving charges are electrons. Conventional current is drawn from + to −, the other way.', 'The emf of a cell is the energy it gives to each coulomb. Potential difference is the energy each coulomb gives out in a part: V = W ÷ Q, in volts.', 'Resistance R = V ÷ I, in ohms. A long thin wire has more than a short thick one. A hot metal wire has more than a cold one.', 'Ohm’s law: at a steady temperature, current is proportional to voltage.', 'An ammeter goes in line. A voltmeter goes across.'],
  cp: [['A voltmeter is connected', ['across the part', 'in line with the part', 'to one end only', 'to earth only']], ['A longer wire of the same kind has', ['more resistance', 'less resistance', 'the same resistance', 'no resistance']]],
  qs: ['ohm.current|10 E I|3 A flows for 60 s. Find the charge.|180 C|Q = It;3 × 60',
    'ohm.current|10 E I|A cell gives 18 J to 12 C of charge. Find its emf.|1.5 V|V = W ÷ Q;18 ÷ 12',
    'ohm.current|10 E I|Name the particles that carry current in a copper wire.|electrons|Protons cannot move in a solid',
    'ohm.current|10 E I|How is an ammeter connected?|in series|The same current must pass through it',
    'ohm.resistance|9 10 E I|12 V drives 4 A through a resistor. Find the resistance.|3 Ω|R = V ÷ I;12 ÷ 4',
    'ohm.resistance|9 10 E I|A 6 Ω heater is on 12 V. Find the current.|2 A|I = V ÷ R;12 ÷ 6',
    'ohm.resistance|9 10 E I|Which has more resistance: a thin wire or a thick wire of the same metal and length?|thin wire|Electrons have less room',
    'ohm.resistance|9 10 E I|A wire is made longer. What happens to its resistance?|it increases|Electrons collide more often',
    'ohm.graph|11 E I|A graph of current against voltage is a straight line through (0 ; 0) and (6 ; 2). Find the resistance.|3 Ω|R = V ÷ I;6 ÷ 2',
    'ohm.graph|11 E I|Name one part that does not obey Ohm’s law.|filament lamp|Its resistance changes as it warms',
    'ohm.graph|11 E I|State Ohm’s law.|current is proportional to voltage at constant temperature|The two rise together;Only while temperature stays the same'] });
