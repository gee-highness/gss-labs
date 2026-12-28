ML.lab({ id: 'litgraphs', area: 'data', title: WORDS['math.1773'],
  about: WORDS['math.1774'],
  in: [['fixed', WORDS['math.1775'], 50, 0, 1000000, 'any'], ['per', WORDS['math.1776'], 10, 0, 100000, 'any'], ['grow', WORDS['math.1777'], 8, 0, 100, 'any'], ['share', WORDS['math.1778'], 1200, 0, 1000000, 'any']],
  run: v => { const { f, need } = ML.u, { fixed, per, grow, share } = v; need(fixed >= 0 && per >= 0 && grow >= 0 && share >= 0, WORDS['math.1645']);
    return { say: [WORDS['math.1779'] + f(fixed, 2) + WORDS['math.1780'] + f(per, 2) + WORDS['math.1781'], WORDS['math.1782'] + f(fixed, 2) + WORDS['math.1780'] + f(grow) + WORDS['math.1783'], WORDS['math.1784'] + f(share, 2) + WORDS['math.1785']],
      table: { head: [WORDS['math.1786'], 'Linear', 'Compound', WORDS['math.1787']], rows: [1, 2, 3, 4, 5, 6].map(n => [f(n), f(fixed + per * n, 2), f(fixed * (1 + grow / 100) ** n, 2), f(share / n, 2)]) } };
  },
  steps: [WORDS['math.1788'], WORDS['math.1789'], WORDS['math.1790'], WORDS['math.1791'], WORDS['math.1792'], WORDS['math.1793']],
  cp: [[WORDS['math.1794'], [WORDS['math.1795'], WORDS['math.1796'], WORDS['math.1797'], 'a circle']], [WORDS['math.1798'], [WORDS['math.1799'], WORDS['math.1800'], WORDS['math.1801'], 'nothing']]],
  qs: [
    WORDS['math.1802'],
    WORDS['math.1803'],
    WORDS['math.1804'],
    WORDS['math.1805'],
    WORDS['math.1806'],
    WORDS['math.1807'],
    WORDS['math.1808'],
    WORDS['math.1809'],
    WORDS['math.1810'],
    WORDS['math.1811'],
    WORDS['math.1812'],
    WORDS['math.1813']] });
