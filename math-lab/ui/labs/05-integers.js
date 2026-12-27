ML.lab({ id: 'integers', area: 'num', title: 'Negative numbers',
  about: 'Choose two integers. See the answer on a number line.',
  in: [['a', 'First integer', -3, -1000, 1000], ['op', 'Operation', ['−', '+', '×', '÷']], ['b', 'Second integer', 5, -1000, 1000]],
  run: v => { const { f, need } = ML.u, { a, b, op } = v, w = x => x < 0 ? '(' + f(x) + ')' : f(x);
    if (op === '÷') need(b !== 0, 'You cannot divide by 0. Choose another second number.');
    const r = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b, say = [w(a) + ' ' + op + ' ' + w(b) + ' = ' + f(r, op === '÷' ? 4 : 0)];
    if (op === '×' || op === '÷') { say.push(r === 0 ? 'The result is zero.' : r > 0 ? 'Same signs give a positive result.' : 'Different signs give a negative result.'); return { say }; }
    const lo = Math.min(a, r, 0), hi = Math.max(a, r, 0), pad = (hi - lo) / 8 || 1;
    say.push('Start at ' + f(a) + '. Move ' + f(Math.abs(r - a)) + ' to the ' + (r >= a ? 'right' : 'left') + '.');
    return { say, svg: { box: [lo - pad, -1, hi + pad, 1], tall: 120, items: [['line', lo - pad, 0, hi + pad, 0], ['line', 0, -0.15, 0, 0.15], ['text', 0, -0.6, '0'], ['line', a, 0.3, r, 0.3, 'a'], ['dot', a, 0], ['dot', r, 0], ['text', a, 0.65, 'start ' + f(a)], ['text', r, -0.6, f(r)]] } };
  },
  steps: ['Numbers below zero are negative.', 'On a number line, bigger numbers are further right.', 'Subtracting a number is the same as adding its opposite.', 'Same signs multiply to a positive. Different signs give a negative.', 'A number plus its opposite is 0.'],
  cp: [['What is −3 − 5?', ['−8', '8', '−2', '2']], ['What is (−4) × (−6)?', ['24', '−24', '10', '−10']]],
  qs: ['integers|7|Write these from smallest to largest: 3, −8, 0, −2.|−8, −2, 0, 3|Numbers further left on the line are smaller',
    'intops|7|The temperature is −4 °C. It rises by 11 degrees. What is it now?|7|−4 + 11',
    'intops|7 E|Calculate 6 − (−9) + (−4).|11|6 + 9 − 4',
    'intops|8 E|Calculate (−12) × 5 ÷ (−4).|15|−12 × 5 = −60;−60 ÷ (−4) is positive',
    'intops|9 E|Calculate (−3)² − √64 × (−2).|25|(−3)² = 9;√64 × (−2) = −16;9 − (−16)',
    'intops|8 9|A diver is at −18 m and goes up 7 m, then down 12 m. Where is the diver?|−23|−18 + 7 = −11;−11 − 12',
    'intops|9|Calculate (−2)³ + √49 × (−3).|−29|−8 + 7 × (−3)'] });
