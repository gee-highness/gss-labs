ML.lab({ id: 'circles', area: 'geo', title: 'Circle theorems',
  about: 'Change the angle at the centre. Move the point on the circle.',
  in: [['c', 'Angle at the centre AOB in degrees', 100, 10, 170], ['p', 'Position of point P in degrees', 270, 120, 420]],
  run: v => { const { f } = ML.u, { c } = v, a = 90 - c / 2, b = 90 + c / 2, at = d => [5 * Math.cos(d * Math.PI / 180), 5 * Math.sin(d * Math.PI / 180)];
    let p = v.p; const n = ((p % 360) + 360) % 360; if (n > a - 8 && n < b + 8) p = 270;
    const A = at(a), B = at(b), P = at(p);
    return { say: ['Angle at the centre: ' + f(c) + '°. Angle APB at the circle: ' + f(c / 2) + '°, wherever P is on the major arc.', 'A point on the other arc sees ' + f(180 - c / 2) + '°. Opposite angles of a cyclic quadrilateral add to 180°.', 'The angle between chord AB and the tangent at A is also ' + f(c / 2) + '°.'],
      svg: { box: [-7, -6.5, 7, 6.5], alt: 'Circle with chord AB, centre angle and angle at P', items: [['circle', 0, 0, 5], ['line', 0, 0, A[0], A[1], 'a'], ['line', 0, 0, B[0], B[1], 'a'], ['line', A[0], A[1], B[0], B[1]], ['line', P[0], P[1], A[0], A[1]], ['line', P[0], P[1], B[0], B[1]], ['dot', 0, 0], ['text', A[0] * 1.15, A[1] * 1.15, 'A'], ['text', B[0] * 1.15, B[1] * 1.15, 'B'], ['text', P[0] * 1.15, P[1] * 1.15, 'P'], ['text', 0, -0.8, 'O']] } };
  },
  steps: ['The angle at the centre is twice the angle at the circle on the same arc.', 'The angle in a semicircle is 90°.', 'Angles in the same segment are equal.', 'Opposite angles of a cyclic quadrilateral add to 180°.', 'A tangent meets the radius at 90°. Two tangents from one point are equal.', 'The angle between a tangent and a chord equals the angle in the opposite segment.', 'The line from the centre at 90° to a chord halves it.'],
  cp: [['The centre angle is 100°. The angle at the circle on the same arc is', ['50°', '100°', '200°', '80°']], ['The angle in a semicircle is', ['90°', '180°', '45°', '60°']]],
  qs: ['circle|11 E I|O is the centre. Angle AOB is 136° and P is on the major arc. Find angle APB.|68°|Half the angle at the centre',
    'circle|11 E I|ABCD is a cyclic quadrilateral with angle A = 3x and angle C = 2x. Find x.|36°|3x + 2x = 180',
    'circle|11 E I|AB is a diameter and C is on the circle. Angle CAB = 34°. Find angle CBA.|56°|Angle C is 90°;180 − 90 − 34',
    'circle|11 E I|A chord of length 16 cm is in a circle of radius 10 cm. How far is it from the centre?|6 cm|Half the chord is 8;10² − 8² = 36',
    'tangent|11 E I|A tangent touches a circle at T. The radius OT is 5 and OP is 13, with P on the tangent. Find PT.|12|The angle at T is 90°;13² − 5²',
    'tangent|11 E I|PA and PB are tangents and angle APB = 40°. Find angle PAB.|70°|PA = PB;(180 − 40) ÷ 2',
    'tangent|11 E I|The angle between a tangent at A and the chord AB is 63°. Find angle ACB in the opposite segment.|63°|Tangent-chord theorem'] });
