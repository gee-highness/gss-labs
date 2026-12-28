ML.lab({ id: 'litshape', area: 'space', title: WORDS['math.1846'],
  about: WORDS['math.1847'],
  in: [['l', WORDS['math.1816'], 5, 0, 100000, 'any'], ['w', WORDS['math.1848'], 4, 0, 100000, 'any'], ['h', WORDS['math.1849'], 2, 0, 100000, 'any'], ['cover', WORDS['math.1850'], 8, 0.1, 100, 'any']],
  run: v => { const { f, need } = ML.u, { l, w, h, cover } = v; need(l >= 0 && w >= 0 && h >= 0, WORDS['math.1851']); need(cover > 0, WORDS['math.1852']);
    const walls = 2 * (l + w) * h;
    return { say: [WORDS['math.1853'] + f(2 * (l + w), 2) + ' m.', WORDS['math.1854'] + f(l * w, 2) + ' m².', WORDS['math.1855'] + f(l * w * h, 2) + ' m³, or ' + f(l * w * h * 1000, 0) + ' litres.', WORDS['math.1856'] + f(walls, 2) + WORDS['math.1857'] + f(walls / cover, 1) + WORDS['math.1858']] };
  },
  steps: [WORDS['math.1859'], WORDS['math.1860'], WORDS['math.1861'], WORDS['math.1862'], WORDS['math.1863'], WORDS['math.1864']],
  cp: [[WORDS['math.1865'], ['perimeter', 'area', 'volume', 'radius']], [WORDS['math.1866'], ['1 000 litres', '100 litres', '10 litres', '1 litre']]],
  qs: [
    WORDS['math.1867'],
    WORDS['math.1868'],
    WORDS['math.1869'],
    WORDS['math.1870'],
    WORDS['math.1871'],
    WORDS['math.1872'],
    WORDS['math.1873'],
    WORDS['math.1874'],
    WORDS['math.1875']] });
