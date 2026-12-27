ML.lab({ id: 'angles', area: 'geo', title: 'Angles',
  about: 'Choose an angle and a number of sides. See the angle facts.',
  in: [['a', 'Angle in degrees', 50, 0, 360], ['n', 'Sides of a regular polygon', 6, 3, 100]],
  run: v => { const { f } = ML.u, { a, n } = v, type = a === 0 ? 'zero' : a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : a === 180 ? 'straight' : a < 360 ? 'reflex' : 'a full turn';
    const say = [f(a) + '° is ' + (type === 'a full turn' ? type : (/^[ao]/.test(type) ? 'an ' : 'a ') + type + ' angle') + '.'];
    if (a <= 180) say.push('On a straight line the angle beside it is ' + f(180 - a) + '°.', 'On parallel lines, a Z angle or F angle is ' + f(a) + '°. The C angle is ' + f(180 - a) + '°.');
    say.push('A regular polygon with ' + n + ' sides: angle sum ' + f((n - 2) * 180) + '°, each interior angle ' + f((n - 2) * 180 / n, 2) + '°, each exterior angle ' + f(360 / n, 2) + '°.');
    const t = a * Math.PI / 180;
    return { say, svg: { box: [-6, -4, 6, 4], alt: 'An angle of ' + a + ' degrees', items: [['sector', 0, 0, 1.2, 0, a], ['line', 0, 0, 4, 0], ['line', 0, 0, 3.5 * Math.cos(t), 3.5 * Math.sin(t), 'a'], ['text', 4.8, 0, f(a) + '°']] } };
  },
  steps: ['Acute is under 90°. Obtuse is between 90° and 180°. Reflex is over 180°.', 'Angles on a straight line add to 180°. Round a point, to 360°.', 'When two lines cross, opposite angles are equal.', 'On parallel lines, alternate angles are equal. So are corresponding ones.', 'The angles inside a polygon add to (n − 2) × 180°.', 'A line segment has two ends. A ray has one. Perpendicular lines meet at 90°.'],
  cp: [['An angle of 200° is', ['reflex', 'obtuse', 'acute', 'straight']], ['The angles inside a hexagon add to', ['720°', '540°', '360°', '1 080°']]],
  qs: ['angletype|4|Is an angle smaller than a right angle called acute or obtuse?|acute|Acute means under 90 degrees',
    'angletype|5|An angle is exactly a quarter turn. How many degrees is it?|90|360 ÷ 4',
    'angletype|6 E|What type of angle is 135°?|obtuse|It is between 90° and 180°',
    'angletype|7 E|What type of angle is 310°?|reflex|It is more than 180°',
    'lines|7 E I|Two lines meet at 90°. What are they called?|perpendicular|Perpendicular lines make right angles',
    'lines|7 E I|Which has two end points: a ray or a line segment?|line segment|A ray goes on for ever from one end',
    'parallel|8 9 10 E I|Two angles on a straight line are x and 3x. Find x.|45°|x + 3x = 180',
    'parallel|8 9 10 E I|Parallel lines are cut by a line. One co-interior angle is 68°. Find the other.|112°|Co-interior angles add to 180°',
    'parallel|9 10 E I|Three angles round a point are 2x, 3x and 4x. Find x.|40°|9x = 360',
    'polyangles|8 9 E I|Find one interior angle of a regular octagon.|135°|(8 − 2) × 180 = 1 080;1 080 ÷ 8',
    'polyangles|9 E I|Each exterior angle of a regular polygon is 24°. How many sides has it?|15|360 ÷ 24',
    'lines|7|Two lines in a plane never meet. What are they called?|parallel|They stay the same distance apart',
    'parallel|8|Two lines cross. One angle is 72°. Find the angle opposite it.|72°|Vertically opposite angles are equal'] });
