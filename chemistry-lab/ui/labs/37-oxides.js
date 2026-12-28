CL.lab({ id: 'oxides', area: 'acid', title: 'Oxides',
  about: WORDS['chemistry.1060'],
  safety: WORDS['chemistry.1061'], haz: ['magnesium', WORDS['chemistry.884'], WORDS['chemistry.1062'], WORDS['chemistry.1063']],
  leaves: WORDS['chemistry.1064'],
  in: [['x', 'Burn', ['magnesium', 'calcium', 'sodium', 'aluminium', 'zinc', 'carbon (plenty of air)', 'carbon (little air)', 'sulfur']]],
  run: v => { const R = { magnesium: [WORDS['chemistry.642'], 'basic'], calcium: [WORDS['chemistry.1065'], 'basic'], sodium: [WORDS['chemistry.1066'], 'basic'], aluminium: [WORDS['chemistry.1067'], 'amphoteric'], zinc: [WORDS['chemistry.1068'], 'amphoteric'], 'carbon (plenty of air)': ['C + O2 -> CO2', 'acidic'], 'carbon (little air)': ['C + O2 -> CO', 'neutral'], sulfur: ['S + O2 -> SO2', 'acidic'] }[v.x], r = CL.chem.balance(R[0]);
    const what = { basic: WORDS['chemistry.1069'], acidic: WORDS['chemistry.1070'], amphoteric: WORDS['chemistry.1071'], neutral: WORDS['chemistry.1072'] }[R[1]];
    return { say: [r.text, what, v.x === 'magnesium' ? WORDS['chemistry.1073'] : WORDS['chemistry.1074']] };
  },
  steps: [WORDS['chemistry.1075'], WORDS['chemistry.1076'], WORDS['chemistry.1077'], WORDS['chemistry.1078'], WORDS['chemistry.1079']],
  cp: [[WORDS['chemistry.1080'], [WORDS['chemistry.1081'], WORDS['chemistry.884'], WORDS['chemistry.838'], WORDS['chemistry.1062']]], [WORDS['chemistry.1082'], [WORDS['chemistry.1083'], 'neither', WORDS['chemistry.1084'], WORDS['chemistry.1085']]]],
  qs: [WORDS['chemistry.1086'],
    WORDS['chemistry.1087'],
    WORDS['chemistry.1088'],
    WORDS['chemistry.1089'],
    WORDS['chemistry.1090'],
    WORDS['chemistry.1091']] });
