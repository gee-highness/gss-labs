PL.lab({ id: 'circuits', area: 'elec', title: 'Series and parallel circuits',
  about: 'Build a circuit with a cell and three lamps. Read the meters. Break a lamp.',
  safety: 'Build real circuits with cells only. A short circuit can burn you and ruin a cell.',
  leaves: 'resistance inside the cell and wires; changes in a lamp as it warms',
  in: [['how', 'Join the lamps', ['in series', 'in parallel', 'lamp 1 then lamps 2 and 3 side by side']], ['V', 'Cell voltage in V', 12, 0, 24, 0.5], ['R1', 'Lamp 1 in Ω', 6, 0.5, 1000, 0.5], ['R2', 'Lamp 2 in Ω', 3, 0.5, 1000, 0.5], ['R3', 'Lamp 3 in Ω', 3, 0.5, 1000, 0.5], ['fault', 'Fault', ['none', 'lamp 2 is broken (open)', 'switch is open', 'a wire across the cell']]],
  run: v => { const { f } = PL.u;
    if (v.fault === 'a wire across the cell') return { say: ['Short circuit! The wire has almost no resistance, so a very large current flows. It gets hot and can start a fire. The lamps go out.'] };
    const nodes = { 'in series': [['p', 'a'], ['a', 'b'], ['b', 'n']], 'in parallel': [['p', 'n'], ['p', 'n'], ['p', 'n']], 'lamp 1 then lamps 2 and 3 side by side': [['p', 'a'], ['a', 'n'], ['a', 'n']] }[v.how], R = [v.R1, v.R2, v.R3];
    const parts = [{ id: 'V', type: 'V', a: v.fault === 'switch is open' ? 'q' : 'p', b: 'n', value: v.V }, ...R.map((r, i) => ({ id: 'L' + (i + 1), type: i === 1 && v.fault.startsWith('lamp') ? 'open' : 'R', a: nodes[i][0], b: nodes[i][1], value: r }))];
    const s = PL.sim.circuit(parts), I = Math.abs(s.i.V), rows = R.map((r, i) => { const p = parts[i + 1], cur = Math.abs(s.i[p.id]), volt = Math.abs(s.v[p.a] - s.v[p.b]); return ['Lamp ' + (i + 1), f(r, 1), f(cur, 3), f(volt, 2), f(cur * volt, 2)]; });
    return { say: ['Current from the cell: ' + f(I, 3) + ' A.', I > 1e-9 ? 'Total resistance = V ÷ I = ' + f(v.V / I, 2) + ' Ω.' : 'No current flows: the circuit is not complete.', v.how === 'in series' ? 'In series the current is the same everywhere and the voltages add up.' : v.how === 'in parallel' ? 'In parallel each lamp gets the cell voltage and the currents add up.' : 'The current through lamp 1 splits between lamps 2 and 3.'],
      table: { head: ['Part', 'Resistance in Ω', 'Current in A', 'Voltage in V', 'Power in W'], rows } };
  },
  steps: ['A circuit needs a source, a complete path and something to use the energy. A switch makes or breaks the path.', 'In series there is one path. The current is the same everywhere. R = R1 + R2 + R3.', 'In parallel there are branches. Each gets the same voltage. 1/R = 1/R1 + 1/R2 + 1/R3.', 'Adding a branch in parallel lowers the total resistance, so the cell gives more current.', 'Current is not used up. What goes into a lamp comes out of it.'],
  cp: [['One lamp in a series circuit breaks. The others', ['go out', 'stay the same', 'get brighter', 'flash']], ['Two equal lamps are in parallel. The total resistance is', ['half of one lamp', 'double one lamp', 'the same as one lamp', 'zero']]],
  qs: ['circuits.basic|5 6 8 10 E I|Name the part that supplies energy to a torch circuit.|cell|It pushes the charges',
    'circuits.basic|5 6 8 10 E I|A bulb does not light and the switch is open. Why?|the circuit is not complete|There is a gap;No current flows',
    'circuits.basic|5 6 8 10 E I|What does a switch do?|it opens or closes the circuit|It makes a gap;It closes the gap',
    'circuits.series|8 9 10 E I|2 Ω and 4 Ω are in series. Find the total resistance.|6 Ω|Add them;2 + 4',
    'circuits.series|8 9 10 E I|12 V drives 2 Ω and 4 Ω in series. Find the current.|2 A|R = 6 Ω;12 ÷ 6',
    'circuits.series|8 9 10 E I|In the same circuit, find the voltage across the 4 Ω resistor.|8 V|V = IR;2 × 4',
    'circuits.parallel|8 9 10 E I|6 Ω and 3 Ω are in parallel. Find the total resistance.|2 Ω|1/R = 1/6 + 1/3;1/R = 1/2',
    'circuits.parallel|8 9 10 E I|6 V is across 6 Ω and 3 Ω in parallel. Find the current from the cell.|3 A|1 A and 2 A;Add the branches',
    'circuits.parallel|8 9 10 E I|Why are house lamps joined in parallel?|each lamp works on its own and gets the full voltage|One broken lamp leaves the others on;Each gets the full voltage'] });
