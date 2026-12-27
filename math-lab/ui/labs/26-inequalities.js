ML.lab({ id: 'inequalities', area: 'alg', title: 'Inequalities and linear programming',
  about: 'Solve ax + b < c. Then find the best point in a region.',
  in: [['a', 'a', -2, -100, 100], ['b', 'b', 0, -1000, 1000], ['c', 'c', 6, -1000, 1000], ['cap', 'Region: x + y ≤', 10, 1, 1000], ['mx', 'x ≤', 6, 0, 1000], ['p', 'Profit for each x', 3, 0, 100], ['q', 'Profit for each y', 2, 0, 100]],
  run: v => { const { f } = ML.u, { a, b, c, cap, mx, p, q } = v, say = [];
    if (!a) say.push(b < c ? 'With a = 0, every x works.' : 'With a = 0, no x works.');
    else say.push('ax + b < c gives x ' + (a > 0 ? '<' : '>') + ' ' + f((c - b) / a, 4) + '.' + (a < 0 ? ' The sign turns round because we divided by a negative.' : ''));
    const m = Math.min(mx, cap), corners = [[0, 0], [m, 0], [m, cap - m], [0, cap]], vals = corners.map(([x, y]) => p * x + q * y), best = Math.max(...vals), at = corners[vals.indexOf(best)];
    say.push('In the region, the greatest ' + f(p) + 'x + ' + f(q) + 'y is ' + f(best) + ' at (' + f(at[0]) + ' ; ' + f(at[1]) + ').');
    return { say, svg: { box: [-cap * 0.1, -cap * 0.1, cap * 1.15, cap * 1.15], grid: true, alt: 'Feasible region', items: [['poly', corners], ...corners.map(([x, y]) => ['dot', x, y])] }, table: { head: ['Corner', 'Profit'], rows: corners.map(([x, y], i) => ['(' + f(x) + ' ; ' + f(y) + ')', f(vals[i])]) } };
  },
  steps: ['Solve an inequality like an equation.', 'If you multiply or divide by a negative, turn the sign round.', 'On a number line use an open circle for < and a closed one for ≤.', 'On a graph use a broken line for < and a solid line for ≤.', 'In linear programming the best value is at a corner of the region.'],
  cp: [['Solve −2x < 6.', ['x > −3', 'x < −3', 'x > 3', 'x < 3']], ['Which line is drawn broken on a graph?', ['y < 2x + 1', 'y ≤ 2x + 1', 'y = 2x + 1', 'y ≥ 2x + 1']]],
  qs: ['inequality|10 E I|Solve 4x − 3 ≥ 17.|x ≥ 5|4x ≥ 20',
    'inequality|10 E I|Solve 7 − 3x > 19.|x < −4|−3x > 12;Turn the sign round',
    'inequality|E I|Write the whole numbers that satisfy −5 < 2x + 3 ≤ 9.|−3, −2, −1, 0, 1, 2, 3|−8 < 2x ≤ 6;−4 < x ≤ 3',
    'region|E I|Is the point (2 ; 3) in the region y > x and x + y ≤ 5?|yes|3 > 2 is true;2 + 3 ≤ 5 is true',
    'region|E I|A broken line passes through (0 ; 1) and (2 ; 5). The region above it is shaded as wanted. Write the inequality.|y > 2x + 1|Gradient 2 and intercept 1;Above and broken gives >',
    'linprog|E|Chairs take 2 hours and tables 5 hours. There are 40 hours. Write the inequality for x chairs and y tables.|2x + 5y ≤ 40|Add the hours;At most 40',
    'linprog|E|x ≥ 0, y ≥ 0, x + y ≤ 8 and x ≤ 5. Find the greatest value of 4x + 3y.|29|Corners: (0;0), (5;0), (5;3), (0;8);Values 0, 20, 29, 24'] });
