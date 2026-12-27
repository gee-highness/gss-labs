CL.lab({ id: 'purity', area: 'matter', title: 'Chromatography and purity',
  about: 'Run ink spots up paper and measure Rf. Then check a melting point.',
  safety: 'Some solvents are flammable: no flames nearby.', haz: ['ethanol'],
  leaves: 'spots spreading into smears; temperature effects on Rf',
  in: [['spot', 'Distance moved by the spot in cm', 4.2, 0, 100, 0.1], ['front', 'Distance moved by the solvent in cm', 7, 0.1, 100, 0.1], ['mp', 'Sample melts from (°C)', 76, -100, 500, 1], ['mp2', 'to (°C)', 80, -100, 500, 1]],
  run: v => { const { f, need } = CL.u; need(v.spot <= v.front, 'A spot cannot move farther than the solvent.'); const rf = v.spot / v.front, range = v.mp2 - v.mp; need(range >= 0, 'The second temperature must not be lower than the first.');
    return { say: ['Rf = spot distance ÷ solvent distance = ' + f(v.spot) + ' ÷ ' + f(v.front) + ' = ' + f(+rf.toFixed(2)) + '.', range <= 1 ? 'It melts sharply, so it is likely to be pure.' : 'It melts over ' + f(range) + ' °C, so it is likely to be impure.'], svg: { box: [-4, -1, 8, 10], items: [['rect', 0, 0, 4, 9, 's'], ['line', -2, -0.6, 6, -0.6, 'l'], ['line', -2, -0.6, -2, 7, 'l'], ['line', 6, -0.6, 6, 7, 'l'], ['line', -2, 7, -2.6, 7.6, 'l'], ['line', -2, 0.4, 6, 0.4, 'd'], ['line', -2.5, 9.2, 6.5, 9.2, 'a'], ['line', 0, 1, 4, 1, 'x'], ['line', 0, 8, 4, 8, 'd'], ['dot', 2, 1], ['atom', 2, 1 + 7 * rf, 0.35, '', '#c2255c'], ['text', 4.3, 1, 'start', 'start'], ['text', 4.3, 8, 'solvent front', 'start']].map(i => i[0] === 'text' ? ['text', i[1], i[2], i[3], 'start'] : i), alt: 'Chromatogram with one spot' } };
  },
  steps: ['Chromatography separates dyes because they move at different speeds up the paper.', 'Draw the start line in pencil, so it does not run. Keep the spots above the solvent.', 'Rf = distance moved by the spot ÷ distance moved by the solvent. It has no unit and is at most 1.', 'A locating agent shows colourless spots.', 'A pure substance gives one spot, and melts and boils at sharp temperatures. Impurities lower the melting point and spread it out; they raise the boiling point.', 'On a heating curve a pure substance has a flat part at its melting point.'],
  cp: [['The start line is drawn in', ['pencil', 'ink', 'felt pen', 'paint']], ['A pure substance', ['melts at a sharp temperature', 'melts over a wide range', 'gives many spots', 'has an Rf above 1']]],
  qs: ['purity.chroma|E I|A spot moves 4.2 cm and the solvent 7 cm. Find Rf.|0.6|4.2 ÷ 7',
    'purity.chroma|E I|An ink gives three spots. What does this show?|it is a mixture|At least three dyes',
    'purity.chroma|E I|What is used to show colourless spots?|locating agent|It reacts to give a colour',
    'purity.pure|E I|What does an impurity do to a melting point?|lowers it|It also spreads it over a range',
    'purity.pure|E I|What does a flat part on a heating curve show for a pure solid?|it is melting|Temperature stays steady during the change',
    'purity.pure|E I|How does a pure substance look on a chromatogram?|one spot|A mixture can give more'] });
