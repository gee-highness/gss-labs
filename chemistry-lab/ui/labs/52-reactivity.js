CL.lab({ id: 'reactivity', area: 'metal', title: WORDS['chemistry.1612'],
  about: WORDS['chemistry.1613'],
  safety: WORDS['chemistry.1614'], haz: ['potassium', 'sodium', WORDS['chemistry.804'], WORDS['chemistry.1020'], 'hydrogen'],
  leaves: WORDS['chemistry.1615'],
  in: [['m', 'Metal', ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'zinc', 'iron', 'copper', 'silver', 'gold']], ['into', WORDS['chemistry.1616'], ['cold water', 'dilute acid', WORDS['chemistry.1617'], WORDS['chemistry.1618'], WORDS['chemistry.1619'], WORDS['chemistry.1620'], WORDS['chemistry.1621'], WORDS['chemistry.1622']]]],
  run: v => { const S = ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'zinc', 'iron', 'hydrogen', 'copper', 'silver', 'gold'], i = S.indexOf(v.m); let say;
    if (v.into === 'cold water') say = i <= 2 ? [WORDS['chemistry.1623'], [WORDS['chemistry.1624'], WORDS['chemistry.1625'], WORDS['chemistry.1626']][i]] : i === 3 ? [WORDS['chemistry.1627']] : i <= 6 ? [WORDS['chemistry.1628']] : [WORDS['chemistry.1629']];
    else if (v.into === 'dilute acid') say = i <= 1 ? [WORDS['chemistry.1630']] : i < 7 ? [WORDS['chemistry.1631']] : [WORDS['chemistry.1632']];
    else { const other = v.into.startsWith('silver') ? 'silver' : v.into.split(/[ (]/)[0], j = S.indexOf(other);
      if (i <= 2) say = [WORDS['chemistry.1633']];
      else say = i < j ? [v.m + WORDS['chemistry.1634'] + other + WORDS['chemistry.1635'] + other + WORDS['chemistry.1636']] : [v.m + WORDS['chemistry.1637'] + other + WORDS['chemistry.1638']]; }
    return { say, table: { head: [WORDS['chemistry.1639']], rows: S.map(m => [m === v.m ? '▶ ' + m : m]) } };
  },
  steps: [WORDS['chemistry.1640'], WORDS['chemistry.1641'], WORDS['chemistry.1642'], WORDS['chemistry.1643'], WORDS['chemistry.1644']],
  cp: [[WORDS['chemistry.1645'], ['copper', 'zinc', 'magnesium', 'iron']], [WORDS['chemistry.1646'], [WORDS['chemistry.1647'], WORDS['chemistry.1648'], WORDS['chemistry.1649'], WORDS['chemistry.1650']]]],
  qs: [WORDS['chemistry.1651'],
    WORDS['chemistry.1652'],
    WORDS['chemistry.1653'],
    WORDS['chemistry.1654'],
    WORDS['chemistry.1655'],
    WORDS['chemistry.1656']] });
