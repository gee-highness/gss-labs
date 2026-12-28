CL.lab({ id: 'carbonates', area: 'acid', title: WORDS['chemistry.1168'],
  about: WORDS['chemistry.1169'],
  safety: WORDS['chemistry.1170'], haz: [WORDS['chemistry.1063'], WORDS['chemistry.1171']],
  leaves: WORDS['chemistry.1172'],
  in: [['m', WORDS['chemistry.1173'], 50, 0, 100000000, 10], ['step', 'Step', ['heat it', 'then add water', WORDS['chemistry.1174']]]],
  run: v => { const { f } = CL.u, cao = +(v.m * 56 / 100).toFixed(3);
    if (v.step === 'heat it') return { say: [CL.chem.balance(WORDS['chemistry.1175']).text, f(v.m) + ' g gives ' + f(cao) + WORDS['chemistry.1176'] + f(+(v.m - cao).toFixed(3)) + WORDS['chemistry.1177'], WORDS['chemistry.1178']] };
    if (v.step === 'then add water') return { say: [CL.chem.balance(WORDS['chemistry.1179']).text, 'The ' + f(cao) + WORDS['chemistry.1180'] + f(+(cao * 74 / 56).toFixed(3)) + WORDS['chemistry.1181'], WORDS['chemistry.1182']] };
    return { say: [CL.chem.balance(WORDS['chemistry.1183']).text, WORDS['chemistry.1184']] };
  },
  steps: [WORDS['chemistry.1185'], WORDS['chemistry.1186'], WORDS['chemistry.1187'], WORDS['chemistry.1188'], WORDS['chemistry.1189']],
  cp: [[WORDS['chemistry.1190'], [WORDS['chemistry.838'], 'oxygen', 'hydrogen', 'water']], [WORDS['chemistry.1191'], [WORDS['chemistry.1171'], WORDS['chemistry.1063'], WORDS['chemistry.1192'], WORDS['chemistry.1193']]]],
  qs: [WORDS['chemistry.1194'],
    WORDS['chemistry.1195'],
    WORDS['chemistry.1196'],
    WORDS['chemistry.1197'],
    WORDS['chemistry.1198'],
    WORDS['chemistry.1199']] });
