// Wave 1: the human body.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, GLART = window.GLART, { p, list, art, txt, shape, line, arrow, paint } = G;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');

  // name, best pH, made in, works in, food it acts on, product. Values are rounded textbook values.
  const ENZ = { amy: [WORDS['genome.4588'], 7, WORDS['genome.4589'], 'mouth', 'starch', 'maltose'], pep: [WORDS['genome.4590'], 2, WORDS['genome.4591'], 'stomach', 'protein', WORDS['genome.4592']],
    pamy: [WORDS['genome.4593'], 7, 'pancreas', WORDS['genome.312'], 'starch', 'maltose'], mal: ['Maltase', 7, WORDS['genome.4594'], WORDS['genome.4594'], 'maltose', 'glucose'],
    try: [WORDS['genome.4595'], 8, 'pancreas', WORDS['genome.312'], 'protein', WORDS['genome.4592']], lip: ['Lipase', 8, 'pancreas', WORDS['genome.312'], 'fat', WORDS['genome.873']] };
  // share of top speed at a pH: a bell shape around the best pH, the same width for every enzyme
  const rate = (id, ph, food) => food && food !== ENZ[id][4] ? 0 : Math.exp(-((ph - ENZ[id][1]) ** 2) / 4);
  window.GL_MODELS = Object.assign(window.GL_MODELS || {}, { digestion: { rate, ENZ } });

  lab('digestion', WORDS['genome.2279'], WORDS['genome.4596'], body => {
    body.append(p(WORDS['genome.4597']));
    G.parts(body, 'dg-part', [
      [WORDS['genome.4598'], box => {
        const d = GLART('gut');
        box.append(d);
        G.steps(box, [
          ['Mouth', WORDS['genome.4599'], WORDS['genome.4600']],
          ['Oesophagus', WORDS['genome.4601'], 'oes'],
          ['Stomach', WORDS['genome.4602'], 'sto'],
          ['Duodenum', WORDS['genome.4603'], WORDS['genome.4604']],
          ['Ileum', WORDS['genome.4605'], 'ile'],
          ['Colon', WORDS['genome.4606'], 'col'],
          [WORDS['genome.4607'], WORDS['genome.4608'], WORDS['genome.4609']],
        ], (i, s) => d.focus(s[2].split(' ')));
        box.append(note(WORDS['genome.4610']));
      }],
      [WORDS['genome.4611'], box => {
        const opts = Object.entries(ENZ).map(([k, v]) => [k, v[0]]);
        box.append(h('div', { class: 'row' }, field('dg-e', 'Enzyme', 'select', 'amy', { options: opts }), field('dg-f', WORDS['genome.4612'], 'select', 'starch', { options: ['starch', 'maltose', 'protein', 'fat'].map(x => [x, x]) }), field('dg-ph', WORDS['genome.4613'], 'number', 7, { min: 1, max: 14, step: 0.5 })));
        const o = out(), cv = canvas('dg-cv', 700, 220, WORDS['genome.4614']);
        const run = () => { const e = GLH.val('dg-e'), food = GLH.val('dg-f'), ph = num('dg-ph'), z = ENZ[e], r = rate(e, ph, food);
          o.replaceChildren(p(food !== z[4] ? z[0] + WORDS['genome.4615'] + food + '. Each enzyme fits only its own substrate; this one acts on ' + z[4] + '.' : r > 0.5 ? WORDS['genome.4616'] + z[4] + ' becomes ' + z[5] + '. Speed is ' + f(r * 100, 0) + WORDS['genome.4617'] : r > 0.05 ? WORDS['genome.4618'] + ph + ': ' + f(r * 100, 0) + WORDS['genome.4619'] : WORDS['genome.4620'] + ph + '. This enzyme works best near pH ' + z[1] + '.'),
            p(WORDS['genome.4621'] + z[2] + '. Works in: ' + z[3] + '.'));
          const xs = Array.from({ length: 131 }, (_, i) => 1 + i / 10); lineChart(cv, [{ name: 'speed (% of best)', color: C.blue, xs, ys: xs.map(x => 100 * rate(e, x, food)), width: 2 }], { ymin: 0, ymax: 100, xmax: 14, xlabel: 'pH' }); };
        box.append(GLH.button(WORDS['genome.4622'], run), o, cv, note(WORDS['genome.4623']),
          table(['Enzyme', WORDS['genome.4624'], 'Makes', WORDS['genome.4625']], Object.values(ENZ).map(z => [z[0], z[4], z[5], z[1]])));
        box._show = run; run();
      }],
      [WORDS['genome.4626'], box => {
        box.append(GLART('tooth'),
          table(['Tooth', 'Shape', 'Job'], [['Incisors', WORDS['genome.4627'], 'cut'], ['Canines', 'pointed', WORDS['genome.4628']], [WORDS['genome.4629'], WORDS['genome.4630'], WORDS['genome.4631']]]),
          GLART('villus'),
          list([WORDS['genome.4632'], WORDS['genome.4633'], WORDS['genome.4634'], WORDS['genome.4635']]));
      }],
      [WORDS['genome.4550'], box => {
        const d = GLART('portal'); box.append(d);
        G.steps(box, [
          ['Absorption', WORDS['genome.4636'], 'v'],
          [WORDS['genome.4637'], WORDS['genome.4638'], 'l'],
          [WORDS['genome.4639'], WORDS['genome.4640'], 'l'],
          ['Deamination', WORDS['genome.4641'], 'l u'],
          ['Assimilation', WORDS['genome.4642'], 'b'],
        ], (i, s) => d.focus(s[2].split(' ')));
      }],
      [WORDS['genome.4643'], box => G.choose(box, 'dg-v', WORDS['genome.4644'], [['c', 'Vitamin C'], ['d', 'Vitamin D'], ['ca', 'Calcium'], ['fe', 'Iron']], k => p({
        c: WORDS['genome.4645'], d: 'Rickets: a child’s bones stay soft and can bend. Vitamin D, made in skin in sunlight and found in oily fish and eggs, helps the body take in calcium.',
        ca: WORDS['genome.4646'], fe: WORDS['genome.4647'] }[k]))],
    ]);
  });

  // nutritionhealth
  const bmi = (kg, m) => kg / (m * m), acidHours = n => n * 20 / 60;
  window.GL_MODELS.diet = { bmi, acidHours };
  G.deepen('diet', body => G.parts(body, 'nh-part', [
    [WORDS['genome.4648'], box => G.choose(box, 'nh-m', 'Illness', [['sc', 'Scurvy'], ['ri', 'Rickets'], ['go', 'Goitre'], ['an', 'Anaemia'], ['kw', 'Kwashiorkor'], ['ma', 'Marasmus'], ['co', 'Constipation'], ['ob', 'Obesity']], k => {
      const d = { sc: [WORDS['genome.4649'], WORDS['genome.4650'], WORDS['genome.4651']], ri: [WORDS['genome.4652'], WORDS['genome.4653'], WORDS['genome.4654']], go: [WORDS['genome.4655'], WORDS['genome.4656'], WORDS['genome.4657']],
        an: [WORDS['genome.4658'], WORDS['genome.4659'], WORDS['genome.4660']], kw: [WORDS['genome.4661'], WORDS['genome.4662'], WORDS['genome.4663']], ma: [WORDS['genome.4664'], WORDS['genome.4665'], WORDS['genome.4666']],
        co: [WORDS['genome.4667'], WORDS['genome.4668'], WORDS['genome.4669']], ob: [WORDS['genome.4670'], WORDS['genome.4671'], WORDS['genome.4672']] }[k];
      return [table(['Cause', 'Signs', WORDS['genome.4673']], [d]), note(k === 'kw' || k === 'ma' ? WORDS['genome.4674'] : WORDS['genome.4675'])];
    })],
    [WORDS['genome.4676'], box => {
      box.append(p(WORDS['genome.4677']),
        h('div', { class: 'row' }, field('nh-in', WORDS['genome.4678'], 'number', 9000, { min: 0, max: 30000, step: 100 }), field('nh-out', WORDS['genome.4679'], 'number', 9000, { min: 0, max: 30000, step: 100 })),
        h('div', { class: 'row' }, field('nh-kg', WORDS['genome.4680'], 'number', 70, { min: 20, max: 250, step: 1 }), field('nh-ht', 'Height (m)', 'number', 1.75, { min: 1, max: 2.3, step: 0.01 })));
      const o = out(), run = () => { const d = num('nh-in') - num('nh-out'), b = bmi(num('nh-kg'), num('nh-ht'));
        o.replaceChildren(p(Math.abs(d) < 200 ? WORDS['genome.4681'] : d > 0 ? f(d, 0) + WORDS['genome.4682'] : f(-d, 0) + WORDS['genome.4683']),
          p('BMI ' + f(b, 1) + ': ' + (b < 18.5 ? WORDS['genome.4684'] : b < 25 ? WORDS['genome.4685'] : b < 30 ? WORDS['genome.4686'] : WORDS['genome.4687']))); };
      box.append(GLH.button(WORDS['genome.4688'], run), o, note(WORDS['genome.4689'])); run();
    }],
    [WORDS['genome.4690'], box => {
      box.append(p(WORDS['genome.4691']),
        h('div', { class: 'row' }, field('nh-s', WORDS['genome.4692'], 'number', 4, { min: 0, max: 20, step: 1 }), field('nh-fl', WORDS['genome.4693'], 'check', true)));
      const o = out(), run = () => { const n = num('nh-s'); o.replaceChildren(p(WORDS['genome.4694'] + f(acidHours(n), 1) + WORDS['genome.4695'] + (n === 0 ? WORDS['genome.4696'] : GLH.val('nh-fl') ? WORDS['genome.4697'] : WORDS['genome.4698']))); };
      box.append(GLH.button(WORDS['genome.4699'], run), o, list([WORDS['genome.4700'], WORDS['genome.4701'], WORDS['genome.4702']]), note(WORDS['genome.4703'])); run();
    }],
    [WORDS['genome.4704'], box => {
      box.append(table(['Diet', WORDS['genome.4705']], [['Vegetarian', WORDS['genome.4706']], ['Vegan', WORDS['genome.4707']], ['Halaal', WORDS['genome.4708']], ['Kosher', WORDS['genome.4709']]]),
        p(WORDS['genome.4710']),
        h('h4', { text: WORDS['genome.4711'] }), table(['Condition', WORDS['genome.4712']], [['Diabetes', WORDS['genome.4713']], [WORDS['genome.4714'], WORDS['genome.4715']], ['Diarrhoea', WORDS['genome.4716']], [WORDS['genome.4717'], WORDS['genome.4718']]]),
        note(WORDS['genome.4719']));
    }],
    [WORDS['genome.4720'], box => box.append(p(WORDS['genome.4721']), list([WORDS['genome.4722'], WORDS['genome.4723']]),
      p(WORDS['genome.4724']))],
  ], WORDS['genome.2333']));
  G.deepen('healthyfood', body => G.parts(body, 'hf-part', [
    [WORDS['genome.4725'], box => box.append(p(WORDS['genome.4726']), table(['Additive', WORDS['genome.4727']], [['Preservative', WORDS['genome.4728']], ['Colouring', WORDS['genome.4729']], ['Flavouring', WORDS['genome.4730']], ['Sweetener', WORDS['genome.4731']]]), p(WORDS['genome.4732']))],
    [WORDS['genome.4733'], box => box.append(p(WORDS['genome.4734']), p(WORDS['genome.4735']))],
  ], WORDS['genome.4736']));

  // heartdeep
  const cardiac = (rate, mL) => rate * mL / 1000;
  window.GL_MODELS.heart = { cardiac };
  G.deepen('heart', body => G.parts(body, 'hd-part', [
    [WORDS['genome.4737'], box => {
      // the owner's right side is on the reader's left
      const pic = h('div'); box.append(pic);
      box.append(note(WORDS['genome.4738']));
      G.steps(box, [
        [WORDS['genome.4739'], WORDS['genome.4740'], WORDS['genome.4741']],
        [WORDS['genome.4742'], WORDS['genome.4743'], WORDS['genome.4744']],
        [WORDS['genome.4745'], WORDS['genome.4746'], WORDS['genome.4747']],
      ], (i, s) => { const d = GLART('heart', { v: i === 2 ? 'pump' : 'fill' }); d.focus(s[2].split(' ')); pic.replaceChildren(d); });
      box.append(table(['Valve', 'Where', 'Job'], [[WORDS['genome.4748'], WORDS['genome.4749'], WORDS['genome.4750']], [WORDS['genome.4751'], WORDS['genome.4752'], WORDS['genome.4750']], ['Semilunar', WORDS['genome.4753'], WORDS['genome.4754']]]),
        p(WORDS['genome.4755']));
    }],
    [WORDS['genome.4756'], box => {
      box.append(p(WORDS['genome.4757']),
        h('div', { class: 'row' }, field('hd-e', WORDS['genome.4758'], 'number', 0, { min: 0, max: 10, step: 1 })));
      const o = out(), cv = canvas('hd-cv', 700, 200, WORDS['genome.4759']);
      const run = () => { const e = num('hd-e'), rate = 70 + 11 * e, vol = 70 + 4 * e;
        o.replaceChildren(p(WORDS['genome.4760'] + rate + WORDS['genome.4761'] + vol + WORDS['genome.4762'] + f(cardiac(rate, vol), 1) + WORDS['genome.4763'] + (e > 4 ? WORDS['genome.4764'] : '')));
        const bump = (t, at, w, h2) => h2 * Math.exp(-(((t - at) / w) ** 2)), xs = Array.from({ length: 601 }, (_, i) => i / 100), period = 60 / rate;
        lineChart(cv, [{ name: 'ECG (model)', color: C.red, xs, ys: xs.map(x => { const t = (x % period); return bump(t, 0.12, 0.035, 0.15) + bump(t, 0.24, 0.012, 1) - bump(t, 0.27, 0.014, 0.25) + bump(t, 0.45, 0.05, 0.3); }), width: 2 }], { ymin: -0.4, ymax: 1.2, xmax: 6, xlabel: 'seconds' }); };
      box.append(GLH.button(WORDS['genome.4765'], run), o, cv, note(WORDS['genome.4766'])); box._show = run; run();
    }],
    [WORDS['genome.4767'], box => {
      box.append(GLART('circuits'),
        list([WORDS['genome.4768'], WORDS['genome.4769'], WORDS['genome.4770']]),
        table(['Vessel', WORDS['genome.4771']], [[WORDS['genome.4772'], WORDS['genome.4773']], [WORDS['genome.4774'], WORDS['genome.4775']], ['Aorta', WORDS['genome.4776']], [WORDS['genome.4777'], WORDS['genome.4778']], [WORDS['genome.4779'], WORDS['genome.4780']], [WORDS['genome.4781'], WORDS['genome.4782']], [WORDS['genome.2308'], WORDS['genome.4783']]]));
    }],
    [WORDS['genome.4784'], box => {
      G.steps(box, [['A cut', WORDS['genome.4785']], ['Platelets', WORDS['genome.4786']], ['Fibrin', WORDS['genome.4787']], [WORDS['genome.4788'], WORDS['genome.4789']]]);
      box.append(table([WORDS['genome.4790'], WORDS['genome.4558']], [['Phagocytes', WORDS['genome.4791']], ['Lymphocytes', WORDS['genome.4792']]]));
    }],
    [WORDS['genome.4793'], box => {
      G.steps(box, [[WORDS['genome.4794'], WORDS['genome.4795']], ['Exchange', WORDS['genome.4796']], [WORDS['genome.4797'], WORDS['genome.4798']], ['Lymph', WORDS['genome.4799']], [WORDS['genome.4800'], WORDS['genome.4801']], [WORDS['genome.4802'], WORDS['genome.4803']]]);
      box.append(p(WORDS['genome.4804']));
    }],
    [WORDS['genome.4805'], box => G.choose(box, 'hd-t', 'Show', [['risk', WORDS['genome.4806']], ['bp', WORDS['genome.4807']], ['ha', WORDS['genome.4808']], ['stent', 'Stent'], ['bypass', WORDS['genome.4809']], ['valve', WORDS['genome.4810']]], k => p({
      risk: WORDS['genome.4811'],
      bp: WORDS['genome.4812'],
      ha: WORDS['genome.4813'],
      stent: WORDS['genome.4814'],
      bypass: WORDS['genome.4815'],
      valve: WORDS['genome.4816'] }[k]))],
  ], WORDS['genome.2386']));

  // immunitydeep
  const bacteria = (hours, mins) => 2 ** (hours * 60 / mins);
  window.GL_MODELS.immunity = { bacteria };
  G.deepen('immunity', body => G.parts(body, 'im-part', [
    [WORDS['genome.4817'], box => {
      box.append(p(WORDS['genome.4818']),
        table(['Route', 'Examples'], [[WORDS['genome.4819'], WORDS['genome.4820']], [WORDS['genome.4821'], WORDS['genome.4822']]]),
        h('h4', { text: WORDS['genome.4823'] }));
      G.choose(box, 'im-way', WORDS['genome.4824'], [['skin', WORDS['genome.4825']], ['nose', WORDS['genome.4826']], ['food', 'Swallowed'], ['cut', WORDS['genome.4827']]], k => p({
        skin: WORDS['genome.4828'], nose: WORDS['genome.4829'],
        food: WORDS['genome.4830'], cut: WORDS['genome.4831'] }[k]));
      box.append(list([WORDS['genome.4832'], WORDS['genome.4833'], WORDS['genome.4834'], WORDS['genome.4835']]));
    }],
    [WORDS['genome.4836'], box => {
      box.append(p(WORDS['genome.4837']));
      const o = out(), cv = canvas('imm-cv', 700, 220, WORDS['genome.4838']);
      box.append(field('im-mem', WORDS['genome.4839'], 'select', 'active', { options: [['active', WORDS['genome.4840']], ['passive', WORDS['genome.4841']]] }), o, cv);
      const run = () => { const active = GLH.val('im-mem') === 'active', xs = Array.from({ length: 101 }, (_, i) => i);
        const up = (d, at, peak, rise, fall) => d < at ? 0 : peak * (1 - Math.exp(-(d - at) / rise)) * Math.exp(-Math.max(0, d - at - 3 * rise) / fall);
        const ys = xs.map(d => active ? up(d, 3, 30, 5, 18) + up(d, 60, 100, 2, 60) : 70 * Math.exp(-d / 20));
        lineChart(cv, [{ name: 'antibody level (model)', color: C.blue, xs, ys, width: 2 }], { ymin: 0, ymax: 110, xmax: 100, xlabel: 'days' });
        o.replaceChildren(p(active ? WORDS['genome.4842'] : WORDS['genome.4843'])); };
      box.querySelector('#im-mem').onchange = run; box._show = run; run();
    }],
    [WORDS['genome.4844'], box => {
      box.append(p(WORDS['genome.4845']), h('div', { class: 'row' }, field('im-h', 'Hours', 'number', 8, { min: 0, max: 12, step: 1 }), field('im-d', WORDS['genome.4846'], 'number', 20, { min: 15, max: 240, step: 5 })));
      const o = out(), run = () => { const n = bacteria(num('im-h'), num('im-d')); o.replaceChildren(p(WORDS['genome.4847'] + (n < 1e6 ? f(n, 0) : n < 1e9 ? f(n / 1e6, 1) + ' million' : f(n / 1e9, 1) + ' billion') + '.'), p(WORDS['genome.4848'])); };
      box.append(GLH.button(WORDS['genome.4688'], run), o); run();
    }],
    [WORDS['genome.4849'], box => {
      box.append(GLART('microbes'), table(['Disease', 'Cause', WORDS['genome.4850']], [['Rabies', 'virus', WORDS['genome.4851']], ['Cholera', 'bacterium', WORDS['genome.4852']], ['Anthrax', 'bacterium', WORDS['genome.4853']], [WORDS['genome.4854'], 'fungus', WORDS['genome.4855']], [WORDS['genome.4856'], 'fungus', WORDS['genome.4857']], [WORDS['genome.4858'], WORDS['genome.4859'], WORDS['genome.4860']], [WORDS['genome.4861'], 'bacterium', WORDS['genome.4862']], ['Malaria', 'protist', WORDS['genome.4863']]]),
        h('h4', { text: WORDS['genome.4864'] }), list([WORDS['genome.4865'], WORDS['genome.4866'], WORDS['genome.4867']]));
    }],
    [WORDS['genome.4868'], box => {
      G.steps(box, [['Swallowed', WORDS['genome.4869']], ['Toxin', WORDS['genome.4870']], [WORDS['genome.4871'], WORDS['genome.4872']], ['Dehydration', WORDS['genome.4873']], ['Treatment', WORDS['genome.4874']]]);
      box.append(note(WORDS['genome.4875']));
    }],
  ], WORDS['genome.2437']));

  // breathing
  const airPerMin = (litres, rate) => litres * rate, saToV = side => 6 / side;
  window.GL_MODELS.breathing = { airPerMin, saToV };
  G.deepen('respiration', body => G.parts(body, 'br-part', [
    [WORDS['genome.4876'], box => {
      box.append(GLART('lungs'));
      box.append(list([WORDS['genome.4877'], WORDS['genome.4878'], WORDS['genome.4879'], WORDS['genome.4880']]), GLART('alveoli'));
    }],
    [WORDS['genome.4881'], box => {
      box.append(p(WORDS['genome.4882']));
      G.choose(box, 'br-b', 'Breath', [['in', WORDS['genome.4883']], ['out', WORDS['genome.4884']], ['hard', WORDS['genome.4885']]], k => table([WORDS['genome.4886'], 'Result'], {
        in: [[WORDS['genome.4887'], WORDS['genome.4888']], ['Diaphragm', WORDS['genome.888']], [WORDS['genome.4889'], WORDS['genome.4890']], [WORDS['genome.4891'], WORDS['genome.4892']], ['Air', WORDS['genome.4893']]],
        out: [[WORDS['genome.4894'], WORDS['genome.4895']], ['Diaphragm', WORDS['genome.887']], [WORDS['genome.4889'], WORDS['genome.4896']], [WORDS['genome.4891'], WORDS['genome.4897']], ['Air', WORDS['genome.4898']]],
        hard: [[WORDS['genome.4899'], WORDS['genome.4900']], [WORDS['genome.4901'], WORDS['genome.4902']], [WORDS['genome.4889'], WORDS['genome.4903']], [WORDS['genome.4891'], WORDS['genome.4904']], ['Air', WORDS['genome.4905']]] }[k]));
      box.append(h('div', { class: 'row' }, field('br-d', WORDS['genome.4906'], 'number', 0.5, { min: 0, max: 5, step: 0.1 }), field('br-r', WORDS['genome.4907'], 'number', 12, { min: 0, max: 60, step: 1 })));
      const o = out(), run = () => o.replaceChildren(p(WORDS['genome.4908'] + f(airPerMin(num('br-d'), num('br-r')), 1) + WORDS['genome.4909'] + (num('br-r') === 0 || num('br-d') === 0 ? WORDS['genome.4910'] : '')));
      box.append(GLH.button(WORDS['genome.4688'], run), o); run();
      box.append(h('h4', { text: WORDS['genome.4911'] }), table(['Gas', WORDS['genome.4826'], WORDS['genome.4912']], [['Oxygen', 'about 21%', 'about 16%'], [WORDS['genome.884'], 'about 0.04%', 'about 4%'], ['Nitrogen', 'about 78%', 'about 78%'], [WORDS['genome.4913'], 'varies', 'more']]));
    }],
    [WORDS['genome.4914'], box => G.choose(box, 'br-t', WORDS['genome.4915'], [['out', WORDS['genome.4916']], ['in', WORDS['genome.4917']], ['plant', WORDS['genome.4918']]], k => table(['Indicator', WORDS['genome.4919']], [
      ['Limewater', k === 'out' ? WORDS['genome.4920'] : k === 'in' ? WORDS['genome.4921'] : WORDS['genome.4922']], [WORDS['genome.4923'], k === 'out' ? WORDS['genome.4924'] : k === 'in' ? WORDS['genome.4925'] : WORDS['genome.4926']]]))],
    [WORDS['genome.4927'], box => {
      box.append(p(WORDS['genome.4928']), field('br-s', WORDS['genome.4929'], 'number', 1, { min: 0.5, max: 100, step: 0.5 }));
      const o = out(), run = () => { const s = num('br-s'); o.replaceChildren(table([WORDS['genome.4930'], 'Volume', WORDS['genome.4931']], [[f(6 * s * s, 1) + ' cm²', f(s ** 3, 1) + ' cm³', f(saToV(s), 2) + ' : 1']]), p(saToV(s) >= 3 ? WORDS['genome.4932'] : WORDS['genome.4933'])); };
      box.append(GLH.button('Compare', run), o); run();
    }],
    [WORDS['genome.4934'], box => {
      G.steps(box, [['Glycolysis', WORDS['genome.4935']], [WORDS['genome.4936'], WORDS['genome.4937']], [WORDS['genome.4938'], WORDS['genome.4939']], [WORDS['genome.4940'], WORDS['genome.4941']]]);
      box.append(p(WORDS['genome.4942']), list([WORDS['genome.4943'], WORDS['genome.4944']]));
    }],
    [WORDS['genome.4945'], box => G.choose(box, 'br-x', 'Show', [['tar', 'Tar'], ['nic', 'Nicotine'], ['co', WORDS['genome.4946']], ['emp', 'Emphysema'], ['br', 'Bronchitis'], ['ca', WORDS['genome.4947']], ['as', 'Asthma'], ['hay', WORDS['genome.4948']], ['law', WORDS['genome.4949']], ['alt', WORDS['genome.4950']], ['aid', WORDS['genome.4951']]], k => p({
      tar: WORDS['genome.4952'], nic: WORDS['genome.4953'], co: WORDS['genome.4954'],
      emp: WORDS['genome.4955'], br: WORDS['genome.4956'],
      ca: WORDS['genome.4957'], as: WORDS['genome.4958'],
      hay: WORDS['genome.4959'], law: WORDS['genome.4960'],
      alt: WORDS['genome.4961'], aid: WORDS['genome.4962'] }[k]))],
  ], WORDS['genome.2494']));

  // kidneydeep
  const filtrate = (mLmin, hours) => mLmin * 60 * hours / 1000, takenBack = (filtered, urine) => 100 * (1 - urine / filtered);
  window.GL_MODELS.kidney = { filtrate, takenBack };
  G.deepen('kidney', body => G.parts(body, 'kd-part', [
    [WORDS['genome.4963'], box => {
      box.append(GLART('kidney'));
      box.append(p(WORDS['genome.4964']));
      const d = GLART('nephron');
      box.append(d);
      G.steps(box, [['Filtration', WORDS['genome.4965'], WORDS['genome.4966']], [WORDS['genome.4967'], WORDS['genome.4968'], 'pct'], [WORDS['genome.4969'], WORDS['genome.4970'], 'loop'], [WORDS['genome.4971'], WORDS['genome.4972'], 'dct'], [WORDS['genome.4973'], WORDS['genome.4974'], 'duct']],
        (i, s) => d.focus(s[2].split(' ')));
    }],
    [WORDS['genome.4975'], box => {
      box.append(h('div', { class: 'row' }, field('kd-g', WORDS['genome.4976'], 'number', 125, { min: 0, max: 200, step: 5 }), field('kd-u', WORDS['genome.4977'], 'number', 1.5, { min: 0.1, max: 20, step: 0.1 })));
      const o = out(), run = () => { const a = filtrate(num('kd-g'), 24), u = num('kd-u'); o.replaceChildren(a <= u ? p(WORDS['genome.4978'] + (a === 0 ? WORDS['genome.4979'] : WORDS['genome.4980'])) : p(WORDS['genome.4981'] + f(a, 0) + WORDS['genome.4982'] + f(a - u, 1) + WORDS['genome.4983'] + f(takenBack(a, u), 1) + WORDS['genome.4984'])); };
      box.append(GLH.button(WORDS['genome.4688'], run), o); run();
      G.choose(box, 'kd-s', WORDS['genome.4985'], [['dry', WORDS['genome.4986']], ['wet', WORDS['genome.4987']], ['salt', WORDS['genome.4988']]], k => p({
        dry: WORDS['genome.4989'], wet: WORDS['genome.4990'], salt: WORDS['genome.4991'] }[k]));
    }],
    [WORDS['genome.4992'], box => {
      box.append(table(['', 'Dialysis', 'Transplant'], [[WORDS['genome.4993'], WORDS['genome.4994'], WORDS['genome.4995']], [WORDS['genome.4996'], WORDS['genome.4997'], WORDS['genome.4998']], ['Problems', WORDS['genome.4999'], WORDS['genome.5000']]]),
        h('h4', { text: WORDS['genome.5001'] }), list([WORDS['genome.5002'], WORDS['genome.5003'], WORDS['genome.5004'], WORDS['genome.5005']]),
        note(WORDS['genome.5006']));
    }],
    [WORDS['genome.5007'], box => box.append(p(WORDS['genome.5008']))],
  ], WORDS['genome.4963']));

  // nerves
  const dropTime = cm => Math.sqrt(2 * (cm / 100) / 9.81);
  window.GL_MODELS.nerves = { dropTime };
  lab('nerves', WORDS['genome.5009'], WORDS['genome.5010'], body => {
    body.append(p(WORDS['genome.5011']));
    G.parts(body, 'nv-part', [
      [WORDS['genome.5012'], box => {
        const d = GLART('reflex');
        box.append(d);
        G.steps(box, [['Stimulus', WORDS['genome.5013'], 'r'], [WORDS['genome.5014'], WORDS['genome.5015'], 's'], [WORDS['genome.5016'], WORDS['genome.5017'], 'c'], [WORDS['genome.5018'], WORDS['genome.5019'], 'm'], ['Response', WORDS['genome.5020'], 'e']], (i, s) => d.focus([s[2]]));
        box.append(table([WORDS['genome.5021'], WORDS['genome.5022']], [[WORDS['genome.5023'], WORDS['genome.5024']]]));
      }],
      [WORDS['genome.5025'], box => {
        const pic = h('div');
        box.append(pic);
        G.steps(box, [[WORDS['genome.5026'], WORDS['genome.5027']], ['Release', WORDS['genome.5028']], [WORDS['genome.5029'], WORDS['genome.5030']], [WORDS['genome.5031'], WORDS['genome.5032']]],
          i => pic.replaceChildren(GLART('synapse', { step: i })));
        box.append(p(WORDS['genome.5033']));
      }],
      [WORDS['genome.5034'], box => G.choose(box, 'nv-s', 'Show', [['cns', WORDS['genome.5035']], ['cell', WORDS['genome.5036']], ['brain', WORDS['genome.5037']], ['cover', WORDS['genome.5038']], ['auto', WORDS['genome.5039']]], k => ({
        cns: () => table(['Part', WORDS['genome.4993']], [[WORDS['genome.5040'], WORDS['genome.470']], [WORDS['genome.5041'], WORDS['genome.5042']]]),
        cell: () => [GLART('neurone'), table(['Part', 'Job'], [['Neurone', WORDS['genome.5043']], ['Dendrite', WORDS['genome.5044']], ['Axon', WORDS['genome.5045']], [WORDS['genome.5046'], WORDS['genome.5047']], ['Nerve', WORDS['genome.5048']]])],
        brain: () => [GLART('brain'), table(['Part', 'Job'], [['Cerebrum', WORDS['genome.5049']], [WORDS['genome.5050'], WORDS['genome.5051']], ['Cerebellum', WORDS['genome.5052']], [WORDS['genome.5053'], WORDS['genome.5054']], ['Hypothalamus', WORDS['genome.5055']]])],
        cover: () => p(WORDS['genome.5056']),
        auto: () => table(['Organ', WORDS['genome.5057'], WORDS['genome.5058']], [['Heart', WORDS['genome.5059'], WORDS['genome.5060']], ['Pupil', 'widens', 'narrows'], ['Gut', WORDS['genome.5061'], WORDS['genome.5062']], ['Airways', 'widen', 'narrow']]) })[k]())],
      [WORDS['genome.5063'], box => {
        box.append(p(WORDS['genome.5064']), field('nv-cm', WORDS['genome.5065'], 'number', 20, { min: 0, max: 100, step: 1 }));
        const o = out(), run = () => { const d = num('nv-cm'); o.replaceChildren(p(WORDS['genome.5066'] + f(dropTime(d), 2) + ' seconds.' + (d === 0 ? WORDS['genome.5067'] : ''))); };
        box.append(GLH.button(WORDS['genome.4688'], run), o, p(WORDS['genome.5068'])); run();
      }],
      [WORDS['genome.5069'], box => G.choose(box, 'nv-d', 'Show', [['alz', WORDS['genome.5070']], ['ms', WORDS['genome.5071']], ['inj', WORDS['genome.5072']], ['drug', WORDS['genome.5073']]], k => p({
        alz: WORDS['genome.5074'], ms: WORDS['genome.5075'],
        inj: WORDS['genome.5076'],
        drug: WORDS['genome.5077'] }[k]))],
    ]);
  });

  // eyeear: a simple eye 17 mm deep; power in dioptres = 1/object distance + 1/image distance, in metres
  const eyePower = objM => 1 / 0.017 + (objM === Infinity ? 0 : 1 / objM);
  window.GL_MODELS.eye = { eyePower };
  lab('eyeear', WORDS['genome.2646'], WORDS['genome.5010'], body => {
    body.append(p(WORDS['genome.5078']));
    G.parts(body, 'ey-part', [
      [WORDS['genome.5079'], box => {
        box.append(GLART('eye'));
        box.append(table(['Part', 'Job'], [['Cornea', WORDS['genome.5080']], ['Iris', WORDS['genome.5081']], ['Lens', WORDS['genome.5082']], ['Retina', WORDS['genome.5083']], ['Rods', WORDS['genome.5084']], ['Cones', WORDS['genome.5085']], ['Fovea', WORDS['genome.5086']], [WORDS['genome.2671'], WORDS['genome.5087']], [WORDS['genome.5088'], WORDS['genome.5089']]]),
          p(WORDS['genome.5090']));
      }],
      [WORDS['genome.5091'], box => {
        box.append(field('ey-m', WORDS['genome.5092'], 'number', 0.25, { min: 0.1, max: 100, step: 0.05 }));
        const pic = h('div'), look = () => pic.replaceChildren(GLART('eye', { v: num('ey-m') < 6 ? 'near' : 'far', pupil: GLH.val('ey-l') === 'dim' ? 'wide' : 'small' }));
        const o = out(), run = () => { const d = num('ey-m'), extra = 1 / d, near = d < 6; if (box.querySelector('#ey-l')) look();
          o.replaceChildren(table(['', 'Now'], [[WORDS['genome.5093'], near ? 'contracted' : 'relaxed'], [WORDS['genome.5094'], near ? 'slack' : 'tight'], ['Lens', near ? WORDS['genome.5095'] : WORDS['genome.5096']], [WORDS['genome.5097'], f(eyePower(d), 1) + ' dioptres']]), p(WORDS['genome.5098'] + f(extra, 1) + WORDS['genome.5099'] + f(eyePower(Infinity), 1) + WORDS['genome.5100'])); };
        box.append(GLH.button(WORDS['genome.5101'], run), o, note(WORDS['genome.5102'])); run();
        G.choose(box, 'ey-l', 'Light', [['bright', WORDS['genome.2682']], ['dim', WORDS['genome.5103']]], k => { if (box.querySelector('#ey-l') && pic.isConnected) look(); return p(k === 'bright' ? WORDS['genome.5104'] : WORDS['genome.5105']); }); box.append(pic); look();
      }],
      [WORDS['genome.5106'], box => {
        const pic = h('div');
        box.append(pic);
        G.choose(box, 'ey-s', 'Eye', [['ok', 'Normal'], ['short', 'Short-sighted'], ['shortfix', WORDS['genome.5107']], ['long', 'Long-sighted'], ['longfix', WORDS['genome.5108']], ['ast', 'Astigmatism'], ['cat', 'Cataract']], k => {
          pic.replaceChildren(GLART('sight', { v: k === 'ast' || k === 'cat' ? 'ok' : k }));
          return p({ ok: WORDS['genome.5109'], short: WORDS['genome.5110'], shortfix: WORDS['genome.5111'], long: WORDS['genome.5112'], longfix: WORDS['genome.5113'], ast: WORDS['genome.5114'], cat: WORDS['genome.5115'] }[k]); });
      }],
      [WORDS['genome.5116'], box => {
        const d = GLART('ear'); box.append(d);
        G.steps(box, [[WORDS['genome.5117'], WORDS['genome.5118'], WORDS['genome.5119']], ['Eardrum', WORDS['genome.5120'], 'drum'], [WORDS['genome.5121'], WORDS['genome.5122'], WORDS['genome.5123']], [WORDS['genome.5124'], WORDS['genome.5125'], 'coc'], [WORDS['genome.5126'], WORDS['genome.5127'], 'nerve'], ['Balance', WORDS['genome.5128'], 'semi'], ['Pressure', WORDS['genome.5129'], 'tube']],
          (i, s) => d.focus(s[2].split(' ')));
      }],
      [WORDS['genome.5130'], box => G.choose(box, 'ey-h', 'Show', [['inf', WORDS['genome.5131']], ['grom', 'Grommets'], ['deaf', 'Deafness']], k => p({
        inf: WORDS['genome.5132'],
        grom: WORDS['genome.5133'],
        deaf: WORDS['genome.5134'] }[k]))],
    ]);
  });

  // hormonesdeep: negative feedback pushes back harder the further a value is from its set point
  const correction = (value, set) => -(value - set);
  window.GL_MODELS.control = { correction };
  G.deepen('control', body => G.parts(body, 'hm-part', [
    [WORDS['genome.5135'], box => G.choose(box, 'hm-g', 'Gland', [['pit', 'Pituitary'], ['thy', 'Thyroid'], ['adr', 'Adrenal'], ['pan', 'Pancreas'], ['tes', 'Testes'], ['ova', 'Ovaries']], k => {
      const d = { pit: [WORDS['genome.5136'], WORDS['genome.5137'], WORDS['genome.5138']], thy: ['thyroxin', WORDS['genome.5139'], WORDS['genome.5140']], adr: ['adrenaline', WORDS['genome.5141'], WORDS['genome.5142']], pan: [WORDS['genome.5143'], WORDS['genome.5144'], WORDS['genome.5145']], tes: ['testosterone', WORDS['genome.5146'], WORDS['genome.5147']], ova: [WORDS['genome.5148'], WORDS['genome.5149'], WORDS['genome.5150']] }[k];
      return [table(['Hormones', WORDS['genome.5151']], [[d[0], d[1]]]), p(d[2]), note(WORDS['genome.5152'])];
    })],
    ['Feedback', box => {
      box.append(p(WORDS['genome.5153']));
      G.choose(box, 'hm-f', WORDS['genome.5154'], [['th+', WORDS['genome.5155']], ['th-', WORDS['genome.5156']], ['g+', WORDS['genome.5157']], ['g-', WORDS['genome.5158']]], k => p({
        'th+': WORDS['genome.5159'], 'th-': WORDS['genome.5160'],
        'g+': WORDS['genome.5161'], 'g-': WORDS['genome.5162'] }[k]));
    }],
    [WORDS['genome.5163'], box => {
      box.append(field('hm-t', WORDS['genome.5164'], 'number', 37, { min: 33, max: 42, step: 0.1 }));
      const o = out(), pic = h('div'), run = () => { const t = num('hm-t'), c = correction(t, 37), hot = c < -0.3, cold = c > 0.3;
        pic.replaceChildren(GLART('skin', { v: hot ? 'hot' : cold ? 'cold' : 'ok' })); o.replaceChildren(table([WORDS['genome.5165'], WORDS['genome.4558']], [['Arterioles', hot ? WORDS['genome.5166'] : cold ? WORDS['genome.5167'] : WORDS['genome.5168']], [WORDS['genome.5169'], hot ? WORDS['genome.5170'] : cold ? WORDS['genome.5171'] : WORDS['genome.5172']], [WORDS['genome.5173'], cold ? WORDS['genome.5174'] : WORDS['genome.5175']], ['Muscles', cold ? WORDS['genome.5176'] : WORDS['genome.5177']]]),
          p(t >= 40 || t <= 35 ? WORDS['genome.5178'] : hot ? WORDS['genome.5179'] : cold ? WORDS['genome.5180'] : WORDS['genome.5181'])); };
      box.append(GLH.button(WORDS['genome.5182'], run), pic, o, p(WORDS['genome.5183'])); run();
    }],
    ['Diabetes', box => box.append(table(['', 'Type 1', 'Type 2'], [['Cause', WORDS['genome.5184'], WORDS['genome.5185']], [WORDS['genome.5186'], WORDS['genome.5187'], WORDS['genome.5188']], [WORDS['genome.5189'], WORDS['genome.5190'], WORDS['genome.5191']], ['Treatment', WORDS['genome.5192'], WORDS['genome.5193']]]), note(WORDS['genome.5194']))],
    ['Drugs', box => {
      box.append(p(WORDS['genome.5195']));
      G.choose(box, 'hm-d', 'Drug', [['ab', 'Antibiotics'], ['para', 'Paracetamol'], ['alc', 'Alcohol'], ['tob', 'Tobacco'], ['can', WORDS['genome.5196']], ['solv', WORDS['genome.5197']], ['her', 'Heroin'], ['perf', WORDS['genome.5198']]], k => p({
        ab: WORDS['genome.5199'], para: WORDS['genome.5200'],
        alc: WORDS['genome.5201'], tob: WORDS['genome.5202'], can: WORDS['genome.5203'],
        solv: WORDS['genome.5204'], her: WORDS['genome.5205'], perf: WORDS['genome.5206'] }[k]));
      box.append(p(WORDS['genome.5207']));
    }],
  ], WORDS['genome.2691']));

  // humanrepro: cycle curves are shapes to compare, not measured values
  const bump = (d, at, w, h2) => h2 * Math.exp(-(((d - at) / w) ** 2));
  const cycle = (d, pregnant) => ({ fsh: 20 + bump(d, 3, 4, 25) + bump(d, 13.5, 1.2, 40), lh: 12 + bump(d, 13.5, 1, 85), oes: 10 + bump(d, 12.5, 2.5, 65) + bump(d, 21, 4, 30), pro: 8 + (pregnant && d > 21 ? 75 : bump(d, 21, 4, 75)) });
  window.GL_MODELS.reproduction = { cycle };
  G.deepen('reproduction', body => G.parts(body, 'rp-part', [
    [WORDS['genome.5208'], box => G.choose(box, 'rp-s', 'System', [['m', 'Male'], ['f', 'Female']], k => [GLART(k === 'm' ? 'male' : 'female'), table(['Part', 'Job'], k === 'm' ? [['Testes', WORDS['genome.5209']], ['Scrotum', WORDS['genome.5210']], ['Epididymis', WORDS['genome.5211']], [WORDS['genome.5212'], WORDS['genome.5213']], [WORDS['genome.5214'], WORDS['genome.5215']], [WORDS['genome.5216'], WORDS['genome.5217']]] : [['Ovaries', WORDS['genome.5218']], ['Oviduct', WORDS['genome.5219']], ['Uterus', WORDS['genome.5220']], ['Cervix', WORDS['genome.5221']], ['Vagina', WORDS['genome.5222']]]),
      p(k === 'm' ? WORDS['genome.5223'] : WORDS['genome.5224'])])],
    ['Puberty', box => box.append(p(WORDS['genome.5225']), table([WORDS['genome.5226'], WORDS['genome.5227']], [[WORDS['genome.5228'], WORDS['genome.5229']], [WORDS['genome.5230'], WORDS['genome.5231']], [WORDS['genome.5232'], WORDS['genome.5233']], [WORDS['genome.5234'], WORDS['genome.5235']]]))],
    [WORDS['genome.5236'], box => {
      box.append(GLART('spermegg'), table(['', WORDS['genome.5237'], WORDS['genome.5238']], [['Starts', WORDS['genome.5239'], WORDS['genome.5240']], [WORDS['genome.5241'], WORDS['genome.5242'], WORDS['genome.5243']], [WORDS['genome.5244'], '23', '23']]),
        p(WORDS['genome.5245']),
        p(WORDS['genome.5246']));
    }],
    [WORDS['genome.5247'], box => {
      box.append(p(WORDS['genome.5248']), h('div', { class: 'row' }, field('rpd-d', WORDS['genome.5249'], 'number', 14, { min: 1, max: 28, step: 1 }), field('rpd-p', WORDS['genome.5250'], 'check', false)));
      const o = out(), cv = canvas('rpd-cv', 700, 240, WORDS['genome.5251']);
      const run = () => { const d = num('rpd-d'), preg = GLH.val('rpd-p'), xs = Array.from({ length: 281 }, (_, i) => i / 10), s = (name, k, color) => ({ name, color, xs, ys: xs.map(x => cycle(x, preg)[k]), width: 2 });
        lineChart(cv, [s('FSH', 'fsh', C.blue), s('LH', 'lh', C.red), s('oestrogen', 'oes', C.green), s('progesterone', 'pro', C.orange)], { ymin: 0, ymax: 110, xmax: 28, xlabel: 'day' });
        o.replaceChildren(p(d <= 5 ? WORDS['genome.5252'] : d < 13 ? WORDS['genome.5253'] : d <= 14 ? WORDS['genome.5254'] : preg ? WORDS['genome.5255'] : d < 25 ? WORDS['genome.5256'] : WORDS['genome.5257'])); };
      box.append(GLH.button(WORDS['genome.5258'], run), o, cv, note(WORDS['genome.5259'])); box._show = run; run();
    }],
    [WORDS['genome.5260'], box => {
      G.steps(box, [['Fertilisation', WORDS['genome.5261']], [WORDS['genome.5262'], WORDS['genome.5263']], ['Implantation', WORDS['genome.5264']], ['Placenta', WORDS['genome.5265']], ['Membranes', WORDS['genome.5266']], ['Gestation', WORDS['genome.5267']], ['Birth', WORDS['genome.5268']]]);
      box.append(h('h4', { text: WORDS['genome.5269'] }), list([WORDS['genome.5270'], WORDS['genome.5271'], WORDS['genome.5272'], WORDS['genome.5273']]));
    }],
    [WORDS['genome.5274'], box => G.choose(box, 'rp-c', 'Method', [['con', 'Condom'], ['cap', WORDS['genome.5275']], ['rhy', 'Rhythm'], ['wit', 'Withdrawal'], ['pill', 'Pill'], ['inj', 'Injection'], ['imp', 'Implant'], ['iud', WORDS['genome.5276']], ['vas', 'Vasectomy'], ['lig', WORDS['genome.5277']], ['abs', WORDS['genome.5278']]], k => {
      const d = { con: [WORDS['genome.5279'], WORDS['genome.5280']], cap: [WORDS['genome.5281'], WORDS['genome.5282']], rhy: [WORDS['genome.5283'], WORDS['genome.5284']], wit: [WORDS['genome.5285'], WORDS['genome.5286']], pill: [WORDS['genome.5287'], WORDS['genome.5288']], inj: [WORDS['genome.5289'], WORDS['genome.5282']], imp: [WORDS['genome.5290'], WORDS['genome.5282']], iud: [WORDS['genome.5291'], WORDS['genome.5292']], vas: [WORDS['genome.5293'], WORDS['genome.5294']], lig: [WORDS['genome.5295'], WORDS['genome.5294']], abs: [WORDS['genome.5296'], WORDS['genome.5297']] }[k];
      return [table([WORDS['genome.5298'], 'Remember'], [d]), note(WORDS['genome.5299'])];
    })],
    [WORDS['genome.5300'], box => box.append(table(['Method', WORDS['genome.4993']], [[WORDS['genome.5301'], WORDS['genome.5302']], [WORDS['genome.5303'], WORDS['genome.5304']], ['IVF', WORDS['genome.5305']], ['Surrogacy', WORDS['genome.5306']]]), p(WORDS['genome.5307']))],
    ['Infections', box => box.append(table(['Infection', 'Cause', WORDS['genome.5308']], [['HIV', 'virus', WORDS['genome.5309']], ['Gonorrhoea', 'bacterium', WORDS['genome.5310']], ['Syphilis', 'bacterium', WORDS['genome.5311']]]),
      list([WORDS['genome.5312'], WORDS['genome.5313']])) ],
  ], WORDS['genome.5314']));

  // skeletondeep: a lever balances when effort x its distance = load x its distance
  const effort = (load, loadCm, effortCm) => load * loadCm / effortCm;
  window.GL_MODELS.skeleton = { effort };
  G.deepen('skeleton', body => G.parts(body, 'sk-part', [
    [WORDS['genome.5315'], box => box.append(table(['Skeleton', WORDS['genome.5298'], 'Examples', 'Note'], [['Hydrostatic', WORDS['genome.5316'], WORDS['genome.5317'], WORDS['genome.5318']], ['Exoskeleton', WORDS['genome.5319'], WORDS['genome.5320'], WORDS['genome.5321']], ['Endoskeleton', WORDS['genome.5322'], WORDS['genome.5323'], WORDS['genome.5324']]]),
      h('h4', { text: WORDS['genome.5325'] }), list(['Support.', WORDS['genome.5326'], WORDS['genome.5327'], WORDS['genome.5328'], WORDS['genome.5329']])) ],
    ['Joints', box => {
      const pic = h('div'); let bent = false;
      box.append(pic);
      G.choose(box, 'sk-j', 'Joint', [['ball', WORDS['genome.5330']], ['hinge', 'Hinge'], ['pivot', 'Pivot'], ['glide', 'Gliding']], k => {
        const d = { ball: [WORDS['genome.5331'], WORDS['genome.5332']], hinge: [WORDS['genome.5333'], WORDS['genome.5334']], pivot: [WORDS['genome.5335'], WORDS['genome.5336']], glide: [WORDS['genome.5337'], WORDS['genome.5338']] }[k]; bent = false;
        const look = () => pic.replaceChildren(GLART('joint', { v: k, on: bent })); look();
        return [table(['Movement', 'Where'], [[d[0], d[1]]]), GLH.button(WORDS['genome.5339'], () => { bent = !bent; look(); })];
      });
      box.append(list([WORDS['genome.5340'], WORDS['genome.5341'], WORDS['genome.5342'], WORDS['genome.5343']]));
    }],
    ['Muscle', box => {
      const d = GLART('musclefibre'); box.append(d);
      G.steps(box, [['Muscle', WORDS['genome.5344'], WORDS['genome.5345']], ['Fibre', WORDS['genome.5346'], 'fib'], ['Myofibril', WORDS['genome.5347'], 'myo'], ['Filaments', WORDS['genome.5348'], WORDS['genome.5349']]], (i, s) => d.focus(s[2].split(' ')));
      box.append(p(WORDS['genome.5350']));
    }],
    [WORDS['genome.5351'], box => {
      const arm = h('div'); box.append(arm); G.choose(box, 'skd-a', 'Arm', [['bent', WORDS['genome.5352']], ['straight', 'Lowered']], k => { arm.replaceChildren(GLART('elbow', { v: k })); return p(k === 'bent' ? WORDS['genome.5353'] : WORDS['genome.5354']); });
      box.append(h('div', { class: 'row' }, field('skd-l', WORDS['genome.5355'], 'number', 20, { min: 0, max: 200, step: 5 }), field('skd-ld', WORDS['genome.5356'], 'number', 32, { min: 20, max: 50, step: 1 }), field('sk-ed', WORDS['genome.5357'], 'number', 4, { min: 2, max: 8, step: 0.5 })));
      const o = out(), run = () => { const e = effort(num('skd-l'), num('skd-ld'), num('sk-ed')); o.replaceChildren(p(WORDS['genome.5358'] + f(e, 0) + WORDS['genome.5359'])); };
      box.append(GLH.button(WORDS['genome.4688'], run), o, note(WORDS['genome.5360'])); run();
    }],
    [WORDS['genome.5361'], box => box.append(table(['Illness', WORDS['genome.4886'], WORDS['genome.5362']], [['Rickets', WORDS['genome.5363'], WORDS['genome.5364']], ['Osteoporosis', WORDS['genome.5365'], WORDS['genome.5366']], ['Arthritis', WORDS['genome.5367'], WORDS['genome.5368']]]))],
  ], WORDS['genome.2787']));
  G.deepen('bones', body => G.parts(body, 'bn-part', [[WORDS['genome.5369'], box => box.append(p(WORDS['genome.5370']), p(WORDS['genome.5371']))]], WORDS['genome.5372']));

  lab('bodysystems', WORDS['genome.5373'], WORDS['genome.5374'], body => {
    const SYS = { dig: [WORDS['genome.5375'], WORDS['genome.5376'], WORDS['genome.5377'], WORDS['genome.5378']],
      circ: [WORDS['genome.5379'], WORDS['genome.5380'], WORDS['genome.5381'], WORDS['genome.5382']], resp: [WORDS['genome.5383'], WORDS['genome.5384'], WORDS['genome.5385'], WORDS['genome.5386']],
      musc: [WORDS['genome.626'], WORDS['genome.5387'], WORDS['genome.5388'], WORDS['genome.5389']], exc: [WORDS['genome.5390'], WORDS['genome.5391'], WORDS['genome.5392'], WORDS['genome.5393']],
      ctrl: [WORDS['genome.5394'], WORDS['genome.5395'], WORDS['genome.5396'], WORDS['genome.5397']], rep: [WORDS['genome.5398'], WORDS['genome.5399'], WORDS['genome.5400'], WORDS['genome.5401']] };
    body.append(p(WORDS['genome.5402']));
    G.parts(body, 'bs-part', [['Explore', box => {
      const d = GLART('systems'); box.append(d);
      G.choose(box, 'bs-s', 'System', Object.entries(SYS).map(([k, v]) => [k, v[0]]), k => { d.focus([k]); const s = SYS[k]; return [table(['Job', WORDS['genome.5403']], [[s[1], s[2]]]), p(s[3])]; });
    }]]);
  });
})();
