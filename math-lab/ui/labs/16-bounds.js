ML.lab({ id: 'bounds', area: 'num', title: 'Upper and lower bounds',
  about: 'A measurement is rounded. See the smallest and largest it could be.',
  in: [['a', 'Length', 7, 0, 100000, 'any'], ['b', 'Width', 4, 0, 100000, 'any'], ['u', 'Rounded to the nearest', ['1', '0.1', '10', '0.01']]],
  run: v => { const { f, need } = ML.u, { a, b } = v, h = +v.u / 2; need(a >= h && b >= h, 'Each measurement must be at least half of the rounding unit.');
    const L = [a - h, b - h], U = [a + h, b + h];
    return { say: [f(a) + ' lies from ' + f(L[0], 4) + ' up to ' + f(U[0], 4) + '.'], table: { head: ['', 'Lower bound', 'Upper bound'], rows: [['Length', f(L[0], 4), f(U[0], 4)], ['Width', f(L[1], 4), f(U[1], 4)], ['Perimeter', f(2 * (L[0] + L[1]), 4), f(2 * (U[0] + U[1]), 4)], ['Area', f(L[0] * L[1], 6), f(U[0] * U[1], 6)], ['Length ÷ width', U[1] ? f(L[0] / U[1], 4) : 'not defined', L[1] ? f(U[0] / L[1], 4) : 'not defined']] } };
  },
  steps: ['A rounded value could be half a unit more or less.', '7 to the nearest 1 lies from 6.5 up to 7.5.', 'For the biggest sum or product, use upper bounds.', 'For the biggest quotient, divide the upper by the lower.', 'For the biggest difference, take the lower from the upper.'],
  cp: [['8 cm to the nearest cm has lower bound', ['7.5 cm', '7 cm', '8 cm', '7.95 cm']], ['For the greatest speed, use', ['greatest distance and least time', 'greatest distance and greatest time', 'least distance and least time', 'least distance and greatest time']]],
  qs: ['bounds|E I|A mass is 4.6 kg to the nearest 0.1 kg. Write its upper bound.|4.65 kg|Add half of 0.1',
    'bounds|E I|A rectangle is 12 cm by 5 cm, each to the nearest cm. Find the lower bound of the perimeter.|32 cm|Lower bounds 11.5 and 4.5;2 × (11.5 + 4.5)',
    'bounds|E I|A square has side 6 m to the nearest metre. Find the upper bound of its area.|42.25 m²|Upper side 6.5 m;6.5 × 6.5',
    'bounds|E I|A runner covers 100 m (to the nearest m) in 12 s (to the nearest s). Find the greatest speed, in m/s.|8.74 m/s|100.5 ÷ 11.5'] });
