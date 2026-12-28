ML.lab({ id: 'litbank', area: 'num', title: WORDS['math.1675'],
  about: WORDS['math.1676'],
  in: [['p', WORDS['math.1677'], 1000, 0, 10000000, 'any'], ['r', WORDS['math.259'], 10, 0, 100, 'any'], ['t', 'Years', 3, 0, 50], ['i', WORDS['math.1678'], 6, 0, 100, 'any']],
  run: v => { const { f, need } = ML.u, { p, r, t, i } = v; need(p >= 0 && r >= 0 && i >= 0, WORDS['math.1645']); need(Number.isInteger(t) && t >= 0 && t <= 50, WORDS['math.1679']);
    return { say: [WORDS['math.1680'] + f(p, 2) + WORDS['math.1681'] + f(p * (1 + r / 100) ** t, 2) + ' after ' + t + ' years.', WORDS['math.1682'] + f(p * (1 + r * t / 100), 2) + '.', WORDS['math.1683'] + f(p, 2) + WORDS['math.1684'] + f(p * (1 + i / 100) ** t, 2) + '.'],
      table: { head: ['Year', 'Simple', 'Compound', WORDS['math.1685']], rows: Array.from({ length: Math.min(t, 10) + 1 }, (_, n) => [f(n), f(p * (1 + r * n / 100), 2), f(p * (1 + r / 100) ** n, 2), f(p * (1 + i / 100) ** n, 2)]) } };
  },
  steps: [WORDS['math.1686'], WORDS['math.1687'], WORDS['math.1688'], WORDS['math.1689'], WORDS['math.1690']],
  cp: [[WORDS['math.1691'], [WORDS['math.1692'], WORDS['math.1693'], 'inflation', 'a fee']], [WORDS['math.1694'], ['less', 'more', WORDS['math.1038'], 'nothing']]],
  qs: [
    WORDS['math.1695'],
    WORDS['math.1696'],
    WORDS['math.1697'],
    WORDS['math.1698'],
    WORDS['math.1699'],
    WORDS['math.1700'],
    WORDS['math.1701'],
    WORDS['math.1702'],
    WORDS['math.1703']] });
