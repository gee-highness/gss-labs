(function () {
  const M = window.GEO_MODEL;
  geoLab('trade', 'Trade, aid and ways to develop', { eswatini: 'development: trade and aid', caps: 'development geography: trade, aid and development frameworks' }, geoUnit('trade', {
    intro: 'If your exports get cheaper and imports dearer, you must sell more to buy the same.',
    model: body => {
      geoCalc(body, [['td2-x', 'Export price index', 110, 0, 10000], ['td2-m', 'Import price index', 125, 1, 10000]], (x, m) => `Terms of trade: ${M.termsOfTrade(x, m).toFixed(0)}. ${M.termsOfTrade(x, m) < 100 ? 'Worse than the base year.' : 'As good as or better than the base year.'}`);
      geoPick(body, 'td2-v', 'View of development', [['Rostow’s model', 'Five stages from traditional society to high mass consumption. Criticised: it copies rich Western history.'], ['Core and periphery', 'A rich core draws resources and people from a poorer edge. Trade can widen or narrow the gap.'], ['Sustainability model', 'Balance economy, society and environment so later generations are not robbed.'], ['Community-based development', 'Local people choose and run small projects.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['Trade', ['Commodities are raw goods such as sugar, maize or platinum. Their prices swing.', 'Balance of trade is exports minus imports. Terms of trade compare their prices.', 'Free trade removes trade barriers such as tariffs and quotas.', 'Subsidies help home producers and can undercut others.', 'Fair trade pays producers a set minimum and a premium.', 'Export-led development grows by selling abroad.', 'Blocs such as SADC and SACU ease trade among members.']],
      ['Aid and debt', ['Bilateral aid is from one government to another; multilateral aid goes through bodies like the UN.', 'Humanitarian aid meets emergencies. Technical aid sends skills.', 'Conditional or tied aid must be spent as the giver says.', 'Positive and negative effects: it saves lives and builds; it can bring debt, dependence and lower local prices.', 'Debt relief frees money for health and schools.']],
      ['History', ['Colonial history left many countries selling raw materials to former rulers.']]
    ],
    source: 'Rostow (1960). World Trade Organization and UN Conference on Trade and Development definitions.',
    check: [['A tariff is', ['a tax on imports', 'a gift', 'a type of aid', 'a port']], ['Aid that is tied', ['must be spent as the giver says', 'has no conditions', 'is always a loan of food', 'comes from charities only']]],
    lesson: { title: 'Trade and aid', both: 1, notes: ['Terms of trade compare prices.', 'Barriers protect and restrict.', 'Aid helps but has costs.'], quiz: [['Raw sugar is a', 'commodity', ['service', 'tariff', 'subsidy']], ['Money to help farmers at home is a', 'subsidy', ['quota', 'tariff', 'debt']], ['Flood rescue aid is', 'humanitarian', ['tied only', 'technical only', 'export']]] },
    exams: [
      ['x-tr1', 3, ['C11 Trade and development'], 'Terms of trade', 'Export prices index 90 and import prices 120. Calculate the terms of trade and interpret.', ['90 ÷ 120 × 100 (1)', '= 75 (1)', 'The country must export more to buy the same imports (1)']],
      ['x-tr2', 3, ['C11 Trade and development'], 'Barriers', 'Explain two trade barriers and one effect of fair trade.', ['Tariff (1)', 'Quota (1)', 'Fair trade gives producers a steadier income (1)']],
      ['x-tr3', 3, ['C11 Trade and development'], 'Commodities', 'Why is relying on one commodity risky?', ['Prices change (1)', 'Drought or disease may cut supply (1)', 'Income and jobs then fall together (1)']],
      ['x-tr4', 3, ['C11 Development aid'], 'Kinds', 'Distinguish humanitarian, technical and tied aid.', ['Humanitarian: emergency relief (1)', 'Technical: skills and training (1)', 'Tied: spent as the donor requires (1)']],
      ['x-tr5', 3, ['C11 Development aid'], 'Effects', 'Give one positive and two negative effects of aid.', ['Saves lives or builds services (1)', 'Dependence (1)', 'Debt, waste or harm to local markets (1)']],
      ['x-tr6', 3, ['C11 Development aid'], 'Debt relief', 'How can debt relief help development?', ['Less money goes to repayments (1)', 'More for health and education (1)', 'It helps if well governed (1)']],
      ['x-tr7', 3, ['C11 Frameworks for development'], 'Rostow', 'Describe Rostow’s model and give one criticism.', ['Countries pass through stages (1)', 'From traditional to mass consumption (1)', 'Based on Western history or ignores outside forces (1)']],
      ['x-tr8', 3, ['C11 Frameworks for development'], 'Core and periphery', 'Explain the core and periphery idea.', ['A rich core dominates (1)', 'Resources and people flow to it (1)', 'The periphery stays poorer (1)']],
      ['x-tr9', 3, ['C11 Frameworks for development'], 'Community', 'Give two strengths of community-based development and one limit.', ['Meets local needs (1)', 'Local skills and ownership (1)', 'Small scale or short of funds (1)']]
    ]
  }));
})();
