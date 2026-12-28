ML.lab({ id: 'littax', area: 'num', title: WORDS['math.1704'],
  about: WORDS['math.1705'],
  in: [['price', WORDS['math.1706'], 200, 0, 10000000, 'any'], ['vat', WORDS['math.258'], 15, 0, 100, 'any'], ['pay', WORDS['math.1707'], 12000, 0, 10000000, 'any'], ['ex', WORDS['math.1708'], 18, 0.01, 100000, 'any'], ['amount', WORDS['math.1709'], 900, 0, 10000000, 'any']],
  run: v => { const { f, need } = ML.u; need(v.price >= 0 && v.vat >= 0 && v.pay >= 0 && v.amount >= 0, WORDS['math.1645']); need(v.ex > 0, WORDS['math.1710']);
    const tax = Math.max(0, Math.min(v.pay, 15000) - 5000) * 0.18 + Math.max(0, v.pay - 15000) * 0.26;
    return { say: [WORDS['math.1711'] + f(v.price * (1 + v.vat / 100), 2) + '.', WORDS['math.1712'] + f(tax, 2) + '. Pay after tax: ' + f(v.pay - tax, 2) + '.', f(v.amount, 2) + ' buys ' + f(v.amount / v.ex, 2) + WORDS['math.1713']],
      table: { head: [WORDS['math.1714'], WORDS['math.1715']], rows: [[WORDS['math.1716'], '0%'], ['5 001 to 15 000', '18%'], ['Above 15 000', '26%']] } };
  },
  steps: [WORDS['math.1717'], WORDS['math.1718'], WORDS['math.1719'], WORDS['math.1720'], WORDS['math.1721'], WORDS['math.1722']],
  cp: [[WORDS['math.1723'], [WORDS['math.1724'], WORDS['math.1725'], WORDS['math.1726'], WORDS['math.1727']]], [WORDS['math.1728'], ['R200', 'R195.50', 'R215', 'R264.50']]],
  qs: [
    WORDS['math.1729'],
    WORDS['math.1730'],
    WORDS['math.1731'],
    WORDS['math.1732'],
    WORDS['math.1733'],
    WORDS['math.1734'],
    WORDS['math.1735'],
    WORDS['math.1736'],
    WORDS['math.1737']] });
