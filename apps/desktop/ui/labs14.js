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
        return [art('Three bars, one for each trophic level', 300, 130, ...w.map((v, i) => shape('rect', { x: 150 - v / 2, y: 90 - i * 40, width: v, height: 36 }))), p({ n: 'Counts the organisms. It can be narrow at the bottom: one big tree feeds many insects.', b: 'The dry mass at each level. It usually narrows upwards.', e: 'The energy passed through each level in a year. It can never be upside down.' }[k])]; });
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
})();
