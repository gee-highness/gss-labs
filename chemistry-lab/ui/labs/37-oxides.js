CL.lab({ id: 'oxides', area: 'acid', title: 'Oxides',
  about: 'Burn a metal or a non-metal. Then test what the oxide does in water.',
  safety: 'Never look straight at burning magnesium. Sulfur dioxide and carbon monoxide are toxic: burning sulfur needs a fume cupboard.', haz: ['magnesium', 'sulfur dioxide', 'carbon monoxide', 'calcium oxide'],
  leaves: 'oxides that do not dissolve still react with acids or bases',
  in: [['x', 'Burn', ['magnesium', 'calcium', 'sodium', 'aluminium', 'zinc', 'carbon (plenty of air)', 'carbon (little air)', 'sulfur']]],
  run: v => { const R = { magnesium: ['Mg + O2 -> MgO', 'basic'], calcium: ['Ca + O2 -> CaO', 'basic'], sodium: ['Na + O2 -> Na2O', 'basic'], aluminium: ['Al + O2 -> Al2O3', 'amphoteric'], zinc: ['Zn + O2 -> ZnO', 'amphoteric'], 'carbon (plenty of air)': ['C + O2 -> CO2', 'acidic'], 'carbon (little air)': ['C + O2 -> CO', 'neutral'], sulfur: ['S + O2 -> SO2', 'acidic'] }[v.x], r = CL.chem.balance(R[0]);
    const what = { basic: 'A basic oxide: it neutralises acids. Those that dissolve turn litmus blue.', acidic: 'An acidic oxide: in water it gives an acid and turns litmus red.', amphoteric: 'Amphoteric: it reacts with acids and with alkalis.', neutral: 'Neutral: it reacts with neither. Carbon monoxide is poisonous and has no smell.' }[R[1]];
    return { say: [r.text, what, v.x === 'magnesium' ? 'Mass: 24 g of magnesium gains 16 g of oxygen, giving 40 g.' : 'The oxide weighs more than the element you burned.'] };
  },
  steps: ['Burning an element in oxygen makes its oxide. It gains mass.', 'Metal oxides are usually basic. Non-metal oxides are usually acidic.', 'Aluminium oxide and zinc oxide are amphoteric.', 'Carbon monoxide and water are neutral oxides.', 'Sulfur dioxide and nitrogen oxides make acid rain.'],
  cp: [['Which oxide is basic?', ['magnesium oxide', 'sulfur dioxide', 'carbon dioxide', 'carbon monoxide']], ['An amphoteric oxide reacts with', ['acids and alkalis', 'neither', 'water only', 'metals only']]],
  qs: ['oxides.type|9 E|Is carbon dioxide acidic or basic?|acidic|It is a non-metal oxide',
    'oxides.type|9 E|Name an amphoteric oxide.|zinc oxide|Aluminium oxide is another',
    'oxides.type|9 E|Name a neutral oxide of carbon.|carbon monoxide|It is also poisonous',
    'oxides.burn|9 E|Name the product when magnesium burns in air.|magnesium oxide|A white powder',
    'oxides.burn|9 E|24 g of magnesium makes 40 g of oxide. What mass of oxygen joined?|16 g|40 − 24',
    'oxides.burn|9 E|What gas forms when sulfur burns?|sulfur dioxide|It is toxic and acidic'] });
