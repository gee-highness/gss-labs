PL.lab({ id: 'emfield', area: 'elec', title: 'The field around a current',
  about: 'Run a current in a wire or a coil. See the field and its strength.',
  safety: 'Use cells for an electromagnet. The wire can get hot.',
  leaves: 'the ends of the coil and the Earth’s own field',
  in: [['shape', 'Shape of the wire', ['straight wire', 'long coil (solenoid)']], ['I', 'Current in A', 10, 0, 100, 0.1], ['r', 'Distance from the straight wire in cm', 5, 0.1, 100, 0.1], ['N', 'Turns on the coil', 200, 1, 10000, 1], ['L', 'Length of the coil in cm', 10, 1, 200, 0.5], ['core', 'Core of the coil', ['air', 'soft iron (about 200 times)']]],
  only: { r: ['straight wire'], N: ['long coil (solenoid)'], L: ['long coil (solenoid)'], core: ['long coil (solenoid)'] },
  run: v => { const { f } = PL.u, mu = 4e-7 * Math.PI;
    if (v.shape === 'straight wire') { const B = mu * v.I / (2 * Math.PI * v.r / 100); return { say: ['B = μ₀I ÷ 2πr = ' + f(B / 1e-5, 3) + ' × 10⁻⁵ T.', 'The field lines are circles round the wire. Point your right thumb along the current: your fingers curl the way of the field.', 'Twice as far away, the field is half as strong. Reverse the current and the field reverses.'],
      line: { series: [{ name: 'B in 10⁻⁵ T', xs: PL.u.range(1, 20, 40), ys: PL.u.range(1, 20, 40).map(r => mu * v.I / (2 * Math.PI * r / 100) / 1e-5) }], o: { xlabel: 'Distance from the wire in cm', label: 'Field strength against distance', ymin: 0 } } }; }
    const B = mu * v.N * v.I / (v.L / 100) * (v.core === 'air' ? 1 : 200);
    return { say: ['Inside the coil B is about ' + f(B, 4) + ' T.', 'The coil acts like a bar magnet. Right hand: fingers follow the current, thumb points to the north end.', 'More current, more turns in the same length, or a soft-iron core make it stronger.', 'Switch off the current and a soft-iron core loses its magnetism. A steel core keeps some.'] };
  },
  steps: ['A current has a magnetic field round it.', 'Straight wire: circles round the wire. Right-hand rule: thumb = current, fingers = field.', 'A coil (solenoid) has a field like a bar magnet.', 'An electromagnet can be switched on and off. It is used in cranes, bells, relays and loudspeakers.', 'Stronger electromagnet: more current, more turns, or a soft-iron core.'],
  cp: [['The field lines round a straight wire are', ['circles', 'straight lines along the wire', 'spokes from the wire', 'none']], ['To make an electromagnet stronger you can', ['add a soft-iron core', 'remove some turns', 'lower the current', 'use a plastic core']]],
  qs: ['emfield.current|11 12 E I|A wire carries 10 A. Find B at 5 cm. Use B = μ₀I ÷ 2πr with μ₀ = 4π × 10⁻⁷. Give it in units of 10⁻⁵ T.|4|4π × 10⁻⁷ × 10 ÷ (2π × 0.05);4 × 10⁻⁵ T',
    'emfield.current|11 12 E I|State one way to make an electromagnet stronger.|use more current|More turns or an iron core also work',
    'emfield.current|11 12 E I|Name the rule for the field around a current.|right-hand rule|Thumb along the current',
    'emfield.current|11 12 E I|State one use of an electromagnet.|lifting scrap iron|It can be switched off to drop the load',
    'emfield.current|11 12 E I|What happens to the field when the current is reversed?|it reverses|The north end swaps ends'] });
