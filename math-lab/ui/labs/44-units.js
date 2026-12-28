ML.lab({ id: 'units', area: 'meas', title: WORDS['math.1173'],
  about: WORDS['math.1174'],
  in: [['v', 'Value', 2.5, -1000000, 1000000, 'any'], ['q', 'Quantity', ['length', 'mass', 'capacity', 'area', 'volume', 'temperature']]],
  run: v => { const { f, need } = ML.u, x = v.v;
    if (v.q === 'temperature') { need(x >= -273.15, WORDS['math.1175']); return { say: [f(x) + WORDS['math.1176'] + f(Math.abs(x), 2) + ' degrees ' + (x >= 0 ? 'above 0.' : 'below 0.'), x >= 100 ? WORDS['math.1177'] : x <= 0 ? WORDS['math.1178'] : WORDS['math.1179']] }; }
    need(x >= 0, WORDS['math.1180']);
    const U = { length: [['mm', 1], ['cm', 10], ['m', 1000], ['km', 1e6]], mass: [['g', 1], ['kg', 1000], ['t', 1e6]], capacity: [['ml', 1], ['l', 1000], ['kl', 1e6]], area: [['mm²', 1], ['cm²', 100], ['m²', 1e6], ['km²', 1e12]], volume: [['mm³', 1], [WORDS['math.1181'], 1000], ['m³ (= kl)', 1e9]] }[v.q];
    return { say: [WORDS['math.1182']], table: { head: [WORDS['math.1183'], ...U.map(u => 'in ' + u[0])], rows: U.map(([n, s]) => [f(x) + ' ' + n, ...U.map(u => f(x * s / u[1]))]) } };
  },
  steps: [WORDS['math.1184'], WORDS['math.1185'], WORDS['math.1186'], WORDS['math.1187'], WORDS['math.1188']],
  cp: [[WORDS['math.1189'], ['3 000', '300', '30', '30 000']], ['1 m² equals', ['10 000 cm²', '100 cm²', '1 000 cm²', '1 000 000 cm²']]],
  qs: [WORDS['math.1190'],
    WORDS['math.1191'],
    WORDS['math.1192'],
    WORDS['math.1193'],
    WORDS['math.1194'],
    WORDS['math.1195'],
    WORDS['math.1196'],
    WORDS['math.1197'],
    WORDS['math.1198'],
    WORDS['math.1199'],
    WORDS['math.1200'],
    WORDS['math.1201'],
    WORDS['math.1202'],
    WORDS['math.1203'],
    WORDS['math.1204'],
    WORDS['math.1205'],
    WORDS['math.1206']] });
