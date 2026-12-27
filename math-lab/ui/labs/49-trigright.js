ML.lab({ id: 'trigright', area: 'trig', title: 'Right-angled trigonometry',
  about: 'Choose an angle and a long side. See sine, cosine, tangent and both short sides.',
  in: [['A', 'Angle in degrees', 30, 1, 89, 'any'], ['h', 'Hypotenuse', 10, 0.1, 10000, 'any']],
  run: v => { const { f } = ML.u, { A, h } = v, r = A * Math.PI / 180, adj = h * Math.cos(r), opp = h * Math.sin(r);
    const EX = { 30: 'sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3.', 45: 'sin 45° = cos 45° = √2/2, tan 45° = 1.', 60: 'sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3.' };
    return { say: ['Opposite = ' + f(opp, 3) + '. Adjacent = ' + f(adj, 3) + '.', 'sin = ' + f(Math.sin(r), 4) + ', cos = ' + f(Math.cos(r), 4) + ', tan = ' + f(Math.tan(r), 4) + '.', EX[A] || 'Exact values are learnt for 30°, 45° and 60°.'], svg: { box: [-h * 0.1, -h * 0.12, Math.max(adj, h / 3) * 1.2, Math.max(opp, adj / 3) * 1.15], alt: 'Right-angled triangle with angle A', items: [['poly', [[0, 0], [adj, 0], [adj, opp]]], ['text', h * 0.16, h * 0.02, f(A) + '°'], ['text', adj / 2, -h * 0.08, 'adjacent'], ['text', adj + h * 0.02, opp / 2, 'opposite', 'start']] } };
  },
  steps: ['Name the sides from the angle: opposite, adjacent and hypotenuse.', 'sin = opposite ÷ hypotenuse.', 'cos = adjacent ÷ hypotenuse.', 'tan = opposite ÷ adjacent.', 'To find an angle, use the inverse, like tan⁻¹.', 'Elevation is measured up from level. Depression is measured down.'],
  cp: [['sin 30° =', ['0.5', '0.866', '1', '0.577']], ['tan A is', ['opposite ÷ adjacent', 'adjacent ÷ hypotenuse', 'opposite ÷ hypotenuse', 'hypotenuse ÷ opposite']]],
  qs: ['trigratio|10 E I|A right-angled triangle has hypotenuse 12 and an angle of 35°. Find the opposite side, to 2 decimals.|6.88|12 sin 35°',
    'trigratio|10 E I|The opposite side is 7 and the adjacent side is 9. Find the angle, to 1 decimal.|37.9°|tan⁻¹(7 ÷ 9)',
    'trigratio|10 E I|The adjacent side is 8 and the angle is 52°. Find the hypotenuse, to 2 decimals.|12.99|8 ÷ cos 52°',
    'trigspecial|10 I|Without a calculator, find sin 60° × tan 30°.|0.5|√3/2 × 1/√3',
    'trigspecial|10 I|If cos A = 3/5 and A is acute, find sec A.|5/3|sec is 1 ÷ cos',
    'elevation|E I|From 50 m away, the angle of elevation of a tower top is 28°. Find the height, to 2 decimals.|26.59 m|50 tan 28°',
    'elevation|E I|From a 40 m cliff, a boat has an angle of depression of 15°. How far is it from the cliff foot, to 1 decimal?|149.3 m|40 ÷ tan 15°',
    'elevation|I|What is the shortest distance from a point to a line called: the slant or the perpendicular?|perpendicular|It meets the line at 90°',
    'trigsolve|10 11|A kite string 60 m long makes 40° with level ground. Find the height, to 2 decimals.|38.57 m|60 sin 40°',
    'trigsolve|10 11|A ramp rises 1.2 m over a level distance of 9 m. Find its angle, to 1 decimal.|7.6°|tan⁻¹(1.2 ÷ 9)',
    'trig3d|12 E I|A box is 3 by 4 by 12. Find the length of the diagonal through it.|13|Base diagonal 5;√(5² + 12²)',
    'trig3d|12 E I|A pole 10 m high stands at one corner of a level 6 m by 8 m field. Find the angle of elevation of its top from the opposite corner, to 1 decimal.|45°|Base diagonal 10 m;tan A = 10 ÷ 10'] });
