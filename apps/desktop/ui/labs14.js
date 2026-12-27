// Wave 3: ecology and human impact.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, { p, list, art, txt, shape, line, arrow, paint } = G;
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const M = window.GL_MODELS = window.GL_MODELS || {};
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });

  // foodwebdeep: about a tenth of the energy passes on at each step
  const energyAt = (plantKj, steps) => plantKj * 0.1 ** steps;
  M.foodweb = { energyAt };
  G.deepen('foodweb', body => G.parts(body, 'fw-part', [
    ['Take a species away', box => {
      const o = {}, node = (k, x, y, t) => [(o[k] = shape('rect', { x, y, width: 96, height: 30, rx: 8 })), txt(x + 8, y + 20, t)];
      box.append(art('A savanna food web: grass and acacia, grasshopper and impala, lizard, hawk and lion. Arrows point to the eater', 340, 230,
        ...node('gra', 30, 190, 'grass'), ...node('aca', 214, 190, 'acacia'), ...node('hop', 30, 118, 'grasshopper'), ...node('imp', 214, 118, 'impala'), ...node('liz', 30, 60, 'lizard'), ...node('haw', 30, 6, 'hawk'), ...node('lio', 214, 40, 'lion'),
        arrow(78, 188, 78, 150), arrow(122, 190, 232, 150), arrow(262, 188, 262, 150), arrow(78, 116, 78, 92), arrow(78, 58, 78, 38), arrow(262, 116, 262, 72)));
      G.choose(box, 'fw-r', 'Remove', [['none', 'nothing'], ['gra', 'grass'], ['hop', 'grasshopper'], ['liz', 'lizard'], ['imp', 'impala'], ['lio', 'lion']], k => { for (const j in o) o[j].setAttribute('fill', j === k ? '#f5b7b1' : G.OFF);
        return p({ none: 'Each arrow shows energy moving from the food to the eater.', gra: 'Grasshoppers have no food and fall, so lizards and hawks fall too. Impala still have acacia but there is less for them.', hop: 'Lizards lose their food, so hawks fall too. Grass grows more.', liz: 'Grasshoppers increase and eat more grass. Hawks lose food.', imp: 'Lions lose food. Grass and acacia grow more.', lio: 'Impala increase and overgraze grass and acacia. Later they may starve.' }[k]); });
      box.append(table(['Word', 'Meaning'], [['Herbivore', 'eats plants'], ['Carnivore', 'eats animals'], ['Omnivore', 'eats plants and animals'], ['Insectivore', 'eats insects'], ['Scavenger', 'eats animals already dead, such as vultures'], ['Trophic level', 'a feeding step: producers are level 1'], ['Food web', 'many food chains joined']]));
    }],
    ['Pyramids and energy', box => {
      box.append(field('fw-e', 'Energy in the plants (kJ)', 'number', 10000, { min: 0, max: 1000000, step: 1000 }));
      const o = out(), run = () => { const e = num('fw-e'); o.replaceChildren(table(['Level', 'Energy (kJ)'], ['producers', 'herbivores', 'first carnivores', 'second carnivores'].map((n, i) => [n, f(energyAt(e, i), 1)])), p('Much energy is lost as heat from respiration, in waste and in parts not eaten. So food chains are short.')); };
      box.append(GLH.button('Work it out', run), o, note('A tenth is an average, not a law.')); run();
      G.choose(box, 'fw-p', 'Pyramid', [['n', 'Pyramid of numbers'], ['b', 'Pyramid of biomass'], ['e', 'Pyramid of energy']], k => { const w = { n: [30, 220, 90], b: [240, 110, 45], e: [260, 90, 30] }[k];
        return [art('Three bars, one for each trophic level', 390, 130, ...w.map((v, i) => shape('rect', { x: 140 - v / 2, y: 90 - i * 40, width: v, height: 36 })), ...['producers', 'herbivores', 'carnivores'].map((t, i) => txt(284, 113 - i * 40, t))), p({ n: 'Counts the organisms. It can be narrow at the bottom: one big tree feeds many insects.', b: 'The dry mass at each level. It usually narrows upwards.', e: 'The energy passed through each level in a year. It can never be upside down.' }[k])]; });
      box.append(p('These are also called food pyramids in ecology.'));
    }],
    ['Cycles', box => G.choose(box, 'fw-c', 'Cycle', [['w', 'Water'], ['c', 'Carbon'], ['n', 'Nutrients']], k => G.list({ w: ['Water evaporates from seas, rivers and soil, and plants transpire.', 'Vapour cools and condenses into clouds.', 'It falls as rain or snow: precipitation.', 'It runs into rivers or soaks into the ground.'], c: ['Photosynthesis takes carbon dioxide out of the air.', 'Eating passes carbon along the food chain.', 'Respiration puts it back.', 'Dead things may become fossil fuels. Burning fossil fuels releases the carbon again.'], n: ['Decomposers break down dead matter.', 'Nutrients return to the soil.', 'Plant roots take them up again.', 'Matter cycles round. Energy does not.'] }[k], 'ol'))],
    ['Threats to an ecosystem', box => box.append(table(['Threat', 'Effect'], [['Drought', 'plants die, so animals starve or move'], ['Floods', 'soil and nests wash away'], ['Poaching', 'illegal hunting removes species'], ['Overharvesting', 'more is taken than can grow back'], ['Foreign (alien, invasive) species', 'they compete with or eat local species']]), p('Mimicry: a harmless animal looks like a harmful one, so predators leave it alone. Some hoverflies look like wasps.'))],
  ], 'Webs, pyramids and cycles'));
  G.deepen('foodchain', body => G.parts(body, 'fn-part', [['What animals eat', box => box.append(table(['Name', 'Eats', 'Example'], [['Herbivore', 'plants', 'cow'], ['Carnivore', 'animals', 'lion'], ['Omnivore', 'both', 'pig']]))]], 'Eaters'));
  G.deepen('ecosystem', body => G.parts(body, 'ec-part', [['Back to the soil', box => box.append(p('Leaves fall and animals die. Worms, fungi and germs break them down.'), p('Then the nutrients go back into the soil. New plants use them.'))], ['Threats', box => box.append(p('A threat is something that can harm a place.'), G.list(['Fire.', 'No rain.', 'Dirty water.', 'Cutting down too many trees.', 'Hunting too many animals.']))]], 'Look after it'));

  // populationdeep
  const logistic = (r, n, k) => r * n * (1 - n / k), markRecapture = (first, second, marked) => first * second / marked;
  M.population = { logistic, markRecapture };
  G.deepen('population', body => G.parts(body, 'po-part', [
    ['Growth to a limit', box => {
      box.append(p('Numbers change with births, deaths, immigration (moving in) and emigration (moving out).'), h('div', { class: 'row' }, field('po-r', 'Growth rate r', 'number', 0.5, { min: 0, max: 1, step: 0.05 }), field('po-k', 'Carrying capacity K', 'number', 1000, { min: 100, max: 100000, step: 100 }), field('po-n', 'Starting number', 'number', 10, { min: 0, max: 100000, step: 10 })));
      const o = out(), cv = canvas('po-cv', 700, 220, 'Logistic and geometric growth over time');
      const run = () => { const r = num('po-r'), k = num('po-k'), n0 = num('po-n'), xs = Array.from({ length: 31 }, (_, i) => i), lg = [n0], ge = [n0];
        for (let t = 1; t <= 30; t++) { lg.push(Math.max(0, lg[t - 1] + logistic(r, lg[t - 1], k))); ge.push(ge[t - 1] * (1 + r)); }
        lineChart(cv, [{ name: 'with limits (logistic)', color: C.blue, xs, ys: lg, width: 2 }, { name: 'no limits (geometric)', color: C.red, xs, ys: ge, width: 2 }], { ymin: 0, ymax: Math.max(k * 1.4, n0 * 1.1), xmax: 30, xlabel: 'time' });
        o.replaceChildren(p(n0 === 0 ? 'With no organisms there is no growth.' : 'Logistic growth is fastest at half of K (' + f(k / 2, 0) + '), at ' + f(logistic(r, k / 2, k), 0) + ' per time step. It levels off near ' + f(k, 0) + '.')); };
      box.append(GLH.button('Grow', run), o, cv, table(['Phase', 'What happens'], [['Lag phase', 'slow start while organisms adjust'], ['Exponential phase', 'doubling: births far above deaths'], ['Stationary phase', 'births equal deaths'], ['Death phase', 'deaths above births']]), p('The S-shaped curve is a sigmoid curve. The J-shaped curve is geometric or exponential growth. The human population grew roughly exponentially for a long time, and its growth rate is now slowing.')); box._show = run; run();
    }],
    ['Counting animals', box => {
      box.append(p('Mark-recapture: catch and mark some, let them go, then catch again.'), h('div', { class: 'row' }, field('po-a', 'First catch, all marked', 'number', 40, { min: 0, max: 10000, step: 1 }), field('po-b', 'Second catch', 'number', 50, { min: 0, max: 10000, step: 1 }), field('po-c', 'Marked in second catch', 'number', 10, { min: 0, max: 10000, step: 1 })));
      const o = out(), run = () => { const a = num('po-a'), b = num('po-b'), c = num('po-c'); o.replaceChildren(p(c === 0 ? 'No marked animals came back, so no estimate can be made. Catch more.' : c > a || c > b ? 'The marked number cannot be bigger than either catch. Check the numbers.' : 'Estimate: ' + a + ' × ' + b + ' ÷ ' + c + ' = ' + f(markRecapture(a, b, c), 0) + ' animals.')); };
      box.append(GLH.button('Estimate', run), o, note('For plants and slow animals, count in quadrats placed at random.')); run();
    }],
    ['Living together', box => G.choose(box, 'po-i', 'Relationship', [['inter', 'Interspecific competition'], ['intra', 'Intraspecific competition'], ['excl', 'Competitive exclusion'], ['part', 'Resource partitioning'], ['mut', 'Mutualism'], ['com', 'Commensalism'], ['par', 'Parasitism'], ['pred', 'Predator and prey'], ['cull', 'Culling']], k => p({
      inter: 'Between different species, such as lions and hyenas competing for meat.', intra: 'Within one species, such as two male impala competing for mates.', excl: 'Two species needing exactly the same things cannot both stay: one wins.', part: 'Species share by using different parts, such as birds feeding high and low in one tree.',
      mut: 'Both gain: a bee gets nectar and the flower is pollinated.', com: 'One gains and the other is not affected: a bird nesting in a tree.', par: 'One gains and the other is harmed: a tick on a cow.', pred: 'Prey numbers rise, predators follow; then prey fall and predators follow them down, in cycles.', cull: 'Culling is killing some animals on purpose to protect the habitat. For: stops damage and starvation. Against: kills healthy animals and breaks up families; other methods include moving animals or birth control.' }[k]))],
    ['Bare ground to bush', box => G.steps(box, [['Pioneers', 'Lichens and mosses are the pioneer community on bare rock. They start to make soil.'], ['Grasses', 'With more soil, grasses grow.'], ['Shrubs', 'Shrubs shade out some grasses.'], ['Climax', 'A stable climax community, such as woodland, remains until something disturbs it. From bare rock this is primary succession; after a fire or ploughed field, secondary succession.']])],
    ['Earth’s spheres and life', box => box.append(table(['Sphere', 'What it is'], [['Lithosphere', 'rock and soil'], ['Hydrosphere', 'water'], ['Atmosphere', 'air'], ['Biosphere', 'all the places where life is found']]), p('Seven life processes: movement, breathing and respiration, sensing, growth, reproduction, excretion and feeding.'))],
  ], 'Populations and living together'));

  // biomes
  const northFacingWarmer = southernHemisphere => southernHemisphere;
  M.biomes = { northFacingWarmer };
  lab('biomes', 'Biomes and conditions for life', 'CAPS Gr 10', body => {
    body.append(p('A biome is a large region with its own climate, plants and animals. See what sets the conditions for life.'));
    G.parts(body, 'bm-part', [
      ['South African biomes', box => G.choose(box, 'bm-b', 'Biome', [['sav', 'Savanna'], ['gra', 'Grassland'], ['fyn', 'Fynbos'], ['nk', 'Nama Karoo'], ['sk', 'Succulent Karoo'], ['for', 'Forest'], ['des', 'Desert'], ['thi', 'Albany Thicket'], ['coa', 'Indian Ocean Coastal Belt']], k => {
        const d = { sav: ['summer rain, warm', 'grass with scattered trees; the largest biome'], gra: ['summer rain, cold dry winters with frost', 'grasses; few trees'], fyn: ['winter rain, dry summers', 'proteas, ericas, restios; fires are part of its life'], nk: ['little rain, mostly summer; hot and cold', 'low shrubs and grass'], sk: ['little rain, mostly winter', 'many succulents that store water'], for: ['high rainfall all year', 'tall trees with a closed canopy; the smallest biome'], des: ['very little rain', 'few plants, adapted to drought'], thi: ['moderate rain', 'dense shrubs and spekboom'], coa: ['warm, humid, summer rain', 'grassland and forest patches along the east coast'] }[k];
        return table(['Climate', 'Plants'], [d]); })],
      ['Slope and height', box => {
        const sun = shape('circle', { cx: 40, cy: 35, r: 18, fill: '#f4d03f' }), n = txt(70, 180, ''), s = txt(230, 180, '');
        box.append(art('A hill in the southern hemisphere: the north-facing slope gets more direct sun', 340, 200, sun, shape('path', { d: 'M30 165 L170 60 L310 165 Z', fill: '#c9d8a6' }), arrow(58, 45, 108, 95), txt(44, 160, 'north side'), txt(232, 160, 'south side'), n, s));
        n.textContent = 'warmer, drier'; s.textContent = 'cooler, wetter';
        box.append(p('In the southern hemisphere the sun is mostly in the north. So north-facing slopes are warmer and drier. This is aspect.'), table(['Factor', 'Effect'], [['Aspect', 'which way a slope faces'], ['Slope', 'steep ground loses water and soil faster'], ['Altitude', 'higher places are cooler']]));
        box.append(field('bm-a', 'Height above the sea (m)', 'number', 1000, { min: 0, max: 3500, step: 100 }));
        const o = out(), run = () => o.replaceChildren(p('About ' + f(22 - 6.5 * num('bm-a') / 1000, 1) + ' °C, if it is 22 °C at sea level. Air cools about 6.5 °C for each 1000 m.')); box.append(GLH.button('Work it out', run), o); run();
      }],
      ['Soil and light', box => box.append(table(['Measure', 'Tool', 'Why it matters'], [['Soil pH', 'pH paper or meter', 'some plants need acid soil, such as many fynbos plants'], ['Humus (dead matter)', 'burn a dried sample and weigh', 'holds water and nutrients'], ['Texture (sand, silt, clay)', 'shake soil in water and let it settle', 'sand drains fast, clay holds water'], ['Light intensity', 'light meter', 'needed for photosynthesis'], ['Day length', 'count the hours', 'starts flowering and breeding in many species'], ['Wind', 'anemometer', 'dries plants and soil']]))],
      ['Ecotourism', box => box.append(p('Ecotourism is travel to natural places that looks after them and helps local people.'), table(['Good', 'Risk'], [['jobs and money for conservation', 'too many visitors damage paths and disturb animals'], ['people learn to value nature', 'money may not reach local people']]))],
    ]);
  });
  // impact: fish left = fish + breeding - catch
  const nextFish = (fish, catchT, k, r) => Math.max(0, fish + r * fish * (1 - fish / k) - catchT), carbon = (kwh, litres) => kwh * 1 + litres * 2.3;
  M.pollution = { nextFish, carbon };
  G.deepen('pollution', body => G.parts(body, 'im2-part', [
    ['Fish quotas', box => {
      box.append(p('A lake holds up to 1000 tonnes of fish. Fish left = fish + breeding − catch.'), field('hi-c', 'Catch each year (tonnes)', 'number', 80, { min: 0, max: 500, step: 10 }));
      const o = out(), cv = canvas('hi-cv', 700, 200, 'Fish in the lake over 30 years');
      const run = () => { const c = num('hi-c'), ys = [700]; for (let t = 1; t <= 30; t++) ys.push(nextFish(ys[t - 1], c, 1000, 0.4));
        lineChart(cv, [{ name: 'fish (tonnes)', color: C.blue, xs: ys.map((_, i) => i), ys, width: 2 }], { ymin: 0, ymax: 1000, xmax: 30, xlabel: 'years' });
        o.replaceChildren(p(c > 100 ? 'The catch is more than the fish can ever breed (100 tonnes a year here). The stock collapses.' : 'The catch is within what the fish can breed. The stock can last.')); };
      box.append(GLH.button('Fish for 30 years', run), o, cv, p('Ways to protect fish: catch quotas, a minimum net mesh size so young fish escape, closed seasons and protected areas.')); box._show = run; run();
    }],
    ['Your carbon footprint', box => {
      box.append(p('A carbon footprint is the greenhouse gas caused by what we do.'), h('div', { class: 'row' }, field('hi-k', 'Electricity used a month (kWh)', 'number', 200, { min: 0, max: 10000, step: 10 }), field('hi-l', 'Petrol used a month (litres)', 'number', 40, { min: 0, max: 2000, step: 5 })));
      const o = out(), run = () => { const e = num('hi-k'), l = num('hi-l'); o.replaceChildren(p('About ' + f(carbon(e, l), 0) + ' kg of carbon dioxide a month: ' + f(e, 0) + ' from electricity and ' + f(2.3 * l, 0) + ' from petrol.')); };
      box.append(GLH.button('Add it up', run), o, note('Rounded factors for South Africa. Food, flights and goods are left out.')); run();
    }],
    ['Land and water', box => G.choose(box, 'hi-t', 'Problem', [['mono', 'Monoculture'], ['live', 'Intensive livestock'], ['graze', 'Overgrazing'], ['des', 'Desertification'], ['soil', 'Soil erosion and flooding'], ['fire', 'Habitat loss and wild fires'], ['water', 'Boreholes and aquifers'], ['heat', 'Thermal pollution'], ['waste', 'Food waste and food security']], k => p({
      mono: 'Growing one crop over a large area. It loses wild varieties and habitat, uses up the same minerals and lets pests spread. Fewer varieties means a smaller gene pool to breed from.', live: 'Many animals in little space give cheap food. Disease spreads fast, waste pollutes water and antibiotics may be overused.',
      graze: 'Too many animals eat the plants faster than they grow. Soil is left bare.', des: 'Land turns into desert through drought, overgrazing and cutting down plants.', soil: 'With no roots to hold it, wind and water carry topsoil away. Silt fills rivers and floods are worse. Heavy use of fertiliser does not replace lost topsoil.',
      fire: 'Habitat destruction for farms, mines and towns is a main cause of lost species. Wild fires that are too frequent or too hot also destroy habitat.', water: 'An aquifer is rock that holds water underground. If boreholes pump faster than rain refills it, the water level drops and wells run dry.',
      heat: 'Warm water from power stations holds less oxygen, so fish and other life suffer.', waste: 'Much food is lost on farms, in shops and at home. Food security means everyone has enough safe food all the time. Wasting less helps.' }[k]))],
    ['Air and waste', box => box.append(table(['Matter', 'Facts'], [['Oxides of nitrogen', 'from engines and power stations; cause acid rain and breathing problems'], ['Ozone layer', 'high up, it blocks harmful ultraviolet light; CFC gases damaged it. This is not the cause of global warming'], ['Plastic', 'non-biodegradable: decomposers cannot break it down, so it harms animals and water'], ['Non-renewable resources', 'coal, oil and gas run out; reduce, reuse and recycle'], ['Solid waste: landfill and dumpsites', 'a lined, covered landfill stops liquids reaching groundwater; open dumpsites spread disease and fumes']]))],
    ['Alien plants and useful plants', box => box.append(p('Alien invasive plants are brought from elsewhere and spread. Water hyacinth (Eichhornia) covers dams, cuts off light and oxygen, and blocks pumps.'), table(['Control', 'How', 'Weak point'], [['Mechanical', 'pull or cut', 'hard work; regrows'], ['Chemical', 'spray weed killer', 'can harm other life'], ['Biological control', 'release a chosen insect or fungus that eats only that plant', 'slow; needs careful testing']]),
      p('Rooibos, devil’s claw, hoodia and the African potato are South African plants that people use. To keep using them sustainably: harvest only part, farm them, issue permits and share the benefits with the people who hold the knowledge. No health claims are made here.'))],
    ['Saving species', box => box.append(table(['Method', 'What it does'], [['Protected areas', 'keep habitats'], ['Anti-poaching work', 'stops illegal hunting of animals such as rhino'], ['Captive breeding', 'zoos and centres breed rare animals to return them to the wild'], ['Artificial insemination and IVF', 'breed animals that cannot mate, and keep more genes'], ['Seed banks', 'store seeds'], ['Education', 'people who understand a problem help to solve it']]))],
  ], 'People and the planet'));
})();
