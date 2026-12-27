ML.lab({ id: 'factors', area: 'num', title: 'Factors, multiples and primes',
  about: 'Type two numbers. See factors, primes, the highest common factor and the lowest common multiple.',
  in: [['a', 'First number', 24, 1, 100000], ['b', 'Second number', 36, 1, 100000]],
  run: v => { const { f, gcd } = ML.u;
    const facs = n => { const o = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { o.push(i); if (i * i !== n) o.push(n / i); } return o.sort((x, y) => x - y); };
    const primes = n => { const o = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { o.push(p); n /= p; } if (n > 1) o.push(n); return o; };
    const g = gcd(v.a, v.b), l = v.a / g * v.b;
    return { say: ['Highest common factor: ' + f(g) + '. Lowest common multiple: ' + f(l) + '.'],
      table: { head: ['', f(v.a), f(v.b)], rows: [['Factors', ...[v.a, v.b].map(n => facs(n).join(', '))], ['Prime factors', ...[v.a, v.b].map(n => primes(n).join(' × ') || 'none')], ['First multiples', ...[v.a, v.b].map(n => [1, 2, 3, 4, 5].map(i => f(i * n)).join(', '))], ['Prime?', ...[v.a, v.b].map(n => facs(n).length === 2 ? 'yes' : 'no')]] } };
  },
  steps: ['A factor divides a number with no remainder.', 'A multiple is what you get in a times table.', 'A prime has exactly two factors. 1 is not prime.', 'Write a number as primes: 24 = 2 × 2 × 2 × 3.', 'HCF is the biggest shared factor. LCM is the smallest shared multiple.'],
  cp: [['Which is a prime number?', ['29', '21', '27', '33']], ['What is the lowest common multiple of 4 and 6?', ['12', '24', '2', '10']]],
  qs: ['multiples|4|Write the first four multiples of 7.|7, 14, 21, 28|Count in 7s',
    'factors|5|List all the factors of 36.|1, 2, 3, 4, 6, 9, 12, 18, 36|Try each number in pairs;1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6',
    'factors|6|Write the prime factors of 60 as a product.|2 × 2 × 3 × 5|60 = 2 × 30;30 = 2 × 15 and 15 = 3 × 5',
    'prime|6|List the prime numbers between 30 and 45.|31, 37, 41, 43|A prime has only two factors;Test by 2, 3 and 5',
    'hcf|7 8|Find the highest common factor of 84 and 126.|42|84 = 2 × 2 × 3 × 7;126 = 2 × 3 × 3 × 7;Shared primes: 2 × 3 × 7',
    'hcf|8 9 E I|Find the lowest common multiple of 18 and 24.|72|18 = 2 × 3 × 3;24 = 2 × 2 × 2 × 3;Take the highest power of each prime',
    'hcf|9 E I|One bell rings every 12 minutes and another every 15 minutes. They ring together now. After how many minutes do they next ring together?|60|You need the lowest common multiple;Multiples of 15: 15, 30, 45, 60'] });
