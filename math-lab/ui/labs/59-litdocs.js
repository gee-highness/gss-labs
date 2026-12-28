ML.lab({ id: 'litdocs', area: 'num', title: WORDS['math.1637'],
  about: WORDS['math.1638'],
  in: [['fixed', WORDS['math.1639'], 100, 0, 1000000, 'any'], ['rate', WORDS['math.1640'], 2, 0, 100000, 'any'], ['used', WORDS['math.1641'], 150, 0, 1000000, 'any'], ['costs', WORDS['math.1642'], 600, 0, 1000000, 'any'], ['make', WORDS['math.1643'], 4, 0, 100000, 'any'], ['sell', WORDS['math.1644'], 10, 0, 100000, 'any']],
  run: v => { const { f, need } = ML.u, bill = v.fixed + v.rate * v.used, gain = v.sell - v.make;
    need(v.fixed >= 0 && v.rate >= 0 && v.used >= 0 && v.costs >= 0 && v.make >= 0 && v.sell >= 0, WORDS['math.1645']);
    const n = gain > 0 ? Math.ceil(v.costs / gain - 1e-9) : null;
    return { say: [WORDS['math.1646'] + f(bill, 2) + '.', n === null ? WORDS['math.1647'] : WORDS['math.1648'] + f(n) + WORDS['math.1649']],
      table: { head: [WORDS['math.1650'], 'Costs', 'Income', WORDS['math.1651']], rows: [0, 0.5, 1, 1.5, 2].map(k => Math.round(k * (n || 100))).map(x => [f(x), f(v.costs + v.make * x, 2), f(v.sell * x, 2), f(x * gain - v.costs, 2)]) } };
  },
  steps: [WORDS['math.1652'], WORDS['math.1653'], WORDS['math.1654'], WORDS['math.1655'], WORDS['math.1656'], WORDS['math.1657']],
  cp: [[WORDS['math.1658'], ['zero', WORDS['math.1659'], WORDS['math.1660'], WORDS['math.1661']]], [WORDS['math.1662'], ['budget', 'statement', 'tariff', 'receipt']]],
  qs: [
    WORDS['math.1663'],
    WORDS['math.1664'],
    WORDS['math.1665'],
    WORDS['math.1666'],
    WORDS['math.1667'],
    WORDS['math.1668'],
    WORDS['math.1669'],
    WORDS['math.1670'],
    WORDS['math.1671'],
    WORDS['math.1672'],
    WORDS['math.1673'],
    WORDS['math.1674']] });
