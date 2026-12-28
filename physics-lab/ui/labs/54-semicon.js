PL.lab({ id: 'semicon', area: 'elec', title: WORDS['physics.1880'],
  about: WORDS['physics.1881'],
  safety: WORDS['physics.1882'],
  leaves: WORDS['physics.1883'],
  in: [['what', 'Build', [WORDS['physics.1884'], 'rectifier']], ['way', WORDS['physics.1885'], ['forwards', 'backwards']], ['V', WORDS['physics.1886'], 5, 0, 24, 0.5], ['Vf', WORDS['physics.1887'], 2, 0.2, 4, 0.1], ['R', WORDS['physics.1888'], 150, 1, 100000, 1]],
  only: { way: [WORDS['physics.1884']], R: [WORDS['physics.1884']] },
  run: v => { const { f, range } = PL.u;
    if (v.what === 'rectifier') { const xs = range(0, 40, 160), src = xs.map(t => v.V * Math.sin(2 * Math.PI * t / 20)); return { say: [WORDS['physics.1889'], WORDS['physics.1890']], line: { series: [{ name: 'Input in V', xs, ys: src }, { name: 'Output in V', xs, ys: src.map(s => Math.max(0, s - v.Vf)) }], o: { xlabel: WORDS['physics.651'], label: WORDS['physics.1891'] } } }; }
    const fwd = v.way === 'forwards', s = PL.sim.circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: v.V }, { id: 'R', type: 'R', a: 'p', b: 'm', value: v.R }, { id: 'D', type: 'D', a: fwd ? 'm' : 'n', b: fwd ? 'n' : 'm', value: v.Vf }]), I = Math.abs(s.i.R);
    return { say: ['Current = ' + f(I * 1000, 2) + ' mA.', !fwd ? WORDS['physics.1892'] : I < 1e-9 ? WORDS['physics.1893'] : WORDS['physics.1894'] + f(v.V - v.Vf, 1) + WORDS['physics.1895'] + (I > 0.025 ? WORDS['physics.1896'] : WORDS['physics.1897']), ...(fwd && v.V > v.Vf ? [WORDS['physics.1898'] + f((v.V - v.Vf) / 0.02, 0) + ' Ω.'] : []), WORDS['physics.1899']] };
  },
  steps: [WORDS['physics.1900'], WORDS['physics.1901'], WORDS['physics.1902'], WORDS['physics.1903'], WORDS['physics.1904']],
  cp: [[WORDS['physics.1905'], [WORDS['physics.1906'], WORDS['physics.1907'], 'never', WORDS['physics.1908']]], [WORDS['physics.1909'], [WORDS['physics.1910'], WORDS['physics.1911'], WORDS['physics.1912'], WORDS['physics.1913']]]],
  qs: [WORDS['physics.1914'],
    WORDS['physics.1915'],
    WORDS['physics.1916'],
    WORDS['physics.1917'],
    WORDS['physics.1918'],
    WORDS['physics.1919'],
    WORDS['physics.1920']] });
