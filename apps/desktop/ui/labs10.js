// Stage 3 (CAPS Grades 4 to 6, Life and Living): short activities in simple words.
(function () {
  const { h, field, num, val, canvas, prep, note, out, button, C } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const list = (items, tag) => h(tag || 'ul', {}, items.map(t => h('li', { text: t })));
  const head = t => h('h4', { text: t }), p = t => h('p', { text: t });

  // sort each thing into one of the groups; every answer says why
  function sorter(body, groups, items) {
    const o = out(); let i = 0, right = 0;
    const show = () => { if (i === items.length) { o.replaceChildren(p(WORDS['genome.4380'] + right + ' of ' + items.length + ' correctly.'), button(WORDS['genome.4381'], () => { i = right = 0; show(); })); return; }
      const [name, g, why] = items[i];
      GL_ANSWER(o, (i + 1) + ' of ' + items.length + ': ' + name, groups, g, why, good => { if (good) right++; i++; show(); }); };
    body.append(o); show();
  }

  lab('living', WORDS['genome.4382'], WORDS['genome.4383'], body => {
    body.append(p(WORDS['genome.4384']));
    sorter(body, ['Living', WORDS['genome.4385'], WORDS['genome.4386']], [['A goat', 'Living', WORDS['genome.4387']], ['A stone', WORDS['genome.4386'], WORDS['genome.4388']], [WORDS['genome.4389'], WORDS['genome.4385'], WORDS['genome.4390']], ['A mushroom', 'Living', WORDS['genome.4391']], ['A car', WORDS['genome.4386'], WORDS['genome.4392']], [WORDS['genome.4393'], WORDS['genome.4385'], WORDS['genome.4394']], [WORDS['genome.4395'], 'Living', WORDS['genome.4396']]]);
  });

  lab('parts', WORDS['genome.560'], WORDS['genome.4383'], body => {
    body.append(p(WORDS['genome.4397']));
    sorter(body, ['Roots', 'Stem', 'Leaves', 'Flower'], [[WORDS['genome.4398'], 'Roots', WORDS['genome.4399']], [WORDS['genome.4400'], 'Stem', WORDS['genome.4401']], [WORDS['genome.4402'], 'Leaves', WORDS['genome.4403']], [WORDS['genome.4404'], 'Flower', WORDS['genome.4405']]]);
    body.append(head('Animals'), list([WORDS['genome.4406'], WORDS['genome.4407'], WORDS['genome.4408'], WORDS['genome.4409']]));
  });

  lab('plantneeds', WORDS['genome.4410'], WORDS['genome.4383'], body => {
    body.append(p(WORDS['genome.4411']), h('div', { class: 'row' }, ...[['pn-w', 'Water'], ['pn-l', 'Light'], ['pn-a', 'Air'], ['pn-t', 'Warmth']].map(([i, l]) => field(i, l, 'check', true))));
    const o = out(), cv = h('div');
    const run = () => { const has = k => val('pn-' + k), miss = [['w', 'water'], ['l', 'light'], ['a', 'air'], ['t', 'warmth']].filter(x => !has(x[0])).map(x => x[1]);
      const dead = !has('w') || !has('a'), pale = !has('l'); cv.replaceChildren(GLART('potted', { dead, pale: pale && !dead, size: dead ? .5 : !has('t') ? .5 : pale ? 1.2 : 1, sun: has('l') ? 1 : 0 }));
      o.textContent = !miss.length ? WORDS['genome.4412'] : 'Without ' + miss.join(' and ') + ': ' + (dead ? WORDS['genome.4413'] : pale ? WORDS['genome.4414'] : WORDS['genome.4415']); };
    body.append(button(WORDS['genome.4416'], run), o, cv, note(WORDS['genome.4417'])); run();
  });

  lab('habitats', WORDS['genome.4418'], WORDS['genome.4419'], body => {
    body.append(p(WORDS['genome.4420']));
    sorter(body, ['Pond', 'Grassland', 'Forest', 'Desert'], [['Frog', 'Pond', WORDS['genome.4421']], ['Zebra', 'Grassland', WORDS['genome.4422']], ['Monkey', 'Forest', WORDS['genome.4423']], [WORDS['genome.4424'], 'Desert', WORDS['genome.4425']], [WORDS['genome.4426'], 'Pond', WORDS['genome.4427']], ['Gemsbok', 'Desert', WORDS['genome.4428']]]);
    body.append(head(WORDS['genome.4429']), p(WORDS['genome.4430']));
  });

  lab('lifecycle', WORDS['genome.582'], WORDS['genome.4431'], body => {
    const S = { 'Butterfly': ['egg', WORDS['genome.4432'], 'pupa', WORDS['genome.4433']], 'Frog': ['eggs', 'tadpole', WORDS['genome.4434'], WORDS['genome.4079']], 'Chicken': ['egg', 'chick', WORDS['genome.4435'], 'adult'], 'Bean plant': ['seed', 'seedling', WORDS['genome.4436'], WORDS['genome.4437']] };
    body.append(p(WORDS['genome.4438']), field('lc-a', WORDS['genome.4439'], 'select', 'Butterfly', { options: Object.keys(S).map(k => [k, k]) }));
    const o = out(), s = body.querySelector('#lc-a'), pic = h('div'); let i = 0;
    const show = () => { const c = S[s.value], d = GLART('lifecycle', { v: s.value }); d.focus(['s' + i]); pic.replaceChildren(d); o.replaceChildren(p('Stage ' + (i + 1) + ' of 4: ' + c[i] + (i === 3 ? '. Then it starts again at ' + c[0] + '.' : '.'))); };
    s.onchange = () => { i = 0; show(); }; body.append(pic, o, button(WORDS['genome.4440'], () => { i = (i + 1) % 4; show(); })); show();
  });

  lab('foodprocess', WORDS['genome.4441'], WORDS['genome.4442'], body => {
    body.append(p(WORDS['genome.4443']));
    sorter(body, ['Drying', 'Cooling', 'Heating', WORDS['genome.4444']], [[WORDS['genome.4445'], 'Drying', WORDS['genome.4446']], [WORDS['genome.4447'], 'Cooling', WORDS['genome.4448']], [WORDS['genome.4449'], 'Heating', WORDS['genome.4450']], ['Jam', WORDS['genome.4444'], WORDS['genome.4451']], [WORDS['genome.4452'], 'Drying', WORDS['genome.4453']], [WORDS['genome.4454'], 'Heating', WORDS['genome.4455']]]);
    body.append(head(WORDS['genome.4456']), list([WORDS['genome.4457'], WORDS['genome.4458'], WORDS['genome.4459'], WORDS['genome.4460'], WORDS['genome.4461']], 'ol'));
  });
})();
