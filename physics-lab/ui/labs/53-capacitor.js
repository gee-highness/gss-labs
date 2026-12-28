PL.lab({ id: 'capacitor', area: 'elec', title: 'Capacitors',
  about: 'Charge two plates. Change their area and gap.',
  safety: 'A capacitor can keep a charge after power is off. Never open a camera, TV or power supply.',
  leaves: 'leakage and the spreading field at the edges of the plates',
  in: [['what', 'Look at', ['two plates', 'a capacitor you know']], ['uF', 'Capacitance in μF', 100, 0.001, 100000, 0.001], ['A', 'Plate area in cm²', 100, 1, 100000, 1], ['d', 'Gap between the plates in mm', 1, 0.01, 100, 0.01], ['V', 'Voltage in V', 12, 0, 1000, 1], ['gap', 'Between the plates', ['air', 'paper', 'glass']]],
  only: { uF: ['a capacitor you know'], A: ['two plates'], d: ['two plates'], gap: ['two plates'] },
  run: v => { const { f } = PL.u; if (v.what !== 'two plates') { const Q = v.uF * 1e-6 * v.V; return { say: ['Charge Q = CV = ' + f(v.uF, 3) + ' μF × ' + f(v.V, 0) + ' V = ' + f(Q * 1000, 4) + ' mC.', 'A capacitor keeps this charge until it is discharged.'] }; } const k = { air: 1, paper: 3.5, glass: 7 }[v.gap], C = k * 8.85e-12 * v.A * 1e-4 / (v.d / 1000), Q = C * v.V, show = x => x === 0 ? '0' : x.toExponential(3);
    return { say: ['Capacitance C = εA ÷ d = ' + show(C) + ' F = ' + f(C * 1e12, 1) + ' pF.', 'Charge Q = CV = ' + show(Q) + ' C.', 'A bigger area or a smaller gap gives more capacitance. A material between the plates also raises it.'], line: { series: [{ name: 'Charge in nC', xs: [0, Math.max(1, v.V)], ys: [0, C * Math.max(1, v.V) * 1e9] }], o: { xlabel: 'Voltage in V', label: 'Charge against voltage', ymin: 0 } } };
  },
  steps: ['A capacitor stores charge on two plates with an insulator between them.', 'C = Q ÷ V, in farads. 1 F = 1 C per volt.', 'For flat plates C = εA ÷ d, with ε about 8.85 × 10⁻¹² F/m for air.', 'Larger area or smaller gap: more capacitance.', 'Capacitors are used in camera flashes, radios and power supplies.'],
  cp: [['Moving the plates closer makes capacitance', ['larger', 'smaller', 'zero', 'unchanged']], ['The unit of capacitance is the', ['farad', 'volt', 'coulomb', 'ohm']]],
  qs: ['capacitor.calc|12|A capacitor holds 1.2 × 10⁻³ C at 12 V. Find its capacitance in μF.|100 μF|C = Q ÷ V;1.2 × 10⁻³ ÷ 12',
    'capacitor.calc|12|A 100 μF capacitor is charged to 12 V. Find the charge in mC.|1.2 mC|Q = CV;100 × 10⁻⁶ × 12',
    'capacitor.calc|12|State two ways to raise the capacitance of a parallel-plate capacitor.|bigger plate area and smaller gap|Area;Gap',
    'capacitor.calc|12|Define capacitance.|the charge stored per volt|Charge;Divided by potential difference'] });
