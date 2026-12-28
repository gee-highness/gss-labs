PL.lab({ id: 'motorgen', area: 'elec', title: 'Motors and generators',
  about: 'Turn a coil to make current. Swap slip rings for a split ring. Then run it as a motor.',
  safety: 'Do not take apart motors or generators that are joined to the mains.',
  leaves: 'friction, the resistance of the coil and the shape of a real magnet’s field',
  in: [['mode', 'Use it as', ['generator with slip rings (AC)', 'generator with a split ring (DC)', 'motor']], ['N', 'Turns on the coil', 50, 1, 2000, 1], ['B', 'Field in T', 0.2, 0.01, 2, 0.01], ['A', 'Coil area in m²', 0.103, 0.001, 1, 0.001], ['hz', 'Turns each second', 50, 1, 100, 1], ['I', 'Current fed to the motor in A', 2, 0, 50, 0.1]],
  only: { hz: ['generator with slip rings (AC)', 'generator with a split ring (DC)'], I: ['motor'] },
  run: v => { const { f, range } = PL.u;
    if (v.mode === 'motor') { const torque = v.N * v.B * v.I * v.A;
      return { say: ['Each side of the coil that crosses the field feels a force. The forces on the two sides point opposite ways, so the coil turns.', 'Greatest turning effect = NBIA = ' + f(torque, 3) + ' N·m.', v.I ? 'A split-ring commutator swaps the current every half turn, so the coil keeps turning the same way. The left-hand rule gives the direction.' : 'No current, so no force and no turning.'] }; }
    const peak = v.N * v.B * v.A * 2 * Math.PI * v.hz, dc = v.mode.includes('split'), T = 1 / v.hz, ts = range(0, 2 * T, 80), ys = ts.map(t => { const e = peak * Math.sin(2 * Math.PI * v.hz * t); return dc ? Math.abs(e) : e; });
    return { say: ['Peak emf = NBAω = ' + f(peak, 1) + ' V.', dc ? 'The split ring swaps the connections every half turn. The output stays one way but rises and falls.' : 'The emf changes direction every half turn: alternating current. Its rms value = peak ÷ √2 = ' + f(peak / Math.SQRT2, 1) + ' V.', 'Frequency of the supply = ' + f(v.hz, 0) + ' Hz.'],
      line: { series: [{ name: 'emf in V', xs: ts.map(t => t * 1000), ys }], o: { xlabel: 'Time in ms', label: 'Output voltage against time' } } };
  },
  steps: ['A generator turns movement into electrical energy. A coil turns in a magnetic field, so the flux through it changes.', 'Slip rings give alternating current. A split-ring commutator gives direct current.', 'A motor turns electrical energy into movement. A current in a magnetic field feels a force: use the left-hand rule.', 'For alternating current, V rms = V max ÷ √2 and I rms = I max ÷ √2. The average power is P = V rms × I rms.', 'South African and Eswatini mains are 230 V rms at 50 Hz.'],
  cp: [['Slip rings on a generator give', ['alternating current', 'direct current', 'no current', 'static charge']], ['The part that lets a DC motor keep turning one way is the', ['split-ring commutator', 'slip ring', 'soft iron core', 'fuse']]],
  qs: ['motorgen.generator|12 E I|What energy change happens in a generator?|movement energy to electrical energy|Start with movement;End with electricity',
    'motorgen.generator|12 E I|Which part gives a generator a direct current output?|split-ring commutator|It swaps the connections each half turn',
    'motorgen.generator|12 E I|How often does the current of a 50 Hz generator complete a cycle in one second?|50|Hz means cycles each second',
    'motorgen.motor|12 E I|What energy change happens in a motor?|electrical energy to movement energy|Start with electricity;End with movement',
    'motorgen.motor|12 E I|State one way to make a motor turn faster.|increase the current|A stronger force on the coil',
    'motorgen.motor|12 E I|Which rule gives the direction of the force on a current in a field?|left-hand rule|It is for motors',
    'motorgen.ac|12|A supply has a peak voltage of 325 V. Find the rms voltage.|230 V|V max ÷ √2;325 ÷ 1.414',
    'motorgen.ac|12|A heater uses 230 V rms and 4 A rms. Find the average power.|920 W|P = V rms × I rms;230 × 4',
    'motorgen.ac|12|Why is alternating current used for the national grid?|transformers can change its voltage|High voltage cuts losses;Only AC works in a transformer'] });
