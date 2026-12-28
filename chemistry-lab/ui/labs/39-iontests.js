CL.lab({ id: 'iontests', area: 'acid', title: WORDS['chemistry.1122'],
  about: WORDS['chemistry.1123'],
  safety: WORDS['chemistry.1124'], haz: [WORDS['chemistry.954'], WORDS['chemistry.119'], WORDS['chemistry.1125'], WORDS['chemistry.1095'], WORDS['chemistry.1126'], WORDS['chemistry.884'], 'chlorine'],
  leaves: WORDS['chemistry.1127'],
  in: [['x', 'Unknown', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']], ['test', 'Test', ['flame test', 'add aqueous sodium hydroxide', 'add aqueous ammonia', 'add dilute acid', 'add nitric acid, then silver nitrate', 'add nitric acid, then barium nitrate', 'show me the answer']]],
  run: v => { const CAT = { 'Cu²⁺': ['blue-green', WORDS['chemistry.1128'], WORDS['chemistry.1129']], 'Fe²⁺': [WORDS['chemistry.1130'], WORDS['chemistry.1131'], WORDS['chemistry.1131']], 'Fe³⁺': [WORDS['chemistry.1130'], WORDS['chemistry.1132'], WORDS['chemistry.1132']], 'Zn²⁺': [WORDS['chemistry.1130'], WORDS['chemistry.1133'], WORDS['chemistry.1133']], 'Al³⁺': [WORDS['chemistry.1130'], WORDS['chemistry.1133'], WORDS['chemistry.1134']], 'Ca²⁺': ['orange-red', WORDS['chemistry.1134'], WORDS['chemistry.1135']], 'Na⁺': ['yellow', WORDS['chemistry.1136'], WORDS['chemistry.1136']], 'K⁺': ['lilac', WORDS['chemistry.1136'], WORDS['chemistry.1136']] };
    const U = { A: ['Cu²⁺', 'sulfate'], B: ['Fe²⁺', 'chloride'], C: ['Fe³⁺', 'bromide'], D: ['Zn²⁺', 'sulfate'], E: ['Al³⁺', 'chloride'], F: ['Ca²⁺', 'iodide'], G: ['Na⁺', 'carbonate'], H: ['K⁺', 'chloride'] }[v.x], [cat, an] = U;
    const res = v.test === 'flame test' ? CAT[cat][0] : v.test === 'add aqueous sodium hydroxide' ? CAT[cat][1] : v.test === 'add aqueous ammonia' ? CAT[cat][2] : v.test === 'add dilute acid' ? (an === 'carbonate' ? WORDS['chemistry.1137'] : WORDS['chemistry.1138']) : v.test === 'add nitric acid, then silver nitrate' ? ({ chloride: WORDS['chemistry.1139'], bromide: WORDS['chemistry.1140'], iodide: WORDS['chemistry.1141'], sulfate: WORDS['chemistry.1142'], carbonate: WORDS['chemistry.1143'] })[an] : v.test === 'add nitric acid, then barium nitrate' ? (an === 'sulfate' ? WORDS['chemistry.1139'] : an === 'carbonate' ? WORDS['chemistry.1143'] : WORDS['chemistry.1136']) : WORDS['chemistry.1144'] + cat + ' and ' + an + ' ions';
    return { say: [(v.test === 'show me the answer' ? 'Unknown ' + v.x + ': ' : WORDS['chemistry.1145'] + v.x + ': ') + res + '.'], table: { head: ['Gas', WORDS['chemistry.1146']], rows: [['hydrogen', WORDS['chemistry.1147']], ['oxygen', WORDS['chemistry.1148']], [WORDS['chemistry.838'], WORDS['chemistry.1149']], ['ammonia', WORDS['chemistry.1150']], ['chlorine', WORDS['chemistry.1151']], [WORDS['chemistry.884'], WORDS['chemistry.1152']]] } };
  },
  steps: [WORDS['chemistry.1153'], WORDS['chemistry.1154'], WORDS['chemistry.1155'], WORDS['chemistry.1156'], WORDS['chemistry.1157'], WORDS['chemistry.1158']],
  cp: [[WORDS['chemistry.1159'], ['iron(III)', 'iron(II)', 'copper(II)', 'zinc']], [WORDS['chemistry.1160'], [WORDS['chemistry.838'], 'oxygen', 'hydrogen', 'chlorine']]],
  qs: [WORDS['chemistry.1161'],
    WORDS['chemistry.1162'],
    WORDS['chemistry.1163'],
    WORDS['chemistry.1164'],
    WORDS['chemistry.1165'],
    WORDS['chemistry.1166'],
    WORDS['chemistry.1167']] });
