// A labelled chain for labs that had no picture. The lit box follows what the learner picks or presses.
window.GL_FLOW = {
  living: ['Is it living?', 'Does it feed and breathe?', 'Does it grow?', 'Can it have young?'],
  parts: ['Flower makes seeds', 'Leaf makes food', 'Stem holds and carries', 'Root takes in water'],
  habitats: ['Habitat: a pond', 'Water to live in', 'Food to eat', 'Shelter to hide in'],
  foodprocess: ['Raw food', 'Clean and cut', 'Cook, dry or salt', 'Food that lasts longer'],
  bones: ['Skull guards the brain', 'Ribs guard the heart', 'Spine holds you up', 'Leg bones help you walk'],
  foodchain: ['Sun', 'Grass', 'Grasshopper', 'Frog', 'Snake'],
  plantfood: ['Light from the Sun', 'Water from roots', 'Carbon dioxide from air', 'Leaf makes sugar', 'Oxygen goes out'],
  healthyfood: ['Grow: protein', 'Energy: starch and fat', 'Protect: fruit and vegetables', 'Water to drink'],
  ecosystem: ['Sun', 'Producers make food', 'Consumers eat', 'Decomposers break down', 'Soil gets minerals back'],
  diet: ['Choose foods', 'Add up energy', 'Compare with your need', 'Balance the plate'],
  classify: ['Look at features', 'Answer yes or no', 'Follow the key', 'Name the group'],
  animals: ['Animal', 'Backbone?', 'Body covering', 'Group name'],
  vertrepro: ['Sperm and egg meet', 'Fertilisation inside or outside', 'Young grows', 'Parents care'],
  senses: ['Stimulus', 'Sense organ', 'Nerve', 'Brain', 'Response'],
  magnify: ['Real size', 'Lens', 'Image size', 'Magnification = image ÷ real'],
  align: ['Two sequences', 'Line them up', 'Count matches', 'Note gaps and changes'],
  timeline: ['Earth forms', 'First cells', 'First animals', 'Dinosaurs', 'Humans'],
  biotech: ['Cut out a gene', 'Put it in a plasmid', 'Plasmid into bacteria', 'Bacteria make the protein'],
  fix: ['Normal DNA', 'One letter changes', 'Protein changes', 'What if it were put back?'],
  pgx: ['Same medicine', 'Different gene versions', 'Different speed of breakdown', 'Different effect'],
  cases: ['Read the family', 'Find the pattern', 'Work out the chance', 'Explain it kindly'],
  whereexpressed: ['One DNA in cells', 'Cell type chooses genes', 'Genes make proteins', 'Each organ does its job'],
  medconcepts: ['Screening', 'Testing', 'Choosing', 'Consent']
};
window.GL_NOTES = {
  meiosis: 'A simplified model from school biology.', variation: 'A simplified model from school biology.', dihybrid: 'A simplified model from school biology.', chemlife: 'A simplified model from school biology.', mitosis: 'A simplified model from school biology.', plantrepro: 'A simplified model from school biology.', vertrepro: 'A simplified model from school biology.', bodysystems: 'A simplified model from school biology.', biomes: 'A simplified model from school biology.',
  living: 'A simple model from school science.', parts: 'A simple model from school science.', plantneeds: 'A simple model from school science.', habitats: 'A simple model from school science.', lifecycle: 'A simple model from school science.', foodprocess: 'A simple model from school science.', bones: 'A simple model from school science.', foodchain: 'A simple model from school science.', plantfood: 'A simple model from school science.', healthyfood: 'A simple model from school science.', ecosystem: 'A simple model from school science.',
  hw: 'Model: Hardy-Weinberg maths with a large, random-mating population. Real populations differ.',
  drift: 'Model: random sampling of alleles each generation. A teaching simulation, not real data.',
  tree: 'Source: Ensembl and UniProt protein sequences.', align: 'Model: a simple scoring of matches and gaps.',
  lac: 'Model: a simplified picture of the lac operon.', zoom: 'A teaching model. Sizes are rounded.', magnify: 'A teaching model. Sizes are rounded.',
  classify: 'A simplified key from school biology.', animals: 'A simplified key from school biology.', senses: 'A simplified model from school biology.', nerves: 'A simplified model from school biology.',
  medconcepts: 'Beyond the syllabus. A teaching discussion, not medical advice.', pgx: 'Beyond the syllabus. A teaching model, not medical advice.',
  whereexpressed: 'Beyond the syllabus. A teaching model.', proteinchange: 'Beyond the syllabus. A teaching model.'
};
// a second thing to do in junior labs that had one part
window.GL_TRY = {
  living: ['Find three things outside.', 'Say if each is living.', 'Give one reason for each.'],
  plantneeds: ['Grow two bean plants.', 'Put one in the light and one in the dark.', 'Give both the same water.'],
  habitats: ['Watch one small place.', 'List the animals you see.', 'Say what each one needs.'],
  plantfood: ['Cover part of one leaf.', 'Leave the plant in the Sun.', 'Look for a change after two days.']
};
window.GL_DRAW = function (id, body) {
  const items = window.GL_FLOW[id]; if (!items) return;
  const s = window.GLH.svg, W = 300, H = 46, g = items.map((t, i) => s('g', {}, s('rect', { x: 4, y: i * H + 4, width: W - 8, height: 30, rx: 6, fill: '#dbe6f4', stroke: '#13212d' }), s('text', { x: W / 2, y: i * H + 24, 'text-anchor': 'middle', fill: '#13212d', 'font-size': 14 }, t), i < items.length - 1 ? s('path', { d: `M${W / 2} ${i * H + 35}v11m-4 -4l4 4l4 -4`, fill: 'none', stroke: '#13212d', 'stroke-width': 1.5 }) : ''));
  const art = s('svg', { viewBox: `0 0 ${W} ${items.length * H - 8}`, role: 'img', class: 'flow', style: 'max-width:420px;width:100%;display:block;margin:10px 0' }, ...g);
  let at = 0; const light = n => { at = ((n % items.length) + items.length) % items.length; g.forEach((x, i) => x.firstChild.setAttribute('fill', i === at ? '#ffd27a' : '#dbe6f4')); art.setAttribute('aria-label', 'Chain: ' + items.join(', then ') + '. Lit now: ' + items[at] + '.'); };
  body.prepend(art); light(0);
  const act = e => { if (art.contains(e.target) || e.target.closest('#cp-box, summary')) return; const t = e.target; if (e.type === 'click' && !t.closest('button')) return; light(t.tagName === 'SELECT' ? t.selectedIndex : at + 1); };
  if (body._flow) body._flow.forEach(([k, f]) => body.removeEventListener(k, f)); body._flow = [['change', act], ['click', act]]; body._flow.forEach(([k, f]) => body.addEventListener(k, f));
};
