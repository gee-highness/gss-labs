CL.lab({ id: 'galvanic', area: 'metal', title: 'Cells and batteries',
  about: 'Join two metals, each in its own solution, with a salt bridge. Read the voltage.',
  safety: 'Never open or heat a real battery.', haz: ['copper sulfate', 'silver nitrate'],
  leaves: 'concentrations other than 1 mol/dm³; resistance inside the cell; the voltage falling as it runs',
  in: [['a', 'First metal', ['Zn', 'Mg', 'Al', 'Fe', 'Ni', 'Sn', 'Pb', 'Cu', 'Ag']], ['b', 'Second metal', ['Cu', 'Ag', 'Pb', 'Sn', 'Ni', 'Fe', 'Al', 'Zn', 'Mg']]],
  run: v => { const E = { Mg: [-2.36, '2+'], Al: [-1.66, '3+'], Zn: [-0.76, '2+'], Fe: [-0.44, '2+'], Ni: [-0.27, '2+'], Sn: [-0.14, '2+'], Pb: [-0.13, '2+'], Cu: [0.34, '2+'], Ag: [0.80, '+'] }, { f } = CL.u;
    CL.u.need(v.a !== v.b, 'Choose two different metals. Two the same give 0 V here.');
    const [an, cat] = E[v.a][0] < E[v.b][0] ? [v.a, v.b] : [v.b, v.a], ion = m => m + { '+': '⁺', '2+': '²⁺', '3+': '³⁺' }[E[m][1]], s = x => (x > 0 ? '+' : x < 0 ? '−' : '') + f(Math.abs(x), 2);
    const emf = +(E[cat][0] - E[an][0]).toFixed(2);
    return { say: ['E cell = E cathode − E anode = (' + s(E[cat][0]) + ') − (' + s(E[an][0]) + ') = ' + f(emf, 2) + ' V.', 'Anode (−): ' + an + ' is oxidised to ' + ion(an) + '. Cathode (+): ' + ion(cat) + ' is reduced to ' + cat + '.', 'Electrons move in the wire from ' + an + ' to ' + cat + '. The salt bridge lets ions move and keeps each side neutral.', 'Cell notation: ' + an + ' | ' + ion(an) + ' (1 mol/dm³) || ' + ion(cat) + ' (1 mol/dm³) | ' + cat] };
  },
  steps: ['A galvanic (voltaic) cell turns chemical energy into electrical energy.', 'Each half-cell is a metal in a solution of its ions. Oxidation happens at the anode, reduction at the cathode.', 'In a galvanic cell the anode is negative. A salt bridge completes the circuit.', 'Standard conditions are 25 °C, 1 mol/dm³ and 101.3 kPa. Potentials are measured against the standard hydrogen electrode, set at 0 V.', 'E cell = E cathode − E anode. A positive value means the reaction goes on its own.', 'Never multiply a potential by the numbers in the equation.'],
  cp: [['In a galvanic cell, oxidation happens at the', ['anode', 'cathode', 'salt bridge', 'voltmeter']], ['The standard hydrogen electrode has a potential of', ['0 V', '1 V', '−1 V', '14 V']]],
  qs: ['galvanic.cell|12|What is the job of the salt bridge?|it lets ions move to keep both sides neutral|Without it the current stops',
    'galvanic.cell|12|In a zinc and copper cell, which metal is the anode?|zinc|It gives electrons more easily',
    'galvanic.cell|12|What energy change happens in a galvanic cell?|chemical to electrical|A reaction drives electrons',
    'galvanic.emf|12|E° is +0.34 V for copper and −0.76 V for zinc. Find the emf of the cell.|1.1 V|cathode − anode;0.34 − (−0.76)',
    'galvanic.emf|12|E° is +0.80 V for silver and +0.34 V for copper. Find the emf.|0.46 V|0.80 − 0.34',
    'galvanic.emf|12|A cell has a positive E°. Is the reaction spontaneous?|yes|It goes without outside energy'] });
