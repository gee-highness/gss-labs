// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('lines', { goal: 'Pass the line through both stars.', way: { name: 'move', options: { min: -2, max: 8, points: [{ name: 'A', x: 1, y: 2 }, { name: 'B', x: 4, y: 6 }], stars: [[0, 1], [3, 7]] },
  sync: s => ({ x1: s.points[0].x, y1: s.points[0].y, x2: s.points[1].x, y2: s.points[1].y }), reached: s => { const [a, b] = s.points; return (a.x !== b.x || a.y !== b.y) && [[0, 1], [3, 7]].every(([x, y]) => (b.x - a.x) * (y - a.y) === (b.y - a.y) * (x - a.x)); }, solve: { points: [{ name: 'A', x: 0, y: 1 }, { name: 'B', x: 3, y: 7 }] } },
  ask: 'What is the gradient of a flat line?', options: ['0', '1', 'It has none'], answer: 0, why: 'A flat line does not go up: rise is 0, so the gradient is 0.' });
MISSION.add('equations', { goal: 'Get x alone in four moves.', way: { name: 'next', options: { end: 'x = 6, and both sides give 20.', steps: [
  { show: '3x + 2 = x + 14', ask: 'What first?', choices: [{ text: 'Take x from both sides', right: true }, { text: 'Take x from the left only', why: 'The sides stop being equal. Do the same to both.' }, { text: 'Divide by 3', why: 'That is allowed, but x stays on both sides. Get x to one side first.' }] },
  { show: '2x + 2 = 14', ask: 'What next?', choices: [{ text: 'Take 2 from both sides', right: true }, { text: 'Add 2 to both sides', why: 'That gives 2x + 4. We want the 2 to go.' }] },
  { show: '2x = 12', ask: 'What next?', choices: [{ text: 'Divide both sides by 2', right: true }, { text: 'Take 2 from both sides', why: '2x means 2 times x. Undo times with divide.' }] },
  { show: 'x = 6', ask: 'Last move: check it.', choices: [{ text: '3 × 6 + 2 and 6 + 14 are both 20', right: true }, { text: '3 × 6 + 2 is 20, so stop there', why: 'Check both sides.' }] }] },
  reached: s => s.done === 4, solve: { done: 4 } },
  ask: 'You add 1 to one side only. Does x stay the same?', options: ['Yes', 'No'], answer: 1, why: 'The two sides are only equal when you do the same to both.' });

// the other labs: the goal is reached by setting the lab's own controls
const M = (id, goal, reached, solve, ask, options, answer, why) => MISSION.add(id, { goal, reached: s => !!reached(s.v, s.text, s.seen), solve, ask, options, answer, why });
const near = (a, b) => Math.abs(a - b) < 1e-9;
M('places', 'Find a number that rounds to 5 000.', (v, t) => v.to === '1000' && Math.round(v.n / 1000) === 5, { to: '1000', n: 5200 },
  'What is 4 567 rounded to the nearest 100?', ['4 500', '4 600'], 1, '67 is more than halfway, so round up.');
M('operations', 'Make an answer of exactly 1 000 by multiplying.', v => v.op === '×' && v.a * v.b === 1000, { a: 40, b: 25 },
  'What is 476 × 3?', ['1 428', '1 328'], 0, '400 × 3 + 76 × 3 = 1 200 + 228.');
M('factors', 'Find two different numbers with a highest common factor of 15.', v => { let a = v.a, b = v.b; while (b) [a, b] = [b, a % b]; return a === 15 && v.a !== v.b; }, { a: 30, b: 45 },
  'What is the lowest common multiple of 4 and 6?', ['12', '24'], 0, '12 is the first number both go into.');
M('realnums', 'Find a square root that is a whole number.', v => v.form === 'the square root of n' && v.n > 1 && Number.isInteger(Math.sqrt(v.n)), { n: 49 },
  'Is the square root of 20 rational?', ['Yes', 'No'], 1, '20 is not a square number, so the root never ends or repeats.');
