CL.lab({ id: 'homesafety', area: 'acid', title: 'Chemicals at home: staying safe',
  about: 'Choose what is happening at home. See the safe thing to do.',
  safety: 'Never mix bleach with any other cleaner. In an emergency, get out into fresh air and phone for help.',
  leaves: 'first aid and doses; every product has its own label',
  in: [['what', 'What is happening', ['cleaning with bleach', 'a gas or charcoal heater is on', 'a child can reach a cleaner', 'someone swallowed a cleaner']]],
  run: v => ({ say: {
    'cleaning with bleach': ['Use bleach on its own, with a window open. Mixed with acid or ammonia it gives off a harmful gas.'],
    'a gas or charcoal heater is on': ['Burning can make carbon monoxide, which has no smell. Never burn charcoal indoors. Keep air moving.'],
    'a child can reach a cleaner': ['Lock it up high, in the bottle it came in. Never pour a cleaner into a drink bottle.'],
    'someone swallowed a cleaner': ['Phone a poison centre or emergency service now. Keep the bottle. Do not make the person vomit unless they tell you to.'] }[v.what] }),
  steps: ['Read the label before you use a product.', 'Never mix cleaners. Bleach with ammonia or acid gives off harmful gas.', 'Keep cleaners in their own bottles, out of reach of children.', 'Carbon monoxide has no colour or smell. It can kill.', 'If someone is poisoned, phone for help at once.'],
  cp: [['Bleach should be used', ['on its own', 'with ammonia', 'with vinegar', 'with any cleaner']], ['Carbon monoxide smells of', ['nothing', 'eggs', 'smoke', 'bleach']]],
  qs: [
    'chemsafe.mix|U|Name a harmful thing to do with bleach: mix it with ammonia, or rinse it with water?|mix it with ammonia|Bleach and ammonia give off harmful gas',
    'chemsafe.co|U|Which gas from a charcoal fire indoors can kill without any smell?|carbon monoxide|It forms when burning lacks air',
    'chemsafe.store|U|Is it safe to keep a cleaner in a cool drink bottle? Answer yes or no.|no|Someone may drink it',
    'chemsafe.poison|U|Someone has swallowed a cleaner. Should you phone for help or wait and see?|phone for help|Harm may not show at once'] });
