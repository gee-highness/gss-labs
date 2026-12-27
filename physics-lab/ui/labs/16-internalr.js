PL.lab({ id: 'internalr', area: 'elec', title: 'Internal resistance',
  about: 'Load a battery. Watch the voltage at its ends drop. Read the emf from a graph.',
  safety: 'Never join the two ends of a battery with a wire. It gets very hot.',
  leaves: 'the battery running down and warming, which change emf and r',
  in: [['emf', 'emf of the battery in V', 12, 0.5, 48, 0.1], ['r', 'Internal resistance in Ω', 1, 0.01, 20, 0.01], ['R', 'Resistance of the load in Ω', 5, 0.1, 10000, 0.1]],
  run: v => { const { f, range } = PL.u, s = PL.sim.circuit([{ id: 'V', type: 'V', a: 'e', b: 'n', value: v.emf }, { id: 'r', type: 'R', a: 'e', b: 'p', value: v.r }, { id: 'R', type: 'R', a: 'p', b: 'n', value: v.R }]), I = s.i.R, V = s.v.p, max = v.emf / v.r, xs = range(0, max, 20);
    return { say: ['Current I = ε ÷ (R + r) = ' + f(v.emf, 2) + ' ÷ ' + f(v.R + v.r, 2) + ' = ' + f(I, 3) + ' A.', 'Terminal voltage V = IR = ' + f(V, 2) + ' V.', 'Voltage lost inside the battery = Ir = ' + f(I * v.r, 2) + ' V. So ε = V + Ir.', 'On the graph, the line meets the voltage axis at the emf. Its gradient is −r.'],
      line: { series: [{ name: 'Terminal voltage in V', xs, ys: xs.map(i => v.emf - i * v.r) }], o: { xlabel: 'Current in A', label: 'Terminal voltage against current', ymin: 0 } } };
  },
  steps: ['A real battery has resistance inside it, called internal resistance r.', 'The emf ε is the energy the battery gives each coulomb.', 'ε = I(R + r). The terminal voltage is V = IR = ε − Ir.', 'When no current flows, the terminal voltage equals the emf.', 'A graph of V against I is a straight line: intercept ε, gradient −r.', 'For networks, first find the total outside resistance, then add r.'],
  cp: [['The terminal voltage equals the emf when', ['no current flows', 'the load is very small', 'the battery is flat', 'r is large']], ['A heavier load (more current) makes the terminal voltage', ['smaller', 'larger', 'stay the same', 'zero at once']]],
  qs: ['internalr.emf|11 12|A 12 V battery with r = 1 Ω feeds a 5 Ω resistor. Find the current.|2 A|R + r = 6 Ω;12 ÷ 6',
    'internalr.emf|11 12|In that circuit, find the terminal voltage.|10 V|V = IR;2 × 5',
    'internalr.emf|11 12|A cell has emf 1.5 V. It reads 1.2 V when 0.6 A flows. Find r.|0.5 Ω|Lost voltage is 0.3 V;0.3 ÷ 0.6',
    'internalr.emf|11 12|A 9 V battery has r = 2 Ω. Two 8 Ω resistors in parallel are its load. Find the current.|1.5 A|The load is 4 Ω;9 ÷ 6',
    'internalr.emf|11 12|What is the gradient of a graph of terminal voltage against current?|minus the internal resistance|V = ε − Ir;The gradient is −r'] });
