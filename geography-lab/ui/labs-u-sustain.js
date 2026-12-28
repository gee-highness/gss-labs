(function () {
  geoLab('sustain', 'Sustainable development', { eswatini: 'economic development: sustainable development', caps: 'resources and sustainability' }, geoUnit('sustain', {
    intro: 'A project must work for money, for people and for nature. Test a plan against all three.',
    model: body => geoPick(body, 'su-p', 'Plan', [['Dam for irrigation', 'Economic: more crops and jobs. Social: farmers gain, but families may move. Environmental: river life changes.'], ['Solar mini-grid', 'Economic: cost to build, cheap to run. Social: light for homes and clinics. Environmental: little pollution.'], ['New open cast mine', 'Economic: income and jobs. Social: health risks and moving. Environmental: land and water damage. It ends when the mineral runs out.'], ['Community ecotourism', 'Economic: local income. Social: local people decide. Environmental: a reason to protect nature.']], ([, t]) => window.GEO.h('p', { text: t })),
    cards: [
      ['Meaning', ['Sustainable development meets the needs of today without stopping future generations from meeting theirs.', 'Its three pillars are economic, social and environmental.']],
      ['Threats', ['Pollution, resource depletion, habitat destruction and climate change, both local and global.']],
      ['Strategies', ['Social: education and awareness, community involvement and inclusive policies.', 'Economic: a green economy, renewable energy, fair trade and support for local business.', 'Environmental: conserve resources, cut waste and use renewable energy.']],
      ['Benefits', ['Less climate change, resources that last, lower costs, equity, better health and less poverty.']],
      ['Case study: Lower Usuthu, Eswatini', ['The Lower Usuthu project takes river water to small farms near Siphofaneni.', 'Farmers grow sugar cane and food crops together in companies.', 'Judge it on all three pillars: income, who gains, and effects on soil and water.']]
    ],
    source: 'Definition: World Commission on Environment and Development (1987). Project: Eswatini Water and Agricultural Development Enterprise.',
    check: [['The three pillars are economic, social and', ['environmental', 'electrical', 'educational', 'equal']], ['Sustainable development thinks about', ['future generations too', 'this year only', 'mining only', 'the past only']]],
    lesson: { title: 'Sustainable development', notes: ['Three pillars.', 'Threats and strategies.', 'Judge a project on all three.'], quiz: [['Using up a mineral is', 'resource depletion', ['recycling', 'equity', 'awareness']], ['Fairness between people is', 'equity', ['depletion', 'leakage', 'adit']], ['Clearing a wetland is', 'habitat destruction', ['conservation', 'fair trade', 'mitigation']]] },
    exams: [
      ['x-su1', 4, ['EG Sustainable development'], 'Meaning', 'Define sustainable development and name its three pillars.', ['Meets present needs without harming those of future generations (1)', 'Economic (1)', 'Social (1)', 'Environmental (1)']],
      ['x-su2', 4, ['EG Sustainable development'], 'Strategies', 'Describe two social and two economic or environmental strategies.', ['A first social strategy, such as education (1)', 'A second, such as community involvement (1)', 'An economic or environmental one, such as renewable energy (1)', 'Another, such as cutting waste or fair trade (1)']],
      ['x-su3', 8, ['EG Sustainable development'], 'A project', 'Evaluate a named sustainable development project.', ['Names a real project and its place (1)', 'Says what it does (1)', 'An economic benefit (1)', 'A social benefit (1)', 'An environmental effect (1)', 'A problem or cost (1)', 'How the problem could be reduced (1)', 'A judgement of how sustainable it is (1)']],
      ['x-mn1', 4, ['EG Mining'], 'Methods', 'Describe two surface and two underground mining methods.', ['Open cast or strip mining (1)', 'Quarrying or panning (1)', 'Shaft mining (1)', 'Adit or drift mining (1)']],
      ['x-mn2', 4, ['EG Mining'], 'Impacts', 'Give two benefits and two harms of mining for people and environment.', ['Jobs (1)', 'Better roads or services (1)', 'Displacement or health harm (1)', 'Damaged land, water or air (1)']],
      ['x-mn3', 3, ['EG Mining'], 'Factors', 'Explain three factors that decide whether a mineral is mined.', ['Geology or depth (1)', 'Ore content and quantity (1)', 'Price and market (1)']],
      ['x-mp1', 4, ['EG Marine processes'], 'Stacks', 'Explain how a cave becomes a stack and then a stump.', ['Waves enlarge the cave (1)', 'It breaks through as an arch (1)', 'The roof collapses, leaving a stack (1)', 'The stack wears to a stump (1)']],
      ['x-mp2', 3, ['EG Marine processes'], 'Longshore drift', 'Explain the movement of sand by longshore drift.', ['Waves arrive at an angle (1)', 'Swash carries sand up the beach at that angle (1)', 'Backwash runs straight down (1)']],
      ['x-mp3', 4, ['EG Marine processes'], 'Protection', 'Describe two ways to manage coastal erosion with a drawback of each.', ['Sea wall or rock armour (1)', 'Its drawback: cost or appearance (1)', 'Groynes (1)', 'Their drawback: less sand further along (1)']]
    ]
  }));
})();
