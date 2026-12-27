// Wave 4: diversity, genes and evolution.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, { p, list, art, txt, shape, line, arrow, paint } = G;
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const M = window.GL_MODELS = window.GL_MODELS || {};
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });

  // classifydeep
  G.deepen('classify', body => G.parts(body, 'cy-part', [
    ['Seven levels for a lion', box => {
      G.steps(box, [['Kingdom: Animalia', 'Animals: many cells, no cell walls, eat other things.'], ['Phylum: Chordata', 'Has a notochord at some stage; most have a backbone.'], ['Class: Mammalia', 'Hair or fur; young feed on milk.'], ['Order: Carnivora', 'Teeth suited to eating meat.'], ['Family: Felidae', 'The cats.'], ['Genus: Panthera', 'Big cats that are close relatives.'], ['Species: Panthera leo', 'The lion. A species can breed to give fertile young.']]);
      box.append(p('The order is kingdom, phylum, class, order, family, genus, species.'), p('Order comes before family. Carl Linnaeus began two-part names in the 1700s.'));
    }],
    ['Animal groups', box => G.choose(box, 'cy-g', 'Group', [['porifera', 'Sponges'], ['cnid', 'Cnidarians (jellyfish)'], ['platy', 'Flatworms'], ['nema', 'Nematodes (roundworms)'], ['anne', 'Annelids (earthworm)'], ['mol', 'Molluscs (snail)'], ['arth', 'Arthropods (insect)'], ['ech', 'Echinoderms (starfish)'], ['chor', 'Chordates']], k => {
      const d = { porifera: ['no true tissues', 'none', 'none', 'none'], cnid: ['two layers', 'one opening', 'radial', 'none'], platy: ['three layers', 'one opening', 'bilateral, with a head', 'none'], nema: ['three layers', 'mouth and anus', 'bilateral', 'none'], anne: ['three layers', 'mouth and anus', 'bilateral, with a head', 'closed blood system'], mol: ['three layers', 'mouth and anus', 'bilateral', 'mostly open blood system'], arth: ['three layers', 'mouth and anus', 'bilateral, with a head', 'open blood system'], ech: ['three layers', 'mostly mouth and anus', 'radial as adults', 'no true heart'], chor: ['three layers', 'mouth and anus', 'bilateral, with a head', 'closed blood system in vertebrates'] }[k];
      return [table(['Tissue layers', 'Gut', 'Symmetry', 'Blood system'], [d]), p({ arth: 'Exoskeleton and jointed legs.', mol: 'Soft body, often with a shell.', ech: 'Spiny skin and tube feet.', chor: 'Includes fish, amphibians, reptiles, birds and mammals.', porifera: 'Filter food from water.', cnid: 'Stinging cells.', platy: 'Flat bodies; some are parasites.', nema: 'Thin round worms; some are parasites.', anne: 'Body made of rings.' }[k])];
    })],
    ['Words for where and what', box => box.append(table(['Word', 'Meaning'], [['Vertebrate', 'has a backbone'], ['Invertebrate', 'has no backbone'], ['Cephalisation', 'sense organs and nerves gathered in a head'], ['Indigenous', 'belongs naturally in this area'], ['Endemic', 'lives only here and nowhere else'], ['Gymnosperms', 'plants with seeds in cones'], ['Bacteria', 'Cambridge calls them prokaryotes; CAPS also uses Monera'], ['Protoctists', 'CAPS calls them Protista']]))],
  ], 'Groups in more detail'));
  G.deepen('animals', body => G.parts(body, 'an-part', [['Bones or no bones', box => box.append(p('A vertebrate has a backbone. An invertebrate has no backbone.'), p('Indigenous plants and animals belong here by nature. The aloe and the springbok are indigenous to southern Africa.'))]], 'More about animals'));
  G.deepen('parts', body => G.parts(body, 'pa-part', [['What covers the body', box => box.append(table(['Body covering', 'Animal'], [['fur or hair', 'dog'], ['feathers', 'bird'], ['scales', 'fish or snake'], ['moist skin', 'frog'], ['hard shell', 'beetle or crab']]))]], 'Skin, fur and feathers'));

  // lifehistorydeep: age = half-life x log2(1 / share left)
  const age = (share, half) => half * Math.log2(1 / share);
  M.lifehistory = { age };
  G.deepen('lifehistory', body => G.parts(body, 'lh-part', [
    ['The eras', box => G.choose(box, 'lh-e', 'Era', [['pre', 'Before the Palaeozoic'], ['pal', 'Palaeozoic'], ['mes', 'Mesozoic'], ['cen', 'Cenozoic']], k => {
      const d = { pre: ['about 4600 to 539 million years ago', 'first cells, then simple many-celled life'], pal: ['539 to 252 million years ago', 'shells and fish, then land plants, insects and amphibians; ends with the largest mass extinction'], mes: ['252 to 66 million years ago', 'dinosaurs, first mammals, birds and flowering plants; ends with a mass extinction'], cen: ['66 million years ago to now', 'mammals and birds spread; humans appear late'] }[k];
      return [table(['When', 'Life'], [d]), note('CAPS prints 250 and 65 million years ago. Present measurements give 252 and 66.')]; })],
    ['Dating', box => {
      box.append(table(['Method', 'How'], [['Relative dating', 'lower rock layers are older than the ones above'], ['Radiometric dating', 'measure how much of a radioactive element has decayed']]), p('Carbon-14 has a half-life of 5730 years. It only dates things that were alive, up to about 50,000 years. Dinosaur ages come from other elements in volcanic rock.'), field('lh-s', 'Carbon-14 left (%)', 'number', 25, { min: 0.2, max: 100, step: 0.1 }));
      const o = out(), run = () => { const a = age(num('lh-s') / 100, 5730); o.replaceChildren(p(a > 50000 ? 'So little is left that the age is beyond what carbon-14 can measure.' : 'Age: about ' + f(a, 0) + ' years.')); }; box.append(GLH.button('Date the sample', run), o); run();
    }],
    ['Moving continents', box => {
      G.steps(box, [['Pangaea', 'About 300 million years ago the land was joined in one supercontinent, Pangaea.'], ['Gondwana', 'It split. The southern part, Gondwana, held Africa, South America, India, Antarctica and Australia.'], ['Apart', 'Gondwana broke up, and the continents drifted to where they are now.']]);
      box.append(p('This is continental drift. Biogeography is the study of where living things are found. The same fossils on continents now far apart show they were once joined.'));
    }],
    ['South African fossils', box => box.append(table(['Fossil', 'What it is', 'Where and about when'], [['Glossopteris', 'a seed plant with tongue-shaped leaves', 'Karoo rocks, about 300 to 250 million years ago'], ['Lystrosaurus', 'a plant eater related to mammals’ ancestors, not a dinosaur', 'Karoo, about 252 million years ago; also in India and Antarctica'], ['Thrinaxodon', 'a small burrowing relative of mammals', 'Karoo, about 250 million years ago'], ['Coelacanth', 'a lobe-finned fish thought extinct until caught in 1938', 'off East London; its relatives are fossils']]),
      p('A transitional fossil has features of two groups, such as Archaeopteryx, with feathers and teeth. Fossil tourism brings visitors and money to places like the Karoo, but fossils are protected by law and may not be taken.'), p('A sixth mass extinction may be under way, driven by people: habitat loss, hunting, pollution and climate change.'))],
  ], 'Deep time'));
})();