M('integers', 'Make −10 by subtracting.', v => v.op === '−' && v.a - v.b === -10, { a: -3, b: 7 },
  'What is (−3) × (−5)?', ['15', '−15'], 0, 'Two negatives multiply to a positive.');
M('fractions', 'Make two different fractions that are equal.', v => v.a * v.d === v.c * v.b && !(v.a === v.c && v.b === v.d), { c: 4, d: 6 },
  'Which is bigger: 2/3 or 3/4?', ['2/3', '3/4'], 1, '2/3 is 8 twelfths and 3/4 is 9 twelfths.');
M('fracops', 'Add two fractions to make exactly 1.', v => v.op === '+' && v.a * v.d + v.c * v.b === v.b * v.d, { a: 2, b: 3 },
  'What is 1/2 + 1/3?', ['2/5', '5/6'], 1, 'Use sixths: 3/6 + 2/6.');
M('decimals', 'Make the two decimals equal.', v => near(v.a, v.b) && v.a !== 0.5, { a: 0.75, b: 0.75 },
  'Which is bigger: 0.45 or 0.5?', ['0.45', '0.5'], 1, '0.5 is 0.50, and 50 hundredths is more than 45.');
M('percent', 'Find a sale price of 120.', (v, t) => /New amount:[^\n]*= 120\b/.test(t) && v.a !== 150, { a: 200, p: 40 },
  'Take 20% off 150. What is left?', ['120', '130'], 0, 'The multiplier is 0.8 and 150 × 0.8 = 120.');
M('ratio', 'Share 60 so that the parts are 20 and 40.', v => v.total === 60 && v.b === 2 * v.a, { total: 60, a: 1, b: 2 },
  'In direct proportion y = 12x, x doubles. What does y do?', ['Doubles', 'Halves'], 0, 'y is always 12 times x.');
M('money', 'Sell at a profit of 100%.', v => v.c > 0 && v.s === 2 * v.c, { s: 400 },
  'Cost 200, sold at 250. What is the profit?', ['50', '25'], 0, '250 − 200 = 50, which is 25% of the cost.');
M('growth', 'Make 1 000 at least triple with compound growth.', v => v.how === 'compound growth' && v.P === 1000 && 1000 * Math.pow(1 + v.r / 100 / +v.m, v.n * +v.m) >= 3000 && v.r <= 10, { n: 12 },
  'Which grows faster over many years?', ['Simple growth', 'Compound growth'], 1, 'Compound growth earns on the growth too.');
M('annuity', 'Save enough to reach at least 5 000.', (v, t) => { const m = t.match(/gives ([\d ,.]+)\./); return !!m && +m[1].replace(/[ ,]/g, '') >= 5000; }, { n: 48 },
  'You repay a loan over more months. What happens to the total paid?', ['More', 'Less'], 0, 'Smaller payments for longer add more interest.');
M('powers', 'Write three million in standard form.', v => v.x === 3000000, { x: 3000000 },
  'What is 2³ × 2⁴?', ['2⁷', '2¹²'], 0, 'With the same base, add the powers.');
M('surds', 'Find a square root that simplifies to 4√3.', v => v.n === 48, { n: 48 },
  'What is √50 in simplest form?', ['5√2', '2√5'], 0, '50 = 25 × 2, and √25 = 5.');
M('bounds', 'Find a rectangle whose smallest perimeter is 40.', v => v.u === '1' && 2 * ((v.a - 0.5) + (v.b - 0.5)) === 40, { a: 12, b: 9 },
  'A length is 7 to the nearest 1. What is its lowest possible value?', ['6.5', '7'], 0, 'Anything from 6.5 up to 7.5 rounds to 7.');
M('sets', 'Leave nobody outside both sets.', v => v.n > 0 && v.a + v.b - v.ab === v.n && v.ab <= Math.min(v.a, v.b), { a: 23 },
  'With A = 18, B = 12 and 5 in both, how many are in A or B?', ['30', '25'], 1, 'Count the 5 in both only once.');
