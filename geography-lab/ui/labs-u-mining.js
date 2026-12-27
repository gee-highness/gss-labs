(function () {
  const M = window.GEO_MODEL;
  geoLab('mining', 'Mining and minerals', { eswatini: 'mining and its effects', caps: 'resources: minerals and mining in South Africa' }, geoUnit('mining', {
    intro: 'Is it worth digging from the top? Compare the value of the ore with the cost of moving waste rock.',
    model: body => {
      geoCalc(body, [['mi-v', 'Value of 1 tonne of ore', 500, 0, 1000000], ['mi-m', 'Cost to mine 1 tonne of ore', 200, 0, 1000000], ['mi-w', 'Cost to move 1 tonne of waste', 50, 1, 100000]], (v, m, w) => v <= m ? 'The ore is worth less than it costs to mine: no profit.' : `Open cast pays up to ${M.breakEven(v, m, w).toFixed(1)} tonnes of waste for each tonne of ore.`);
      geoPick(body, 'mi-n', 'Mineral', [['Gold', 'Deep mines in the Witwatersrand basin.'], ['Platinum', 'The Bushveld Complex, mainly North West and Limpopo.'], ['Diamonds', 'Kimberley and along the west coast.'], ['Iron ore', 'Sishen, Northern Cape.'], ['Manganese', 'Kalahari field, Northern Cape.'], ['Chrome', 'The Bushveld Complex.'], ['Coal', 'Mpumalanga and Limpopo.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['How coal forms', ['Swamp plants died and were buried without air. Heat and pressure over millions of years turned peat into coal.']],
      ['Ways to mine', ['Surface or open cast mining removes the rock on top. It suits shallow deposits.', 'Shaft mining reaches deep seams by vertical shafts and tunnels. It is costly and dangerous.']],
      ['Why mining matters', ['Its contribution to GDP is several per cent, plus exports, jobs and tax. Statistics South Africa gives the yearly figure.', 'Beneficiation is processing a mineral to add value before selling it, such as cutting diamonds.']],
      ['Costs', ['Silicosis is a lung disease from breathing rock dust.', 'Acid mine drainage: water and air meet sulphide rock and make acid water.', 'Rock falls, damaged land, dust and abandoned mines.']]
    ],
    source: 'Places: Council for Geoscience and Minerals Council South Africa. Ranks change yearly, so check before quoting.',
    check: [['Beneficiation means', ['adding value by processing', 'getting state benefits', 'closing a mine', 'exporting raw ore']], ['Silicosis is caused by', ['rock dust', 'gold', 'water', 'noise']]],
    lesson: { title: 'Mining', both: 1, notes: ['Shallow: open cast. Deep: shafts.', 'South Africa has gold, platinum, chrome and more.', 'Mining brings money and harm.'], quiz: [['Sishen is known for', 'iron ore', ['gold', 'diamonds', 'oil']], ['Coal began as', 'swamp plants', ['lava', 'salt', 'sea shells only']], ['Deep gold is mined by', 'shafts', ['dredging only', 'wells', 'open nets']]] },
    exams: [
      ['x-mi1', 3, ['C5 Minerals and mining'], 'Minerals', 'Name three minerals mined in South Africa and one place for one of them.', ['Two named minerals (1)', 'A third mineral (1)', 'A correct place (1)']],
      ['x-mi2', 3, ['C5 Minerals and mining'], 'Coal', 'How does coal form?', ['Plants die in swamps (1)', 'They are buried without air (1)', 'Heat and pressure over millions of years change them (1)']],
      ['x-mi3', 3, ['C5 Minerals and mining'], 'Two methods', 'Compare open cast and shaft mining.', ['Open cast digs from the surface (1)', 'Shaft mining goes deep by shafts and tunnels (1)', 'One danger or cost of either (1)']],
      ['x-mi4', 3, ['C12 Mining'], 'Economy', 'Give three ways mining helps the South African economy.', ['Share of GDP (1)', 'Jobs (1)', 'Export earnings or tax (1)']],
      ['x-mi5', 3, ['C12 Mining'], 'Beneficiation', 'What is beneficiation and why is it encouraged?', ['Processing to add value (1)', 'Earns more from each tonne (1)', 'Creates local jobs and skills (1)']],
      ['x-mi6', 3, ['C12 Mining'], 'Harm', 'Explain acid mine drainage and one other harm of mining.', ['Sulphide rock meets water and air (1)', 'Acid water with metals pollutes rivers (1)', 'Another harm such as dust or damaged land (1)']]
    ]
  }));
})();
