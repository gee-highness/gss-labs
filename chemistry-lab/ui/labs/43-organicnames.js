CL.lab({ id: 'organicnames', area: 'carbon', title: WORDS['chemistry.1294'],
  about: WORDS['chemistry.1295'],
  leaves: WORDS['chemistry.1296'],
  in: [['mode', WORDS['chemistry.1297'], ['a molecule', 'a name']], ['kind', 'Family', ['alkane', 'alkene', 'alkyne', 'alcohol', 'aldehyde', 'ketone', 'carboxylic acid', 'haloalkane', 'ester']], ['n', WORDS['chemistry.1298'], 6, 1, 8, 1], ['pos', WORDS['chemistry.1299'], 1, 1, 8, 1], ['br', WORDS['chemistry.1300'], 0, 0, 7, 1], ['name', 'Name', '2-methylbutane']],
  only: { kind: ['a molecule'], n: ['a molecule'], pos: ['a molecule'], br: ['a molecule'], name: ['a name'] },
  run: v => { const c = CL.chem, spec = v.mode === 'a name' ? c.fromName(v.name) : { kind: v.kind, n: Math.round(v.n), pos: Math.round(v.pos), branches: v.br ? [[Math.round(v.br), 1]] : [] }, r = c.organic(spec);
    const FG = { alkane: WORDS['chemistry.1301'], alkene: WORDS['chemistry.1302'], alkyne: WORDS['chemistry.1303'], alcohol: WORDS['chemistry.1304'], aldehyde: WORDS['chemistry.1305'], ketone: WORDS['chemistry.1306'], 'carboxylic acid': WORDS['chemistry.1307'], haloalkane: WORDS['chemistry.1308'], ester: WORDS['chemistry.1309'] };
    return { say: ['Name: ' + r.name + '.', WORDS['chemistry.1310'] + r.condensed + '.', WORDS['chemistry.1311'] + r.formula + '. Atoms of hydrogen: ' + (+((r.raw.match(/H(\d*)/) || [])[1] || 1)) + '.', WORDS['chemistry.1312'] + FG[spec.kind] + '. ' + (['alkene', 'alkyne'].includes(spec.kind) ? 'Unsaturated.' : WORDS['chemistry.1313'])] };
  },
  steps: [WORDS['chemistry.1314'], WORDS['chemistry.1315'], WORDS['chemistry.1316'], WORDS['chemistry.1317'], WORDS['chemistry.1318'], WORDS['chemistry.1319']],
  cp: [[WORDS['chemistry.1320'], ['propane', 'ethane', 'propene', 'butane']], [WORDS['chemistry.1321'], [WORDS['chemistry.1322'], 'structure', 'name', WORDS['chemistry.1323']]]],
  qs: [WORDS['chemistry.1324'],
    WORDS['chemistry.1325'],
    WORDS['chemistry.1326'],
    WORDS['chemistry.1327'],
    WORDS['chemistry.1328'],
    WORDS['chemistry.1329'],
    WORDS['chemistry.1330']] });
