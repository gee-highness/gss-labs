ML.lab({ id: 'ratio', area: 'num', title: WORDS['math.227'],
  about: WORDS['math.228'],
  in: [['total', WORDS['math.229'], 40, 0, 10000000], ['a', WORDS['math.230'], 3, 1, 1000], ['b', WORDS['math.231'], 5, 1, 1000], ['kind', WORDS['math.232'], ['direct', 'inverse']], ['k', 'Constant k', 12, 1, 1000]],
  run: v => { const { f, frac, gcd, range } = ML.u, { total, a, b, k, kind } = v, g = gcd(a, b), one = total / (a + b);
    const xs = range(1, 10, 18), ys = xs.map(x => kind === 'direct' ? k * x : k / x);
    return { say: [f(total) + WORDS['math.233'] + a + ' : ' + b + ' gives ' + f(one * a, 2) + ' and ' + f(one * b, 2) + '.', WORDS['math.234'] + a / g + ' : ' + b / g + '.', kind === 'direct' ? 'Direct: y = ' + k + WORDS['math.235'] : 'Inverse: y = ' + k + WORDS['math.236']],
      line: { series: [{ name: 'y', xs, ys }], o: { xlabel: 'x', label: kind + WORDS['math.237'], ymin: 0, xmax: 10 } } };
  },
  steps: [WORDS['math.238'], WORDS['math.239'], WORDS['math.240'], WORDS['math.241'], WORDS['math.242']],
  cp: [[WORDS['math.243'], ['15 and 25', '12 and 28', '30 and 10', '3 and 5']], [WORDS['math.244'], ['R35', 'R27', 'R140', 'R23']]],
  qs: [WORDS['math.245'],
    WORDS['math.246'],
    WORDS['math.247'],
    WORDS['math.248'],
    WORDS['math.249'],
    WORDS['math.250'],
    WORDS['math.251'],
    WORDS['math.252'],
    WORDS['math.253']] });
