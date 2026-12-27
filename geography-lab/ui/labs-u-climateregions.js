(function () {
  const { h } = window.GEO, M = window.GEO_MODEL;
  const PLACES = ['Pretoria', 'Johannesburg', 'Durban', 'Cape Town', 'Port Elizabeth (Gqeberha)', 'Kimberley', 'Upington', 'Mbabane', 'Big Bend', 'Manaus', 'Cairo', 'Vostok-area (Antarctic plateau)'];
  geoLab('climateregions', 'Climatic regions and biomes', { eswatini: 'climatic regions and ecosystems', caps: 'climate regions and vegetation of South Africa and the world' }, geoUnit('climateregions', {
    intro: 'Compare real places. Look for the hottest month, the coldest month and when the rain falls.',
    model: body => {
      const box = window.GEO.out(), s = h('select', { id: 'cr-p' }, ...PLACES.map(p => h('option', { value: p, text: p }))); body.append(h('label', {}, 'Place ', h('br'), s), box);
      let D; const draw = () => { if (!D) return; const p = D.places.find(x => x.name === s.value), a = M.annual(p.temp), total = p.rain.reduce((x, y) => x + y, 0), summer = (p.lat < 0 ? [10, 11, 0, 1, 2, 3] : [4, 5, 6, 7, 8, 9]).reduce((x, i) => x + p.rain[i], 0);
        box.replaceChildren(h('div', { text: `January ${p.temp[0]} °C, July ${p.temp[6]} °C. Mean ${a.mean.toFixed(1)} °C, range ${a.range.toFixed(1)} °C.` }), window.GEO.note(window.GEO.placeSrc(p)), h('div', { text: `Rain: about ${Math.round(total)} mm a year, ${total ? Math.round(100 * summer / total) : 0}% in the summer half.` })); };
      s.onchange = draw; geoData('climate').then(d => { D = d; draw(); }).catch(() => { box.textContent = 'Climate data could not load.'; });
    },
    cards: [
      ['What controls climate', ['Latitude, altitude, distance from the sea, ocean currents and mountains.', 'Places far from the sea have a bigger annual temperature range.', 'Subtropical high pressure brings dry air. The rain belt at the equator, the ITCZ, brings rising air and rain.']],
      ['World climates', ['Hot, mild and cold climates. Equatorial: hot and wet all year, a tropical climate.', 'Savanna: warm, with a wet season and a dry season. Hot desert and semi-desert: little rain, big daily range.', 'Mediterranean: dry summers and wet winters. Polar and tundra: very cold. Alpine or high mountain: cold because of height.']],
      ['Ten South African places', ['Upington: hot, dry semi-desert. Kimberley: hot summers, little rain. Pretoria and Johannesburg: summer rain on the plateau.', 'Durban: warm and humid. Cape Town: winter rain. Gqeberha: rain through the year.', 'Polokwane: warm, summer rain. Bloemfontein: cold winter nights. George: mild with rain all year.']],
      ['Tropical rainforest', ['Forest layers: emergent trees above the canopy, then under-canopy, shrub layer and floor.', 'Buttress roots hold tall trees. Drip tips shed water from leaves. Shallow roots catch nutrients.', 'Abiotic parts are non-living, such as light and soil. Biotic parts are living things.', 'Most nutrients are in the plants, not the soil, and cycle fast. Adaptation of plants and animals suits shade and wet.', 'Threats: deforestation, logging, farming, mining. They bring soil erosion and lost homes. Ecotourism and protected areas can help.']],
      ['Deserts and grasslands', ['Desert plants have water-storing stems, long tap roots or shallow spreading roots.', 'Life in a desert: some peoples, such as the San, moved with water and food.', 'Coniferous forest, or taiga, grows across cold northern lands. Its needles lose little water.']],
      ['Antarctica', ['The Antarctic climate is very cold, dry and windy.', 'Krill are small shrimp-like animals that feed fish, whales, seals and penguins.', 'The Antarctic Treaty (1959) keeps the land for peace and science. A 1991 protocol bans mining.', 'Environmental impact comes from fishing, tourism, research bases and climate change.']]
    ],
    cardsTitle: 'What to know',
    source: 'Mbabane: WMO station figures, 1961-1990. Other places: NASA POWER monthly averages 2001 to 2025 (modelled, about 50 km). Antarctic Treaty Secretariat.',
    check: [['Emergent trees', ['rise above the canopy', 'grow on the floor', 'have no leaves', 'live in deserts']], ['A Mediterranean climate has', ['winter rain', 'summer rain', 'no rain', 'snow all year']]],
    lesson: { title: 'Climates and biomes', both: 1, notes: ['Latitude and the sea shape climate.', 'Rainforest has layers.', 'Antarctica is protected by treaty.'], quiz: [['Drip tips help leaves', 'shed water', ['store water', 'catch insects', 'keep heat']], ['The smaller temperature range is found', 'near the sea', ['far inland', 'in deserts', 'at the pole']], ['Krill are food for', 'whales', ['camels', 'monkeys', 'cattle']]] },
    exams: [
      ['x-cr1', 4, ['EG Climatic regions and biomes'], 'Equatorial climate', 'Describe the equatorial climate and explain its rain.', ['Hot all year (1)', 'Small annual range and heavy rain (1)', 'Strong heating makes air rise (1)', 'It cools and condenses, giving convectional rain (1)']],
      ['x-cr2', 3, ['EG Climatic regions and biomes'], 'Range', 'A place has a hottest month of 30 °C and a coolest of 14 °C. Calculate the range and suggest what a large range tells you.', ['30 − 14 (1)', '16 °C (1)', 'It is likely far from the sea or high latitude (1)']],
      ['x-cr3', 3, ['EG Climatic regions and biomes'], 'Adaptations', 'Explain buttress roots, drip tips and water-storing stems.', ['Buttress roots support tall trees (1)', 'Drip tips shed rain (1)', 'Stems store water for dry times (1)']],
      ['x-cr4', 3, ['IG 3 Changing ecosystems (Antarctic and tropical rainforest)'], 'Rainforest loss', 'Give two causes and one effect of deforestation.', ['Logging or farming (1)', 'Mining or roads (1)', 'Erosion, lost species or more carbon dioxide (1)']],
      ['x-cr5', 3, ['IG 3 Changing ecosystems (Antarctic and tropical rainforest)'], 'Antarctica', 'Explain the importance of krill and one way Antarctica is protected.', ['Krill are a key food (1)', 'Loss would harm whales, seals and penguins (1)', 'The Antarctic Treaty or mining ban (1)']],
      ['x-cr6', 3, ['IG 3 Changing ecosystems (Antarctic and tropical rainforest)', 'C6 Climate and vegetation of the world'], 'Living and non-living', 'Explain biotic and abiotic with rainforest examples.', ['Biotic means living (1)', 'Abiotic means non-living (1)', 'One correct example of each (1)']],
      ['x-cr7', 3, ['C6 Climate and vegetation of the world'], 'Two months', 'Why do we compare January and July temperatures, and what differs south of the equator?', ['They usually show summer and winter (1)', 'In the south January is summer (1)', 'July is winter there (1)']],
      ['x-cr8', 3, ['C6 Climate and vegetation of the world'], 'Coniferous forest', 'Where is coniferous forest and how do trees cope?', ['In cold northern lands (1)', 'Needle leaves lose little water (1)', 'Cone shape sheds snow (1)']],
      ['x-cr9', 3, ['C8 Climate regions'], 'Controls', 'Explain how altitude, the sea and ocean currents affect temperature.', ['Higher places are cooler (1)', 'The sea lessens extremes (1)', 'Cold currents cool coasts and warm ones warm them (1)']],
      ['x-cr10', 3, ['C8 Climate regions'], 'South Africa', 'Compare the rainfall of Cape Town, Durban and Upington.', ['Cape Town: winter rain (1)', 'Durban: more rain, most in summer (1)', 'Upington: very little (1)']],
      ['x-cr11', 2, ['C8 Climate regions'], 'Climate types', 'Name the climate with dry summers and wet winters, and one very cold type.', ['Mediterranean (1)', 'Polar, tundra or high mountain (1)']]
    ]
  }));
})();
