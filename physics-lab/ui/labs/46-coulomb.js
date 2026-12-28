PL.lab({ id: 'coulomb', area: 'elec', title: WORDS['physics.1621'],
  about: WORDS['physics.1622'],
  leaves: WORDS['physics.1623'],
  in: [['q1', WORDS['physics.1624'], 2, -100, 100, 0.1], ['q2', WORDS['physics.1625'], 3, -100, 100, 0.1], ['r', WORDS['physics.1626'], 0.3, 0.01, 100, 0.01]],
  run: v => { const { f } = PL.u, k = 9e9, F = k * Math.abs(v.q1 * v.q2) * 1e-12 / v.r ** 2, E = k * Math.abs(v.q1) * 1e-6 / v.r ** 2;
    const src = [[-3, 0, v.q1], [3, 0, v.q2]], items = [];
    for (const [sx, sy, q] of src) { if (!q) continue; for (let n = 0; n < 10; n++) { let x = sx + 0.4 * Math.cos(n / 10 * 6.283 + 0.1), y = sy + 0.4 * Math.sin(n / 10 * 6.283 + 0.1); const pts = [[x, y]]; for (let s = 0; s < 120; s++) { let ex = 0, ey = 0; for (const [a, b, p] of src) { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) || 0.01; ex += p * dx / d ** 3; ey += p * dy / d ** 3; } const m = Math.hypot(ex, ey) || 1, dir = q > 0 ? 1 : -1; x += 0.2 * dir * ex / m; y += 0.2 * dir * ey / m; pts.push([x, y]); if (src.some(z => z !== src.find(a => a[0] === sx) && Math.hypot(x - z[0], y - z[1]) < 0.35) || Math.abs(x) > 9 || Math.abs(y) > 6) break; } items.push(['path', pts, 'd']); } }
    for (const [x, y, q] of src) items.push(['dot', x, y], ['text', x, y + 0.6, q > 0 ? '+' : q < 0 ? '−' : '0']);
    return { say: ['F = kQ₁Q₂ ÷ r² = ' + f(F, 4) + ' N (' + (v.q1 * v.q2 > 0 ? WORDS['physics.1627'] : v.q1 * v.q2 < 0 ? WORDS['physics.1628'] : WORDS['physics.1629']) + ').', WORDS['physics.1630'] + f(E, 0) + ' N/C.', WORDS['physics.1631']], svg: { box: [-8, -5, 8, 5], items, alt: WORDS['physics.1632'] } };
  },
  steps: [WORDS['physics.1633'], WORDS['physics.1634'], WORDS['physics.1635'], WORDS['physics.1636'], WORDS['physics.1637']],
  cp: [[WORDS['physics.1638'], ['a quarter', 'a half', 'double', WORDS['physics.214']]], [WORDS['physics.1639'], [WORDS['physics.1640'], WORDS['physics.1641'], WORDS['physics.1642'], 'nothing']]],
  qs: [WORDS['physics.1643'],
    WORDS['physics.1644'],
    WORDS['physics.1645'],
    WORDS['physics.1646'],
    WORDS['physics.1647'],
    WORDS['physics.1648']] });
