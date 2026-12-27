ML.lab({ id: 'sets', area: 'data', title: 'Sets and Venn diagrams',
  about: 'Fill in the counts. See each region of a Venn diagram.',
  in: [['n', 'Number in the universal set', 30, 0, 100000], ['a', 'n(A)', 18, 0, 100000], ['b', 'n(B)', 12, 0, 100000], ['ab', 'n(A ∩ B)', 5, 0, 100000]],
  run: v => { const { f, need } = ML.u, { n, a, b, ab } = v; need(ab <= a && ab <= b, 'The overlap cannot be bigger than either set.'); const none = n - (a + b - ab); need(none >= 0, 'The sets hold more than the universal set. Raise the universal set.');
    return { say: ['n(A ∪ B) = ' + f(a) + ' + ' + f(b) + ' − ' + f(ab) + ' = ' + f(a + b - ab) + '.', 'Outside both: ' + f(none) + '.'],
      svg: { box: [0, 0, 10, 6], alt: 'Venn diagram of A and B', items: [['rect', 0.2, 0.2, 9.6, 5.6, 'l'], ['circle', 3.8, 3, 2.3, 'l'], ['circle', 6.2, 3, 2.3, 'l'], ['text', 2.3, 2.8, f(a - ab)], ['text', 5, 2.8, f(ab)], ['text', 7.7, 2.8, f(b - ab)], ['text', 2.2, 5.1, 'A'], ['text', 7.8, 5.1, 'B'], ['text', 9, 0.6, f(none)]] } };
  },
  steps: ['A set is a collection of things.', 'A ∩ B is what is in both sets.', 'A ∪ B is what is in either set.', 'A′ is what is not in A.', 'Fill a Venn diagram from the overlap outwards.'],
  cp: [['If n(A) = 8, n(B) = 6 and n(A ∩ B) = 2, then n(A ∪ B) is', ['12', '14', '16', '10']], ['The complement of A means', ['everything not in A', 'everything in A', 'the overlap', 'the empty set']]],
  qs: ['venn|10 E I|In a class of 35, 20 play soccer, 15 play netball and 8 play both. How many play neither?|8|Soccer only 12, both 8, netball only 7;35 − 27',
    'venn|10 E I|A = {1, 2, 3, 4, 6, 12} and B = {2, 4, 6, 8}. List A ∩ B.|2, 4, 6|Take the numbers in both sets',
    'venn|E I|E = {1, 2, …, 10} and A = {even numbers}. How many elements are in A′?|5|A′ is the odd numbers',
    'venn3|E I|In 40 pupils: 18 take art, 20 music, 16 drama. 7 take art and music, 6 art and drama, 5 music and drama, and 2 take all three. How many take none?|2|n(union) = 18 + 20 + 16 − 7 − 6 − 5 + 2 = 38;40 − 38',
    'venn3|E I|Of 30 people, A has 12, B has 14, C has 10. A∩B = 4, B∩C = 3, A∩C = 2 and all three 1. How many are in A only?|7|12 − (4 + 2 − 1)',
    'venn3|E I|List the elements of {x : x is a whole number and 3 < x ≤ 7}.|4, 5, 6, 7|3 is not included but 7 is'] });
