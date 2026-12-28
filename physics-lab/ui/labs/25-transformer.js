PL.lab({ id: 'transformer', area: 'elec', title: 'Transformers and the grid',
  about: 'Step the voltage up for a long line and down for a home. Compare the power lost.',
  safety: 'Power lines and substations carry deadly voltages. Stay well away.',
  leaves: 'losses inside the transformers and the line’s effect on the voltage at the far end',
  in: [['Vp', 'Primary voltage in V', 230, 1, 400000, 1], ['Np', 'Turns on the primary', 1000, 1, 100000, 1], ['Ns', 'Turns on the secondary', 50, 1, 100000, 1], ['P', 'Power sent along a line in kW', 100, 1, 100000, 1], ['kV', 'Line voltage in kV', 11, 0.4, 765, 0.1], ['R', 'Resistance of the line in Ω', 5, 0.1, 100, 0.1], ['supply', 'Supply', ['alternating (AC)', 'steady (DC)']]],
  run: v => { const { f } = PL.u; if (v.supply.startsWith('steady')) return { say: ['A steady current gives a steady field. The flux does not change, so there is no voltage on the secondary.'] };
    const Vs = v.Vp * v.Ns / v.Np, I = v.P / v.kV, loss = I * I * v.R;
    return { say: ['Vs ÷ Vp = Ns ÷ Np, so Vs = ' + f(Vs, 2) + ' V. This is a step-' + (Vs > v.Vp ? 'up' : 'down') + ' transformer.', 'Line current I = P ÷ V = ' + f(I, 2) + ' A.', 'Power lost in the line = I²R = ' + f(loss, 0) + ' W' + (loss < v.P * 1000 ? ', which is ' + f(loss / (v.P * 1000) * 100, 2) + '% of the power.' : '. That is more than the power sent, so this line cannot carry it.'), 'Ten times the voltage gives a tenth of the current and a hundredth of the loss.'],
      bars: { label: 'Power lost in watts at your line voltage and at ten times that voltage', cats: ['Your voltage', 'Ten times higher'], series: [{ name: 'Loss in W', values: [loss, loss / 100] }] } };
  },
  steps: ['A transformer has two coils on a soft-iron core. Alternating current in the primary makes a changing field. That induces a voltage in the secondary.', 'Vs ÷ Vp = Ns ÷ Np. If it loses no power, VpIp = VsIs.', 'Step-up raises the voltage. Step-down lowers it.', 'The grid sends power at high voltage, so the current is small and the loss I²R is small.', 'It only works with alternating current.'],
  cp: [['A transformer works with', ['alternating current only', 'direct current only', 'both kinds', 'no current']], ['High voltage on power lines is used to', ['cut energy loss', 'make the wires warm', 'speed up the current', 'save wire colour']]],
  qs: ['transformer.ratio|12 E I|A transformer has 1 000 primary turns and 50 secondary turns. The input is 230 V. Find the output.|11.5 V|Vs = 230 × 50 ÷ 1 000',
    'transformer.ratio|12 E I|Is a transformer with more secondary than primary turns step-up or step-down?|step-up|The voltage rises',
    'transformer.ratio|12 E I|A perfect transformer takes 2 A at 230 V and gives 46 V. Find the output current.|10 A|VpIp = VsIs;460 = 46 × I',
    'transformer.grid|9 E|Power of 100 kW goes at 11 kV through a 5 Ω line. Find the power lost, to the nearest watt.|413 W|I = 9.09 A;I² × 5',
    'transformer.grid|9 E|Why is a step-down transformer used near homes?|to make the voltage safe to use|The line voltage is very high;Homes need 230 V',
    'transformer.grid|9 E|What metal are the cores of transformers made from?|soft iron|It magnetises and loses it easily'] });
