CL.lab({ id: 'fuels', area: 'carbon', title: 'Fuels',
  about: 'Split crude oil by boiling point. Burn a fuel with plenty of air or too little.',
  safety: 'A heater or fire in a closed room makes carbon monoxide, which kills without warning. Never make or heat fuels yourself.', haz: ['carbon monoxide', 'hexane', 'methanol'],
  leaves: 'soot and other products; exact fraction temperatures',
  in: [['do', 'What to do', ['split crude oil', 'burn a fuel', 'biodiesel']], ['n', 'Carbons in the fuel', 3, 1, 20, 1], ['air', 'Air supply', ['plenty', 'too little']]],
  only: { n: ['burn a fuel'], air: ['burn a fuel'] },
  run: v => { if (v.do === 'split crude oil') return { say: ['Fractional distillation: oil is heated and the vapour rises up a tower that is cooler at the top.', 'Small molecules with low boiling points come off at the top.'], table: { head: ['Fraction (top first)', 'Use'], rows: [['refinery gas', 'bottled gas for cooking'], ['petrol (gasoline)', 'cars'], ['naphtha', 'making chemicals'], ['paraffin (kerosene)', 'jet fuel, lamps'], ['diesel (gas oil)', 'trucks'], ['fuel oil', 'ships, heating'], ['lubricating oil', 'oils and waxes'], ['bitumen', 'roads']] } };
    if (v.do === 'biodiesel') return { say: ['Vegetable oil + methanol → biodiesel (esters) + glycerol, with an alkali catalyst. Industry does this; methanol is a poison.', 'It comes from plants, which took in carbon dioxide as they grew. Farming them uses land and water.'] };
    const n = Math.round(v.n), H = 2 * n + 2, f = 'C' + (n > 1 ? n : '') + 'H' + H;
    return { say: v.air === 'plenty' ? [CL.chem.balance(f + ' + O2 -> CO2 + H2O').text, 'Complete burning: carbon dioxide and water. One molecule of fuel needs ' + CL.u.f(n + H / 4) + ' molecules of O₂.'] : [CL.chem.balance(f + ' + O2 -> CO + H2O').text, 'Incomplete burning: carbon monoxide (poisonous) or soot forms, with less heat.'] };
  },
  steps: ['Coal, natural gas and petroleum are fossil fuels. Natural gas is mainly methane.', 'Petroleum is a mixture of hydrocarbons, split by fractional distillation.', 'Complete burning gives carbon dioxide and water. Burning in little air gives carbon monoxide and soot.', 'For CₓHᵧ, the oxygen molecules needed are x + y ÷ 4.', 'Biofuels such as ethanol and biodiesel come from plants.'],
  cp: [['Which fraction comes off at the top of the tower?', ['refinery gas', 'bitumen', 'diesel', 'fuel oil']], ['Burning fuel in little air can make', ['carbon monoxide', 'oxygen', 'nitrogen only', 'hydrogen peroxide']]],
  qs: ['fuels.oil|12 E I|What method splits crude oil?|fractional distillation|By boiling point',
    'fuels.oil|12 E I|Give the main compound in natural gas.|methane|CH₄',
    'fuels.oil|12 E I|Give one use of bitumen.|making roads|It is the heaviest fraction',
    'fuels.burn|12 I|How many O₂ molecules burn one C₃H₈ completely?|5|3 + 8 ÷ 4',
    'fuels.burn|12 I|Name the poisonous gas from incomplete burning.|carbon monoxide|It has no smell',
    'fuels.burn|12 I|What is biodiesel made from?|vegetable oil|It reacts with an alcohol'] });
