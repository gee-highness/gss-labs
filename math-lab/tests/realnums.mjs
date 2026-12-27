const bet = n => [Math.floor(n ** 0.5), Math.floor(n ** 0.5) + 1];
export default { cases: [[{ n: 20, form: 'the square root of n' }, 'between 4 and 5'], [{ n: -4, form: 'the square root of n' }, 'not a real number'], [{ n: 9, form: 'the square root of n' }, 'is rational']],
  a: [null, 5 / 2, null, 8, bet(50), bet(90)], cp: [null, null] };
