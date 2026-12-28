ML.lab({ id: 'litdata', area: 'data', title: WORDS['math.1917'],
  about: WORDS['math.1918'],
  in: [['list', WORDS['math.1919'], '12, 15, 11, 15, 20, 17']],
  run: v => { const { f, need } = ML.u, a = String(v.list).split(/[,;\s]+/).filter(Boolean).map(Number); need(a.length > 1 && a.length <= 30 && a.every(x => isFinite(x) && x >= 0), WORDS['math.1920']);
    const s = [...a].sort((x, y) => x - y), n = s.length, mean = s.reduce((t, x) => t + x, 0) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, c = new Map(); for (const x of s) c.set(x, (c.get(x) || 0) + 1);
    const top = Math.max(...c.values()), mode = top > 1 ? [...c].filter(([, k]) => k === top).map(([x]) => f(x)).join(' and ') : 'none';
    return { say: [WORDS['math.1921'] + s.map(x => f(x)).join(', ') + '.', 'Mean: ' + f(mean, 2) + '. Median: ' + f(med, 2) + '. Mode: ' + mode + '.', 'Range: ' + f(s[n - 1] - s[0], 2) + '.'],
      bars: { cats: a.map((_, i) => '' + (i + 1)), series: [{ name: 'value', values: a }], label: WORDS['math.1922'] } };
  },
  steps: [WORDS['math.1923'], WORDS['math.1924'], WORDS['math.1925'], WORDS['math.1926'], WORDS['math.1927'], WORDS['math.1928']],
  cp: [[WORDS['math.1929'], ['median', 'mean', 'mode', 'range']], [WORDS['math.1930'], [WORDS['math.1931'], WORDS['math.1932'], WORDS['math.1933'], 'timetable']]],
  qs: [
    WORDS['math.1934'],
    WORDS['math.1935'],
    WORDS['math.1936'],
    WORDS['math.1937'],
    WORDS['math.1938'],
    WORDS['math.1939'],
    WORDS['math.1940'],
    WORDS['math.1941'],
    WORDS['math.1942'],
    WORDS['math.1943'],
    WORDS['math.1944'],
    WORDS['math.1945']] });
