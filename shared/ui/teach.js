// For teachers, under Me: find a lesson by grade and topic, show it large, give the class a challenge code, print a check sheet.
// Nothing about a learner is asked for or kept. One source (shared/ui).
(function () {
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false && x !== '')); return e; };
  const btn = (text, onclick, cls) => el('button', { type: 'button', class: cls, text, onclick });
  const $ = id => document.getElementById(id);
  let syl = null, grade = null;
  const titles = () => Object.fromEntries([...$('lab-pick').options].map(o => [o.value, o.textContent.split(': ')[0]]));
  const topics = (s, g) => { const have = titles(); return GSS_COURSE.topics({ s, g }).map(t => [t[0], t[2].filter(i => have[i])]).filter(t => t[1].length); };

  function draw(box) {
    const C = window.GSS_COURSE, mine = C.get(); syl = syl || (mine && C.SYL[mine.s] && mine.s !== 'adult' ? mine.s : 'caps');
    $('pane-me').classList.add('teaching'); // the settings below Me are put away
    const grades = C.SYL[syl][1].filter(g => topics(syl, g).length); if (!grades.includes(grade)) grade = null;
    const sel = el('select', { 'aria-label': 'Syllabus', onchange: e => { syl = e.target.value; grade = null; draw(box); } }, Object.entries(C.SYL).map(([k, v]) => el('option', { value: k, text: v[0] }))); sel.value = syl;
    const have = titles();
    box.replaceChildren(...[btn('‹ Me', () => window.showTab('me')), el('h2', { text: 'For teachers' }), el('label', {}, el('span', { text: 'Syllabus ' }), sel),
      el('div', { class: 'grades', role: 'group', 'aria-label': 'Grade' }, grades.map(g => el('button', { type: 'button', 'data-grade': g, 'aria-pressed': String(g === grade), text: C.gradeName(g), onclick: () => { grade = g; draw(box); } }))),
      grade ? topics(syl, grade).map(([name, ids]) => el('section', {}, el('h3', { text: name }), el('ul', { class: 'teach-list' }, ids.map(i => el('li', {}, el('button', { type: 'button', 'data-lesson': i, text: have[i], onclick: () => lesson(box, i) })))))) : el('p', { class: 'hint', text: 'Choose a grade, then a lesson.' }),
      el('p', { class: 'hint' }, el('span', { text: 'No teacher has checked this app yet. ' }), $('pane-learn') ? btn('Worksheets and class files', () => window.showTab('learn')) : null)].flat());
  }
  function lesson(box, id) {
    const m = window.MISSION && MISSION.list()[id], out = el('div');
    box.replaceChildren(btn('‹ Lessons', () => draw(box)), el('h2', { text: titles()[id] }), el('p', { text: m ? m.goal : '' }),
      el('div', { class: 'row' }, btn('Show large', () => stage(id), 'primary'),
        m && window.PLAY ? btn('Challenge code', () => out.replaceChildren(PLAY.share(id, {}))) : null,
        btn('Print check sheet', () => sheet(id))), out);
    scrollTo(0, 0);
  }
  // the lesson, large, for a projector
  function stage(id) {
    document.body.classList.add('projector'); window.showTab('labs'); window.openLab(id);
    const leave = btn('Leave projector view', () => { document.body.classList.remove('projector'); leave.remove(); if (document.fullscreenElement) document.exitFullscreen(); window.showTab('me'); }, 'stage-leave');
    document.querySelector('main').prepend(leave); if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => { });
    scrollTo(0, 0);
  }
  // a sheet for a teacher to tick: what the lesson asks and what it accepts
  function sheet(id) {
    const m = window.MISSION && MISSION.list()[id], cp = ((window.GL_CHECKPOINTS || window.GEO_CHECKPOINTS || {})[id]) || [], c = (window.CARD_LIST || {})[id];
    const rows = [m ? ['Goal', m.goal, ''] : null, m ? ['Question', m.ask, m.options[m.answer]] : null, ...cp.map(q => ['Question', q[0], q[1][0]]), c ? ['Fact card', c.t, ''] : null].filter(Boolean);
    let a = $('print-area'); if (!a) { a = el('div', { id: 'print-area' }); document.body.append(a); }
    a.replaceChildren(el('h1', { text: window.KIT_APP.name + ': ' + titles()[id] }), el('p', { text: 'Check sheet for a teacher. Tick Right or Wrong. No learner names.' }),
      el('table', { class: 'sheet' }, el('tr', {}, ['Kind', 'Text', 'Answer', 'Right', 'Wrong'].map(t => el('th', { text: t }))), rows.map(r => el('tr', {}, r.map(x => el('td', { text: x })), el('td', { text: '☐' }), el('td', { text: '☐' })))));
    window.print();
  }
  window.TEACH = { draw, sheet };
})();