M('patterns', 'Make a pattern whose sixth term is 33.', (v, t) => v.rule === 'add the step each time' && v.start + 5 * v.step === 33, { step: 6 },
  'In 3, 7, 11, 15, what comes next?', ['19', '18'], 0, 'Add 4 each time.');
M('sequences', 'Make the second difference 4.', v => v.a === 2, { a: 2 },
  'A second difference stays the same. What kind of pattern is it?', ['Quadratic', 'Linear'], 0, 'A constant second difference means an n² term.');
M('series', 'Find a series whose sum to infinity is 20.', v => v.kind === 'geometric' && Math.abs(v.d) < 1 && near(v.a / (1 - v.d), 20), { a: 10 },
  'When does a geometric series have a sum to infinity?', ['When the ratio is between −1 and 1', 'Always'], 0, 'The terms must shrink towards zero.');
M('expressions', 'Make x² + 5x + 6 from two brackets.', v => v.a * v.c === 1 && v.a * v.d + v.b * v.c === 5 && v.b * v.d === 6, { b: 2, d: 3 },
  'What is (x + 3)(x − 5)?', ['x² − 2x − 15', 'x² + 2x − 15'], 0, '−5x + 3x = −2x.');
M('factorising', 'Make an expression with factor (x − 4).', v => v.a * 16 + v.b * 4 + v.c === 0, { b: -5, c: 4 },
  'x² + 5x + 6 = (x + 2)(x + ?)', ['3', '4'], 0, '2 × 3 = 6 and 2 + 3 = 5.');
M('quadratics', 'Make a quadratic with only one root.', v => v.a !== 0 && v.b * v.b === 4 * v.a * v.c, { b: -4, c: 4 },
  'The discriminant is negative. How many real roots?', ['None', 'Two'], 0, 'There is no real square root of a negative number.');
M('simultaneous', 'Change the lines so that they never meet.', v => v.two === 'the straight line' && v.a * v.e === v.b * v.d && v.a * v.g !== v.c * v.d, { e: 1 },
  'x + y = 7 and x − y = 1. What is x?', ['4', '3'], 0, 'Add the two equations: 2x = 8.');
M('inequalities', 'Make the solution x < 3.', (v, t) => /gives x < 3\b/.test(t), { a: 2 },
  'You divide by a negative number. What happens to the sign?', ['It turns round', 'It stays'], 0, 'The order of numbers reverses.');
M('travel', 'Make a journey that covers exactly 1 150 m.', (v, t) => /area under the graph: 1 150 m\b/.test(t), { t2: 50 },
  'On a speed-time graph, what does the area under it show?', ['Distance', 'Acceleration'], 0, 'Speed times time is distance.');
M('functions', 'Make f(4) equal 20.', (v, t) => /f\(4\) = 20\b/.test(t), { a: 3, b: 8 },
  'What undoes f(x) = 2x + 3?', ['(x − 3) ÷ 2', '(x + 3) ÷ 2'], 0, 'Undo the + 3 first, then the × 2.');
M('curves', 'Move the turning point of the parabola to (−1 ; 3).', v => v.kind.startsWith('parabola') && v.a !== 0 && v.p === -1 && v.q === 3, { p: -1, q: 3 },
  'In y = (x − 2)² − 1, where is the turning point?', ['(2 ; −1)', '(−2 ; 1)'], 0, 'The bracket is zero at x = 2, where y = −1.');
M('cubics', 'Make x = 4 a root of the cubic.', v => 64 + v.b * 16 + v.c * 4 + v.d === 0, { b: -7, c: 14, d: -8 },
  'f(1) = 0. Which is a factor of f(x)?', ['(x − 1)', '(x + 1)'], 0, 'This is the factor theorem.');
