ML.lab({ id: 'time', area: 'meas', title: WORDS['math.1207'],
  about: WORDS['math.1208'],
  in: [['h1', WORDS['math.1209'], 13, 0, 23], ['m1', WORDS['math.1210'], 45, 0, 59], ['h2', WORDS['math.1211'], 15, 0, 23], ['m2', WORDS['math.1212'], 10, 0, 59], ['tz', WORDS['math.1213'], 2, -12, 14]],
  run: v => { const { h1, m1, h2, m2, tz } = v, two = x => String(x).padStart(2, '0'), t24 = (h, m) => two(h) + ':' + two(m), t12 = (h, m) => (h % 12 || 12) + ':' + two(m) + (h < 12 ? ' a.m.' : ' p.m.'), mins = ((h2 * 60 + m2) - (h1 * 60 + m1) + 1440) % 1440;
    const other = (h1 + tz + 24) % 24, day = h1 + tz >= 24 ? WORDS['math.1214'] : h1 + tz < 0 ? WORDS['math.1215'] : '';
    return { say: ['From ' + t24(h1, m1) + ' (' + t12(h1, m1) + ') to ' + t24(h2, m2) + ' (' + t12(h2, m2) + ') is ' + Math.floor(mins / 60) + ' h ' + mins % 60 + WORDS['math.1216'] + mins + ' minutes.' + (h2 * 60 + m2 < h1 * 60 + m1 ? WORDS['math.1217'] : ''), WORDS['math.1218'] + t24(h1, m1) + WORDS['math.1219'] + t24(other, m1) + day + ' there.'] };
  },
  steps: [WORDS['math.1220'], WORDS['math.1221'], WORDS['math.1222'], WORDS['math.1223'], WORDS['math.1224'], WORDS['math.1225']],
  cp: [[WORDS['math.1226'], ['15:20', '03:20', '13:20', '32:00']], [WORDS['math.1227'], ['1 h 25 min', '2 h 35 min', '1 h 65 min', '2 h 25 min']]],
  qs: [WORDS['math.1228'],
    WORDS['math.1229'],
    WORDS['math.1230'],
    WORDS['math.1231'],
    WORDS['math.1232'],
    WORDS['math.1233'],
    WORDS['math.1234'],
    WORDS['math.1235'],
    WORDS['math.1236']] });
