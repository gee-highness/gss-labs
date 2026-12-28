// Wave 4: diversity, genes and evolution.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, GLART = window.GLART, { p, list, art, txt, shape, line, arrow, paint } = G;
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
    ['The eras', box => { const d = GLART('eras'); box.append(d); G.choose(box, 'lhd-e', 'Era', [['pre', 'Before the Palaeozoic'], ['pal', 'Palaeozoic'], ['mes', 'Mesozoic'], ['cen', 'Cenozoic']], k => { d.focus([k]);
      const t = { pre: ['about 4600 to 539 million years ago', 'first cells, then simple many-celled life'], pal: ['539 to 252 million years ago', 'shells and fish, then land plants, insects and amphibians; ends with the largest mass extinction'], mes: ['252 to 66 million years ago', 'dinosaurs, first mammals, birds and flowering plants; ends with a mass extinction'], cen: ['66 million years ago to now', 'mammals and birds spread; humans appear late'] }[k];
      return [table(['When', 'Life'], [t]), note('CAPS prints 250 and 65 million years ago. Present measurements give 252 and 66.')]; }); }],
    ['Dating', box => {
      box.append(table(['Method', 'How'], [['Relative dating', 'lower rock layers are older than the ones above'], ['Radiometric dating', 'measure how much of a radioactive element has decayed']]), p('Carbon-14 has a half-life of 5730 years. It only dates things that were alive, up to about 50,000 years. Dinosaur ages come from other elements in volcanic rock.'), field('lh-s', 'Carbon-14 left (%)', 'number', 25, { min: 0.2, max: 100, step: 0.1 }));
      const o = out(), run = () => { const a = age(num('lh-s') / 100, 5730); o.replaceChildren(p(a > 50000 ? 'So little is left that the age is beyond what carbon-14 can measure.' : 'Age: about ' + f(a, 0) + ' years.')); }; box.append(GLH.button('Date the sample', run), o); run();
    }],
    ['Moving continents', box => {
      G.steps(box, [['Pangaea', 'About 300 million years ago the land was joined in one supercontinent, Pangaea.'], ['Gondwana', 'It split. The southern part, Gondwana, held Africa, South America, India, Antarctica and Australia.'], ['Apart', 'Gondwana broke up, and the continents drifted to where they are now.']]);
      box.append(p('This is continental drift. Biogeography is the study of where living things are found. The same fossils on continents now far apart show they were once joined.'));
    }],
    ['South African fossils', box => box.append(table(['Fossil', 'What it is', 'Where and about when'], [['Glossopteris', 'a seed plant with tongue-shaped leaves', 'Karoo rocks, about 300 to 250 million years ago'], ['Lystrosaurus', 'a plant eater related to mammals’ ancestors, not a dinosaur', 'Karoo, about 252 million years ago; also in India and Antarctica'], ['Thrinaxodon', 'a small burrowing relative of mammals', 'Karoo, about 250 million years ago'], ['Coelacanth', 'a lobe-finned fish thought extinct until caught in 1938', 'off East London; its relatives are fossils']]),
      p('A transitional fossil has features of two groups, such as Archaeopteryx, with feathers and teeth. Fossil tourism brings visitors and money to places like the Karoo, but fossils are protected by law and may not be taken.'), p('A sixth extinction, a new mass extinction, may be under way. People drive it through habitat loss, hunting, pollution and climate change.'))],
  ], 'Deep time'));

  // humanevodeep
  G.deepen('humanevo', body => G.parts(body, 'he2-part', [
    ['Skulls compared', box => G.choose(box, 'he2-s', 'Skull', [['ape', 'Chimpanzee (a living ape)'], ['aus', 'Australopithecus'], ['homo', 'Homo sapiens']], k => {
      const d = { ape: ['about 275 to 500 cm³', 'jaws stick far out', 'heavy brow ridge, large canines', 'towards the back'], aus: ['about 400 to 550 cm³', 'jaws stick out', 'smaller canines', 'further forward: walked upright'], homo: ['about 1300 cm³', 'flat face', 'small brow, has a chin', 'under the middle: head balanced'] }[k];
      return [GLART('skull', { v: k }), table(['Brain size', 'Face', 'Brow and teeth', 'Hole for the spinal cord'], [d]), note('Drawings of typical shapes, not to scale. Jaws that stick out show prognathism. Humans did not come from chimpanzees; both share an ancestor.')];
    })],
    ['Fossils of southern Africa', box => box.append(table(['Site', 'Find and finder', 'About when'], [["Taung", "Taung child, Australopithecus africanus. Found 1924; described by Raymond Dart, 1925", "2 to 3 million years"], ["Sterkfontein", "“Mrs Ples” (A. africanus). Robert Broom and John Robinson, 1947", "about 2 to 3.5 million years"], ["Sterkfontein", "“Little Foot”, a nearly whole skeleton. Ron Clarke, 1990s", "about 3.67 million years (debated)"], ["Kromdraai", "First Paranthropus robustus. Broom, 1938", "about 2 million years"], ["Swartkrans", "Paranthropus and early Homo. Broom and others", "1 to 2 million years"], ["Malapa", "Australopithecus sediba. Lee Berger’s team, 2008", "about 2 million years"], ["Rising Star cave", "Homo naledi. Lee Berger’s team, 2013", "335,000 to 236,000 years"], ["Border Cave and Blombos", "Homo sapiens tools, beads and marked ochre", "within 200,000 years"]]),
      p('Phillip Tobias, also of South Africa, helped to name Homo habilis in 1964. Part of this area is the Cradle of Humankind.'))],
    ['Timeline and the Rift Valley', box => box.append(table(['Species or find', 'About when', 'Where'], [['Ardipithecus ramidus', '4.4 million years', 'Ethiopia'], ['Laetoli footprints', '3.6 million years', 'Tanzania'], ['“Lucy” (A. afarensis), Hadar', '3.2 million years', 'Ethiopia'], ['Homo habilis, Olduvai', '2.4 to 1.4 million years', 'East and southern Africa'], ['Homo erectus', '1.9 million to about 110,000 years', 'Africa and Asia'], ['Homo sapiens', 'about 300,000 years to now', 'first in Africa']]),
      p('These Rift Valley sites are in East Africa. The dates overlap. Human evolution is a bush with many branches, not a ladder.'))],
    ['Views on origins', box => box.append(p('The evidence comes from fossils, dating and DNA. Scientists explain it by evolution.'), p('There are also different views on origins. Creationism holds that life was made as a religious text describes. Intelligent design holds that a designer shaped living things.'), p('These ideas are not tested as science is. Many religious people also accept evolution. Respect one another’s views.'))],
  ], 'Evidence in Africa'));

  // selectiondeep
  G.deepen('selection', body => G.parts(body, 'sl-part', [
    ['A barrier makes two species', box => G.steps(box, [['One population', 'All can breed with each other.'], ['Barrier', 'A river, mountain or sea splits it. This is geographic isolation.'], ['Differences build', 'Each side has its own mutations and conditions. Natural selection favours different features. Galápagos finches got different beaks on different islands.'], ['Two species', 'If they meet again and cannot give fertile offspring, they are separate species.']])],
    ['What keeps species apart', box => box.append(table(['Barrier', 'How it works'], [['Breeding at different times', 'they flower or mate in different seasons'], ['Courtship behaviour', 'calls or dances that the other does not answer'], ['Different pollinators', 'each flower is visited by its own animal'], ['Body parts do not fit', 'mating or pollen transfer fails'], ['Infertile hybrids', 'a mule, from a horse and a donkey, is sterile']]))],
    ['Ideas about change', box => box.append(table(['Idea', 'Says'], [['Lamarck', 'features gained in life are passed on. Evidence does not support this for changes made by use.'], ['Darwin: gradual change', 'small changes add up slowly by natural selection'], ['Punctuated equilibrium', 'long times of little change, broken by short times of fast change']]), p('A theory in science is a well tested explanation. It is not a guess.'))],
    ['Evidence', box => box.append(table(['Evidence', 'What it shows'], [['Fossils', 'forms change over time'], ['Modification by descent', 'a whale flipper and a human arm have the same bones, changed'], ['Biogeography', 'island species are like those on the nearest mainland'], ['DNA', 'close relatives have more alike sequences']]), p('An adaptive feature is an inherited feature that helps a living thing survive and breed where it lives.'))],
  ], 'Species and evidence'));

  // dnadeep: ways to share out chromosome pairs, before crossing over
  const mixes = pairs => 2 ** pairs;
  M.dna = { mixes };
  G.deepen('dna', body => G.parts(body, 'dn-part', [
    ['Build a nucleotide', box => {
      const pic = h('div');
      box.append(pic);
      G.choose(box, 'dn-b', 'Base', [['A', 'Adenine'], ['T', 'Thymine'], ['G', 'Guanine'], ['C', 'Cytosine']], k => { pic.replaceChildren(GLART('nucleotide', { v: k })); return p('In double-stranded DNA, ' + k + ' pairs with ' + { A: 'T', T: 'A', G: 'C', C: 'G' }[k] + '.'); });
      box.append(p('Much of our DNA does not code for proteins. This non-coding DNA includes switches that control genes, so it is not useless.'));
    }],
    ['Who found the shape', box => G.steps(box, [['Franklin', 'Rosalind Franklin took sharp X-ray pictures of DNA in London. They showed a helix.'], ['Wilkins', 'Maurice Wilkins worked in the same laboratory. He showed one of her pictures to Watson without her knowing.'], ['Watson and Crick', 'James Watson and Francis Crick built the double helix model in 1953, using this and other data.'], ['The prize', 'Watson, Crick and Wilkins shared a Nobel Prize in 1962. Franklin had died in 1958, and the prize is not given after death. Her part is now widely credited.']])],
    ['Paternity testing', box => {
      box.append(GLART('gel'));
      box.append(p('Every band of a child comes from the mother or the father. This family is invented.'));
      G.choose(box, 'dn-f', 'Check', [['1', 'Man 1'], ['2', 'Man 2']], k => p(k === '1' ? 'Two bands of the child do not come from the mother. Man 1 has both, so he could be the father.' : 'Man 2 has neither of those bands, so he is not the father.'));
    }],
    ['Mixing and inheritance', box => {
      box.append(field('dn-n', 'Pairs of chromosomes', 'number', 23, { min: 1, max: 40, step: 1 }));
      const o = out(), run = () => o.replaceChildren(p('Ways to share them into one egg or sperm: ' + f(mixes(num('dn-n')), 0) + '. Crossing over adds more.')); box.append(GLH.button('Count the mixes', run), o); run();
      box.append(p('A pure-breeding organism has two identical alleles, so its offspring keep the feature.'), p('Some genes raise the risk of cancers such as prostate cancer. Age and family history matter too. A health worker can advise on testing.'));
    }],
  ], 'DNA story and parts'));

  // foodkeeping
  G.deepen('foodprocess', body => G.parts(body, 'fk-part', [['Make food last', box => {
    box.append(p('Germs make food go bad. They like warmth and water.'));
    G.choose(box, 'fk-m', 'How to keep it', [['none', 'Leave it out, warm'], ['fridge', 'Fridge'], ['fr', 'Freezing'], ['dry', 'Drying'], ['salt', 'Salting'], ['pick', 'Pickling'], ['fer', 'Fermenting']], k => table(['Lasts about', 'Why'], [{ none: ['less than a day', 'Germs grow fast.'], fridge: ['a few days', 'Cold slows germs.'], fr: ['months', 'Freezing stops most germs growing. It does not kill them all.'], dry: ['months', 'Germs need water. Mealies and biltong are dried.'], salt: ['weeks or months', 'Salt draws water out of germs.'], pick: ['months', 'Vinegar is acid. Atchar is one example.'], fer: ['some days', 'Good germs make acid. Emasi is made this way.'] }[k]]));
    box.append(p('Biltong, dried beans and emasi are local ways to keep food.'), note('Times are rough. Throw away food that smells or looks bad.'));
  }]], 'Keeping food'));

  // healthnews: what a risk headline really says
  M.healthnews = { risk: (base, rel, people) => ({ before: base / 100 * people, after: base / 100 * rel * people }) };
  lab('healthnews', 'Reading health news: what does the risk mean?', 'Beyond the syllabus: for adults', body => {
    body.append(p('A headline says a risk went up or down. Ask: from what, to what? All numbers here are made up. This is not medical advice.'),
      h('div', { class: 'row' }, field('hn-b', 'Risk before, out of 100', 'number', 2, { min: 0, max: 100, step: 0.1 }), field('hn-r', 'Headline: times the risk', 'number', 1.5, { min: 0, max: 100, step: 0.1 })));
    const o = out(), c = canvas('hn-c', 520, 220, 'Number of people affected in 1000, before and after');
    const run = () => {
      const b = num('hn-b'), r = num('hn-r'), x = M.healthnews.risk(b, r, 1000), after = Math.min(1000, x.after);
      o.replaceChildren(p('Before: ' + f(x.before, 1) + ' in 1000 people. After: ' + f(after, 1) + ' in 1000.'), p('The difference is ' + f(Math.abs(after - x.before), 1) + ' people in 1000.' + (x.after > 1000 ? ' A risk cannot be more than 1000 in 1000.' : '')));
      KIT.bars(c, ['Before', 'After'], [{ name: 'People in 1000', values: [x.before, after], color: C.teal }], { label: 'People affected in 1000' });
    };
    body.append(GLH.button('Compare the risks', run), o, c, note('Also ask: who was studied, how many, and was it people or animals? A link is not proof of a cause. Speak to a health worker about your own health.'));
    run();
  });
})();
