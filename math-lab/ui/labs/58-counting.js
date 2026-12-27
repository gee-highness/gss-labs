ML.lab({ id: 'counting', area: 'data', title: 'Counting principle',
  about: 'Make codes from letters or digits. Count the possibilities.',
  in: [['n', 'Different symbols to pick from', 5, 1, 36], ['k', 'Length of the code', 3, 1, 10], ['word', 'Count arrangements of this word', 'MATHS']],
  run: v => { const { f, need } = ML.u, { n, k } = v, fact = m => m <= 1 ? 1 : m * fact(m - 1), w = String(v.word).toUpperCase().replace(/[^A-Z]/g, ''); need(w.length >= 1 && w.length <= 12, 'Type a word of 1 to 12 letters.');
    const rep = Object.values([...w].reduce((o, c) => (o[c] = (o[c] || 0) + 1, o), {})), arr = fact(w.length) / rep.reduce((a, r) => a * fact(r), 1);
    let no = 1; for (let i = 0; i < k; i++) no *= Math.max(0, n - i);
    return { say: ['With repeats: ' + n + ' to the power ' + k + ' = ' + f(n ** k) + ' codes.', 'Without repeats: ' + f(no) + ' codes.', 'P(a random code with repeats has no repeat) = ' + f(no / n ** k, 4) + '.', w + ' can be arranged in ' + f(arr) + ' different ways.'] };
  },
  steps: ['If one choice has m ways and the next has n, there are m × n ways.', 'n different things in a row: n! ways.', '5! = 5 × 4 × 3 × 2 × 1.', 'Repeated letters: divide by the factorial of each repeat.', 'Probability is the ways you want over all the ways.'],
  cp: [['How many ways can 4 different books stand in a row?', ['24', '16', '4', '10']], ['3 shirts and 4 skirts give', ['12 outfits', '7 outfits', '81 outfits', '64 outfits']]],
  qs: ['counting|12|A code has 2 letters then 3 digits, with repeats allowed. How many codes are there?|676 000|26 × 26 × 1 000',
    'counting|12|How many ways can the letters of BANANA be arranged?|60|6! = 720;Divide by 3! for A and 2! for N',
    'counting|12|7 people sit in a row and two must sit together. How many ways?|1 440|Treat the pair as one: 6! = 720;They can swap: × 2',
    'counting|12|A 4-digit PIN uses digits 0 to 9 with no repeats. Find the probability that it starts with 7.|0.1|Each of the 10 digits is equally likely first'] });
