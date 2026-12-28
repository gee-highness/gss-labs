ML.lab({ id: 'admodulus', area: 'alg', title: 'Modulus and straight-line form',
  about: 'Solve an equation with a modulus. Then turn a power law into a straight line.',
  in: [['a', 'a in ∣ax + b∣ = c', 2, -100, 100, 'any'], ['b', 'b', -3, -1000, 1000, 'any'], ['c', 'c', 7, -1000, 1000, 'any'], ['k', 'k in y = kxⁿ', 3, 0.001, 1000, 'any'], ['n', 'n', 2, -10, 10, 'any']],
  run: v => { const { f, need } = ML.u, { a, b, c, k, n } = v; need(a !== 0, 'a must not be 0.'); need(k > 0, 'k must be more than 0 to take its logarithm.');
    const s = c < 0 ? 'No solution: a modulus is never negative.' : c === 0 ? 'One solution: x = ' + f(-b / a, 3) + '.' : 'x = ' + f((-c - b) / a, 3) + ' or x = ' + f((c - b) / a, 3) + (a < 0 ? ' (two solutions).' : '.');
    return { say: [s, 'For y = ' + f(k) + 'xⁿ with n = ' + f(n) + ': lg y = ' + f(n) + ' lg x + ' + f(Math.log10(k), 3) + '.', 'Plot lg y against lg x. The gradient is n and the intercept is lg k.'] };
  },
  steps: ['∣x∣ is the size of x, so it is never negative.', '∣ax + b∣ = c means ax + b = c or ax + b = −c.', 'For ∣ax + b∣ < c, x lies between the two solutions.', 'If y = kxⁿ, then lg y = n lg x + lg k.', 'If y = Abˣ, then lg y = x lg b + lg A.', 'On a straight-line plot, read the gradient and the intercept.'],
  cp: [['The number of solutions of ∣x∣ = −2 is', ['0', '1', '2', '4']], ['For y = kxⁿ, a straight line comes from plotting', ['lg y against lg x', 'y against x', 'lg y against x', 'y against lg x']]],
  qs: [
    'admodulus|A|Solve ∣x − 4∣ = 9. Give the larger value of x.|13|x − 4 = 9 or −9',
    'admodulus|A|Solve ∣2x + 1∣ = 7. Give the negative value of x.|−4|2x + 1 = −7;2x = −8',
    'admodulus|A|How many whole numbers satisfy ∣x∣ < 3?|5|−2, −1, 0, 1, 2',
    'adlinear|A|y = kxⁿ gives the line lg y = 4 lg x + 2. Find n.|4|The gradient is n',
    'adlinear|A|y = kxⁿ gives the line lg y = 4 lg x + 2. Find k.|100|lg k = 2',
    'adlinear|A|y = Abˣ gives lg y = x lg 3 + lg 5. Find A.|5|The intercept is lg A'] });
