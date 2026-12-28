// Practice papers built from the app's own questions. Marks and time follow the official paper; the layout is simpler.
(function () {
  const k = (p, names) => names.split('|').map(n => p + ' ' + n);
  const igPhys = k('IG', WORDS['geography.5718']);
  const igHuman = k('IG', WORDS['geography.5719']);
  const egMap = k('EG', WORDS['geography.5720']), egData = k('EG', WORDS['geography.5721']);
  const egPhys = k('EG', WORDS['geography.5722']);
  const egPeople = k('EG', WORDS['geography.5723']), egEcon = k('EG', WORDS['geography.5724']);
  const maps = [...k('C10', WORDS['geography.5725']), ...k('C11', WORDS['geography.4376']), ...k('C12', WORDS['geography.5726'])];
  const c10a = k('C10', WORDS['geography.5727']), c10b = k('C10', WORDS['geography.5728']), c10c = k('C10', WORDS['geography.5729']);
  const c11a = k('C11', WORDS['geography.5730']), c11b = k('C11', WORDS['geography.5731']), c11c = k('C11', WORDS['geography.5732']), c11d = k('C11', WORDS['geography.5733']);
  const c12a = k('C12', WORDS['geography.5734']), c12b = k('C12', WORDS['geography.5735']), c12c = k('C12', WORDS['geography.5736']), c12d = k('C12', WORDS['geography.5737']);
  window.GEO_PAPERS = [
    ['ig1', 'igcse', 'ig', WORDS['geography.5738'], 105, [[WORDS['geography.5739'], 75, igPhys]]],
    ['ig2', 'igcse', 'ig', WORDS['geography.5740'], 105, [[WORDS['geography.5741'], 75, igHuman]]],
    ['eg1', 'egcse', '45', WORDS['geography.5742'], 105, [[WORDS['geography.5743'], 25, egPhys], [WORDS['geography.5744'], 25, egPeople], [WORDS['geography.5745'], 25, egEcon]]],
    ['eg2', 'egcse', '45', WORDS['geography.5746'], 120, [[WORDS['geography.5747'], 25, egMap], [WORDS['geography.5748'], 25, egData], [WORDS['geography.5749'], 25, [...egData, ...egPhys, ...egPeople]]]],
    ['c10a', 'caps', '10', WORDS['geography.5750'], 180, [[WORDS['geography.5751'], 60, c10a], ['Geomorphology', 60, c10b], [WORDS['geography.4376'], 30, maps]]],
    ['c10b', 'caps', '10', WORDS['geography.5752'], 180, [['Population', 60, c10c], [WORDS['geography.5753'], 60, c10a], [WORDS['geography.4376'], 30, maps]]],
    ['c11a', 'caps', '11', WORDS['geography.5754'], 180, [['Atmosphere', 60, c11a], ['Geomorphology', 60, c11b], [WORDS['geography.4376'], 30, maps]]],
    ['c11b', 'caps', '11', WORDS['geography.5755'], 180, [['Development', 60, c11c], ['Resources', 60, c11d], [WORDS['geography.4376'], 30, maps]]],
    ['c12a', 'caps', '12', WORDS['geography.5756'], 180, [[WORDS['geography.5757'], 60, c12a], ['Geomorphology', 60, c12b], [WORDS['geography.4376'], 30, maps]]],
    ['c12b', 'caps', '12', WORDS['geography.5758'], 180, [['Settlement', 60, c12c], [WORDS['geography.5759'], 60, c12d], [WORDS['geography.4376'], 30, maps]]]
  ].map(([id, s, g, title, minutes, sections]) => ({ id, s, g, title, minutes, sections }));
  const { h, button, note } = window.GEO;
  window.GEO_PAPER_UI = (p, box, back, save) => {
    const M = window.GEO_MODEL, used = new Set(), parts = p.sections.map(([name, target, keys]) => { const qs = M.pickMarks(window.GEO_EXAMS.filter(e => !used.has(e.id) && (e.topics || []).some(t => keys.includes(t))), target); qs.forEach(q => used.add(q.id)); return [name, qs]; });
    const total = parts.reduce((a, [, qs]) => a + qs.reduce((x, q) => x + q.marks, 0), 0), inputs = [], schemes = []; let n = 0;
    box.replaceChildren(h('h3', { text: p.title }), h('p', { text: `${total} marks. Time: ${Math.floor(p.minutes / 60)} ${p.minutes < 120 ? 'hour' : 'hours'} ${p.minutes % 60} minutes. Answer all questions.` }),
      note(WORDS['geography.5760']),
      ...parts.map(([name, qs]) => h('section', {}, h('h4', { text: name + ' [' + qs.reduce((x, q) => x + q.marks, 0) + ' marks]' }), ...qs.map(q => {
        const got = h('input', { type: 'number', min: 0, max: q.marks, value: 0, 'aria-label': WORDS['geography.5761'] + (n + 1), style: 'width:5rem' }), ms = h('div', { hidden: true }, h('ul', {}, ...q.ms.map(m => h('li', { text: m }))), h('label', {}, WORDS['geography.5762'], got, ' / ' + q.marks));
        inputs.push([got, q.marks]); schemes.push(ms);
        return h('div', { class: 'card' }, q.fig ? q.fig() : '', h('p', { text: ++n + '. ' + q.q + ' [' + q.marks + ']' }), h('textarea', { rows: 3, 'aria-label': WORDS['geography.5763'] + n, style: 'width:100%' }), ms);
      }))), h('p', {}, button(WORDS['geography.5764'], () => schemes.forEach(s => { s.hidden = false; })), ' ', button(WORDS['geography.5765'], () => { const g = inputs.reduce((a, [i, m]) => a + Math.max(0, Math.min(m, +i.value || 0)), 0); save('exam:' + p.id, g, total); res.textContent = 'Saved: ' + g + ' / ' + total; })), h('p', { role: 'status' }), button('Back', back));
    const res = box.querySelector('[role=status]');
  };
})();