M('calculus', 'Find where the curve x² has a gradient of 10.', v => v.a === 0 && v.b === 1 && v.c === 0 && v.x === 5, { x: 5 },
  'What is the derivative of x²?', ['2x', 'x'], 0, 'Bring down the power and take one from it.');
M('matrices', 'Make matrix A have a determinant of zero.', v => v.a * v.d - v.b * v.c === 0, { d: 2.5 },
  'A determinant is zero. Does the matrix have an inverse?', ['Yes', 'No'], 1, 'You cannot divide by zero.');
M('shapes', 'Find a shape with exactly five sides.', v => v.s === 'pentagon', { s: 'pentagon' },
  'Does every rhombus have four equal sides?', ['Yes', 'No'], 0, 'That is what makes it a rhombus.');
M('solids', 'Find a solid with exactly 5 faces.', v => v.s === 'triangular prism' || v.s === 'square pyramid', { s: 'square pyramid' },
  'For a cube, what is faces + vertices − edges?', ['2', '0'], 0, '6 + 8 − 12 = 2.');
M('angles', 'Make an obtuse angle.', v => v.a > 90 && v.a < 180, { a: 120 },
  'What is the angle sum of a hexagon?', ['720°', '540°'], 0, 'It splits into four triangles of 180°.');
M('construct', 'Set up a triangle with three equal sides.', v => v.a === v.b && v.b === v.c && v.a > 0, { b: 6, c: 6 },
  'Can sides of 1, 2 and 10 make a triangle?', ['Yes', 'No'], 1, 'The two short sides cannot reach across.');
M('similarity', 'Make an image with 9 times the area.', v => v.k === 3, { k: 3 },
  'Lengths double. What happens to volumes?', ['× 4', '× 8'], 1, 'Volume uses three lengths: 2 × 2 × 2.');
M('circles', 'Make the angle at the circle 60°.', (v, t) => /Angle APB at the circle: 60°/.test(t), { c: 120 },
  'The angle at the centre is 100°. What is the angle at the circle?', ['50°', '200°'], 0, 'It is half the angle at the centre.');
M('circlegeom', 'Move the circle’s centre to the origin.', v => v.a === 0 && v.b === 0, { a: 0, b: 0 },
  'What angle does a tangent make with the radius?', ['90°', '45°'], 0, 'A tangent only touches, square to the radius.');
M('transforms', 'Turn the shape half way round.', v => v.t === 'rotate 180°', { t: 'rotate 180°' },
  'Which keeps the size of a shape?', ['A reflection', 'An enlargement by 2'], 0, 'A reflection only flips it.');
M('position', 'Walk to block D1.', (v, t) => /you are in block D1\b/i.test(t), { row: 1 },
  'You face north and turn right. Which way do you face?', ['East', 'West'], 0, 'Clockwise from north comes east.');
M('vectors', 'Make vector b parallel to vector a.', v => v.a * v.d === v.b * v.c && (v.c || v.d), { c: 6, d: 8 },
  'What is the length of the vector (3 ; 4)?', ['5', '7'], 0, 'Use Pythagoras: √(9 + 16).');
M('units', 'Change a mass instead of a length.', v => v.q === 'mass', { q: 'mass' },
  'How many millimetres are in 2.5 cm?', ['25', '250'], 0, 'There are 10 mm in 1 cm.');
M('time', 'Make a time span of exactly 2 hours.', v => (v.h2 * 60 + v.m2) - (v.h1 * 60 + v.m1) === 120, { h2: 15, m2: 45 },
  'What is 13:45 on a 12-hour clock?', ['1:45 p.m.', '3:45 p.m.'], 0, 'Take 12 from the hours.');
M('area', 'Make a rectangle with an area of 48.', v => v.s === 'rectangle' && v.a * v.b === 48, { a: 8, b: 6 },
  'What is the area of a 7 by 5 rectangle?', ['35', '24'], 0, '24 is its perimeter.');
