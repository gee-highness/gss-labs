CL.lab({ id: 'electrolysis', area: 'metal', title: 'Electrolysis',
  about: WORDS['chemistry.1200'],
  safety: WORDS['chemistry.1201'], haz: ['chlorine', 'hydrogen', WORDS['chemistry.954'], WORDS['chemistry.1020']],
  leaves: WORDS['chemistry.1202'],
  in: [['e', WORDS['chemistry.1203'], ['molten lead bromide, carbon', 'molten sodium chloride, carbon', 'brine (strong salt water), carbon', 'copper sulfate, carbon', 'copper sulfate, copper', 'dilute sulfuric acid, carbon']], ['I', WORDS['chemistry.1204'], 2, 0, 100, 0.5], ['t', WORDS['chemistry.860'], 96500, 0, 1000000, 100]],
  run: v => { const { f } = CL.u, n = v.I * v.t / 96500;
    const [anode, cathode, product, per, M, extra] = { 'molten lead bromide, carbon': [WORDS['chemistry.1205'], 'lead', 'lead', 2, 207, WORDS['chemistry.1206']], 'molten sodium chloride, carbon': ['chlorine', 'sodium', 'sodium', 1, 23, WORDS['chemistry.1207']], 'brine (strong salt water), carbon': ['chlorine', 'hydrogen', WORDS['chemistry.1208'], 2, 2, WORDS['chemistry.1209']], 'copper sulfate, carbon': ['oxygen', 'copper', 'copper', 2, 64, WORDS['chemistry.1210']], 'copper sulfate, copper': [WORDS['chemistry.1211'], 'copper', 'copper', 2, 64, WORDS['chemistry.1212']], 'dilute sulfuric acid, carbon': ['oxygen', 'hydrogen', WORDS['chemistry.1208'], 2, 2, WORDS['chemistry.1213']] }[v.e];
    return { say: [WORDS['chemistry.1214'] + anode + '. Cathode (−, reduction): ' + cathode + '.', WORDS['chemistry.1215'] + f(v.I * v.t) + WORDS['chemistry.1216'] + f(+n.toFixed(4)) + WORDS['chemistry.1217'], WORDS['chemistry.1218'] + product + ' = ' + f(+(n / per * M).toFixed(3)) + ' g.', extra] };
  },
  steps: [WORDS['chemistry.1219'], WORDS['chemistry.1220'], WORDS['chemistry.1221'], WORDS['chemistry.1222'], WORDS['chemistry.1223'], WORDS['chemistry.1224']],
  cp: [[WORDS['chemistry.1225'], ['cathode', 'anode', 'battery', WORDS['chemistry.1226']]], [WORDS['chemistry.1227'], ['cathode', 'anode', 'electrolyte', WORDS['chemistry.1226']]]],
  qs: [WORDS['chemistry.1228'],
    WORDS['chemistry.1229'],
    WORDS['chemistry.1230'],
    WORDS['chemistry.1231'],
    WORDS['chemistry.1232'],
    WORDS['chemistry.1233'],
    WORDS['chemistry.1234']] });
