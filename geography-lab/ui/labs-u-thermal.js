(function () {
  const M = window.GEO_MODEL;
  geoLab('thermal', 'Coal, electricity and energy choices', { eswatini: 'energy resources, coal mining and thermal power', caps: 'economic geography: energy sources and energy management' }, geoUnit('thermal', {
    intro: 'Follow energy from coal to your socket. Then compare what each power source gives and costs.',
    model: body => {
      geoCalc(body, [['th-m', 'Electricity made (MWh)', 1, 0, 1000000], ['th-e', 'Power station efficiency (%)', 35, 10, 60], ['th-j', 'Energy in each kg of coal (MJ)', 20, 5, 35]], (m, e, j) => [`Coal burnt: ${Math.round(M.coalKg(m, e, j)).toLocaleString()} kg.`, `Carbon dioxide: ${Math.round(M.co2Kg(m, e)).toLocaleString()} kg.`]);
      geoPick(body, 'th-s', 'Energy source', [
        ['Coal', 'Cheap where coal is near and runs day and night. Gives much carbon dioxide, and gases that cause acid rain.'],
        ['Nuclear', 'Splits uranium. Low carbon and steady, but costly to build and leaves radioactive waste. Koeberg near Cape Town is a nuclear station.'],
        ['Hydroelectric', 'Falling water turns turbines. Renewable, but dams flood land and drought cuts output.'],
        ['Wind', 'Renewable and quick to build. Output rises and falls with the wind, so storage or backup is needed.'],
        ['Solar', 'Renewable. No power at night without batteries.'],
        ['Geothermal', 'Heat from deep rocks, used in places such as Kenya. Steady, but only where rocks are hot enough near the surface.'],
        ['Tidal', 'Tides turn turbines. Predictable, but few sites and it changes coasts.'],
        ['Biogas and fuelwood', 'Biogas comes from rotting dung and waste. Fuelwood is wood burnt for heat and cooking; cutting too much strips land.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ["More mining methods and impacts", ["Factors: geology, ore content, quantity, quality, price and market.", "Surface methods: open cast or strip mining, quarrying for stone, and panning in rivers.", "Underground: shaft, adit (a level entrance in a hillside) and drift mine (a sloping one). Drilling and pumping bring up oil and gas.", "Good impacts: jobs and roads.", "Bad impacts: displacement of communities and inequality.", "Also land degradation, water contamination, air pollution and biodiversity loss."]],
      ["World energy", ["Oil, coal and natural gas are non-renewable and still supply most world energy.", "World energy is uneven. Much oil and gas lies in the Middle East and Russia. China, India and the United States have much coal."]],
      ['From coal to electricity', ['Coal is mined underground or by open cast mining, which strips the land on top.', 'A thermal station burns coal in a boiler. Steam turns a turbine, which drives a generator.', 'Cooling towers let out water vapour, not smoke.']],
      ['Harm and help', ['Sulphur and nitrogen oxides make acid rain, which harms soils, crops and water.', 'Impact on people: jobs and power, but dust, lung disease and lost farm land.', 'A carbon footprint is the greenhouse gas caused by a person, product or country.']],
      ['Supply and security', ['An energy mix is the share of each source. Energy security means a reliable supply people can afford.', 'Africa’s energy crisis: many homes have no power, supply is unreliable and many rely on fuelwood.', 'Exploitation is the use of a resource. Depletion is running it down faster than it forms.']],
      ['Managing energy in South Africa', ['Changing energy needs: more people and industry, and a move from coal.', 'A green economy grows with less pollution and waste.', 'Role of government: policy, building capacity, supporting renewables.', 'Role of business and individuals: save power, use efficient equipment, add solar.']]
    ],
    cardsTitle: 'What to know',
    source: 'CO₂ factor 96.1 kg per GJ: IPCC 2006 Guidelines, sub-bituminous coal. MWh is energy; MW is power.',
    check: [['In a thermal station the turbine is turned by', ['steam', 'smoke', 'coal directly', 'wind']], ['Which is low carbon but not renewable?', ['nuclear', 'wind', 'solar', 'coal']]],
    lesson: { title: 'Energy and power stations', both: 1, notes: ['Boiler, turbine, generator.', 'Renewable sources are not used up.', 'Security means reliable, affordable supply.'], quiz: [['Acid rain comes mainly from', 'sulphur and nitrogen oxides', ['oxygen', 'water vapour', 'dust only']], ['Biogas is made from', 'rotting waste', ['uranium', 'tides', 'hot rocks']], ['Koeberg is a', 'nuclear station', ['dam', 'coal mine', 'wind farm']]] },
    exams: [
      ['x-th1', 3, ['EG Energy resources'], 'Thermal power', 'Describe how coal is turned into electricity.', ['Coal burns in a boiler to make steam (1)', 'Steam turns a turbine (1)', 'The turbine drives a generator (1)']],
      ['x-th2', 4, ['EG Mining'], 'Effects', 'Give two benefits and two harms of coal mining for people.', ['Jobs (1)', 'Power or income (1)', 'Dust and disease (1)', 'Loss of land or polluted water (1)']],
      ['x-th3', 3, ['EG Energy resources'], 'Acid rain', 'Explain how acid rain forms and one effect.', ['Burning coal releases sulphur dioxide and nitrogen oxides (1)', 'They join water in the air to make acids (1)', 'It harms crops, soils, lakes or buildings (1)']],
      ['x-th4', 3, ['EG Energy resources'], 'Renewables', 'Name two renewable sources and define renewable.', ['A first, such as solar or wind (1)', 'A second, such as hydro or biogas (1)', 'It is replaced as fast as it is used (1)']],
      ['x-th5', 3, ['EG Energy resources'], 'Fuelwood', 'Why do many households use fuelwood, and what problem follows?', ['Cheap or free and no grid power (1)', 'Trees are cut faster than they grow (1)', 'Soil erosion or smoke harming health (1)']],
      ['x-th15', 3, ['EG Energy resources'], 'Energy crisis', 'Describe the energy crisis in many parts of Africa and suggest one solution.', ['Many homes lack power or supply fails (1)', 'Reliance on fuelwood (1)', 'A solution such as solar, mini-grids or shared grids (1)']],
      ['x-th6', 3, ['C11 Using resources'], 'Depletion', 'Explain resource exploitation, depletion and one way to slow depletion.', ['Exploitation: using a resource (1)', 'Depletion: using it up (1)', 'Recycle, save or switch to renewables (1)']],
      ['x-th7', 3, ['C11 Using resources'], 'Sustainable use', 'What is sustainable use of a resource? Give two examples.', ['Use that leaves enough for the future (1)', 'First example (1)', 'Second example (1)']],
      ['x-th8', 2, ['C11 Using resources'], 'Renewable or not', 'Classify coal and sunlight and say why.', ['Coal is non-renewable: it forms over millions of years (1)', 'Sunlight is renewable (1)']],
      ['x-th9', 3, ['C11 Conventional and other energy'], 'Conventional', 'What is meant by conventional energy? Give two examples.', ['The long-used main sources (1)', 'Coal or oil (1)', 'Gas or nuclear (1)']],
      ['x-th10', 3, ['C11 Conventional and other energy'], 'Nuclear', 'Give one advantage and two disadvantages of Koeberg’s kind of power.', ['Low carbon or steady (1)', 'Radioactive waste (1)', 'Costly or accident risk (1)']],
      ['x-th11', 3, ['C11 Conventional and other energy'], 'Coal use', 'Calculate the coal needed for 2 MWh at 40% efficiency with coal of 24 MJ per kg.', ['2 MWh = 7200 MJ (1)', 'Fuel energy = 7200 ÷ 0.4 = 18 000 MJ (1)', '18 000 ÷ 24 = 750 kg (1)']],
      ['x-th12', 3, ['C11 Energy management in South Africa'], 'Changing needs', 'Why is South Africa changing its energy mix?', ['Old coal stations and power cuts (1)', 'Carbon emissions and pollution (1)', 'Wind and sun have become cheaper (1)']],
      ['x-th13', 3, ['C11 Energy management in South Africa'], 'Roles', 'Give one energy action each for government, business and individuals.', ['Government: policy or licences for renewables (1)', 'Business: efficient equipment or own solar (1)', 'Individual: switch off and save (1)']],
      ['x-th14', 3, ['C11 Energy management in South Africa'], 'Green economy', 'What is a green economy and how can it cut a carbon footprint?', ['Growth with less harm to the environment (1)', 'Uses cleaner energy (1)', 'Wastes less and recycles (1)']]
    ]
  }));
})();
