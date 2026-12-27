ML.lab({ id: 'equations', area: 'alg', title: 'Solving equations',
  about: 'Set up ax + b = cx + d. Follow the steps to the answer.',
  in: [['a', 'a', 3, -1000, 1000], ['b', 'b', 2, -1000, 1000], ['c', 'c', 0, -1000, 1000], ['d', 'd', 14, -1000, 1000]],
  run: v => { const { f, frac, term } = ML.u, { a, b, c, d } = v, side = (p, q) => (term(p, 'x', true) + (p ? term(q, '') : f(q))) || '0';
    const A = a - c, B = d - b, say = [side(a, b) + ' = ' + side(c, d)];
    if (!A) say.push(B ? 'No value of x works.' : 'Every value of x works.');
    else say.push('Take x terms to the left and numbers to the right: ' + term(A, 'x', true) + ' = ' + f(B), 'Divide by ' + f(A) + ': x = ' + frac(B, A), 'Check: both sides give ' + f((a * B) / A + b, 4) + '.');
    return { say };
  },
  steps: ['An equation says two things are equal.', 'Do the same to both sides.', 'Undo adding by subtracting. Undo times by dividing.', 'To change the subject, move the other letters away from it.', 'For 2ˣ = 8, write both sides as powers of 2.', 'Check your answer in the first equation.'],
  cp: [['Solve 3x + 2 = 14.', ['x = 4', 'x = 12', 'x = 16/3', 'x = 6']], ['Make t the subject of v = u + at.', ['t = (v − u)/a', 't = v − u − a', 't = (v + u)/a', 't = a(v − u)']]],
  qs: ['sentence|4|Fill the gap: □ + 27 = 63.|36|63 − 27',
    'sentence|5 6|I think of a number, times it by 7 and get 84. What is the number?|12|84 ÷ 7',
    'sentence|E|The sum of three whole numbers in a row is 72. Find the smallest.|23|n + (n + 1) + (n + 2) = 72;3n + 3 = 72',
    'linear|7 8|Solve 4x − 7 = 33.|x = 10|4x = 40',
    'linear|9 E I|Solve 5(2x − 3) = 3(x + 2).|x = 3|10x − 15 = 3x + 6;7x = 21',
    'linear|9 E I|Solve x/3 + x/4 = 14.|x = 24|Multiply by 12;4x + 3x = 168',
    'linear|8 9|A rectangle is 5 cm longer than it is wide. Its perimeter is 38 cm. Find the width.|7 cm|2(w + w + 5) = 38;4w + 10 = 38',
    'subject|10 E I|Make r the subject of A = πr².|r = √(A/π)|Divide by π;Take the square root',
    'subject|E I|Make x the subject of y = (x + 2)/(x − 1).|x = (y + 2)/(y − 1)|y(x − 1) = x + 2;xy − x = y + 2;x(y − 1) = y + 2',
    'fraceq|E I|Solve 6/(x − 2) = 3.|x = 4|6 = 3(x − 2)',
    'fraceq|E I|Solve 2/(x + 1) = 3/(x + 4).|x = 5|2(x + 4) = 3(x + 1);2x + 8 = 3x + 3',
    'expeq|10 E|Solve 3ˣ = 81.|x = 4|81 = 3⁴',
    'expeq|10 E|Solve 2 × 5ˣ = 50.|x = 2|5ˣ = 25',
    'expeq|10 E|Solve 9ˣ = 3.|x = 0.5|9ˣ = 3²ˣ;2x = 1',
    'linear|7|Solve x + 19 = 45.|x = 26|Take 19 from both sides'] });
