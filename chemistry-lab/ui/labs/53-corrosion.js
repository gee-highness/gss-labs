CL.lab({ id: 'corrosion', area: 'metal', title: WORDS['chemistry.1657'],
  about: WORDS['chemistry.1658'],
  safety: WORDS['chemistry.1659'],
  leaves: WORDS['chemistry.1660'],
  in: [['tube', 'Tube', [WORDS['chemistry.1661'], 'boiled water sealed with oil', 'dry air', WORDS['chemistry.1662'], WORDS['chemistry.1661']]], ['coat', WORDS['chemistry.1663'], ['none', 'paint', 'oil', WORDS['chemistry.1664'], WORDS['chemistry.1665'], WORDS['chemistry.1666']]]],
  run: v => { const water = v.tube !== 'dry air', air = v.tube !== 'boiled water sealed with oil', coat = v.coat;
    const safe = ['paint', 'oil', WORDS['chemistry.1664'], WORDS['chemistry.1665']].includes(coat), rust = water && air && !safe;
    const why = !water ? WORDS['chemistry.1667'] : !air ? WORDS['chemistry.1668'] : coat === 'paint' || coat === 'oil' ? WORDS['chemistry.1669'] : coat.startsWith('zinc') ? WORDS['chemistry.1670'] : coat.startsWith('tin') ? WORDS['chemistry.1671'] : WORDS['chemistry.1672'];
    return { say: [WORDS['chemistry.1673'] + (rust ? 'rusts' + (v.tube.startsWith('salt') ? WORDS['chemistry.1674'] : '') : WORDS['chemistry.1675']) + '.', why, rust ? CL.chem.balance(WORDS['chemistry.638']).text + '. That is 6 oxygen atoms on each side. Real rust also holds water.' : WORDS['chemistry.1676']] };
  },
  steps: [WORDS['chemistry.1677'], WORDS['chemistry.1678'], WORDS['chemistry.1679'], WORDS['chemistry.1680'], WORDS['chemistry.1681']],
  cp: [[WORDS['chemistry.1682'], [WORDS['chemistry.1683'], WORDS['chemistry.1084'], WORDS['chemistry.1684'], 'nitrogen']], [WORDS['chemistry.1685'], ['galvanising', 'distilling', WORDS['chemistry.1686'], 'filtering']]],
  qs: [WORDS['chemistry.1687'],
    WORDS['chemistry.1688'],
    WORDS['chemistry.1689'],
    WORDS['chemistry.1690'],
    WORDS['chemistry.1691'],
    WORDS['chemistry.1692']] });
