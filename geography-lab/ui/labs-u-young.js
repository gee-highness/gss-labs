// Grades 4 to 9: short activities, one choice at a time, plain words.
(function () {
  const { h, canvas, button } = window.GEO, M = window.GEO_MODEL;
  const pick = (id, label, items) => body => geoPick(body, id, label, items, ([, t]) => h('p', { text: t }));

  geoLab('placesgr4', WORDS['geography.4359'], { eswatini: WORDS['geography.4360'], caps: WORDS['geography.4361'] }, geoUnit('placesgr4', {
    intro: WORDS['geography.4362'],
    model: body => {
      const cv = canvas('p4-cv', 300, 250, WORDS['geography.4363']), say = h('p', { role: 'status', text: WORDS['geography.4364'] });
      const AT = { School: [0, 0], Clinic: [2, 0], Shop: [1, 2], Farm: [3, 3], River: [4, 1] };
      const draw = name => { const x = cv.getContext('2d'); x.fillStyle = '#eef5e6'; x.fillRect(0, 0, 300, 250); x.strokeStyle = '#555'; x.lineWidth = 1; x.fillStyle = '#111'; x.font = '14px sans-serif';
        for (let i = 0; i <= 5; i++) { x.beginPath(); x.moveTo(25 + i * 54, 10); x.lineTo(25 + i * 54, 226); x.stroke(); if (i < 5) x.fillText('ABCDE'[i], 47 + i * 54, 244); } for (let j = 0; j <= 4; j++) { x.beginPath(); x.moveTo(25, 10 + j * 54); x.lineTo(295, 10 + j * 54); x.stroke(); if (j < 4) x.fillText(String(j + 1), 8, 202 - j * 54); }
        for (const [n, [c, r]] of Object.entries(AT)) { x.fillStyle = n === name ? '#c0392b' : '#333'; x.fillRect(38 + c * 54, 182 - r * 54, 28, 20); x.fillText(n, 30 + c * 54, 218 - r * 54); } };
      body.append(h('div', { class: 'row' }, ...Object.entries(AT).map(([n, [c, r]]) => button(n, () => { draw(n); say.textContent = `The ${n.toLowerCase()} is in block ${'ABCDE'[c]}${r + 1}.`; }))), h('div', { class: 'mapwrap' }, cv), say); draw();
      pick('p4-s', WORDS['geography.4365'], [['Places', WORDS['geography.4366']], ['Water', WORDS['geography.4367']], ['Food', WORDS['geography.4368']]])(body);
    },
    cards: [
      [WORDS['geography.4369'], [WORDS['geography.4370'], WORDS['geography.4371'], WORDS['geography.4372'], WORDS['geography.4373'], WORDS['geography.4374'], WORDS['geography.4375']]],
      [WORDS['geography.4376'], [WORDS['geography.4377'], WORDS['geography.4378'], WORDS['geography.4379'], WORDS['geography.4380'], WORDS['geography.4381'], WORDS['geography.4382'], WORDS['geography.4383'], WORDS['geography.4384']]],
      [WORDS['geography.4385'], [WORDS['geography.4386'], WORDS['geography.4387'], WORDS['geography.4388'], WORDS['geography.4389'], WORDS['geography.4390'], WORDS['geography.4391'], WORDS['geography.4392']]],
      ['Water', [WORDS['geography.4393'], WORDS['geography.4394'], WORDS['geography.4395'], WORDS['geography.4396'], WORDS['geography.4397'], WORDS['geography.4398'], WORDS['geography.4399']]]
    ],
    source: WORDS['geography.4400'],
    check: [[WORDS['geography.4401'], ['first', 'last', 'never', WORDS['geography.4402']]], [WORDS['geography.4403'], [WORDS['geography.4404'], 'sheep', 'maize', 'fruit']]],
    lesson: { title: WORDS['geography.4405'], notes: [WORDS['geography.4406'], WORDS['geography.4407'], WORDS['geography.4408']], quiz: [[WORDS['geography.4409'], 'above', [WORDS['geography.4410'], 'below', 'inside']], [WORDS['geography.4411'], 'borehole', ['tank', 'cloud', 'key']], [WORDS['geography.4412'], WORDS['geography.4413'], [WORDS['geography.4414'], 'a crop', WORDS['geography.4415']]]] },
    exams: [
      ['x-g41', 2, [WORDS['geography.4416']], 'Needs', WORDS['geography.4417'], [WORDS['geography.4418'], WORDS['geography.4419']]],
      ['x-g42', 2, [WORDS['geography.4416']], 'Jobs', WORDS['geography.4420'], [WORDS['geography.4421'], WORDS['geography.4422']]],
      ['x-g43', 2, [WORDS['geography.4416']], WORDS['geography.4423'], WORDS['geography.4424'], [WORDS['geography.4425'], WORDS['geography.4426']]],
      ['x-g44', 2, [WORDS['geography.4427']], 'Views', WORDS['geography.4428'], [WORDS['geography.4429'], WORDS['geography.4430']]],
      ['x-g45', 2, [WORDS['geography.4427']], 'Grid', WORDS['geography.4431'], [WORDS['geography.4432'], WORDS['geography.4433']]],
      ['x-g46', 3, [WORDS['geography.4427']], 'Provinces', WORDS['geography.4434'], [WORDS['geography.4435'], 'A second (1)', 'A third (1)']],
      ['x-g47', 2, [WORDS['geography.4436']], 'Kinds', WORDS['geography.4437'], [WORDS['geography.4438'], WORDS['geography.4439']]],
      ['x-g48', 3, [WORDS['geography.4436']], 'Bread', WORDS['geography.4440'], [WORDS['geography.4441'], WORDS['geography.4442'], WORDS['geography.4443']]],
      ['x-g49', 2, [WORDS['geography.4436']], 'Animals', WORDS['geography.4444'], [WORDS['geography.4445'], WORDS['geography.4446']]],
      ['x-g410', 2, [WORDS['geography.4447']], 'Saving', WORDS['geography.4448'], [WORDS['geography.4449'], WORDS['geography.4450']]],
      ['x-g411', 3, [WORDS['geography.4447']], 'Cycle', WORDS['geography.4451'], [WORDS['geography.4452'], WORDS['geography.4453'], WORDS['geography.4454']]],
      ['x-g412', 2, [WORDS['geography.4447']], WORDS['geography.4455'], WORDS['geography.4456'], [WORDS['geography.4457'], WORDS['geography.4458']]]
    ]
  }));

  geoLab('sagr5', WORDS['geography.4459'], { eswatini: WORDS['geography.4460'], caps: WORDS['geography.4461'] }, geoUnit('sagr5', {
    intro: WORDS['geography.4462'],
    model: pick('g5-f', 'Feature', [['Kilimanjaro', WORDS['geography.4463']], [WORDS['geography.4464'], WORDS['geography.4465']], [WORDS['geography.4466'], WORDS['geography.4467']], ['Sahara', WORDS['geography.4468']], ['Drakensberg', WORDS['geography.4469']], [WORDS['geography.4470'], WORDS['geography.4471']], [WORDS['geography.4472'], WORDS['geography.4473']], [WORDS['geography.4474'], WORDS['geography.4475']]]),
    cards: [
      ['Africa', [WORDS['geography.4476'], WORDS['geography.4477'], WORDS['geography.4478'], WORDS['geography.4479'], WORDS['geography.4480']]],
      [WORDS['geography.4481'], [WORDS['geography.4482'], WORDS['geography.4483'], WORDS['geography.4484'], WORDS['geography.4485'], WORDS['geography.4486'], WORDS['geography.4487']]],
      ['Weather', [WORDS['geography.4488'], WORDS['geography.4489'], WORDS['geography.4490'], WORDS['geography.4290']]],
      [WORDS['geography.4491'], [WORDS['geography.4492'], WORDS['geography.4493'], WORDS['geography.4494'], WORDS['geography.4495']]],
      [WORDS['geography.4496'], [WORDS['geography.4497'], WORDS['geography.4498'], WORDS['geography.4499'], WORDS['geography.4500'], WORDS['geography.4501'], WORDS['geography.4502'], WORDS['geography.4503'], WORDS['geography.4504']]]
    ],
    source: WORDS['geography.4505'],
    check: [[WORDS['geography.4506'], [WORDS['geography.4507'], WORDS['geography.4508'], WORDS['geography.4509'], WORDS['geography.4510']]], [WORDS['geography.4511'], ['Zambezi', 'Nile', 'Niger', 'Orange']]],
    lesson: { title: WORDS['geography.4512'], notes: [WORDS['geography.4513'], WORDS['geography.4514']], quiz: [[WORDS['geography.4515'], 'Tanzania', ['Egypt', 'Ghana', 'Angola']], [WORDS['geography.4516'], WORDS['geography.4517'], ['Nile', 'Congo', 'Niger']], [WORDS['geography.4518'], 'tributary', ['delta', 'border', 'plateau']]] },
    exams: [
      ['x-g51', 3, [WORDS['geography.4519']], 'Rivers', WORDS['geography.4520'], [WORDS['geography.4521'], 'A second (1)', 'A third (1)']],
      ['x-g52', 2, [WORDS['geography.4519']], 'Landlocked', WORDS['geography.4522'], [WORDS['geography.4523'], WORDS['geography.4524']]],
      ['x-g53', 2, [WORDS['geography.4519']], 'Compass', WORDS['geography.4525'], [WORDS['geography.4526'], WORDS['geography.4527']]],
      ['x-g54', 3, [WORDS['geography.4528']], 'Land', WORDS['geography.4529'], [WORDS['geography.4530'], 'Escarpment (1)', 'Plateau (1)']],
      ['x-g55', 2, [WORDS['geography.4528']], 'Dams', WORDS['geography.4531'], [WORDS['geography.4532'], WORDS['geography.4533']]],
      ['x-g56', 2, [WORDS['geography.4528']], 'Catchment', WORDS['geography.4534'], [WORDS['geography.4535'], WORDS['geography.4536']]]
    ]
  }));

  geoLab('worldgr6', WORDS['geography.4537'], { eswatini: WORDS['geography.4538'], caps: WORDS['geography.4539'] }, geoUnit('worldgr6', {
    intro: WORDS['geography.4540'],
    model: body => {
      geoCalc(body, [['g6-c', WORDS['geography.754'], 3, 0, 1000], ['g6-k', WORDS['geography.4541'], 200, 1, 10000]], (c, k) => `Real distance: ${M.wordScale(c, k).toLocaleString()} km in a straight line.`);
      pick('g6-t', WORDS['geography.4542'], [[WORDS['geography.4543'], WORDS['geography.4544']], [WORDS['geography.4545'], WORDS['geography.4546']], [WORDS['geography.4547'], WORDS['geography.4548']]])(body);
    },
    cards: [
      [WORDS['geography.4549'], [WORDS['geography.4550'], WORDS['geography.4551'], WORDS['geography.4552'], WORDS['geography.4553'], WORDS['geography.4554'], WORDS['geography.4555']]],
      ['Trade', [WORDS['geography.4556'], WORDS['geography.4557'], WORDS['geography.4558'], WORDS['geography.4559']]],
      [WORDS['geography.4560'], [WORDS['geography.4561'], WORDS['geography.4562'], WORDS['geography.4563'], WORDS['geography.4564'], WORDS['geography.4565'], WORDS['geography.4566']]],
      [WORDS['geography.4567'], [WORDS['geography.4568'], WORDS['geography.4569'], WORDS['geography.4570'], WORDS['geography.4571'], WORDS['geography.4572'], WORDS['geography.4573'], WORDS['geography.4574']]]
    ],
    source: WORDS['geography.4575'],
    check: [[WORDS['geography.4576'], [WORDS['geography.4577'], WORDS['geography.4578'], 'a map', 'a price']], [WORDS['geography.4579'], [WORDS['geography.4580'], WORDS['geography.4581'], 'mining', 'shipping']]],
    lesson: { title: WORDS['geography.4582'], notes: [WORDS['geography.4583'], WORDS['geography.4584']], quiz: [[WORDS['geography.4585'], '600 km', ['200 km', '60 km', '6 000 km']], [WORDS['geography.4586'], 'chocolate', ['rings', 'bread', 'petrol']], [WORDS['geography.4587'], 'Everest', ['Kilimanjaro', 'K2', WORDS['geography.4474']]]] },
    exams: [
      ['x-g61', 2, [WORDS['geography.4588']], 'Scale', WORDS['geography.4589'], ['4 × 500 (1)', '2 000 km (1)']],
      ['x-g62', 2, [WORDS['geography.4588']], 'Hemispheres', WORDS['geography.4590'], [WORDS['geography.4591'], WORDS['geography.4592']]],
      ['x-g63', 2, [WORDS['geography.4588']], 'Scales', WORDS['geography.4593'], [WORDS['geography.4594'], WORDS['geography.4595']]],
      ['x-g64', 2, ['C6 Trade'], 'Imports', WORDS['geography.4596'], [WORDS['geography.4597'], WORDS['geography.4598']]],
      ['x-g65', 3, ['C6 Trade'], 'Chocolate', WORDS['geography.4599'], [WORDS['geography.4600'], WORDS['geography.4601'], WORDS['geography.4602']]],
      ['x-g66', 2, ['C6 Trade'], WORDS['geography.4547'], WORDS['geography.4603'], [WORDS['geography.4604'], WORDS['geography.4605']]]
    ]
  }));

  geoLab('resourcesgr7', WORDS['geography.4606'], { eswatini: WORDS['geography.4607'], caps: WORDS['geography.4608'] }, geoUnit('resourcesgr7', {
    intro: WORDS['geography.4609'],
    model: body => geoCalc(body, [['g7-c', WORDS['geography.4610'], 20, 0, 1000]], c => { const s = M.fishStock(500, 20, c, 1000, 20); return [`Fish start at 500 tonnes. After 20 years: ${Math.round(s)} tonnes.`, s === 0 ? WORDS['geography.4611'] : s < 500 ? WORDS['geography.4612'] : WORDS['geography.4613']]; }),
    cards: [
      [WORDS['geography.4614'], [WORDS['geography.4615'], WORDS['geography.4616'], WORDS['geography.4617'], WORDS['geography.4618']]],
      [WORDS['geography.4619'], [WORDS['geography.4620'], WORDS['geography.4621'], WORDS['geography.4622']]]
    ],
    source: WORDS['geography.4623'],
    check: [[WORDS['geography.4624'], [WORDS['geography.4625'], WORDS['geography.4626'], WORDS['geography.4627'], WORDS['geography.4628']]], [WORDS['geography.4629'], ['irrigation', 'homes', 'schools', 'sport']]],
    lesson: { title: WORDS['geography.4630'], notes: [WORDS['geography.4631'], WORDS['geography.4632']], quiz: [[WORDS['geography.4633'], WORDS['geography.4634'], [WORDS['geography.4635'], WORDS['geography.4636'], WORDS['geography.4637']]], [WORDS['geography.4638'], 'wetland', ['road', 'desert', 'mine']], [WORDS['geography.4639'], 'eco-tourism', ['mining', 'over-fishing', 'grazing']]] },
    exams: [
      ['x-g71', 3, [WORDS['geography.4640']], 'Reserves', WORDS['geography.4641'], [WORDS['geography.4642'], WORDS['geography.4643'], WORDS['geography.4644']]],
      ['x-g72', 3, [WORDS['geography.4640']], WORDS['geography.4645'], WORDS['geography.4646'], [WORDS['geography.4647'], WORDS['geography.4648'], WORDS['geography.4649']]],
      ['x-g73', 2, [WORDS['geography.4640']], 'Community', WORDS['geography.4650'], [WORDS['geography.4651'], WORDS['geography.4652']]]
    ]
  }));

  geoLab('transportgr8', WORDS['geography.4653'], { eswatini: WORDS['geography.4654'], caps: WORDS['geography.4655'] }, geoUnit('transportgr8', {
    intro: WORDS['geography.4656'],
    model: pick('g8-l', 'Load', [[WORDS['geography.4657'], WORDS['geography.4658']], [WORDS['geography.4659'], WORDS['geography.4660']], [WORDS['geography.4661'], WORDS['geography.4662']], [WORDS['geography.4663'], WORDS['geography.4664']], [WORDS['geography.4665'], WORDS['geography.4666']], [WORDS['geography.4667'], WORDS['geography.4668']]]),
    cards: [
      ['Modes', [WORDS['geography.4669'], WORDS['geography.4670'], WORDS['geography.4671']]],
      [WORDS['geography.4672'], [WORDS['geography.4673'], WORDS['geography.4674'], WORDS['geography.4675']]],
      [WORDS['geography.4676'], [WORDS['geography.4677'], WORDS['geography.4678'], WORDS['geography.4679']]]
    ],
    source: WORDS['geography.4680'],
    check: [[WORDS['geography.4681'], ['pipeline', 'bicycle', 'canoe', 'taxi']], [WORDS['geography.4682'], [WORDS['geography.4683'], WORDS['geography.4684'], WORDS['geography.4685'], WORDS['geography.4686']]]],
    lesson: { title: WORDS['geography.4687'], notes: [WORDS['geography.4688'], WORDS['geography.4689']], quiz: [[WORDS['geography.4690'], 'air', ['sea', 'rail', 'pipeline']], [WORDS['geography.4691'], 'containers', ['tankers', 'lanes', 'wagons']], [WORDS['geography.4692'], WORDS['geography.4693'], ['ships', 'planes', 'pipelines']]] },
    exams: [
      ['x-g81', 3, [WORDS['geography.4694']], 'Modes', WORDS['geography.4695'], [WORDS['geography.4696'], WORDS['geography.4697'], WORDS['geography.4698']]],
      ['x-g82', 3, [WORDS['geography.4694']], WORDS['geography.4699'], WORDS['geography.4700'], [WORDS['geography.4701'], WORDS['geography.4702'], WORDS['geography.4703']]],
      ['x-g83', 3, [WORDS['geography.4694']], 'Traffic', WORDS['geography.4704'], [WORDS['geography.4705'], WORDS['geography.4706'], WORDS['geography.4707']]]
    ]
  }));
})();
// Grade 7: local maps, earthquakes, volcanoes, floods and population.
(function () {
  const { h } = window.GEO;
  const pick = (id, label, items) => body => geoPick(body, id, label, items, ([, t]) => h('p', { text: t }));
  geoLab('earthgr7', WORDS['geography.4708'], { eswatini: WORDS['geography.4709'], caps: WORDS['geography.4710'] }, geoUnit('earthgr7', {
    intro: WORDS['geography.4711'],
    model: body => {
      pick('g7-s', WORDS['geography.427'], [[WORDS['geography.4712'], WORDS['geography.4713']], ['A volcano', WORDS['geography.4714']], ['A flood', WORDS['geography.4715']]])(body);
      body.append(h('h4', { text: WORDS['geography.4716'] }));
      geoCalc(body, [['g7-b', WORDS['geography.2746'], 30, 0, 100000000], ['g7-d', WORDS['geography.2747'], 10, 0, 100000000]], (b, d) => WORDS['geography.4717'] + (b - d) + '. ' + (b > d ? WORDS['geography.4718'] : b < d ? WORDS['geography.4719'] : WORDS['geography.4720']));
    },
    cards: [
      [WORDS['geography.4721'], [WORDS['geography.4722'], WORDS['geography.4723'], WORDS['geography.4724'], WORDS['geography.4725'], WORDS['geography.4726']]],
      [WORDS['geography.4727'], [WORDS['geography.4728'], WORDS['geography.4729'], WORDS['geography.4730'], WORDS['geography.4731'], WORDS['geography.4732']]],
      ['Floods', [WORDS['geography.4733'], WORDS['geography.4734'], WORDS['geography.4735']]],
      ['Population', [WORDS['geography.4736'], WORDS['geography.4737'], WORDS['geography.4738'], WORDS['geography.4739'], WORDS['geography.4740'], WORDS['geography.4741']]],
      [WORDS['geography.4376'], [WORDS['geography.4742'], WORDS['geography.4743'], WORDS['geography.4744'], WORDS['geography.4745'], WORDS['geography.4746']]],
      [WORDS['geography.4747'], [WORDS['geography.4748'], WORDS['geography.4749'], WORDS['geography.4750'], WORDS['geography.4751'], WORDS['geography.4752']]],
      [WORDS['geography.4753'], [WORDS['geography.4754'], WORDS['geography.4755'], WORDS['geography.4756'], WORDS['geography.4757'], WORDS['geography.4758'], WORDS['geography.4759']]]
    ],
    source: WORDS['geography.4760'],
    check: [[WORDS['geography.4761'], ['epicentre', 'crater', 'delta', 'equator']], [WORDS['geography.4762'], ['lava', 'silt', 'coal', 'hail']]],
    lesson: { title: WORDS['geography.4763'], notes: [WORDS['geography.4764'], WORDS['geography.4765'], WORDS['geography.4766'], WORDS['geography.4767']], quiz: [[WORDS['geography.4768'], 'lava', ['ash', 'silt', 'coal']], [WORDS['geography.4769'], 'migration', ['erosion', 'eruption', 'irrigation']], [WORDS['geography.4770'], WORDS['geography.4771'], ['a key', 'a grid', 'a compass']]] },
    exams: [
      ['x-g7a', 2, [WORDS['geography.3100']], WORDS['geography.4772'], WORDS['geography.4773'], [WORDS['geography.4774'], WORDS['geography.4775']]],
      ['x-g7b', 2, [WORDS['geography.2823']], WORDS['geography.4776'], WORDS['geography.4777'], [WORDS['geography.4778'], 'Migration (1)']],
      ['x-g7c', 2, [WORDS['geography.2578']], 'Scale', WORDS['geography.4779'], [WORDS['geography.4780'], WORDS['geography.4781']]]
    ]
  }));
})();
