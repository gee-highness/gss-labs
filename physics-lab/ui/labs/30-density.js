PL.lab({ id: 'density', area: 'mech', title: WORDS['physics.1083'],
  about: WORDS['physics.1084'],
  leaves: WORDS['physics.1085'],
  in: [['m', WORDS['physics.1086'], 54, 0.1, 100000, 0.1], ['v1', WORDS['physics.1087'], 50, 0, 100000, 0.1], ['v2', WORDS['physics.1088'], 70, 0, 100000, 0.1], ['liq', WORDS['physics.1089'], ['water', 'sea water', 'cooking oil', 'mercury']]],
  run: v => { const { f, need } = PL.u, V = v.v2 - v.v1; need(V > 0, WORDS['physics.1090']); const d = v.m / V, L = { water: 1, 'sea water': 1.03, 'cooking oil': 0.92, mercury: 13.6 }[v.liq];
    return { say: ['Volume = ' + f(v.v2, 1) + ' − ' + f(v.v1, 1) + ' = ' + f(V, 2) + ' cm³.', WORDS['physics.1091'] + f(d, 2) + ' g/cm³ = ' + f(d * 1000, 0) + ' kg/m³.', d < L ? WORDS['physics.1092'] + v.liq + ' (' + L + WORDS['physics.1093'] + f(d / L * 100, 1) + WORDS['physics.1094'] : d > L ? WORDS['physics.1095'] + v.liq + ' (' + L + ' g/cm³).' : WORDS['physics.1096'] + v.liq + WORDS['physics.1097']] };
  },
  steps: [WORDS['physics.1098'], WORDS['physics.1099'], WORDS['physics.1100'], WORDS['physics.1101'], WORDS['physics.1102']],
  cp: [[WORDS['physics.1103'], [WORDS['physics.1104'], WORDS['physics.1105'], WORDS['physics.1106'], WORDS['physics.1107']]], [WORDS['physics.1108'], [WORDS['physics.1109'], WORDS['physics.1110'], WORDS['physics.1111'], WORDS['physics.1112']]]],
  qs: [WORDS['physics.1113'],
    WORDS['physics.1114'],
    WORDS['physics.1115'],
    WORDS['physics.1116'],
    WORDS['physics.1117'],
    WORDS['physics.1118']] });
