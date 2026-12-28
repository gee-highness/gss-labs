PL.lab({ id: 'conductors', area: 'elec', title: 'Conductors and insulators',
  about: 'Put something in the gap of a circuit. Does the lamp light?',
  safety: 'Test with cells only. Never test with mains. Do not touch switches with wet hands.',
  leaves: 'exact resistance of real objects',
  in: [['thing', 'Put in the gap', ['iron nail', 'copper coin', 'pencil lead (graphite)', 'plastic ruler', 'dry wood', 'glass', 'rubber', 'salt water', 'tap water']]],
  run: v => { const { f } = PL.u, R = { 'iron nail': 0.1, 'copper coin': 0.01, 'pencil lead (graphite)': 20, 'plastic ruler': 1e12, 'dry wood': 1e10, glass: 1e12, rubber: 1e13, 'salt water': 100, 'tap water': 3000 }[v.thing];
    const s = PL.sim.circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 3 }, { id: 'L', type: 'R', a: 'p', b: 'm', value: 6 }, { id: 'x', type: 'R', a: 'm', b: 'n', value: R }]), I = Math.abs(s.i.L);
    return { say: [I > 0.05 ? 'The lamp lights. ' + v.thing + ' is a conductor.' : I > 0.0005 ? 'The lamp does not light, but a small current flows. ' + v.thing + ' conducts a little, so it is still dangerous near mains.' : 'The lamp stays off. ' + v.thing + ' is an insulator.', 'Current through the lamp: ' + f(I, 4) + ' A.'] };
  },
  steps: ['A conductor lets charge flow. Most metals are conductors, and copper is very good.', 'Graphite (pencil lead) conducts, though it is not a metal.', 'An insulator does not let charge flow easily: plastic, glass, rubber, dry wood.', 'Water with salts in it conducts. So wet hands and switches do not mix.', 'Wires are copper inside and plastic outside.'],
  cp: [['Which is an insulator?', ['rubber', 'copper', 'iron', 'graphite']], ['Electric wires are covered in plastic because plastic', ['does not conduct', 'conducts well', 'is a metal', 'is heavy']]],
  qs: ['conductors.test|6|Name a conductor you could use for a wire.|copper|It is a metal',
    'conductors.test|6|Is plastic a conductor or an insulator?|insulator|Charge cannot flow through it',
    'conductors.test|6|Why should you not touch a switch with wet hands?|water can carry electricity and give a shock|Water conducts;You could be shocked',
    'conductors.test|6|A lamp lights with a nail in the gap. What does this show?|the nail is a conductor|Current flows through the nail'] });
