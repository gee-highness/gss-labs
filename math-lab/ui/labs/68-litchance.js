ML.lab({ id: 'litchance', area: 'data', title: WORDS['math.1946'],
  about: WORDS['math.1947'],
  in: [['want', WORDS['math.1948'], 1, 0, 1000000], ['all', WORDS['math.1949'], 6, 1, 1000000], ['tries', WORDS['math.1950'], 60, 0, 1000000]],
  run: v => { const { f, frac, need } = ML.u, { want, all, tries } = v; need(Number.isInteger(want) && Number.isInteger(all) && Number.isInteger(tries) && all > 0 && want >= 0 && want <= all && tries >= 0, WORDS['math.1951']);
    return { say: ['Chance: ' + frac(want, all) + WORDS['math.261'] + f(want / all, 3) + ' or ' + f(want / all * 100, 1) + '%.', 'In ' + f(tries) + WORDS['math.1952'] + f(tries * want / all, 1) + WORDS['math.1953']] };
  },
  steps: [WORDS['math.1954'], WORDS['math.1955'], WORDS['math.1956'], WORDS['math.1957'], WORDS['math.1958'], WORDS['math.1959']],
  cp: [[WORDS['math.1960'], ['0', '1', '0.5', '100']], [WORDS['math.1961'], [WORDS['math.1301'], WORDS['math.1962'], WORDS['math.1963'], 'zero']]],
  qs: [
    WORDS['math.1964'],
    WORDS['math.1965'],
    WORDS['math.1966'],
    WORDS['math.1967'],
    WORDS['math.1968'],
    WORDS['math.1969'],
    WORDS['math.1970'],
    WORDS['math.1971'],
    WORDS['math.1972'],
    WORDS['math.1973'],
    WORDS['math.1974'],
    WORDS['math.1975']] });