M('volume', 'Make a box with a volume of 60.', v => v.s === 'rectangular prism' && near(v.a * v.b * v.h, 60), { a: 5, b: 3 },
  'Every length doubles. What happens to the volume?', ['× 2', '× 8'], 1, '2 × 2 × 2 = 8.');
M('pythagoras', 'Make a right-angled triangle with longest side 13.', v => v.c === 13 && near(v.a * v.a + v.b * v.b, 169), { a: 5, b: 12, c: 13 },
  'Is 3, 4, 5 a right-angled triangle?', ['Yes', 'No'], 0, '9 + 16 = 25.');
M('trigright', 'Make the opposite side half of 20.', v => v.A === 30 && v.h === 20, { h: 20 },
  'What is sin 30°?', ['1/2', '√3/2'], 0, 'The opposite side is half the hypotenuse.');
M('trigfunctions', 'Make a sine graph that repeats every 180°.', v => v.fn === 'sin' && v.b === 2 && v.a !== 0, { b: 2 },
  'What is the period of y = cos x?', ['360°', '180°'], 0, 'It takes one full turn to repeat.');
M('trigrules', 'Set the angle so that side a is longer than 5.', (v, t) => { const m = t.match(/so a = (\d+(\.\d+)?)/); return !!m && +m[1] > 5.5; }, { A: 120 },
  'When the angle A is 90°, the cosine rule becomes which rule?', ['Pythagoras', 'The sine rule'], 0, 'cos 90° is 0, so the last term vanishes.');
M('trigidentities', 'Try an angle beyond 180°.', v => v.A > 180, { A: 210 },
  'What is sin²A + cos²A?', ['1', '2'], 0, 'It is true for every angle.');
M('datacharts', 'Make mango the most popular fruit.', v => v.mango > v.apple && v.mango > v.banana && v.mango > v.orange, { mango: 20 },
  'In a pie chart, what angle is a quarter?', ['90°', '45°'], 0, 'A quarter of 360° is 90°.');
M('averages', 'Make the mean equal 6.', (v, t) => { const n = v.data.split(',').map(Number); return n.length > 1 && near(n.reduce((a, b) => a + b, 0) / n.length, 6); }, { data: '2, 4, 4, 5, 15' },
  'In 2, 4, 4, 5, 10, what is the mode?', ['4', '5'], 0, 'The mode is the value seen most often.');
M('scatter', 'Make a negative correlation.', (v, t) => /negative correlation/i.test(t), { ys: '11, 9, 7, 5, 3' },
  'Should you trust a value far outside the data?', ['Yes', 'No'], 1, 'The pattern may not continue outside the data.');
M('probability', 'Run the experiment 1 000 times.', v => v.n === 1000, { n: 1000 },
  'With more trials, where does the relative frequency usually go?', ['Nearer the theory', 'Further away'], 0, 'Chance evens out over many trials.');
M('combined', 'Draw without putting the first ball back.', v => v.back !== 'is put back', { back: 'is kept out' },
  'The first ball goes back. Are the two draws independent?', ['Yes', 'No'], 0, 'The bag is the same for the second draw.');
M('counting', 'Make exactly 1 000 codes with repeats.', v => Math.pow(v.n, v.k) === 1000, { n: 10, k: 3 },
  'In how many ways can the letters of MATHS be arranged?', ['120', '25'], 0, '5 × 4 × 3 × 2 × 1.');
M('litdocs', 'Make the business break even at 50 items.', v => v.sell > v.make && v.costs / (v.sell - v.make) === 50, { costs: 300 },
  'At break-even, what is the profit?', ['Zero', 'The whole income'], 0, 'Income is exactly the same as cost.');
M('litbank', 'Make 1 000 earn compound interest for 10 years.', v => v.p === 1000 && v.t === 10, { t: 10 },
  'Which gives more over 3 years at 10%?', ['Simple', 'Compound'], 1, 'Compound interest earns interest on interest.');
