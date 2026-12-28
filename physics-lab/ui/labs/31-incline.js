PL.lab({ id: 'incline', area: 'mech', title: WORDS['physics.1119'],
  about: WORDS['physics.1120'],
  leaves: WORDS['physics.1121'],
  in: [['m', WORDS['physics.1122'], 10, 0.1, 1000, 0.1], ['th', WORDS['physics.1123'], 30, 0, 80, 0.5], ['us', WORDS['physics.1124'], 0.6, 0, 2, 0.01], ['uk', WORDS['physics.1125'], 0.5, 0, 2, 0.01]],
  run: v => { const { f, need } = PL.u, g = 9.8, R = v.th * Math.PI / 180, N = v.m * g * Math.cos(R), along = v.m * g * Math.sin(R), max = v.us * N, slip = along > max + 1e-9; need(v.uk <= v.us, WORDS['physics.1126']);
    const fr = slip ? v.uk * N : along, a = slip ? (along - fr) / v.m : 0;
    return { say: ['Weight = ' + f(v.m * g, 1) + WORDS['physics.1127'] + f(along, 1) + WORDS['physics.1128'] + f(N, 1) + ' N.', WORDS['physics.1129'] + f(N, 1) + WORDS['physics.1130'] + f(max, 1) + WORDS['physics.1131'] + f(v.uk * N, 1) + ' N.', slip ? WORDS['physics.1132'] + f(fr, 1) + WORDS['physics.1133'] + f(a, 2) + ' m/s².' : WORDS['physics.1134'] + f(fr, 1) + WORDS['physics.1135'], WORDS['physics.1136'] + f(Math.atan(v.us) * 180 / Math.PI, 1) + WORDS['physics.1137']],
      svg: { box: [0, -1, 12, 8], alt: WORDS['physics.1138'], items: [['line', 0, 0, 12, 0, 'x'], ['line', 1, 0, 1 + 9 * Math.cos(Math.min(R, 0.8)), 9 * Math.sin(Math.min(R, 0.8)), 'l'], ...(() => { const c = Math.cos(Math.min(R, 0.8)), n = Math.sin(Math.min(R, 0.8)), P = (d, h) => [1 + d * c - h * n, d * n + h * c]; return [['poly', [P(5, 0), P(7, 0), P(7, 1.4), P(5, 1.4)]], ['line', ...P(5, 0), ...P(7, 1.4), 'l'], ['line', ...P(5, 1.4), ...P(7, 0), 'l']]; })(), ['text', 3, 0.5, f(v.th, 0) + '°']] } };
  },
  steps: [WORDS['physics.1139'], WORDS['physics.1140'], WORDS['physics.1141'], WORDS['physics.1142'], WORDS['physics.1143']],
  cp: [[WORDS['physics.1144'], [WORDS['physics.1145'], WORDS['physics.1146'], WORDS['physics.1147'], 'zero']], [WORDS['physics.1148'], [WORDS['physics.1149'], WORDS['physics.1150'], 'zero', WORDS['physics.154']]]],
  qs: [WORDS['physics.1151'],
    WORDS['physics.1152'],
    WORDS['physics.1153'],
    WORDS['physics.1154'],
    WORDS['physics.1155']] });
