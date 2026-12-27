ML.lab({ id: 'growth', area: 'num', title: 'Growth and decay',
  about: 'See an amount grow or shrink year by year.',
  in: [['P', 'Starting amount', 1000, 1, 10000000, 'any'], ['r', 'Percent a year', 10, 0, 90, 'any'], ['n', 'Years', 8, 1, 60], ['how', 'Model', ['compound growth', 'simple growth', 'reducing balance decay', 'straight line decay']], ['m', 'Compounded times a year', ['1', '2', '4', '12']]],
  run: v => { const { f } = ML.u, { P, n, how } = v, i = v.r / 100, m = +v.m;
    const A = t => how === 'compound growth' ? P * (1 + i / m) ** (m * t) : how === 'simple growth' ? P * (1 + i * t) : how === 'reducing balance decay' ? P * (1 - i) ** t : Math.max(0, P * (1 - i * t));
    const xs = Array.from({ length: n + 1 }, (_, t) => t), say = ['After ' + n + ' years: ' + f(A(n), 2) + '.'];
    if (how === 'compound growth') { say.push('Effective rate a year: ' + f(((1 + i / m) ** m - 1) * 100, 3) + '%.'); if (i > 0) say.push('It takes ' + f(Math.log(2) / (m * Math.log(1 + i / m)), 2) + ' years to double.'); }
    return { say, line: { series: [{ name: 'Amount', xs, ys: xs.map(A) }], o: { xlabel: 'Years', label: 'Amount against years', ymin: 0, xmax: n } } };
  },
  steps: ['Simple growth adds the same amount each year: A = P(1 + in).', 'Compound growth multiplies each year: A = P(1 + i)ⁿ.', 'Decay on a reducing balance uses A = P(1 − i)ⁿ.', 'Monthly compounding uses the rate ÷ 12 for each month.', 'Logarithms find n when you know A.'],
  cp: [['R1 000 at 10% compound interest for 2 years becomes', ['R1 210', 'R1 200', 'R1 100', 'R1 020']], ['Which model loses the same amount each year?', ['straight line decay', 'reducing balance decay', 'compound growth', 'exponential growth']]],
  qs: ['growth|10 E I|R5 000 is invested at 8% compound interest a year. Find the value after 3 years.|R6 298.56|A = 5 000 × 1.08³;1.08³ = 1.259712',
    'growth|10|A car costs R200 000 now. Inflation is 5% a year. What will it cost in 4 years?|R243 101.25|200 000 × 1.05⁴',
    'growth|E I|A population of 20 000 falls by 3% each year. Find it after 5 years, to the nearest whole number.|17 175|20 000 × 0.97⁵',
    'growth|10|R800 earns 9% simple interest a year. Find the amount after 5 years.|R1 160|800 × (1 + 0.09 × 5)',
    'decay|11 I|A machine worth R90 000 loses 15% a year on a reducing balance. Find its value after 4 years.|R46 980.56|A = 90 000 × 0.85⁴',
    'decay|11 I|A laptop worth R12 000 depreciates on a straight line at 20% a year. Find its value after 3 years.|R4 800|A = 12 000 × (1 − 0.2 × 3)',
    'effective|11|The nominal rate is 12% a year compounded monthly. Find the effective annual rate, as a percentage to 2 decimal places.|12.68%|(1 + 0.12/12)¹² = 1.126825;Subtract 1',
    'effective|11|Find the effective rate for 8% a year compounded quarterly, to 2 decimal places.|8.24%|1.02⁴ = 1.082432',
    'findn|12|How many whole years until R2 000 at 7% compound interest is more than R3 000?|6|1.07ⁿ > 1.5;n > log 1.5 ÷ log 1.07 = 5.99',
    'findn|12|A value of R50 000 decays at 12% a year. After how many years, to 2 decimals, is it R25 000?|5.42|0.88ⁿ = 0.5;n = log 0.5 ÷ log 0.88'] });
