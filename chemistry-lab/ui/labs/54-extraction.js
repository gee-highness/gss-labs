CL.lab({ id: 'extraction', area: 'metal', title: WORDS['chemistry.1693'],
  about: WORDS['chemistry.1694'],
  safety: WORDS['chemistry.1695'],
  leaves: WORDS['chemistry.1696'],
  in: [['m', 'Metal', ['iron', 'aluminium', 'gold']], ['ore', WORDS['chemistry.1697'], 1000, 0, 1000000, 100], ['g', WORDS['chemistry.1698'], 5, 0, 100, 0.5], ['rock', WORDS['chemistry.1699'], 1000, 0, 10000000, 100]],
  only: { ore: ['iron', 'aluminium'], g: ['gold'], rock: ['gold'] },
  run: v => { const { f } = CL.u, harm = WORDS['chemistry.1700'];
    if (v.m === 'gold') return { say: [WORDS['chemistry.1701'], f(v.rock) + WORDS['chemistry.1702'] + f(v.g) + ' g/t holds ' + f(+(v.rock * v.g / 1000).toFixed(3)) + WORDS['chemistry.1703'], WORDS['chemistry.1704'], harm] };
    if (v.m === 'iron') return { say: [WORDS['chemistry.1705'], CL.chem.balance(WORDS['chemistry.1706']).text, f(v.ore) + WORDS['chemistry.1707'] + f(+(v.ore * 112 / 160).toFixed(2)) + WORDS['chemistry.1708'], WORDS['chemistry.1709'], harm] };
    return { say: [WORDS['chemistry.1710'], CL.chem.balance(WORDS['chemistry.1711']).text, f(v.ore) + WORDS['chemistry.1712'] + f(+(v.ore * 54 / 102).toFixed(2)) + WORDS['chemistry.1713'], WORDS['chemistry.1714'], harm] };
  },
  steps: [WORDS['chemistry.1715'], WORDS['chemistry.1716'], WORDS['chemistry.1717'], WORDS['chemistry.1718'], WORDS['chemistry.1719'], WORDS['chemistry.1720']],
  cp: [[WORDS['chemistry.1721'], ['electrolysis', WORDS['chemistry.1722'], 'panning', 'filtering']], [WORDS['chemistry.1723'], ['reduced', 'oxidised', 'dissolved', WORDS['chemistry.1724']]]],
  qs: [WORDS['chemistry.1725'],
    WORDS['chemistry.1726'],
    WORDS['chemistry.1727'],
    WORDS['chemistry.1728'],
    WORDS['chemistry.1729'],
    WORDS['chemistry.1730'],
    WORDS['chemistry.1731']] });
