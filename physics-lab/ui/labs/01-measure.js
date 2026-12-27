PL.lab({ id: 'measure', area: 'mech', title: 'Measuring and uncertainty',
  about: 'Read a timer, a vernier or a micrometer. Repeat a reading and see how sure you can be.',
  leaves: 'how your eye sits to the scale (parallax) and your reaction time on a stopwatch',
  in: [['tool', 'Tool', ['stopwatch and pendulum', 'vernier calipers', 'micrometer', 'repeat readings']], ['time', 'Time for all the swings in s', 18.4, 0.1, 1000, 0.1], ['n', 'Number of swings', 20, 1, 100], ['main', 'Main scale reading in mm', 23, 0, 150, 0.5], ['div', 'Vernier or thimble division', 4, 0, 49], ['zero', 'Zero error in mm', 0, -1, 1, 0.01], ['data', 'Repeat readings, with commas', '2.4, 2.6, 2.5']],
  only: { time: ['stopwatch and pendulum'], n: ['stopwatch and pendulum'], main: ['vernier calipers', 'micrometer'], div: ['vernier calipers', 'micrometer'], zero: ['vernier calipers', 'micrometer'], data: ['repeat readings'] },
  run: v => { const { f, need } = PL.u;
    if (v.tool === 'stopwatch and pendulum') { need(Number.isInteger(v.n) && v.n >= 1, 'Count whole swings.'); const T = v.time / v.n;
      return { say: ['One swing takes ' + f(v.time, 2) + ' s ÷ ' + v.n + ' = ' + f(T, 3) + ' s.', 'A stopwatch error of 0.2 s is ' + f(0.2 / v.time * 100, 2) + '% of this timing. Timing one swing would make it ' + f(0.2 / T * 100, 1) + '%.'] }; }
    if (v.tool === 'repeat readings') { const xs = String(v.data).split(',').map(s => s.trim()).filter(Boolean).map(Number); need(xs.length >= 2 && xs.length <= 20 && xs.every(x => isFinite(x) && x > 0 && x < 1e9), 'Type 2 to 20 readings above zero, with commas between them.');
      const mean = xs.reduce((a, x) => a + x, 0) / xs.length, half = (Math.max(...xs) - Math.min(...xs)) / 2;
      return { say: ['Mean = ' + f(mean, 3) + '.', 'Half the range = ' + f(half, 3) + '. Write the result as ' + f(mean, 3) + ' ± ' + f(half, 3) + '.', 'Percentage uncertainty = ' + f(half / mean * 100, 2) + '%.'], table: { head: ['Reading', 'Value', 'Difference from mean'], rows: xs.map((x, i) => [i + 1, f(x, 3), f(x - mean, 3)]) } }; }
    const mic = v.tool === 'micrometer', step = mic ? 0.01 : 0.1; need(Number.isInteger(v.div) && v.div <= (mic ? 49 : 9), mic ? 'A thimble division is 0 to 49.' : 'A vernier division is 0 to 9.');
    const main = mic ? Math.floor(v.main * 2) / 2 : Math.floor(v.main), shown = main + v.div * step, real = shown - v.zero;
    return { say: ['Scale reading = ' + f(main, 2) + ' mm + ' + v.div + ' × ' + step + ' mm = ' + f(shown, 2) + ' mm.', 'Take off the zero error: ' + f(shown, 2) + ' − (' + f(v.zero, 2) + ') = ' + f(real, 2) + ' mm.'] };
  },
  steps: ['Choose a tool that is fine enough: a rule reads 1 mm, a vernier 0.1 mm, a micrometer 0.01 mm.', 'Zero error is what a tool shows with nothing in it. Take it off every reading.', 'Repeat readings and use the mean. Half the range is a simple estimate of uncertainty.', 'For a small time or length, measure many together and divide.', 'In a fair test, change one thing, measure one thing and keep the rest the same.', 'A best line shows the trend. It need not touch every point.'],
  cp: [['Zero error is +0.2 mm. A reading of 4.6 mm means a true length of', ['4.4 mm', '4.8 mm', '4.6 mm', '0.2 mm']], ['Timing 20 swings, not one, makes', ['the error in each period smaller', 'the period longer', 'all error go away', 'the pendulum swing faster']]],
  qs: ['measure.tools|E I|A pendulum makes 20 swings in 18.4 s. Find the period.|0.92 s|18.4 ÷ 20',
    'measure.tools|E I|A vernier shows 23 mm on the main scale. Division 4 lines up. Give the length.|23.4 mm|The division is worth 0.4 mm;23 + 0.4',
    'measure.tools|E I|A micrometer shows 5.5 mm on the sleeve and division 28 on the thimble. Give the reading.|5.78 mm|28 × 0.01 = 0.28 mm;5.5 + 0.28',
    'measure.tools|E I|An object runs from the 2.0 cm mark to the 14.6 cm mark on a rule. Find its length.|12.6 cm|14.6 − 2.0',
    'measure.tools|E I|Ten equal coins make a stack 25 mm tall. Find the thickness of one coin.|2.5 mm|25 ÷ 10',
    'measure.tools|E I|Name the SI base unit of mass.|kilogram|It is written kg',
    'measure.method|10 11|Write 45 000 m in scientific notation.|4.5 × 10⁴ m|One digit before the point;The point moves 4 places',
    'measure.method|10 11|A car uses 12 litres of petrol in 150 km. How many litres is that for each 100 km?|8 litres|12 ÷ 150 = 0.08 litres for each km;0.08 × 100',
    'measure.method|10 11|Name the SI base unit of electric current.|ampere|It is written A',
    'measure.method|10 11|A trolley goes 60 m in 4 s. Use speed = distance ÷ time.|15 m/s|Put the values in;60 ÷ 4',
    'measure.method|10 11|y doubles when x doubles, and y is 0 when x is 0. Name this kind of proportion.|direct proportion|The graph is a straight line through the origin',
    'measure.method|10 11|y is inversely proportional to x, and y = 12 when x = 3. Find y when x = 9.|4|x × y stays 36;36 ÷ 9',
    'measure.practical|10 11 12|Times of 2.4 s, 2.6 s and 2.5 s are read. Find the mean.|2.5 s|Add to get 7.5 s;7.5 ÷ 3',
    'measure.practical|10 11 12|The mean is 2.5 s and the readings run from 2.4 s to 2.6 s. Give half the range as a percentage of the mean.|4%|Half the range is 0.1 s;0.1 ÷ 2.5 × 100',
    'measure.practical|10 11 12|You test how the length of a pendulum changes its period. Name the independent variable.|length|It is the one you choose to change',
    'measure.practical|10 11 12|A balance shows 0.3 g when empty. It then shows 52.8 g for a coin. Find the true mass.|52.5 g|The zero error is +0.3 g;52.8 − 0.3',
    'measure.practical|10 11 12|A straight graph line passes through (2 ; 6) and (5 ; 15). Find its gradient.|3|Rise is 9 and run is 3;9 ÷ 3',
    'measure.practical|10 11 12|Do you read water in a measuring cylinder at the top or the bottom of its curve?|bottom|Keep your eye level with the bottom of the curve'] });
