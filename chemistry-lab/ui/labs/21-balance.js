CL.lab({ id: 'balance', area: 'amount', title: WORDS['chemistry.634'],
  about: WORDS['chemistry.635'],
  leaves: WORDS['chemistry.636'],
  in: [['pick', 'Example', ['type my own', 'H2 + O2 -> H2O', 'N2 + H2 -> NH3', WORDS['chemistry.637'], WORDS['chemistry.638'], WORDS['chemistry.639'], WORDS['chemistry.640']]], ['eq', WORDS['chemistry.641'], WORDS['chemistry.642']]],
  run: v => { const c = CL.chem, r = c.balance(v.pick === 'type my own' ? v.eq : v.pick), L = r.count(0), R = r.count(1);
    const m = s => { try { return s.reduce((a, x, i) => a + x.k * c.mass(x.f), 0); } catch (e) { return null; } };
    const l = m(r.left.map((f, i) => ({ f, k: r.coeffs[i] }))), rr = m(r.right.map((f, i) => ({ f, k: r.coeffs[r.left.length + i] })));
    return { say: [r.text, 'Coefficients: ' + r.coeffs.join(', ') + '.', ...(l != null ? [WORDS['chemistry.643'] + CL.u.f(l, 1) + WORDS['chemistry.644'] + CL.u.f(rr, 1) + WORDS['chemistry.645']] : [])],
      table: { head: ['Element', WORDS['chemistry.646'], WORDS['chemistry.647']], rows: r.keys.map(k => [k, L[k], R[k]]) } };
  },
  steps: [WORDS['chemistry.648'], WORDS['chemistry.649'], WORDS['chemistry.650'], WORDS['chemistry.651'], WORDS['chemistry.652'], WORDS['chemistry.653']],
  cp: [[WORDS['chemistry.654'], ['2H₂ + O₂ → 2H₂O', 'H₂ + O₂ → H₂O', 'H₂ + O → H₂O₂', '2H₂ + 2O₂ → 2H₂O']], [WORDS['chemistry.655'], [WORDS['chemistry.656'], WORDS['chemistry.657'], WORDS['chemistry.658'], WORDS['chemistry.659']]]],
  qs: [WORDS['chemistry.660'],
    WORDS['chemistry.661'],
    WORDS['chemistry.662'],
    WORDS['chemistry.663'],
    WORDS['chemistry.664'],
    WORDS['chemistry.665'],
    WORDS['chemistry.666']] });
