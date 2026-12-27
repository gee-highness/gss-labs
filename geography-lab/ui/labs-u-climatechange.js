(function () {
  geoLab('climatechange', 'Causes of climate change', { eswatini: 'climate change: evidence, causes and responses', caps: 'climatology: climate change' }, geoUnit('climatechange', {
    intro: 'Climate has changed before. Weigh each cause against the warming of the last 150 years.',
    model: body => geoPick(body, 'cc-c', 'Cause', [['Orbital changes', 'Changes in Earth’s orbit and tilt work over tens of thousands of years. Too slow to explain recent warming.'], ['Sunspots', 'The Sun’s output varies slightly in an 11-year cycle. It has not risen with the recent warming.'], ['Volcanoes', 'Large eruptions cool the planet for a year or two.'], ['Greenhouse gases', 'Burning fuels, clearing forest and farming add gases. This is the main cause of the recent warming (IPCC AR6).']], ([, t]) => window.GEO.h('p', { text: t })),
    cards: [
      ["Older clues", ["Historic writings and paintings show past weather, such as frozen rivers that now stay open."]],
      ['Evidence', ['Ice cores trap old air and show past gas and temperature.', 'Sea ice in the Arctic has shrunk. Glaciers retreat.', 'Thermometer records, sea level and tree rings agree.']],
      ['Effects', ['More heatwaves, changing rain, rising seas, stress on crops and nature.', 'Melting sea ice hardly raises sea level; land ice and warmer water do.']],
      ['Responses', ['Mitigation cuts emissions. Adaptation copes with change.', 'International agreements: the UN climate convention (1992), the Kyoto Protocol (1997) and the Paris Agreement (2015).']]
    ],
    source: 'IPCC Sixth Assessment Report (2021).',
    check: [['Ice cores show', ['past gases and temperature', 'future weather', 'ocean depth', 'earthquakes']], ['Cutting emissions is called', ['mitigation', 'adaptation', 'refraction', 'leaching']]],
    lesson: { title: 'Climate change causes', both: 1, notes: ['Natural causes exist.', 'Recent warming is mainly human.', 'Mitigate and adapt.'], quiz: [['The 2015 agreement was signed in', 'Paris', ['Kyoto', 'Rio', 'Durban']], ['A sea wall against rising seas is', 'adaptation', ['mitigation', 'evidence', 'a cause']], ['A big eruption tends to', 'cool briefly', ['warm for centuries', 'do nothing ever', 'raise sea ice to zero']]] },
    exams: [
      ['x-cc4', 4, ['EG Climate change'], 'Human causes', 'Explain how three human activities add to climate change.', ['Burning fossil fuels releases carbon dioxide (1)', 'Deforestation removes a carbon sink (1)', 'Cattle give off methane (1)', 'These gases trap more heat (1)']],
      ['x-cc5', 3, ['EG Climate change'], 'Sea level', 'Explain two reasons why sea level is rising and one effect.', ['Land ice is melting (1)', 'Warmer water expands (1)', 'Low coasts flood or erode (1)']],
      ['x-cc6', 3, ['EG Climate change'], 'Actions', 'Give three actions that reduce greenhouse gases in a town.', ['More public transport (1)', 'Planting trees as sinks (1)', 'Renewable energy or saving power (1)']],
      ['x-cc1', 4, ['IG 5 Climate change'], 'Causes', 'Give two natural and two human causes of climate change.', ['Orbital change (1)', 'Sunspots or volcanoes (1)', 'Burning fossil fuels (1)', 'Deforestation or farming (1)']],
      ['x-cc2', 3, ['IG 5 Climate change'], 'Evidence', 'Describe three pieces of evidence for warming.', ['Temperature records (1)', 'Shrinking ice or glaciers (1)', 'Sea level rise or ice cores (1)']],
      ['x-cc3', 3, ['IG 5 Climate change'], 'Responses', 'Contrast mitigation and adaptation with an example of each.', ['Mitigation reduces the cause (1)', 'Adaptation reduces harm (1)', 'A correct example of each (1)']]
    ]
  }));
})();
