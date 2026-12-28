ML.lab({ id: 'counting', area: 'data', title: WORDS['math.1615'],
  about: WORDS['math.1616'],
  in: [['n', WORDS['math.1617'], 5, 1, 36], ['k', WORDS['math.1618'], 3, 1, 10], ['word', WORDS['math.1619'], 'MATHS']],
  run: v => { const { f, need } = ML.u, { n, k } = v, fact = m => m <= 1 ? 1 : m * fact(m - 1), w = String(v.word).toUpperCase().replace(/[^A-Z]/g, ''); need(w.length >= 1 && w.length <= 12, WORDS['math.1620']);
    const rep = Object.values([...w].reduce((o, c) => (o[c] = (o[c] || 0) + 1, o), {})), arr = fact(w.length) / rep.reduce((a, r) => a * fact(r), 1);
    let no = 1; for (let i = 0; i < k; i++) no *= Math.max(0, n - i);
    return { say: [WORDS['math.1621'] + n + WORDS['math.1622'] + k + ' = ' + f(n ** k) + ' codes.', WORDS['math.1623'] + f(no) + ' codes.', WORDS['math.1624'] + f(no / n ** k, 4) + '.', w + WORDS['math.1625'] + f(arr) + WORDS['math.1626']] };
  },
  steps: [WORDS['math.1627'], WORDS['math.1628'], '5! = 5 × 4 × 3 × 2 × 1.', WORDS['math.1629'], WORDS['math.1630']],
  cp: [[WORDS['math.1631'], ['24', '16', '4', '10']], [WORDS['math.1632'], ['12 outfits', '7 outfits', '81 outfits', '64 outfits']]],
  qs: [WORDS['math.1633'],
    WORDS['math.1634'],
    WORDS['math.1635'],
    WORDS['math.1636']] });
