// One shape for every study unit: what the learner reads and does, its two checkpoints, its lesson and its exam questions.
// Exam entry: [id, marks, topic keys, title, question, [marking points, each ending "(n)"]].
(function () {
  const { h, $, note } = window.GEO, UL = window.GEO_UNIT_LESSONS = [], UE = window.GEO_UNIT_EXAMS = [];
  function part(body, u) {
    if (u.intro) body.append(h('p', { text: u.intro }));
    if (u.model) u.model(body);
    if (u.cards) { body.append(h('h4', { text: u.cardsTitle || 'Key ideas' })); u.cards.forEach(([t, lines]) => body.append(h('details', { class: 'card' }, h('summary', { text: t }), h('ul', {}, ...lines.map(x => h('li', { text: x })))))); }
    if (u.source) body.append(note(u.source));
  }
  window.geoUnit = (id, u) => {
    if (u.check) window.GEO_CHECKPOINTS[id] = u.check;
    if (u.lesson) UL.push(Object.assign({ id: 'l-' + id, lab: id }, u.lesson));
    for (const [eid, marks, topics, title, q, ms] of u.exams || []) UE.push({ id: eid, lab: id, marks, topics, title, q, ms });
    return body => part(body, u);
  };
  // add a unit to a lab that already exists
  window.geoExtend = (id, u) => {
    const lab = window.GEO_LABS.find(l => l.id === id), old = lab.build, extra = window.geoUnit(id + '-more', Object.assign({}, u, { check: null, lesson: u.lesson && Object.assign({ lab: id }, u.lesson) }));
    lab.build = body => { old(body); const d = h('section', {}, h('h3', { text: u.title })); body.append(d); extra(d); };
  };
  // small helpers for unit models: a picker that shows text, and a calculator that recomputes on every change
  window.geoPick = (body, id, label, items, draw) => { const s = h('select', { id }, ...items.map(([t], i) => h('option', { value: i, text: t }))), o = window.GEO.out(); body.append(h('label', {}, label, h('br'), s), o); const show = () => { o.replaceChildren(...[draw(items[+s.value])].flat()); }; s.onchange = show; show(); return o; };
  window.geoCalc = (body, fields, run) => { const row = h('div', { class: 'row' }, ...fields.map(([id, label, v, min, max, step]) => window.GEO.field(id, label, 'number', v, { min, max, step: step || 'any' }))), o = window.GEO.out(); body.append(row, o); const go = () => { o.replaceChildren(...[run(...fields.map(f => window.GEO.num(f[0])))].flat().map(x => x && x.nodeType ? x : h('div', { text: x }))); }; row.querySelectorAll('input').forEach(i => { i.oninput = go; }); go(); return go; };
})();
