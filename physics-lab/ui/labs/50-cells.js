PL.lab({ id: 'cells', area: 'elec', title: WORDS['physics.1755'],
  about: WORDS['physics.1756'],
  safety: WORDS['physics.1757'],
  leaves: WORDS['physics.1758'],
  in: [['what', 'Build', ['lemon cell', WORDS['physics.1759']]], ['n', WORDS['physics.1760'], 3, 1, 12, 1], ['turned', WORDS['physics.1761'], 0, 0, 6, 1]],
  only: { n: [WORDS['physics.1759']], turned: [WORDS['physics.1759']] },
  run: v => { const { f, need } = PL.u;
    if (v.what === 'lemon cell') return { say: [WORDS['physics.1762'], WORDS['physics.1763'], WORDS['physics.1764']] };
    need(v.turned <= v.n, WORDS['physics.1765']); const V = 1.5 * (v.n - 2 * v.turned);
    return { say: [WORDS['physics.1766'] + f(v.n - v.turned, 0) + WORDS['physics.1767'] + f(v.turned, 0) + WORDS['physics.1768'] + f(Math.abs(V), 1) + ' V' + (V < 0 ? WORDS['physics.1769'] : '.'), WORDS['physics.1770']] };
  },
  steps: [WORDS['physics.1771'], WORDS['physics.1772'], WORDS['physics.1773'], WORDS['physics.1774'], WORDS['physics.1775']],
  cp: [[WORDS['physics.1776'], ['4.5 V', '1.5 V', '3 V', '0.5 V']], [WORDS['physics.1777'], [WORDS['physics.1778'], WORDS['physics.1779'], 'a lamp', 'a switch']]],
  qs: [WORDS['physics.1780'],
    WORDS['physics.1781'],
    WORDS['physics.1782'],
    WORDS['physics.1783']] });
