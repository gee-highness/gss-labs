// Everyday missions for adults.
(() => {
  EVERYDAY.add({ id: 'cleaners', title: 'Cleaners that must not mix', goal: 'Which of these must never be mixed?', safe: 'Never mix bleach with acids or ammonia cleaners. If you breathe fumes, get to fresh air and get medical help.', fact: 'Bleach mixed with ammonia or an acid gives off toxic gas.',
    sort: { groups: ['Never mix', 'Fine together'], key: { 'bleach + ammonia cleaner': 'Never mix', 'bleach + toilet descaler (acid)': 'Never mix', 'water + dish soap': 'Fine together', 'bleach + cold water': 'Fine together' } },
    won: 'Right. Use one product at a time, rinse between them, and read the label.' });
  EVERYDAY.add({ id: 'label', title: 'Symbols on a label', goal: 'Which bottle must stay away from the stove?', start: { b: '' }, fact: 'A flame symbol on a label means the product can catch fire easily.',
    draw: (s, k) => [k.plate('Three bottles with symbols', 110, ...[0, 1, 2].flatMap(i => [k.svg('rect', { x: 40 + i * 90, y: 20, width: 46, height: 70, class: s.b === 'ABC'[i] ? 'c2' : 'c7' }), k.word(63 + i * 90, 106, 'ABC'[i])]), k.svg('path', { d: 'M63 80c-16 0-19-17-9-27c0 8 4 9 7 7c-5-13 3-20 8-26c-2 13 14 18 14 30c0 11-8 16-20 16z', class: 'c5' }), k.word(153, 58, 'new'), k.word(243, 58, 'plain')), k.pick('Bottle', 'b', ['A', 'B', 'C']), k.say(s.b === 'A' ? 'A flame: it can catch fire.' : s.b ? 'Look for the flame.' : 'Read the whole label before you use anything.')],
    done: s => s.b === 'A', solve: { b: 'A' }, won: 'The flame. Keep it away from fire and heat, and keep the label on the bottle.' });
  const rise = s => s.yeast !== 'with yeast' || s.water === 'boiling' ? 1 : s.water === 'warm' ? 3 : 1.6;
  EVERYDAY.add({ id: 'bread', title: 'Why bread rises', goal: 'Make the dough rise well in an hour.', start: { yeast: 'no yeast', water: 'cold' }, fact: 'Yeast gives off carbon dioxide, which makes bubbles in dough.',
    draw: (s, k) => [k.plate('Dough in a bowl', 100, k.svg('ellipse', { cx: 150, cy: 80 - rise(s) * 12, rx: 70, ry: rise(s) * 12, class: 'c6' }), k.svg('path', { d: 'M70 60q10 36 80 36t80-36', class: 'line' })), k.pick('Yeast', 'yeast', ['no yeast', 'with yeast']), k.pick('Water', 'water', ['cold', 'warm', 'boiling']), k.say(rise(s) === 3 ? 'It doubles and more.' : rise(s) > 1 ? 'It rises slowly.' : 'It does not rise.')],
    done: s => rise(s) === 3, solve: { yeast: 'with yeast', water: 'warm' }, won: 'Warm yeast makes carbon dioxide, and the gas puffs up the dough. Boiling water kills yeast.' });
  const foam = s => s.spoons * (s.water === 'soft' ? 3 : 1);
  EVERYDAY.add({ id: 'hardwater', title: 'Hard water and soap', goal: 'Get a good lather using as little soap as you can.', start: { water: 'hard', spoons: 1 }, fact: 'In hard water soap forms scum and lathers less than in soft water.',
    draw: (s, k) => [k.bars('Lather made', [['lather', foam(s), foam(s) >= 3 ? 'c2' : 'c7', foam(s) >= 3 ? 'good' : 'weak']], 12), k.pick('Water', 'water', ['hard', 'soft']), k.slide('spoons of soap', 'spoons', 1, 4, 1), k.say(s.water === 'hard' ? 'Some soap turns into scum.' : 'The soap is free to lather.')],
    done: s => s.water === 'soft' && s.spoons === 1, solve: { water: 'soft', spoons: 1 }, won: 'Soft water needs less soap. A crust in the kettle is a sign of hard water.' });
})();
