ML.lab({ id: 'probability', area: 'data', title: 'Probability',
  about: 'Choose an experiment. Run many trials and compare with the theory.',
  in: [['ex', 'Experiment', ['roll an even number', 'roll a six', 'toss heads', 'spin red on 1 of 4']], ['n', 'Number of trials', 100, 1, 100000], ['seed', 'Seed (same seed, same run)', 7, 1, 100000]],
  run: v => { const { f, frac } = ML.u, P = { 'roll an even number': [3, 6], 'roll a six': [1, 6], 'toss heads': [1, 2], 'spin red on 1 of 4': [1, 4] }[v.ex], p = P[0] / P[1];
    let s = v.seed % 2147483646 || 1; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647; let hit = 0; const xs = [], ys = [], step = Math.max(1, Math.floor(v.n / 100));
    for (let i = 1; i <= v.n; i++) { if (rnd() < p) hit++; if (i % step === 0 || i === v.n) { xs.push(i); ys.push(hit / i); } }
    return { say: ['Theory: P = ' + frac(P[0], P[1]) + ' = ' + f(p, 4) + '. P(not) = ' + frac(P[1] - P[0], P[1]) + '.', 'In ' + f(v.n) + ' trials it happened ' + f(hit) + ' times. Relative frequency ' + f(hit / v.n, 4) + '.', 'Expected number: ' + f(v.n * p, 1) + '.'],
      line: { series: [{ name: 'Relative frequency', xs, ys }, { name: 'Theory', xs: [0, v.n], ys: [p, p], dash: [5, 4] }], o: { xlabel: 'Trials', label: 'Relative frequency against trials', ymin: 0, ymax: 1, xmax: v.n } } };
  },
  steps: ['Probability is a number from 0 to 1. 0 is impossible. 1 is certain.', 'With equally likely outcomes: P = favourable ÷ total.', 'P(not A) = 1 − P(A).', 'Relative frequency is how often it really happened.', 'With more trials it usually gets closer to the theory.', 'The past does not change the next fair toss.'],
  cp: [['A die is rolled. P(even) is', ['1/2', '1/3', '1/6', '2/3']], ['If P(rain) = 0.3, then P(no rain) is', ['0.7', '0.3', '1.3', '0']]],
  qs: ['outcomes|4|List the outcomes when you toss a coin.|heads and tails|A coin has two sides',
    'outcomes|5|You roll a die 12 times and get six 3 times. What is the frequency of six?|3|Count the sixes',
    'outcomes|6 E|Two coins are tossed. How many different outcomes are there?|4|HH, HT, TH, TT',
    'outcomes|E|Two dice are rolled and added. How many of the 36 outcomes give 7?|6|1+6, 2+5, 3+4, 4+3, 5+2, 6+1',
    'probsingle|7 8 E I|A bag has 3 red and 5 blue balls. Find P(red).|3/8|3 out of 8',
    'probsingle|8 E I|A card is picked from cards numbered 1 to 20. Find P(multiple of 4).|1/4|4, 8, 12, 16, 20;5 out of 20',
    'probsingle|E I|P(win) = 0.15. Find P(not win).|0.85|1 − 0.15',
    'relfreq|7 8 9|A spinner lands on red 18 times in 60 spins. Find the relative frequency.|0.3|18 ÷ 60',
    'relfreq|10 E I|P(faulty) = 0.02. How many faulty bulbs do you expect in 1 500?|30|0.02 × 1 500',
    'relfreq|10 E I|A coin lands heads 7 times in 10. Is the coin certainly unfair? Say yes or no.|no|10 trials are too few to tell',
    'probsingle|7|A fair die is rolled. Find the probability of a number greater than 4.|1/3|5 and 6 are 2 of 6'] });
