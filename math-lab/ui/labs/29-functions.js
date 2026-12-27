ML.lab({ id: 'functions', area: 'alg', title: 'Functions, inverses and logarithms',
  about: 'Choose a function. See its inverse and both graphs.',
  in: [['kind', 'Function', ['linear ax + b', 'exponential aˣ']], ['a', 'a', 2, -10, 10, 'any'], ['b', 'b (linear only)', 3, -20, 20, 'any'], ['x', 'Input x', 4, -20, 20, 'any']],
  run: v => { const { f, need, range, term } = ML.u, { kind, a, b, x } = v, exp = kind === 'exponential aˣ';
    if (exp) need(a > 0 && a !== 1, 'For an exponential function, choose a above 0 and not 1.'); else need(a !== 0, 'With a = 0 there is no inverse. Choose another a.');
    const F = t => exp ? a ** t : a * t + b, G = t => exp ? Math.log(t) / Math.log(a) : (t - b) / a;
    const say = ['f(' + f(x) + ') = ' + f(F(x), 4) + '.', exp ? 'Inverse: y = log base ' + f(a) + ' of x.' : 'Inverse: f⁻¹(x) = (x ' + (b < 0 ? '+ ' + f(-b) : '− ' + f(b)) + ') ÷ ' + f(a) + '.', exp ? (x > 0 ? 'log base ' + f(a) + ' of ' + f(x) + ' = ' + f(G(x), 4) + '.' : 'The log of 0 or a negative number is not real.') : 'f(f(' + f(x) + ')) = ' + f(F(F(x)), 4) + '.'];
    return { say, svg: { box: [-8, -8, 8, 8], grid: true, alt: 'Function, its inverse and the line y = x', items: [['line', -8, -8, 8, 8, 'd'], ['path', range(-8, 8, 160).map(t => [t, F(t)])], ['path', range(exp ? 0.001 : -8, 8, 320).map(t => [t, G(t)]), 'l']] } };
  },
  steps: ['A function gives one output for each input.', 'The inputs are the domain. The outputs are the range.', 'fg(x) means do g first, then f.', 'To find an inverse, swap x and y, then make y the subject.', 'log₂ 8 = 3 because 2³ = 8.', 'The graph of an inverse is a reflection in y = x.'],
  cp: [['If f(x) = 2x + 3, then f⁻¹(x) is', ['(x − 3)/2', '(x + 3)/2', '2x − 3', '1/(2x + 3)']], ['log₂ 32 =', ['5', '16', '64', '4']]],
  qs: ['fnotation|E I|f(x) = 3x − 7. Find f(5).|8|3 × 5 − 7',
    'fnotation|E I|g(x) = x² + 1 with domain {−2, 0, 3}. Write the range.|5, 1, 10|Put each input in',
    'inverse|12 E I|f(x) = 5x − 2. Find f⁻¹(x).|(x + 2)/5|Swap x and y;Solve for y',
    'inverse|E I|f(x) = 2x + 1 and g(x) = x². Find fg(3).|19|g(3) = 9;f(9)',
    'inverse|12|f(x) = x² for x ≥ 0. Write f⁻¹(x).|√x|The domain is restricted so that the inverse is a function',
    'logs|12|Find log₃ 81.|4|3⁴ = 81',
    'logs|12|Simplify log 4 + log 25, with base 10.|2|log(4 × 25) = log 100',
    'logs|12|Solve 2ˣ = 20, to 2 decimal places.|x = 4.32|x = log 20 ÷ log 2',
    'logs|12|The graph y = log₂ x passes through (8 ; k). Find k.|3|2³ = 8'] });
