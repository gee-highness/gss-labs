CL.lab({ id: 'formulas', area: 'amount', title: 'Names and formulas',
  about: 'Pick a metal ion and a non-metal ion. The charges must cancel. Read the formula and name.',
  leaves: 'covalent compounds; water of crystallisation',
  in: [['cat', 'Positive ion', ['sodium Na⁺', 'potassium K⁺', 'ammonium NH₄⁺', 'silver Ag⁺', 'magnesium Mg²⁺', 'calcium Ca²⁺', 'zinc Zn²⁺', 'copper(II) Cu²⁺', 'iron(II) Fe²⁺', 'iron(III) Fe³⁺', 'aluminium Al³⁺']], ['an', 'Negative ion', ['chloride Cl⁻', 'bromide Br⁻', 'iodide I⁻', 'hydroxide OH⁻', 'nitrate NO₃⁻', 'hydrogencarbonate HCO₃⁻', 'oxide O²⁻', 'sulfide S²⁻', 'sulfite SO₃²⁻', 'sulfate SO₄²⁻', 'carbonate CO₃²⁻', 'phosphate PO₄³⁻']]],
  run: v => { const c = CL.chem, split = s => { const t = s.slice(s.lastIndexOf(' ') + 1), p = c.parse(t); return { name: s.slice(0, s.lastIndexOf(' ')), f: c.plain(t).replace(/\^.*$/, ''), q: p.charge, many: Object.keys(p.atoms).length > 1 || Object.values(p.atoms)[0] > 1 }; };
    const a = split(v.cat), b = split(v.an), g = CL.u.gcd(a.q, b.q), n = -b.q / g, m = a.q / g;
    const part = (x, k) => x.many && k > 1 ? '(' + x.f + ')' + k : x.f + (k > 1 ? k : ''), formula = part(a, n) + part(b, m);
    return { say: ['Formula: ' + c.sub(formula) + '. Name: ' + a.name + ' ' + b.name + '.', 'Charges: ' + n + ' × (+' + a.q + ') + ' + m + ' × (−' + -b.q + ') = ' + (n * a.q + m * b.q) + '. They cancel.', 'Relative formula mass = ' + CL.u.f(c.mass(formula), 1) + '.'],
      table: { head: ['Element', 'Atoms in one formula unit'], rows: Object.entries(c.parse(formula).atoms) } };
  },
  steps: ['A formula shows which atoms are in a substance and how many of each.', 'A positive ion and a negative ion join so that the charges add to zero.', 'Swap the charge numbers and simplify: Al³⁺ and O²⁻ give Al₂O₃.', 'Use brackets for more than one group: Ca(OH)₂ has two oxygen and two hydrogen atoms.', 'Names ending in -ide usually have just the two elements. -ate and -ite contain oxygen too; -ate has more.', 'Metals keep their name. A Roman number shows the charge, as in iron(III).'],
  cp: [['The formula of calcium chloride is', ['CaCl₂', 'CaCl', 'Ca₂Cl', 'CaCl₃']], ['How many oxygen atoms are in Ca(OH)₂?', ['2', '1', '4', '3']]],
  qs: ['formulas.write|9 10 E I|Write the formula of magnesium oxide.|MgO|2+ and 2− cancel one to one',
    'formulas.write|9 10 E I|Write the formula of aluminium sulfate.|Al₂(SO₄)₃|Al is 3+ and sulfate 2−;Two Al and three sulfate',
    'formulas.write|9 10 E I|How many atoms are in one formula unit of (NH₄)₂SO₄?|15|2 N and 8 H;1 S and 4 O',
    'formulas.write|9 10 E I|Find the relative formula mass of Ca(OH)₂. Ca = 40, O = 16, H = 1.|74|40 + 2 × (16 + 1)',
    'formulas.name|9 10|Name Na₂SO₄.|sodium sulfate|Na is sodium;SO₄ is sulfate',
    'formulas.name|9 10|Name FeCl₃.|iron(III) chloride|Three Cl⁻ mean iron is 3+',
    'formulas.name|9 10|Which has more oxygen atoms, a sulfite or a sulfate ion?|sulfate|SO₄²⁻ against SO₃²⁻'] });
