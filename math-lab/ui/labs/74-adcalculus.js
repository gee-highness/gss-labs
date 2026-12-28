ML.lab({ id: 'adcalculus', area: 'func', title: 'More calculus: rules and motion',
  about: 'A particle moves with s = at³ + bt² + ct. Find its velocity and acceleration at a time.',
  in: [['a', 'a', 1, -100, 100, 'any'], ['b', 'b', -6, -100, 100, 'any'], ['c', 'c', 9, -100, 100, 'any'], ['t', 'Time t in seconds', 2, 0, 1000, 'any']],
  run: v => { const { f, need } = ML.u, { a, b, c, t } = v; need(t >= 0, 'Time cannot be less than 0.');
    const s = a * t ** 3 + b * t * t + c * t, vel = 3 * a * t * t + 2 * b * t + c, acc = 6 * a * t + 2 * b;
    return { say: ['At t = ' + f(t) + ': displacement ' + f(s, 3) + ' m, velocity ' + f(vel, 3) + ' m/s, acceleration ' + f(acc, 3) + ' m/s².', Math.abs(vel) < 1e-9 ? 'The particle is at rest at this time.' : 'The particle is moving at this time.'] };
  },
  steps: ['Chain rule: the derivative of f(g(x)) is f′(g(x)) × g′(x).', 'Product rule: (uv)′ = u′v + uv′.', 'Quotient rule: (u/v)′ = (u′v − uv′) ÷ v².', 'The derivative of eˣ is eˣ, of ln x is 1/x, of sin x is cos x.', 'Velocity is ds/dt and acceleration is dv/dt. Integrate to go back.', 'The integral of 1/x is ln ∣x∣ + C, and of e²ˣ is e²ˣ ÷ 2 + C.', 'Connected rates: dy/dt = dy/dx × dx/dt.'],
  cp: [['The derivative of sin x is', ['cos x', '−cos x', 'sin x', 'tan x']], ['A particle is at rest when', ['v = 0', 's = 0', 'a = 0', 't = 1']]],
  qs: [
    'adrules|A|Differentiate (2x + 1)³ and give its value at x = 1.|54|6(2x + 1)²;6 × 9',
    'adrules|A|y = x² × (x + 1). Find dy/dx at x = 2.|16|3x² + 2x',
    'adrules|A|y = x ÷ (x + 1). Find dy/dx at x = 1.|1/4|1 ÷ (x + 1)²',
    'adintegrate|A|Integrate (2x + 1)² from x = 0 to x = 1. Give a fraction.|13/3|(2x + 1)³ ÷ 6;(27 − 1) ÷ 6',
    'adintegrate|A|Integrate 1/x from 1 to e.|1|ln e − ln 1',
    'adintegrate|A|Find the area under y = 6x − 3x² from x = 0 to x = 2.|4|3x² − x³;12 − 8',
    'adkinematics|A|s = t³ − 3t. Find the velocity in m/s when t = 2.|9|v = 3t² − 3',
    'adkinematics|A|v = 4t + 1. Find the distance in metres from t = 0 to t = 3.|21|2t² + t;18 + 3',
    'adkinematics|A|v = t² − 4t. Find the acceleration in m/s² when t = 5.|6|a = 2t − 4',
    'adrates|A|The side of a square grows at 2 cm/s. How fast does the area grow, in cm²/s, when the side is 5 cm?|20|2 × 5 × 2',
    'adrates|A|y = x³ and x grows at 0.5 units a second. Find the rate of change of y when x = 2.|6|3 × 4 × 0.5',
    'adrates|A|The radius of a circle grows at 1 cm/s. How fast does the area grow when the radius is 3 cm? Give your answer as a multiple of π.|6π|2πr × 1'] });
