CL.lab({ id: 'fuelcell', area: 'metal', title: WORDS['chemistry.1263'],
  about: WORDS['chemistry.1264'],
  safety: WORDS['chemistry.1265'], haz: ['hydrogen', 'oxygen'],
  leaves: WORDS['chemistry.1266'],
  in: [['do', WORDS['chemistry.207'], [WORDS['chemistry.1267'], 'compare with petrol', 'solar cell']], ['n', WORDS['chemistry.734'], 2, 0, 1000, 1]],
  only: { n: [WORDS['chemistry.1267']] },
  run: v => { const { f } = CL.u;
    if (v.do === 'compare with petrol') return { say: [WORDS['chemistry.1268'], WORDS['chemistry.1269'], WORDS['chemistry.1270']] };
    if (v.do === 'solar cell') return { say: [WORDS['chemistry.1271'], WORDS['chemistry.1272']] };
    return { say: [CL.chem.balance('H2 + O2 -> H2O').text, f(v.n) + WORDS['chemistry.1273'] + f(v.n / 2) + WORDS['chemistry.1274'] + f(v.n) + WORDS['chemistry.1275'] + f(v.n * 18) + WORDS['chemistry.1276'] + f(v.n * 2) + ' + ' + f(v.n * 16) + ' = ' + f(v.n * 18) + ' g.'] };
  },
  steps: [WORDS['chemistry.1277'], WORDS['chemistry.1278'], WORDS['chemistry.1279'], WORDS['chemistry.1280'], WORDS['chemistry.1281']],
  cp: [[WORDS['chemistry.1282'], ['water', WORDS['chemistry.838'], WORDS['chemistry.1062'], 'petrol']], [WORDS['chemistry.1283'], [WORDS['chemistry.1284'], WORDS['chemistry.1285'], WORDS['chemistry.1286'], WORDS['chemistry.1287']]]],
  qs: [WORDS['chemistry.1288'],
    WORDS['chemistry.1289'],
    WORDS['chemistry.1290'],
    WORDS['chemistry.1291'],
    WORDS['chemistry.1292'],
    WORDS['chemistry.1293']] });
