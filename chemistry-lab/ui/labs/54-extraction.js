CL.lab({ id: 'extraction', area: 'metal', title: 'From ore to metal',
  about: 'Follow iron, aluminium and gold from the ground to the metal. Change the mass of ore.',
  safety: 'Mining and smelting are dangerous industrial work. Old mine dumps and shafts are not places to play. Gold plants use cyanide, a deadly poison.',
  leaves: 'rock mixed with the ore; energy and money costs in numbers',
  in: [['m', 'Metal', ['iron', 'aluminium', 'gold']], ['ore', 'Mass of pure ore mineral in tonnes (iron and aluminium)', 1000, 0, 1000000, 100], ['g', 'Grade of gold ore in grams per tonne', 5, 0, 100, 0.5], ['rock', 'Rock mined for gold in tonnes', 1000, 0, 10000000, 100]],
  only: { ore: ['iron', 'aluminium'], g: ['gold'], rock: ['gold'] },
  run: v => { const { f } = CL.u, harm = 'Mining brings jobs and money. It also leaves dumps and holes, and can pollute water and air.';
    if (v.m === 'gold') return { say: ['Gold is unreactive, so it is found as the metal, in tiny grains.', f(v.rock) + ' t of rock at ' + f(v.g) + ' g/t holds ' + f(+(v.rock * v.g / 1000).toFixed(3)) + ' kg of gold.', 'Steps: mine, crush, dissolve the gold (a cyanide solution is used in closed plants), take it back out, and refine.', harm] };
    if (v.m === 'iron') return { say: ['Ore mineral: haematite, Fe₂O₃. Reducing agent: carbon monoxide from coke, in a blast furnace.', CL.chem.balance('Fe2O3 + CO -> Fe + CO2').text, f(v.ore) + ' t of Fe₂O₃ gives at most ' + f(+(v.ore * 112 / 160).toFixed(2)) + ' t of iron.', 'Limestone removes sandy rock as slag.', harm] };
    return { say: ['Ore mineral: aluminium oxide from bauxite. Aluminium is above carbon in reactivity, so electrolysis is used.', CL.chem.balance('Al2O3 -> Al + O2').text, f(v.ore) + ' t of Al₂O₃ gives at most ' + f(+(v.ore * 54 / 102).toFixed(2)) + ' t of aluminium.', 'The oxide is dissolved in molten cryolite to lower the temperature. It still uses much electricity, so recycling saves energy.', harm] };
  },
  steps: ['A mineral is a natural compound or element in the Earth’s crust. An ore is rock with enough of it to be worth mining.', 'Metals below carbon in reactivity are reduced from their ores by carbon or carbon monoxide.', 'Metals above carbon, such as aluminium, need electrolysis.', 'In the blast furnace coke burns, carbon monoxide reduces iron(III) oxide, and limestone takes away impurities as slag.', 'Very unreactive metals such as gold and platinum are found as metals.', 'South Africa mines gold, platinum, iron, manganese, chromium and coal. Mining affects land, water, health and the economy.'],
  cp: [['Aluminium is extracted by', ['electrolysis', 'heating with carbon', 'panning', 'filtering']], ['In the blast furnace, iron oxide is', ['reduced', 'oxidised', 'dissolved', 'melted only']]],
  qs: ['extraction.ore|11|What is an ore?|rock with enough mineral to be worth mining|Mineral alone is not enough',
    'extraction.ore|11|Why is gold found as the metal itself?|it is very unreactive|It does not form compounds easily',
    'extraction.furnace|9 E I|Name the reducing gas in the blast furnace.|carbon monoxide|It takes oxygen from the ore',
    'extraction.furnace|9 E I|160 t of Fe₂O₃ holds 112 t of iron. How much iron is in 1000 t?|700 t|112 ÷ 160 × 1000',
    'extraction.furnace|9 E I|Why is limestone added to the blast furnace?|to remove impurities as slag|Lime joins with sand',
    'extraction.impact|11|Give one harm that mining can do to the environment.|it pollutes water|Dumps can leak acid and metals',
    'extraction.impact|11|Give one reason to recycle aluminium.|it saves energy|Making it from ore uses much electricity'] });