M('littax', 'Find the price with VAT when it comes to 345.', (v, t) => /Price with VAT: 345\b/.test(t), { price: 300 },
  'Is VAT added to the price, or taken off?', ['Added', 'Taken off'], 0, '200 becomes 230 with 15% VAT.');
M('litnumbers', 'Share 600 so that one part is 500.', v => v.amount === 600 && (v.a === 5 * v.b || v.b === 5 * v.a), { a: 1, b: 5 },
  'You drive 120 km in 1.5 hours. What is the average speed?', ['80 km/h', '120 km/h'], 0, 'Divide distance by time.');
M('litgraphs', 'Make each step rise by 20.', v => v.per === 20, { per: 20 },
  'More people share the same bill. Does each pay more or less?', ['More', 'Less'], 1, 'This is inverse proportion.');
M('litmeasure', 'Set the clock to arrive at 10:00.', (v, t) => /arrive at 10:00/.test(t), { mins: 135 },
  'How many grams are in 1.2 kg?', ['120', '1 200'], 1, 'There are 1 000 g in 1 kg.');
M('litshape', 'Make a room with a floor of 30 m².', v => v.l * v.w === 30, { l: 6, w: 5 },
  'Which needs more paint: a higher room or a lower one?', ['Higher', 'Lower'], 0, 'The walls have more area.');
M('litmaps', 'Make the plan distance stand for 5 km.', v => v.on * v.scale === 500000, { on: 10 },
  'On a 1 : 50 000 plan, what does 1 cm stand for?', ['500 m', '50 m'], 0, '50 000 cm is 500 m.');
M('litdata', 'Make the range of the list 20.', v => { const n = v.list.split(',').map(Number); return Math.max(...n) - Math.min(...n) === 20; }, { list: '10, 15, 11, 15, 20, 30' },
  'What is the range of 11 to 20?', ['9', '15'], 0, 'Range is largest minus smallest.');
M('litchance', 'Make the chance exactly one half.', v => v.want * 2 === v.all && v.want > 0, { want: 3 },
  'You expect 10 sixes in 60 rolls. Are you sure to get 10?', ['Yes', 'No'], 1, 'Real results vary.');
M('tmnumbers', 'Find the number whose binary form is 10000.', (v, t) => /in binary is 10000\./.test(t), { n: 16 },
  'What is 13 in binary?', ['1101', '1011'], 0, '8 + 4 + 1 = 13.');
M('tmcircles', 'Make the angle half a turn.', v => v.deg === 180, { deg: 180 },
  'How many radians are in 180°?', ['π', '2π'], 0, 'A full turn is 2π.');
M('tmcalculus', 'Find an integral of exactly 0.', (v, t) => /integral from [^ ]+ to [^ ]+ is 0\./i.test(t) && v.lo < v.hi, { lo: -3, hi: 3, a: 0, b: 1 },
  'How does area below the x-axis count in an integral?', ['Negative', 'Positive'], 0, 'So parts above and below can cancel.');
M('admodulus', 'Make one solution x = 10.', (v, t) => /x = 10\b|or x = 10\b/.test(t), { c: 17 },
  'How many solutions can |ax + b| = c have when c is positive?', ['Two', 'One'], 0, 'The inside can be c or −c.');
M('adbinomial', 'Expand a bracket with exactly 6 terms.', v => v.n === 5 && v.a !== 0 && v.b !== 0, { n: 5 },
  'How many terms does (1 + 2x)⁴ have?', ['4', '5'], 1, 'One more than the power.');
M('adcalculus', 'Find a time when the particle is at rest.', (v, t) => /velocity 0 m\/s/.test(t), { t: 3 },
  'What do you get by differentiating displacement?', ['Velocity', 'Force'], 0, 'Velocity is the rate of change of displacement.');
M('adtrig', 'Make the graph swing 5 above and below its middle.', v => Math.abs(v.A) === 5, { A: 5 },
  'What is the period of y = 3 sin(2x) + 1?', ['180°', '360°'], 0, '360° divided by 2.');
