PL.lab({ id: 'coulomb', area: 'elec', title: 'Coulomb’s law and electric fields',
  about: 'Place two charges. Measure the force. See the field lines.',
  leaves: 'the size of the charges and anything near them',
  in: [['q1', 'Charge 1 in μC', 2, -100, 100, 0.1], ['q2', 'Charge 2 in μC', 3, -100, 100, 0.1], ['r', 'Distance apart in m', 0.3, 0.01, 100, 0.01]],
  run: v => { const { f } = PL.u, k = 9e9, F = k * Math.abs(v.q1 * v.q2) * 1e-12 / v.r ** 2, E = k * Math.abs(v.q1) * 1e-6 / v.r ** 2;
    const src = [[-3, 0, v.q1], [3, 0, v.q2]], items = [];
    for (const [sx, sy, q] of src) { if (!q) continue; for (let n = 0; n < 10; n++) { let x = sx + 0.4 * Math.cos(n / 10 * 6.283 + 0.1), y = sy + 0.4 * Math.sin(n / 10 * 6.283 + 0.1); const pts = [[x, y]]; for (let s = 0; s < 120; s++) { let ex = 0, ey = 0; for (const [a, b, p] of src) { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) || 0.01; ex += p * dx / d ** 3; ey += p * dy / d ** 3; } const m = Math.hypot(ex, ey) || 1, dir = q > 0 ? 1 : -1; x += 0.2 * dir * ex / m; y += 0.2 * dir * ey / m; pts.push([x, y]); if (src.some(z => z !== src.find(a => a[0] === sx) && Math.hypot(x - z[0], y - z[1]) < 0.35) || Math.abs(x) > 9 || Math.abs(y) > 6) break; } items.push(['path', pts, 'd']); } }
    for (const [x, y, q] of src) items.push(['dot', x, y], ['text', x, y + 0.6, q > 0 ? '+' : q < 0 ? '−' : '0']);
    return { say: ['F = kQ₁Q₂ ÷ r² = ' + f(F, 4) + ' N (' + (v.q1 * v.q2 > 0 ? 'they repel' : v.q1 * v.q2 < 0 ? 'they attract' : 'no force') + ').', 'Field from charge 1 at charge 2: E = kQ ÷ r² = ' + f(E, 0) + ' N/C.', 'Field lines point the way a positive test charge would be pushed: away from + and into −.'], svg: { box: [-8, -5, 8, 5], items, alt: 'Field lines of the two charges' } };
  },
  steps: ['Coulomb’s law: F = kQ₁Q₂ ÷ r², with k = 9 × 10⁹ N·m²/C².', 'Leave the signs out of the sum and use them for direction: like repel, unlike attract.', 'An electric field is where a charge feels a force. E = F ÷ q.', 'For a point charge E = kQ ÷ r². Add the fields of several charges as vectors.', 'Field lines go out of positive charges and into negative ones. Closer lines mean a stronger field.'],
  cp: [['Double the distance between two charges. The force is', ['a quarter', 'a half', 'double', 'the same']], ['Field lines start on', ['positive charges', 'negative charges', 'neutral bodies', 'nothing']]],
  qs: ['coulomb.force|11|Charges of 2 μC and 3 μC are 0.3 m apart. Find the force. Use k = 9 × 10⁹.|0.6 N|9 × 10⁹ × 6 × 10⁻¹² ÷ 0.09',
    'coulomb.force|11|The distance between two charges is halved. By what factor does the force change?|4|1 ÷ (½)²',
    'coulomb.force|11|Is the force between a +1 μC and a −1 μC charge attraction or repulsion?|attraction|Unlike charges',
    'coulomb.field|11|Find the field 0.5 m from a 1 μC charge. Use k = 9 × 10⁹.|36000 N/C|E = kQ ÷ r²;9 000 ÷ 0.25',
    'coulomb.field|11|A field of 500 N/C acts on a 0.002 C charge. Find the force.|1 N|F = qE;0.002 × 500',
    'coulomb.field|11|Define electric field at a point.|the force per unit positive charge|Force;Per coulomb of positive charge'] });
