ML.lab({ id: 'litmaps', area: 'space', title: WORDS['math.1876'],
  about: WORDS['math.1877'],
  in: [['on', WORDS['math.1878'], 4, 0, 100000, 'any'], ['scale', WORDS['math.1879'], 50000, 1, 100000000], ['L', WORDS['math.1880'], 60, 0, 10000, 'any'], ['W', WORDS['math.1881'], 40, 0, 10000, 'any'], ['H', WORDS['math.1882'], 30, 0, 10000, 'any'], ['l', WORDS['math.1883'], 20, 0.1, 10000, 'any'], ['w', WORDS['math.1884'], 10, 0.1, 10000, 'any'], ['h', WORDS['math.1885'], 15, 0.1, 10000, 'any']],
  run: v => { const { f, need } = ML.u; need(v.on >= 0 && v.scale >= 1, WORDS['math.1886']); need(v.l > 0 && v.w > 0 && v.h > 0 && v.L >= 0 && v.W >= 0 && v.H >= 0, WORDS['math.1887']);
    const real = v.on * v.scale, fit = (a, b) => Math.floor(a / b + 1e-9), n = fit(v.L, v.l) * fit(v.W, v.w) * fit(v.H, v.h);
    return { say: [f(v.on) + WORDS['math.1888'] + f(v.scale) + WORDS['math.1889'] + f(real / 100, 2) + ' m, or ' + f(real / 100000, 3) + ' km.', f(n) + WORDS['math.1890'] + f(fit(v.L, v.l)) + ' long, ' + f(fit(v.W, v.w)) + WORDS['math.1891'] + f(fit(v.H, v.h)) + WORDS['math.1892']] };
  },
  steps: [WORDS['math.1893'], WORDS['math.1894'], WORDS['math.1895'], WORDS['math.1896'], WORDS['math.1897'], WORDS['math.1898']],
  cp: [[WORDS['math.1899'], ['2 m', '200 m', '20 cm', '2 km']], [WORDS['math.1900'], [WORDS['math.1901'], WORDS['math.1902'], WORDS['math.1903'], WORDS['math.1904']]]],
  qs: [
    WORDS['math.1905'],
    WORDS['math.1906'],
    WORDS['math.1907'],
    WORDS['math.1908'],
    WORDS['math.1909'],
    WORDS['math.1910'],
    WORDS['math.1911'],
    WORDS['math.1912'],
    WORDS['math.1913'],
    WORDS['math.1914'],
    WORDS['math.1915'],
    WORDS['math.1916']] });
