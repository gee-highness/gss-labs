CL.lab({ id: 'air', area: 'earth', title: WORDS['chemistry.1510'],
  about: WORDS['chemistry.1511'],
  safety: WORDS['chemistry.1512'], haz: [WORDS['chemistry.884'], WORDS['chemistry.1513'], WORDS['chemistry.1062']],
  leaves: WORDS['chemistry.1514'],
  in: [['do', WORDS['chemistry.207'], ['find the oxygen', 'greenhouse effect', 'acid rain', 'ozone layer']], ['start', WORDS['chemistry.1515'], 100, 1, 1000, 1], ['end', WORDS['chemistry.1516'], 79, 0, 1000, 1]],
  only: { start: ['find the oxygen'], end: ['find the oxygen'] },
  run: v => { const { f, need } = CL.u;
    if (v.do === 'find the oxygen') { need(v.end <= v.start, WORDS['chemistry.1517']); return { say: [WORDS['chemistry.1518'] + f(v.start) + ' − ' + f(v.end) + ') ÷ ' + f(v.start) + ' = ' + f(+((v.start - v.end) / v.start).toFixed(3)) + WORDS['chemistry.1519'] + f(+((v.start - v.end) / v.start * 100).toFixed(1)) + WORDS['chemistry.1520'], WORDS['chemistry.1521']], table: { head: [WORDS['chemistry.1522'], WORDS['chemistry.1523']], rows: [['nitrogen', 'about 78%'], ['oxygen', 'about 21%'], ['argon', 'about 0.9%'], [WORDS['chemistry.838'], 'about 0.04%']] } }; }
    return { say: { 'greenhouse effect': [WORDS['chemistry.1524'], WORDS['chemistry.1525'], WORDS['chemistry.1526']], 'acid rain': [WORDS['chemistry.1527'], WORDS['chemistry.1528']], 'ozone layer': [WORDS['chemistry.1529'], WORDS['chemistry.1530']] }[v.do] };
  },
  steps: [WORDS['chemistry.1531'], WORDS['chemistry.1532'], WORDS['chemistry.1533'], WORDS['chemistry.1534'], WORDS['chemistry.1535']],
  cp: [[WORDS['chemistry.1536'], ['nitrogen', 'oxygen', WORDS['chemistry.838'], 'argon']], [WORDS['chemistry.1537'], [WORDS['chemistry.1538'], 'oxygen', 'argon', WORDS['chemistry.1539']]]],
  qs: [WORDS['chemistry.1540'],
    WORDS['chemistry.1541'],
    WORDS['chemistry.1542'],
    WORDS['chemistry.1543'],
    WORDS['chemistry.1544'],
    WORDS['chemistry.1545']] });
