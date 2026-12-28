ML.lab({ id: 'tmcircles', area: 'space', title: WORDS['math.1998'],
  about: WORDS['math.1999'],
  in: [['r', WORDS['math.2000'], 0.5, 0, 100000, 'any'], ['deg', WORDS['math.951'], 90, 0, 360, 'any'], ['rpm', WORDS['math.2001'], 120, 0, 1000000, 'any'], ['width', WORDS['math.2002'], 2, 0, 10000, 'any'], ['mids', WORDS['math.2003'], '3, 4, 6, 5']],
  run: v => { const { f, need } = ML.u, { r, deg, rpm, width, mids } = v; need(r >= 0 && deg >= 0 && rpm >= 0 && width >= 0, WORDS['math.1745']);
    const h = String(mids).split(/[,;\s]+/).filter(Boolean).map(Number); need(h.length && h.length <= 50 && h.every(x => isFinite(x) && x >= 0), WORDS['math.2004']);
    const th = deg * Math.PI / 180, w = rpm / 60 * 2 * Math.PI;
    return { say: [f(deg) + '° = ' + f(th, 4) + ' radians.', WORDS['math.2005'] + f(r * th, 3) + WORDS['math.2006'] + f(r * r * th / 2, 3) + ' m².', WORDS['math.2007'] + f(w, 3) + WORDS['math.2008'] + f(w * r, 3) + WORDS['math.2009'], WORDS['math.2010'] + f(width * h.reduce((a, b) => a + b, 0), 3) + ' m².'] };
  },
  steps: [WORDS['math.2011'], WORDS['math.2012'], WORDS['math.2013'], WORDS['math.2014'], WORDS['math.2015'], WORDS['math.2016'], WORDS['math.2017']],
  cp: [[WORDS['math.2018'], ['π', '2π', 'π/2', '180π']], [WORDS['math.2019'], ['ω times r', WORDS['math.2020'], 'ω plus r', WORDS['math.2021']]]],
  qs: [
    WORDS['math.2022'],
    WORDS['math.2023'],
    WORDS['math.2024'],
    WORDS['math.2025'],
    WORDS['math.2026'],
    WORDS['math.2027'],
    WORDS['math.2028'],
    WORDS['math.2029'],
    WORDS['math.2030'],
    WORDS['math.2031'],
    WORDS['math.2032'],
    WORDS['math.2033']] });
