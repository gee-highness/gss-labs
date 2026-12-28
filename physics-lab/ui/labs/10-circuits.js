PL.lab({ id: 'circuits', area: 'elec', title: WORDS['physics.344'],
  about: WORDS['physics.345'],
  safety: WORDS['physics.346'],
  leaves: WORDS['physics.347'],
  in: [['how', WORDS['physics.348'], ['in series', 'in parallel', 'lamp 1 then lamps 2 and 3 side by side']], ['V', WORDS['physics.349'], 12, 0, 24, 0.5], ['R1', WORDS['physics.350'], 6, 0.5, 1000, 0.5], ['R2', WORDS['physics.351'], 3, 0.5, 1000, 0.5], ['R3', WORDS['physics.352'], 3, 0.5, 1000, 0.5], ['fault', 'Fault', ['none', WORDS['physics.353'], 'switch is open', 'a wire across the cell']]],
  run: v => { const { f } = PL.u;
    if (v.fault === 'a wire across the cell') return { say: [WORDS['physics.354']] };
    const nodes = { 'in series': [['p', 'a'], ['a', 'b'], ['b', 'n']], 'in parallel': [['p', 'n'], ['p', 'n'], ['p', 'n']], 'lamp 1 then lamps 2 and 3 side by side': [['p', 'a'], ['a', 'n'], ['a', 'n']] }[v.how], R = [v.R1, v.R2, v.R3];
    const parts = [{ id: 'V', type: 'V', a: v.fault === 'switch is open' ? 'q' : 'p', b: 'n', value: v.V }, ...R.map((r, i) => ({ id: 'L' + (i + 1), type: i === 1 && v.fault.startsWith('lamp') ? 'open' : 'R', a: nodes[i][0], b: nodes[i][1], value: r }))];
    const s = PL.sim.circuit(parts), I = Math.abs(s.i.V), rows = R.map((r, i) => { const p = parts[i + 1], cur = Math.abs(s.i[p.id]), volt = Math.abs(s.v[p.a] - s.v[p.b]); return ['Lamp ' + (i + 1), f(r, 1), f(cur, 3), f(volt, 2), f(cur * volt, 2)]; });
    return { say: [WORDS['physics.355'] + f(I, 3) + ' A.', I > 1e-9 ? WORDS['physics.356'] + f(v.V / I, 2) + ' Ω.' : WORDS['physics.357'], v.how === 'in series' ? WORDS['physics.358'] : v.how === 'in parallel' ? WORDS['physics.359'] : WORDS['physics.360']],
      table: { head: ['Part', WORDS['physics.361'], WORDS['physics.362'], WORDS['physics.308'], WORDS['physics.363']], rows } };
  },
  steps: [WORDS['physics.364'], WORDS['physics.365'], WORDS['physics.366'], WORDS['physics.367'], WORDS['physics.368']],
  cp: [[WORDS['physics.369'], [WORDS['physics.370'], WORDS['physics.371'], WORDS['physics.372'], 'flash']], [WORDS['physics.373'], [WORDS['physics.374'], WORDS['physics.375'], WORDS['physics.376'], 'zero']]],
  qs: [WORDS['physics.377'],
    WORDS['physics.378'],
    WORDS['physics.379'],
    WORDS['physics.380'],
    WORDS['physics.381'],
    WORDS['physics.382'],
    WORDS['physics.383'],
    WORDS['physics.384'],
    WORDS['physics.385']] });
