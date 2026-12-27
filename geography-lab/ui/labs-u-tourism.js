(function () {
  const M = window.GEO_MODEL;
  geoLab('tourism', 'Tourism: gains, costs and limits', { eswatini: 'tourism: growth, impacts and ecotourism', caps: 'economic geography: tourism and development' }, geoUnit('tourism', {
    intro: 'Visitors spend money. How much stays in the area? Then move a resort through its life.',
    model: body => {
      geoCalc(body, [['to-s', 'Visitor spending (E)', 100, 0, 1000000000], ['to-l', 'Share that leaks out (%)', 40, 0, 100], ['to-a', 'Share spent again locally (%)', 25, 0, 90]], (s, l, a) => { const r = M.tourism(s, l, a); return [`Stays at first: E${r.stays.toFixed(0)}.`, `Total effect after re-spending: about E${r.total.toFixed(0)}.`]; });
      geoPick(body, 'to-b', 'Butler model stage', [['1 Exploration', 'A few adventurous visitors and almost no tourist services.'], ['2 Involvement', 'Local people start guest houses and guiding.'], ['3 Development', 'Big firms build; numbers rise fast.'], ['4 Consolidation', 'Tourism is a main part of the economy; growth slows.'], ['5 Stagnation', 'Peak numbers; the place looks tired and crowded.'], ['6 Rejuvenation or decline', 'New attractions revive it, or visitors go elsewhere.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ["Kinds of tourism", ["Coastal tourism uses beaches and the sea. Inland tourism uses mountains, wildlife, culture and history. Ecotourism protects nature."]],
      ['Why tourism grew', ['The growth of tourism comes from more income and paid leave, cheaper flights, better roads and the internet.', 'Promotion and marketing sell a place through adverts, websites and travel shows.', 'A package holiday sells travel and rooms together for one price.']],
      ['Benefits and problems', ['Benefits: jobs, foreign money, roads, support for crafts and parks.', 'Problems: seasonal and low-paid work, money leaking abroad, litter, water use, damage and loss of culture.', 'A honeypot site draws so many visitors that paths, parking and wildlife suffer.', 'A wilderness is wild land with little human change. It is easily harmed.']],
      ['Sustainable tourism and ecotourism', ['Sustainable tourism meets today’s needs without spoiling the place for later.', 'Ecotourism is travel to nature that protects it and benefits local people.', 'Ways: limit numbers, use marked paths, employ and buy locally, save water.']],
      ['Eswatini example: Ezulwini Valley', ['The valley between Mbabane and Manzini has many hotels and craft markets.', 'Mlilwane Wildlife Sanctuary, at its edge, draws nature visitors.', 'Gains: jobs and craft sales. Pressures: traffic, building on farm land and water demand.']]
    ],
    cardsTitle: 'What to know',
    source: 'Butler, R. W. (1980), tourist area life cycle. The multiplier is a simple model, not a forecast.',
    check: [['Money that leaves the area is called', ['leakage', 'a multiplier', 'a package', 'a honeypot']], ['Ecotourism should', ['protect nature and help local people', 'bring as many people as possible', 'avoid local workers', 'take place only in towns']]],
    lesson: { title: 'Tourism', both: 1, notes: ['Tourism brings jobs and money, and pressure.', 'Butler: exploration to rejuvenation or decline.', 'Sustainable tourism limits harm.'], quiz: [['Travel and hotel sold together is a', 'package holiday', ['honeypot', 'wilderness', 'leakage']], ['A very crowded beauty spot is a', 'honeypot site', ['greenbelt', 'wilderness', 'CBD']], ['After stagnation a resort may', 'rejuvenate or decline', ['return to exploration only', 'never change', 'become a mine']]] },
    exams: [
      ['x-to1', 3, ['IG 9 Changing economies', 'EG Tourism'], 'Growth', 'Give three reasons why tourism has grown.', ['More income and leisure (1)', 'Cheaper, faster transport (1)', 'Marketing and the internet (1)']],
      ['x-to2', 4, ['EG Tourism'], 'Impacts', 'For a named area give two benefits and two problems of tourism.', ['A named area with one benefit (1)', 'A second benefit (1)', 'One problem (1)', 'A second problem (1)']],
      ['x-to3', 3, ['EG Tourism'], 'Honeypot', 'Explain how to manage a honeypot site.', ['Marked, surfaced paths (1)', 'Limits, fees or timed entry (1)', 'Parking, bins or education (1)']],
      ['x-to4', 3, ['IG 9 Changing economies'], 'Butler', 'Describe three stages of the Butler model.', ['One stage described (1)', 'A second stage (1)', 'A third stage (1)']]
    ]
  }));
})();
