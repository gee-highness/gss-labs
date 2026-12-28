ML.lab({ id: 'litchance', area: 'data', title: 'Chance in daily life',
  about: 'Give the number of outcomes you want and the number possible. See the chance in three forms.',
  in: [['want', 'Outcomes you want', 1, 0, 1000000], ['all', 'Outcomes possible', 6, 1, 1000000], ['tries', 'Number of tries', 60, 0, 1000000]],
  run: v => { const { f, frac, need } = ML.u, { want, all, tries } = v; need(Number.isInteger(want) && Number.isInteger(all) && Number.isInteger(tries) && all > 0 && want >= 0 && want <= all && tries >= 0, 'Use whole numbers, with the wanted outcomes not more than all outcomes.');
    return { say: ['Chance: ' + frac(want, all) + ', which is ' + f(want / all, 3) + ' or ' + f(want / all * 100, 1) + '%.', 'In ' + f(tries) + ' tries you would expect about ' + f(tries * want / all, 1) + ', but real results vary.'] };
  },
  steps: ['A probability is from 0, impossible, to 1, certain.', 'It can be written as a fraction, a decimal or a percentage.', 'With equally likely outcomes, divide the wanted outcomes by all outcomes.', 'A tree diagram or a table lists the possible outcomes of two events.', 'A weather forecast of 30% rain is a chance, not a promise.', 'A test can give a wrong result, so no test is perfect.'],
  cp: [['An event that cannot happen has probability', ['0', '1', '0.5', '100']], ['A fair coin showed heads 5 times. The chance of heads next is', ['one half', 'less than one half', 'more than one half', 'zero']]],
  qs: [
    'litexpress|L10 L11 L12|Write a chance of 1 in 4 as a percentage.|25%|1 ÷ 4 × 100',
    'litexpress|L10 L11 L12|What is the chance of an even number on a fair six-sided die? Give a fraction.|1/2|3 even numbers out of 6',
    'litexpress|L10 L11 L12|A forecast gives a 70% chance of rain. What is the chance of no rain, as a percentage?|30%|100 − 70',
    'litpredict|L10 L11 L12|A fair coin is tossed 80 times. How many heads do you expect?|40|Half of 80',
    'litpredict|L10 L11 L12|A die is rolled 120 times. About how many sixes do you expect?|20|120 ÷ 6',
    'litpredict|L10 L11 L12|3 of 60 bulbs are faulty. In 500 bulbs, about how many faulty ones do you expect?|25|3 ÷ 60 = 0.05;0.05 × 500',
    'litoutcomes|L10 L11 L12|Two coins are tossed. How many different outcomes are there?|4|HH, HT, TH, TT',
    'litoutcomes|L10 L11 L12|A meal has 3 starters and 4 mains. How many different pairs can you choose?|12|3 × 4',
    'litoutcomes|L10 L11 L12|Two coins are tossed. What is the chance of two heads? Give a fraction.|1/4|1 of 4 outcomes',
    'litevaluate|L12|A test is right 95% of the time. About how many of 200 results are wrong?|10|5% of 200',
    'litevaluate|L12|A game costs R5. You win R20 with chance 1/10. On average, what do you lose per game?|R3|Average win is R2;5 − 2',
    'litevaluate|L12|A lottery ticket has 1 chance in 1 000 000. Does buying many tickets each week make winning likely? Answer yes or no.|no|The chance stays very small'] });
