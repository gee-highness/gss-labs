CL.lab({ id: 'homesafety', area: 'acid', title: WORDS['chemistry.1732'],
  about: WORDS['chemistry.1733'],
  safety: WORDS['chemistry.1734'],
  leaves: WORDS['chemistry.1735'],
  in: [['what', WORDS['chemistry.1736'], ['cleaning with bleach', 'a gas or charcoal heater is on', 'a child can reach a cleaner', 'someone swallowed a cleaner']]],
  run: v => ({ say: {
    'cleaning with bleach': [WORDS['chemistry.1737']],
    'a gas or charcoal heater is on': [WORDS['chemistry.1738']],
    'a child can reach a cleaner': [WORDS['chemistry.1739']],
    'someone swallowed a cleaner': [WORDS['chemistry.1740']] }[v.what] }),
  steps: [WORDS['chemistry.1741'], WORDS['chemistry.1742'], WORDS['chemistry.1743'], WORDS['chemistry.1744'], WORDS['chemistry.1745']],
  cp: [[WORDS['chemistry.1746'], [WORDS['chemistry.1747'], WORDS['chemistry.1748'], WORDS['chemistry.1749'], WORDS['chemistry.1750']]], [WORDS['chemistry.1751'], ['nothing', 'eggs', 'smoke', 'bleach']]],
  qs: [
    WORDS['chemistry.1752'],
    WORDS['chemistry.1753'],
    WORDS['chemistry.1754'],
    WORDS['chemistry.1755']] });
