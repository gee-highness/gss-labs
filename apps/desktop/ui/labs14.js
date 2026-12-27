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
})();
