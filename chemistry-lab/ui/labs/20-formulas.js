CL.lab({ id: 'formulas', area: 'amount', title: WORDS['chemistry.593'],
  about: WORDS['chemistry.594'],
  leaves: WORDS['chemistry.595'],
  in: [['cat', WORDS['chemistry.596'], [WORDS['chemistry.597'], 'potassium K⁺', WORDS['chemistry.598'], WORDS['chemistry.599'], WORDS['chemistry.600'], WORDS['chemistry.601'], WORDS['chemistry.602'], WORDS['chemistry.603'], WORDS['chemistry.604'], WORDS['chemistry.605'], WORDS['chemistry.606']]], ['an', WORDS['chemistry.607'], [WORDS['chemistry.608'], WORDS['chemistry.609'], 'iodide I⁻', WORDS['chemistry.610'], WORDS['chemistry.611'], WORDS['chemistry.612'], 'oxide O²⁻', 'sulfide S²⁻', WORDS['chemistry.613'], WORDS['chemistry.614'], WORDS['chemistry.615'], WORDS['chemistry.616']]]],
  run: v => { const c = CL.chem, split = s => { const t = s.slice(s.lastIndexOf(' ') + 1), p = c.parse(t); return { name: s.slice(0, s.lastIndexOf(' ')), f: c.plain(t).replace(/\^.*$/, ''), q: p.charge, many: Object.keys(p.atoms).length > 1 || Object.values(p.atoms)[0] > 1 }; };
    const a = split(v.cat), b = split(v.an), g = CL.u.gcd(a.q, b.q), n = -b.q / g, m = a.q / g;
    const part = (x, k) => x.many && k > 1 ? '(' + x.f + ')' + k : x.f + (k > 1 ? k : ''), formula = part(a, n) + part(b, m);
    return { say: ['Formula: ' + c.sub(formula) + '. Name: ' + a.name + ' ' + b.name + '.', 'Charges: ' + n + ' × (+' + a.q + ') + ' + m + ' × (−' + -b.q + ') = ' + (n * a.q + m * b.q) + '. They cancel.', WORDS['chemistry.617'] + CL.u.f(c.mass(formula), 1) + '.'],
      table: { head: ['Element', WORDS['chemistry.618']], rows: Object.entries(c.parse(formula).atoms) } };
  },
  steps: [WORDS['chemistry.619'], WORDS['chemistry.620'], WORDS['chemistry.621'], WORDS['chemistry.622'], WORDS['chemistry.623'], WORDS['chemistry.624']],
  cp: [[WORDS['chemistry.625'], ['CaCl₂', 'CaCl', 'Ca₂Cl', 'CaCl₃']], [WORDS['chemistry.626'], ['2', '1', '4', '3']]],
  qs: [WORDS['chemistry.627'],
    WORDS['chemistry.628'],
    WORDS['chemistry.629'],
    WORDS['chemistry.630'],
    WORDS['chemistry.631'],
    WORDS['chemistry.632'],
    WORDS['chemistry.633']] });
