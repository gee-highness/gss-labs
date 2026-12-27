ML.lab({ id: 'trigidentities', area: 'trig', title: 'Identities and compound angles',
  about: 'Choose two angles. See both sides of each identity agree.',
  in: [['A', 'Angle A in degrees', 45, -360, 360, 'any'], ['B', 'Angle B in degrees', 30, -360, 360, 'any']],
  run: v => { const { f } = ML.u, R = Math.PI / 180, a = v.A * R, b = v.B * R, S = Math.sin, C = Math.cos, g = x => f(x, 4);
    return { say: ['An identity is true for every angle where both sides exist.'], table: { head: ['Identity', 'Left side', 'Right side'], rows: [['sin²A + cos²A = 1', g(S(a) ** 2 + C(a) ** 2), '1'], ['tan A = sin A ÷ cos A', Math.abs(C(a)) < 1e-9 ? 'not defined' : g(Math.tan(a)), Math.abs(C(a)) < 1e-9 ? 'not defined' : g(S(a) / C(a))], ['sin(A + B) = sin A cos B + cos A sin B', g(S(a + b)), g(S(a) * C(b) + C(a) * S(b))], ['cos(A − B) = cos A cos B + sin A sin B', g(C(a - b)), g(C(a) * C(b) + S(a) * S(b))], ['sin 2A = 2 sin A cos A', g(S(2 * a)), g(2 * S(a) * C(a))], ['cos 2A = 1 − 2 sin²A', g(C(2 * a)), g(1 - 2 * S(a) ** 2)]] } };
  },
  steps: ['sin²θ + cos²θ = 1.', 'tan θ = sin θ ÷ cos θ.', 'sin(A ± B) = sin A cos B ± cos A sin B.', 'cos(A ± B) = cos A cos B ∓ sin A sin B.', 'sin 2A = 2 sin A cos A and cos 2A = cos²A − sin²A.', 'To prove an identity, work on one side until it matches the other.'],
  cp: [['1 − cos²x equals', ['sin²x', 'cos²x', 'tan²x', '1']], ['sin 2A equals', ['2 sin A cos A', '2 sin A', 'sin²A', 'cos²A − sin²A']]],
  qs: ['trigid|11|Simplify (1 − sin²x) ÷ cos x.|cos x|1 − sin²x = cos²x',
    'trigid|11|Simplify tan x × cos x.|sin x|tan x = sin x ÷ cos x',
    'trigid|11|If sin x = 0.6 and x is acute, find cos x.|0.8|cos²x = 1 − 0.36',
    'compound|12|Find sin 75° to 4 decimals using 45° + 30°.|0.9659|sin 45 cos 30 + cos 45 sin 30;(√6 + √2) ÷ 4',
    'compound|12|If sin A = 3/5 with A acute, find sin 2A as a decimal.|0.96|cos A = 4/5;2 × 0.6 × 0.8',
    'compound|12|If cos A = 0.25, find cos 2A.|−0.875|2 cos²A − 1;0.125 − 1'] });
