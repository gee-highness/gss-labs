CL.lab({ id: 'redox', area: 'react', title: WORDS['chemistry.1016'],
  about: WORDS['chemistry.1017'],
  safety: WORDS['chemistry.1018'], haz: [WORDS['chemistry.1019'], WORDS['chemistry.1020']],
  leaves: WORDS['chemistry.1021'],
  in: [['r', 'Reaction', ['zinc in copper sulfate', 'copper in silver nitrate', 'magnesium burning', 'iron(II) with manganate(VII)']]],
  run: v => { const R = { 'zinc in copper sulfate': [WORDS['chemistry.1022'], WORDS['chemistry.1023'], WORDS['chemistry.1024'], 'zinc', WORDS['chemistry.1025'], [['Zn', 0, 2], ['Cu', 2, 0]]], 'copper in silver nitrate': [WORDS['chemistry.1026'], WORDS['chemistry.1027'], WORDS['chemistry.1028'], 'copper', WORDS['chemistry.1029'], [['Cu', 0, 2], ['Ag', 1, 0]]], 'magnesium burning': [WORDS['chemistry.642'], WORDS['chemistry.1030'], 'O₂ + 4e⁻ → 2O²⁻', 'magnesium', 'oxygen', [['Mg', 0, 2], ['O', 0, -2]]], 'iron(II) with manganate(VII)': [WORDS['chemistry.1031'], WORDS['chemistry.1032'], WORDS['chemistry.1033'], WORDS['chemistry.1034'], WORDS['chemistry.1035'], [['Fe', 2, 3], ['Mn', 7, 2]]] }[v.r];
    const [eq, ox, red, a, b, nums] = R, s = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
    return { say: [CL.chem.balance(eq).text, WORDS['chemistry.1036'] + ox, WORDS['chemistry.1037'] + red, a[0].toUpperCase() + a.slice(1) + WORDS['chemistry.1038'] + b[0].toUpperCase() + b.slice(1) + WORDS['chemistry.1039'], WORDS['chemistry.1040']],
      table: { head: ['Element', WORDS['chemistry.1041'], 'after'], rows: nums.map(([e, x, y]) => [e, s(x), s(y)]) } };
  },
  steps: [WORDS['chemistry.1042'], WORDS['chemistry.1043'], WORDS['chemistry.1044'], WORDS['chemistry.1045'], WORDS['chemistry.1046'], WORDS['chemistry.1047']],
  cp: [[WORDS['chemistry.1048'], [WORDS['chemistry.1049'], WORDS['chemistry.1050'], WORDS['chemistry.1051'], WORDS['chemistry.1052']]], [WORDS['chemistry.1053'], ['reduced', 'oxidised', 'unchanged', 'a catalyst']]],
  qs: [WORDS['chemistry.1054'],
    WORDS['chemistry.1055'],
    WORDS['chemistry.1056'],
    WORDS['chemistry.1057'],
    WORDS['chemistry.1058'],
    WORDS['chemistry.1059']] });
