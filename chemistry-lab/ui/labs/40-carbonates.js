CL.lab({ id: 'carbonates', area: 'acid', title: 'Limestone and carbonates',
  about: 'Heat limestone to make quicklime. Add water to make slaked lime. Change the mass.',
  safety: 'Quicklime and slaked lime burn skin and eyes. Kilns are industrial.', haz: ['calcium oxide', 'calcium hydroxide'],
  leaves: 'impurities in real rock; heat needed',
  in: [['m', 'Mass of limestone (calcium carbonate) in g', 50, 0, 100000000, 10], ['step', 'Step', ['heat it', 'then add water', 'bubble carbon dioxide through limewater']]],
  run: v => { const { f } = CL.u, cao = +(v.m * 56 / 100).toFixed(3);
    if (v.step === 'heat it') return { say: [CL.chem.balance('CaCO3 -> CaO + CO2').text, f(v.m) + ' g gives ' + f(cao) + ' g of quicklime and ' + f(+(v.m - cao).toFixed(3)) + ' g of carbon dioxide.', 'This is thermal decomposition.'] };
    if (v.step === 'then add water') return { say: [CL.chem.balance('CaO + H2O -> Ca(OH)2').text, 'The ' + f(cao) + ' g of quicklime gives ' + f(+(cao * 74 / 56).toFixed(3)) + ' g of slaked lime, with much heat.', 'Farmers use lime or crushed limestone to reduce acid in soil.'] };
    return { say: [CL.chem.balance('Ca(OH)2 + CO2 -> CaCO3 + H2O').text, 'Limewater turns milky: solid calcium carbonate forms. This is the test for carbon dioxide.'] };
  },
  steps: ['Limestone is mainly calcium carbonate.', 'Strong heat splits it into calcium oxide (quicklime) and carbon dioxide.', 'Quicklime and water give calcium hydroxide (slaked lime). Its solution is limewater.', 'Lime and limestone neutralise acid soil and acid waste gas. Limestone also makes cement and is used in the blast furnace.', 'Carbonates fizz with acids, giving carbon dioxide.'],
  cp: [['Heating calcium carbonate gives calcium oxide and', ['carbon dioxide', 'oxygen', 'hydrogen', 'water']], ['Slaked lime is', ['calcium hydroxide', 'calcium oxide', 'calcium carbonate', 'calcium chloride']]],
  qs: ['carbonates.heat|E|What type of reaction splits limestone with heat?|thermal decomposition|One substance gives two',
    'carbonates.heat|E|What mass of CaO comes from 50 g of CaCO₃? M: CaCO₃ 100, CaO 56.|28 g|50 ÷ 100 × 56',
    'carbonates.heat|E|Name the chemical name of quicklime.|calcium oxide|It reacts hotly with water',
    'carbonates.use|E|Why is lime spread on fields?|to reduce acid in the soil|It is a base',
    'carbonates.use|E|Name one building material made with limestone.|cement|Limestone is heated with clay',
    'carbonates.use|E|What is limewater used to test for?|carbon dioxide|It turns milky'] });
