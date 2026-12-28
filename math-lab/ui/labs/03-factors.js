ML.lab({ id: 'factors', area: 'num', title: WORDS['math.57'],
  about: WORDS['math.58'],
  in: [['a', WORDS['math.30'], 24, 1, 100000], ['b', WORDS['math.31'], 36, 1, 100000]],
  run: v => { const { f, gcd } = ML.u;
    const facs = n => { const o = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { o.push(i); if (i * i !== n) o.push(n / i); } return o.sort((x, y) => x - y); };
    const primes = n => { const o = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { o.push(p); n /= p; } if (n > 1) o.push(n); return o; };
    const g = gcd(v.a, v.b), l = v.a / g * v.b;
    return { say: [WORDS['math.59'] + f(g) + '. Lowest common multiple: ' + f(l) + '.'],
      table: { head: ['', f(v.a), f(v.b)], rows: [['Factors', ...[v.a, v.b].map(n => facs(n).join(', '))], [WORDS['math.60'], ...[v.a, v.b].map(n => primes(n).join(' × ') || 'none')], [WORDS['math.61'], ...[v.a, v.b].map(n => [1, 2, 3, 4, 5].map(i => f(i * n)).join(', '))], ['Prime?', ...[v.a, v.b].map(n => facs(n).length === 2 ? 'yes' : 'no')]] } };
  },
  steps: [WORDS['math.62'], WORDS['math.63'], WORDS['math.64'], WORDS['math.65'], WORDS['math.66']],
  cp: [[WORDS['math.67'], ['29', '21', '27', '33']], [WORDS['math.68'], ['12', '24', '2', '10']]],
  qs: [WORDS['math.69'],
    WORDS['math.70'],
    WORDS['math.71'],
    WORDS['math.72'],
    WORDS['math.73'],
    WORDS['math.74'],
    WORDS['math.75']] });
