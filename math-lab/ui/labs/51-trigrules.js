ML.lab({ id: 'trigrules', area: 'trig', title: 'Sine, cosine and area rules',
  about: 'Choose two sides and the angle between them. The lab solves the triangle.',
  in: [['b', 'Side b', 3, 0.1, 1000, 'any'], ['c', 'Side c', 4, 0.1, 1000, 'any'], ['A', 'Angle A in degrees', 90, 1, 179, 'any']],
  run: v => { const { f } = ML.u, { b, c, A } = v, r = A * Math.PI / 180, a = Math.sqrt(Math.max(0, b * b + c * c - 2 * b * c * Math.cos(r)));
    const B = Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))) * 180 / Math.PI, C = 180 - A - B, x = b * Math.cos(r), y = b * Math.sin(r);
    return { say: ['Cosine rule: a² = b² + c² − 2bc cos A, so a = ' + f(a, 3) + '.', 'Sine rule: angle B = ' + f(B, 1) + '°, angle C = ' + f(C, 1) + '°.', 'Area = ½ bc sin A = ' + f(b * c * Math.sin(r) / 2, 3) + '.'], svg: { box: [Math.min(0, x) - c * 0.1, -c * 0.15, Math.max(c, x) * 1.1, Math.max(y, c / 3) * 1.2], alt: 'Triangle ABC', items: [['poly', [[0, 0], [c, 0], [x, y]]], ['text', -c * 0.05, -c * 0.09, 'A'], ['text', c * 1.04, -c * 0.09, 'B'], ['text', x, y + c * 0.04, 'C']] } };
  },
  steps: ['Side a faces angle A.', 'Sine rule: a ÷ sin A = b ÷ sin B.', 'Cosine rule: a² = b² + c² − 2bc cos A.', 'Use cosine for two sides and the angle between, or three sides.', 'Area = ½ ab sin C.', 'The sine rule can allow an obtuse angle too. Check both.'],
  cp: [['Which rule finds the third side from two sides and the angle between?', ['cosine rule', 'sine rule', 'Pythagoras only', 'area rule']], ['The area rule is', ['½ ab sin C', 'ab sin C', '½ ab cos C', 'a + b + c']]],
  qs: ['sinecos|11 E I|In triangle ABC, a = 8, A = 40° and B = 65°. Find b, to 2 decimals.|11.28|b = 8 sin 65° ÷ sin 40°',
    'sinecos|11 E I|Sides 5 and 7 have an angle of 60° between them. Find the third side, to 2 decimals.|6.24|a² = 25 + 49 − 35 = 39',
    'sinecos|11 E I|A triangle has sides 6, 7 and 8. Find the largest angle, to 1 decimal.|75.5°|cos C = (36 + 49 − 64) ÷ 84',
    'sinecos|11 E I|Find the area of a triangle with sides 10 and 12 and an included angle of 30°.|30|½ × 10 × 12 × 0.5'] });
