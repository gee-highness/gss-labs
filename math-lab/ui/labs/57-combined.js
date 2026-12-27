ML.lab({ id: 'combined', area: 'data', title: 'Combined events',
  about: 'Draw two balls from a bag. Choose if the first one goes back.',
  in: [['r', 'Red balls', 3, 0, 1000], ['b', 'Blue balls', 2, 0, 1000], ['back', 'First ball', ['is put back', 'is kept out']]],
  run: v => { const { f, frac, need } = ML.u, { r, b } = v, n = r + b, keep = v.back === 'is put back'; need(n >= 2, 'The bag needs at least 2 balls.');
    const m = keep ? n : n - 1, rr = r * (keep ? r : r - 1), rb = r * b, br = b * r, bb = b * (keep ? b : b - 1), D = n * m, second = (first, colour) => frac((colour === 'R' ? r : b) - (keep || first !== colour ? 0 : 1), m);
    const items = []; [['R', r, 3], ['B', b, -3]].forEach(([c, k, y]) => { items.push(['line', 0, 0, 3, y], ['text', 1.2, y * 0.75, frac(k, n)], ['text', 3.4, y, c]); [['R', 1.5], ['B', -1.5]].forEach(([d, dy]) => { items.push(['line', 3.9, y, 7, y + dy], ['text', 5, y + dy * 0.9 + (dy > 0 ? 0.3 : -0.5), second(c, d)], ['text', 7.5, y + dy, c + d]); }); });
    return { say: [keep ? 'The two draws are independent.' : 'The draws are dependent: the second depends on the first.', 'P(at least one red) = ' + frac(D - bb, D) + '.', r ? 'P(second red, given first red) = ' + second('R', 'R') + '.' : 'There is no red ball to draw first.'],
      table: { head: ['Result', 'Probability'], rows: [['red, red', frac(rr, D)], ['red, blue', frac(rb, D)], ['blue, red', frac(br, D)], ['blue, blue', frac(bb, D)]] }, svg: { box: [-0.3, -5.3, 8.3, 5.3], alt: 'Tree diagram', items } };
  },
  steps: ['A tree diagram shows each step as branches.', 'Multiply along a path. Add the paths you want.', 'Independent: one event does not change the other.', 'Then P(A and B) = P(A) × P(B).', 'P(A or B) = P(A) + P(B) − P(A and B).', 'Conditional probability looks only inside the given group.'],
  cp: [['Two fair coins. P(two heads) is', ['1/4', '1/2', '3/4', '1/8']], ['Without replacement, the second draw is', ['dependent on the first', 'independent', 'certain', 'impossible']]],
  qs: ['tree|9 11 E I|A coin is tossed and a die is rolled. Find P(head and six).|1/12|1/2 × 1/6',
    'tree|9 11 E I|A bag has 4 red and 6 green sweets. Two are taken without replacement. Find P(both red).|2/15|4/10 × 3/9',
    'tree|11 E I|P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. Find P(A or B).|0.7|0.5 + 0.4 − 0.2',
    'tree|9 E|In a two-way table, 12 of 30 boys and 18 of 30 girls walk. A learner is picked. Find P(walks).|1/2|30 out of 60',
    'independent|11 12 E|P(A) = 0.6 and P(B) = 0.3, independent. Find P(A and B).|0.18|0.6 × 0.3',
    'independent|11 12|P(A) = 0.4, P(B) = 0.5 and P(A and B) = 0.3. Are A and B independent? Say yes or no.|no|0.4 × 0.5 = 0.2, not 0.3',
    'independent|E|A bag has 5 balls, 2 white. Two are drawn without replacement. Find P(one of each).|3/5|2/5 × 3/4 + 3/5 × 2/4',
    'conditional|I|Of 40 people, 25 drink tea, and 10 of those drink coffee too. A tea drinker is picked. Find P(coffee).|2/5|Look only at the 25 tea drinkers;10 ÷ 25',
    'conditional|I|A die shows a number above 3. Find the probability it is even.|2/3|The numbers are 4, 5, 6;Two of three are even'] });
