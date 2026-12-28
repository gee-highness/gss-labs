ML.lab({ id: 'litnumbers', area: 'num', title: WORDS['math.1738'],
  about: WORDS['math.1739'],
  in: [['amount', WORDS['math.229'], 600, 0, 10000000, 'any'], ['a', WORDS['math.1740'], 2, 0, 1000, 'any'], ['b', WORDS['math.1741'], 3, 0, 1000, 'any'], ['pc', WORDS['math.1742'], 10, -100, 1000, 'any'], ['dist', WORDS['math.1743'], 120, 0, 100000, 'any'], ['hours', WORDS['math.1744'], 1.5, 0, 10000, 'any']],
  run: v => { const { f, need } = ML.u, { amount, a, b, pc, dist, hours } = v; need(amount >= 0 && a >= 0 && b >= 0 && dist >= 0 && hours >= 0, WORDS['math.1745']); need(a + b > 0, WORDS['math.1746']); need(pc >= -100, WORDS['math.1747']);
    return { say: ['Shares: ' + f(amount * a / (a + b), 2) + ' and ' + f(amount * b / (a + b), 2) + '.', WORDS['math.1748'] + f(pc) + WORDS['math.1749'] + f(amount * (1 + pc / 100), 2) + '.', hours > 0 ? WORDS['math.699'] + f(dist / hours, 2) + WORDS['math.1750'] : WORDS['math.1751']] };
  },
  steps: [WORDS['math.1752'], WORDS['math.1753'], WORDS['math.1754'], WORDS['math.1755'], WORDS['math.1756'], WORDS['math.1757']],
  cp: [[WORDS['math.1758'], ['4', '3', '3.2', '5']], [WORDS['math.1759'], [WORDS['math.1303'], WORDS['math.1300'], WORDS['math.1301'], WORDS['math.1760']]]],
  qs: [
    WORDS['math.1761'],
    WORDS['math.1762'],
    WORDS['math.1763'],
    WORDS['math.1764'],
    WORDS['math.1765'],
    WORDS['math.1766'],
    WORDS['math.1767'],
    WORDS['math.1768'],
    WORDS['math.1769'],
    WORDS['math.1770'],
    WORDS['math.1771'],
    WORDS['math.1772']] });
