PL.lab({ id: 'engines', area: 'energy', title: WORDS['physics.1821'],
  about: WORDS['physics.1822'],
  safety: WORDS['physics.1823'],
  leaves: WORDS['physics.1824'],
  in: [['what', 'Machine', ['engine', 'fridge']], ['Qin', WORDS['physics.1825'], 1000, 1, 100000, 1], ['W', WORDS['physics.1826'], 300, 0, 100000, 1], ['Th', WORDS['physics.1368'], 600, -50, 2000, 1], ['Tc', WORDS['physics.1370'], 30, -50, 1000, 1]],
  only: { Qin: ['engine'] },
  run: v => { const { f, need } = PL.u, H = v.Th + 273, C = v.Tc + 273; need(H > C, WORDS['physics.1827']);
    if (v.what === 'fridge') { const limit = C / (H - C) * v.W; return { say: [WORDS['physics.1828'], 'With ' + f(v.W, 0) + WORDS['physics.1829'] + f(limit, 0) + WORDS['physics.1830'], WORDS['physics.1831']] }; }
    const eff = v.W / v.Qin, best = 1 - C / H; need(v.W <= v.Qin, WORDS['physics.1832']); need(eff <= best + 1e-9, WORDS['physics.1833'] + f(best * 100, 1) + WORDS['physics.1834']);
    return { say: [WORDS['physics.1835'], WORDS['physics.1836'] + f(v.Qin - v.W, 0) + WORDS['physics.1837'], WORDS['physics.1838'] + f(eff * 100, 1) + WORDS['physics.1839'] + f(best * 100, 1) + '%.'], bars: { label: WORDS['physics.1840'], cats: [WORDS['physics.1841'], 'Work', WORDS['physics.1842']], series: [{ name: 'J', values: [v.Qin, v.W, v.Qin - v.W] }] } };
  },
  steps: [WORDS['physics.1843'], WORDS['physics.1844'], WORDS['physics.1845'], WORDS['physics.1846'], WORDS['physics.1847']],
  cp: [[WORDS['physics.1848'], ['700 J', '1 300 J', '300 J', '0 J']], [WORDS['physics.1849'], [WORDS['physics.1850'], WORDS['physics.1851'], 'neither', 'both']]],
  qs: [WORDS['physics.1852'],
    WORDS['physics.1853'],
    WORDS['physics.1854'],
    WORDS['physics.1855']] });
