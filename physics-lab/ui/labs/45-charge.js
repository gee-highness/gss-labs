PL.lab({ id: 'charge', area: 'elec', title: 'Static charge',
  about: 'Rub a ruler, touch two charged balls, then earth a tanker.',
  safety: 'Do not shelter under trees in a storm. Lightning kills.',
  leaves: 'charge leaking into damp air',
  in: [['q1', 'Charge on ball 1 in nC', 6, -100, 100, 0.1], ['q2', 'Charge on ball 2 in nC', -2, -100, 100, 0.1], ['rod', 'Rub a plastic ruler with', ['wool', 'nothing']], ['tank', 'Fuel tanker', ['earth wire joined', 'no earth wire']]],
  run: v => { const { f } = PL.u, each = (v.q1 + v.q2) / 2, moved = Math.abs(v.q1 - each) * 1e-9 / 1.6e-19;
    return { say: ['Balls touch and part: charge is shared equally. Each has (' + f(v.q1, 1) + ' + ' + f(v.q2, 1) + ') ÷ 2 = ' + f(each, 2) + ' nC.', 'Electrons moved: about ' + moved.toExponential(2) + '.', v.rod === 'wool' ? 'Rubbing moves electrons from the wool to the ruler. The ruler is negative, the wool positive. It can pick up small paper pieces, because the paper’s charges shift.' : 'With no rubbing, no electrons move and the ruler stays neutral.', v.tank === 'earth wire joined' ? 'Charge flows safely to the ground.' : 'Charge builds up. A spark could set the fuel on fire.'] };
  },
  steps: ['There are two kinds of charge. Protons are positive and electrons negative.', 'Like charges repel, unlike charges attract.', 'In solids only electrons move. Gaining electrons makes a body negative.', 'Charge is conserved. Charge comes in steps of 1.6 × 10⁻¹⁹ C.', 'A charged object can pull a neutral one because charge inside it shifts.', 'Earthing lets charge flow to the ground. Lightning is a huge spark.'],
  cp: [['A rod that gains electrons becomes', ['negative', 'positive', 'neutral', 'magnetic']], ['Two positive charges will', ['repel', 'attract', 'do nothing', 'join']]],
  qs: ['charge.static|8 10 E I|What particles move when you rub a ruler with wool?|electrons|Protons stay in the nucleus',
    'charge.static|8 10 E I|Two negative balloons are brought close. What happens?|they repel|Like charges',
    'charge.static|8 10 E I|Why is a tanker earthed when it unloads fuel?|to stop charge building up and making a spark|Charge leaks away;No spark',
    'charge.static|8 10 E I|Name the unit of charge.|coulomb|It is written C',
    'charge.quant|10|Identical balls with +6 nC and −2 nC touch. Find the charge on each.|2 nC|Total 4 nC;Share equally',
    'charge.quant|10|How many electrons make 1.6 × 10⁻¹⁹ C?|1|This is the basic step of charge',
    'charge.quant|10|State the principle of charge quantization.|charge comes only in whole multiples of the electron charge|Whole numbers;Of 1.6 × 10⁻¹⁹ C'] });
