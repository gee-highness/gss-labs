ML.lab({ id: 'litmeasure', area: 'space', title: WORDS['math.1814'],
  about: WORDS['math.1815'],
  in: [['m', WORDS['math.1816'], 2.5, 0, 1000000, 'any'], ['kg', WORDS['math.1817'], 1.2, 0, 1000000, 'any'], ['l', WORDS['math.1818'], 0.75, 0, 1000000, 'any'], ['c', WORDS['math.1819'], 25, -273.15, 1000000, 'any'], ['start', WORDS['math.1820'], '07:45'], ['mins', WORDS['math.1821'], 95, 0, 100000]],
  run: v => { const { f, need } = ML.u, { m, kg, l, c, start, mins } = v; need(m >= 0 && kg >= 0 && l >= 0 && mins >= 0, WORDS['math.1745']); need(c >= -273.15, WORDS['math.1822']);
    const t = String(start).trim().match(/^(\d{1,2}):(\d{2})$/); need(t && +t[1] < 24 && +t[2] < 60, WORDS['math.1823']);
    const end = +t[1] * 60 + +t[2] + Math.round(mins), two = n => String(n).padStart(2, '0');
    return { say: [f(m) + ' m = ' + f(m * 100) + ' cm = ' + f(m * 1000) + ' mm.', f(kg) + ' kg = ' + f(kg * 1000) + ' g.', f(l) + ' l = ' + f(l * 1000) + ' ml.', f(c) + ' °C = ' + f(c * 9 / 5 + 32, 1) + ' °F.', WORDS['math.1824'] + two(Math.floor(end / 60) % 24) + ':' + two(end % 60) + (end >= 1440 ? WORDS['math.1825'] : '.')] };
  },
  steps: [WORDS['math.1826'], WORDS['math.1827'], WORDS['math.1828'], WORDS['math.1829'], WORDS['math.1830'], WORDS['math.1831']],
  cp: [[WORDS['math.1832'], ['90 minutes', '150 minutes', '105 minutes', '65 minutes']], [WORDS['math.1833'], [WORDS['math.1834'], WORDS['math.1835'], WORDS['math.1836'], 'add 1 000']]],
  qs: [
    WORDS['math.1837'],
    WORDS['math.1838'],
    WORDS['math.1839'],
    WORDS['math.1840'],
    WORDS['math.1841'],
    WORDS['math.1842'],
    WORDS['math.1843'],
    WORDS['math.1844'],
    WORDS['math.1845']] });
