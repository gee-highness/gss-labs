// Wave 4: diversity, genes and evolution.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, GLART = window.GLART, { p, list, art, txt, shape, line, arrow, paint } = G;
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const M = window.GL_MODELS = window.GL_MODELS || {};
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });

  // classifydeep
  G.deepen('classify', body => G.parts(body, 'cy-part', [
    [WORDS['genome.5974'], box => {
      G.steps(box, [[WORDS['genome.5975'], WORDS['genome.5976']], [WORDS['genome.5977'], WORDS['genome.5978']], [WORDS['genome.5979'], WORDS['genome.5980']], [WORDS['genome.5981'], WORDS['genome.5982']], [WORDS['genome.5983'], WORDS['genome.5984']], [WORDS['genome.5985'], WORDS['genome.5986']], [WORDS['genome.5987'], WORDS['genome.5988']]]);
      box.append(p(WORDS['genome.5989']), p(WORDS['genome.5990']));
    }],
    [WORDS['genome.5991'], box => G.choose(box, 'cy-g', 'Group', [['porifera', 'Sponges'], ['cnid', WORDS['genome.5992']], ['platy', 'Flatworms'], ['nema', WORDS['genome.5993']], ['anne', WORDS['genome.5994']], ['mol', WORDS['genome.5995']], ['arth', WORDS['genome.5996']], ['ech', WORDS['genome.5997']], ['chor', 'Chordates']], k => {
      const d = { porifera: [WORDS['genome.5998'], 'none', 'none', 'none'], cnid: [WORDS['genome.5999'], WORDS['genome.6000'], 'radial', 'none'], platy: [WORDS['genome.6001'], WORDS['genome.6000'], WORDS['genome.6002'], 'none'], nema: [WORDS['genome.6001'], WORDS['genome.6003'], 'bilateral', 'none'], anne: [WORDS['genome.6001'], WORDS['genome.6003'], WORDS['genome.6002'], WORDS['genome.6004']], mol: [WORDS['genome.6001'], WORDS['genome.6003'], 'bilateral', WORDS['genome.6005']], arth: [WORDS['genome.6001'], WORDS['genome.6003'], WORDS['genome.6002'], WORDS['genome.6006']], ech: [WORDS['genome.6001'], WORDS['genome.6007'], WORDS['genome.6008'], WORDS['genome.6009']], chor: [WORDS['genome.6001'], WORDS['genome.6003'], WORDS['genome.6002'], WORDS['genome.6010']] }[k];
      return [table([WORDS['genome.6011'], 'Gut', 'Symmetry', WORDS['genome.6012']], [d]), p({ arth: WORDS['genome.6013'], mol: WORDS['genome.6014'], ech: WORDS['genome.6015'], chor: WORDS['genome.6016'], porifera: WORDS['genome.6017'], cnid: WORDS['genome.6018'], platy: WORDS['genome.6019'], nema: WORDS['genome.6020'], anne: WORDS['genome.6021'] }[k])];
    })],
    [WORDS['genome.6022'], box => box.append(table(['Word', 'Meaning'], [['Vertebrate', WORDS['genome.6023']], ['Invertebrate', WORDS['genome.6024']], ['Cephalisation', WORDS['genome.6025']], ['Indigenous', WORDS['genome.6026']], ['Endemic', WORDS['genome.6027']], ['Gymnosperms', WORDS['genome.6028']], ['Bacteria', WORDS['genome.6029']], ['Protoctists', WORDS['genome.6030']]]))],
  ], WORDS['genome.6031']));
  G.deepen('animals', body => G.parts(body, 'an-part', [[WORDS['genome.6032'], box => box.append(p(WORDS['genome.6033']), p(WORDS['genome.6034']))]], WORDS['genome.6035']));
  G.deepen('parts', body => G.parts(body, 'pa-part', [[WORDS['genome.6036'], box => box.append(table([WORDS['genome.6037'], 'Animal'], [[WORDS['genome.6038'], 'dog'], ['feathers', 'bird'], ['scales', WORDS['genome.6039']], [WORDS['genome.6040'], 'frog'], [WORDS['genome.6041'], WORDS['genome.6042']]]))]], WORDS['genome.6043']));

  // lifehistorydeep: age = half-life x log2(1 / share left)
  const age = (share, half) => half * Math.log2(1 / share);
  M.lifehistory = { age };
  G.deepen('lifehistory', body => G.parts(body, 'lh-part', [
    [WORDS['genome.6044'], box => { const d = GLART('eras'); box.append(d); G.choose(box, 'lhd-e', 'Era', [['pre', WORDS['genome.6045']], ['pal', 'Palaeozoic'], ['mes', 'Mesozoic'], ['cen', 'Cenozoic']], k => { d.focus([k]);
      const t = { pre: [WORDS['genome.6046'], WORDS['genome.6047']], pal: [WORDS['genome.6048'], WORDS['genome.6049']], mes: [WORDS['genome.6050'], WORDS['genome.6051']], cen: [WORDS['genome.6052'], WORDS['genome.6053']] }[k];
      return [table(['When', 'Life'], [t]), note(WORDS['genome.6054'])]; }); }],
    ['Dating', box => {
      box.append(table(['Method', 'How'], [[WORDS['genome.6055'], WORDS['genome.6056']], [WORDS['genome.6057'], WORDS['genome.6058']]]), p(WORDS['genome.6059']), field('lh-s', WORDS['genome.6060'], 'number', 25, { min: 0.2, max: 100, step: 0.1 }));
      const o = out(), run = () => { const a = age(num('lh-s') / 100, 5730); o.replaceChildren(p(a > 50000 ? WORDS['genome.6061'] : WORDS['genome.6062'] + f(a, 0) + ' years.')); }; box.append(GLH.button(WORDS['genome.6063'], run), o); run();
    }],
    [WORDS['genome.6064'], box => {
      G.steps(box, [['Pangaea', WORDS['genome.6065']], ['Gondwana', WORDS['genome.6066']], ['Apart', WORDS['genome.6067']]]);
      box.append(p(WORDS['genome.6068']));
    }],
    [WORDS['genome.6069'], box => box.append(table(['Fossil', WORDS['genome.4993'], WORDS['genome.6070']], [['Glossopteris', WORDS['genome.6071'], WORDS['genome.6072']], ['Lystrosaurus', WORDS['genome.6073'], WORDS['genome.6074']], ['Thrinaxodon', WORDS['genome.6075'], WORDS['genome.6076']], ['Coelacanth', WORDS['genome.6077'], WORDS['genome.6078']]]),
      p(WORDS['genome.6079']), p(WORDS['genome.6080']))],
  ], WORDS['genome.3390']));

  // humanevodeep
  G.deepen('humanevo', body => G.parts(body, 'he2-part', [
    [WORDS['genome.6081'], box => G.choose(box, 'he2-s', 'Skull', [['ape', WORDS['genome.6082']], ['aus', 'Australopithecus'], ['homo', WORDS['genome.6083']]], k => {
      const d = { ape: [WORDS['genome.6084'], WORDS['genome.6085'], WORDS['genome.6086'], WORDS['genome.6087']], aus: [WORDS['genome.6088'], WORDS['genome.6089'], WORDS['genome.6090'], WORDS['genome.6091']], homo: [WORDS['genome.6092'], WORDS['genome.6093'], WORDS['genome.6094'], WORDS['genome.6095']] }[k];
      return [GLART('skull', { v: k }), table([WORDS['genome.6096'], 'Face', WORDS['genome.6097'], WORDS['genome.6098']], [d]), note(WORDS['genome.6099'])];
    })],
    [WORDS['genome.3414'], box => box.append(table(['Site', WORDS['genome.6100'], WORDS['genome.6101']], [["Taung", WORDS['genome.6102'], WORDS['genome.6103']], ["Sterkfontein", WORDS['genome.6104'], WORDS['genome.6105']], ["Sterkfontein", WORDS['genome.6106'], WORDS['genome.6107']], ["Kromdraai", WORDS['genome.6108'], WORDS['genome.6109']], ["Swartkrans", WORDS['genome.6110'], WORDS['genome.6111']], ["Malapa", WORDS['genome.6112'], WORDS['genome.6109']], [WORDS['genome.6113'], WORDS['genome.6114'], WORDS['genome.6115']], [WORDS['genome.6116'], WORDS['genome.6117'], WORDS['genome.6118']]]),
      p(WORDS['genome.6119']))],
    [WORDS['genome.6120'], box => box.append(table([WORDS['genome.6121'], WORDS['genome.6101'], 'Where'], [[WORDS['genome.6122'], WORDS['genome.6123'], 'Ethiopia'], [WORDS['genome.6124'], WORDS['genome.6125'], 'Tanzania'], [WORDS['genome.6126'], WORDS['genome.6127'], 'Ethiopia'], [WORDS['genome.6128'], WORDS['genome.6129'], WORDS['genome.6130']], [WORDS['genome.4330'], WORDS['genome.6131'], WORDS['genome.6132']], [WORDS['genome.6083'], WORDS['genome.6133'], WORDS['genome.6134']]]),
      p(WORDS['genome.6135']))],
    [WORDS['genome.3530'], box => box.append(p(WORDS['genome.6136']), p(WORDS['genome.6137']), p(WORDS['genome.6138']))],
  ], WORDS['genome.6139']));

  // selectiondeep
  G.deepen('selection', body => G.parts(body, 'sl-part', [
    [WORDS['genome.6140'], box => G.steps(box, [[WORDS['genome.6141'], WORDS['genome.6142']], ['Barrier', WORDS['genome.6143']], [WORDS['genome.6144'], WORDS['genome.6145']], [WORDS['genome.6146'], WORDS['genome.6147']]])],
    [WORDS['genome.6148'], box => box.append(table(['Barrier', WORDS['genome.5298']], [[WORDS['genome.6149'], WORDS['genome.6150']], [WORDS['genome.6151'], WORDS['genome.6152']], [WORDS['genome.6153'], WORDS['genome.6154']], [WORDS['genome.6155'], WORDS['genome.6156']], [WORDS['genome.6157'], WORDS['genome.6158']]]))],
    [WORDS['genome.6159'], box => box.append(table(['Idea', 'Says'], [['Lamarck', WORDS['genome.6160']], [WORDS['genome.6161'], WORDS['genome.6162']], [WORDS['genome.6163'], WORDS['genome.6164']]]), p(WORDS['genome.6165']))],
    ['Evidence', box => box.append(table(['Evidence', WORDS['genome.6166']], [['Fossils', WORDS['genome.6167']], [WORDS['genome.6168'], WORDS['genome.6169']], ['Biogeography', WORDS['genome.6170']], ['DNA', WORDS['genome.6171']]]), p(WORDS['genome.6172']))],
  ], WORDS['genome.6173']));

  // dnadeep: ways to share out chromosome pairs, before crossing over
  const mixes = pairs => 2 ** pairs;
  M.dna = { mixes };
  G.deepen('dna', body => G.parts(body, 'dn-part', [
    [WORDS['genome.6174'], box => {
      const pic = h('div');
      box.append(pic);
      G.choose(box, 'dn-b', 'Base', [['A', 'Adenine'], ['T', 'Thymine'], ['G', 'Guanine'], ['C', 'Cytosine']], k => { pic.replaceChildren(GLART('nucleotide', { v: k })); return p(WORDS['genome.6175'] + k + WORDS['genome.6176'] + { A: 'T', T: 'A', G: 'C', C: 'G' }[k] + '.'); });
      box.append(p(WORDS['genome.6177']));
    }],
    [WORDS['genome.6178'], box => G.steps(box, [['Franklin', WORDS['genome.6179']], ['Wilkins', WORDS['genome.6180']], [WORDS['genome.6181'], WORDS['genome.6182']], [WORDS['genome.6183'], WORDS['genome.6184']]])],
    [WORDS['genome.6185'], box => {
      box.append(GLART('gel'));
      box.append(p(WORDS['genome.6186']));
      G.choose(box, 'dn-f', 'Check', [['1', 'Man 1'], ['2', 'Man 2']], k => p(k === '1' ? WORDS['genome.6187'] : WORDS['genome.6188']));
    }],
    [WORDS['genome.6189'], box => {
      box.append(field('dn-n', WORDS['genome.6190'], 'number', 23, { min: 1, max: 40, step: 1 }));
      const o = out(), run = () => o.replaceChildren(p(WORDS['genome.6191'] + f(mixes(num('dn-n')), 0) + '. Crossing over adds more.')); box.append(GLH.button(WORDS['genome.6192'], run), o); run();
      box.append(p(WORDS['genome.6193']), p(WORDS['genome.6194']));
    }],
  ], WORDS['genome.6195']));

  // foodkeeping
  G.deepen('foodprocess', body => G.parts(body, 'fk-part', [[WORDS['genome.6196'], box => {
    box.append(p(WORDS['genome.6197']));
    G.choose(box, 'fk-m', WORDS['genome.6198'], [['none', WORDS['genome.6199']], ['fridge', 'Fridge'], ['fr', 'Freezing'], ['dry', 'Drying'], ['salt', 'Salting'], ['pick', 'Pickling'], ['fer', 'Fermenting']], k => table([WORDS['genome.6200'], 'Why'], [{ none: [WORDS['genome.6201'], WORDS['genome.6202']], fridge: [WORDS['genome.6203'], WORDS['genome.6204']], fr: ['months', WORDS['genome.6205']], dry: ['months', WORDS['genome.6206']], salt: [WORDS['genome.6207'], WORDS['genome.6208']], pick: ['months', WORDS['genome.6209']], fer: [WORDS['genome.6210'], WORDS['genome.6211']] }[k]]));
    box.append(p(WORDS['genome.6212']), note(WORDS['genome.6213']));
  }]], WORDS['genome.3512']));

  // healthnews: what a risk headline really says
  M.healthnews = { risk: (base, rel, people) => ({ before: base / 100 * people, after: base / 100 * rel * people }) };
  lab('healthnews', WORDS['genome.6214'], WORDS['genome.6215'], body => {
    body.append(p(WORDS['genome.6216']),
      h('div', { class: 'row' }, field('hn-b', WORDS['genome.6217'], 'number', 2, { min: 0, max: 100, step: 0.1 }), field('hn-r', WORDS['genome.6218'], 'number', 1.5, { min: 0, max: 100, step: 0.1 })));
    const o = out(), c = canvas('hn-c', 520, 220, WORDS['genome.6219']);
    const run = () => {
      const b = num('hn-b'), r = num('hn-r'), x = M.healthnews.risk(b, r, 1000), after = Math.min(1000, x.after);
      o.replaceChildren(p('Before: ' + f(x.before, 1) + WORDS['genome.6220'] + f(after, 1) + ' in 1000.'), p(WORDS['genome.6221'] + f(Math.abs(after - x.before), 1) + WORDS['genome.6222'] + (x.after > 1000 ? WORDS['genome.6223'] : '')));
      KIT.bars(c, ['Before', 'After'], [{ name: 'People in 1000', values: [x.before, after], color: C.teal }], { label: WORDS['genome.6224'] });
    };
    body.append(o, c, note(WORDS['genome.6226']));
    run();
    KIT_TOUCH.follow(body, WORDS['genome.8714'], run);
  });
})();
