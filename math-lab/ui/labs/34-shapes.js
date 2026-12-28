ML.lab({ id: 'shapes', area: 'geo', title: WORDS['math.864'],
  about: WORDS['math.865'],
  in: [['s', 'Shape', ['square', 'rectangle', 'parallelogram', 'rhombus', 'kite', 'trapezium', 'equilateral triangle', 'isosceles triangle', 'right-angled triangle', 'scalene triangle', 'pentagon', 'hexagon', 'heptagon', 'octagon', 'circle']]],
  run: v => { const reg = n => Array.from({ length: n }, (_, i) => [5 + 3 * Math.cos(Math.PI / 2 + 2 * Math.PI * i / n), 3.3 + 3 * Math.sin(Math.PI / 2 + 2 * Math.PI * i / n)]);
    const S = { square: [[[3, 1], [7, 1], [7, 5], [3, 5]], WORDS['math.866']], rectangle: [[[2, 1.5], [8, 1.5], [8, 5], [2, 5]], WORDS['math.867']], parallelogram: [[[1.5, 1.5], [7, 1.5], [8.5, 5], [3, 5]], WORDS['math.868']], rhombus: [[[2, 1], [5.5, 1], [8, 4], [4.5, 4]], WORDS['math.869']], kite: [[[5, 0.5], [7.5, 4], [5, 5.8], [2.5, 4]], WORDS['math.870']], trapezium: [[[1.5, 1.5], [8.5, 1.5], [6.5, 5], [3, 5]], WORDS['math.871']], 'equilateral triangle': [[[2.5, 1], [7.5, 1], [5, 5.33]], WORDS['math.872']], 'isosceles triangle': [[[3, 1], [7, 1], [5, 6]], WORDS['math.873']], 'right-angled triangle': [[[2, 1], [8, 1], [2, 5.5]], WORDS['math.874']], 'scalene triangle': [[[1.5, 1], [8.5, 1.5], [3, 5]], WORDS['math.875']], pentagon: [reg(5), WORDS['math.876']], hexagon: [reg(6), WORDS['math.877']], heptagon: [reg(7), WORDS['math.878']], octagon: [reg(8), WORDS['math.879']], circle: [null, WORDS['math.880']] };
    const [pts, text] = S[v.s];
    return { say: ['A ' + v.s + ': ' + (pts ? pts.length + WORDS['math.881'] : WORDS['math.882']), text], svg: { box: [0, 0, 10, 6.6], alt: 'A ' + v.s, items: pts ? [['poly', pts]] : [['circle', 5, 3.3, 3, 's'], ['dot', 5, 3.3], ['line', 5, 3.3, 8, 3.3], ['text', 6.5, 3.6, 'radius'], ['line', 2.9, 1.2, 7.1, 5.4, 'd'], ['text', 3.2, 2.4, 'diameter'], ['line', 2.6, 5, 5.5, 6.25], ['text', 3, 6, 'chord']] } };
  },
  steps: [WORDS['math.883'], WORDS['math.884'], WORDS['math.885'], WORDS['math.886'], WORDS['math.887'], WORDS['math.888']],
  cp: [[WORDS['math.889'], ['trapezium', 'kite', 'rhombus', 'square']], [WORDS['math.890'], ['radius', 'chord', 'diameter', 'tangent']]],
  qs: [WORDS['math.891'],
    WORDS['math.892'],
    WORDS['math.893'],
    WORDS['math.894'],
    WORDS['math.895'],
    WORDS['math.896'],
    WORDS['math.897'],
    WORDS['math.898'],
    WORDS['math.899'],
    WORDS['math.900'],
    WORDS['math.901'],
    WORDS['math.902'],
    WORDS['math.903']] });
