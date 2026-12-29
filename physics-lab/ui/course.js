// The learner's syllabus, grade and age band. One source for every app (shared/ui). Topic lists are in topics.js. Kept on this device only.
(function () {
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k === 'onclick' || k === 'onchange' ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== '')); return e; };
  const KEY = 'gss-course', SYL = { egcse: ['Eswatini EGCSE', ['45']], caps: ['South Africa CAPS', ['4', '5', '6', '7', '8', '9', '10', '11', '12']], ieb: ['South Africa IEB', ['10', '11', '12']], igcse: ['Cambridge IGCSE', ['ig']] };
  const gradeName = g => g === 'adult' ? 'after school' : g === '45' ? 'Form 4 and 5' : g === 'ig' ? 'Years 10 and 11' : 'Grade ' + g;
  // Maths Literacy, Technical and Additional Maths exist only in Math Lab. The other labs keep the grade, under the syllabus that holds it.
  const SHARE = { lit: g => ({ s: 'caps', g }), tm: g => ({ s: 'caps', g }), add: () => ({ s: 'igcse', g: 'ig' }) }, MATHS = 'gss-course-math', BAND = 'gss-band';
  const item = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const valid = c => !!(c && SYL[c.s] && SYL[c.s][1].includes(c.g));
  const read = () => { const c = item(KEY); return c && SHARE[c.s] ? Object.assign(SHARE[c.s](c.g), { own: c }) : c; }; // own: saved by a version that shared it
  function get() {
    const c = read(); if (!c) return null;
    const m = c.own || item(MATHS);
    if (m && valid(m) && SHARE[m.s]) { const to = SHARE[m.s](m.g); if (to.s === c.s && to.g === c.g) return m; }
    return valid(c) ? { s: c.s, g: c.g } : null;
  }
  const bandOf = c => !c ? 'all' : c.g === 'adult' ? 'adult' : /^[1-3]$/.test(c.g) ? 'young' : /^[4-7]$/.test(c.g) ? 'primary' : 'high';
  const BANDS = ['young', 'primary', 'high', 'adult', 'all'];
  const band = () => { const b = item(BAND); return BANDS.includes(b) ? b : bandOf(get()); };
  const listeners = [], on = f => listeners.push(f);
  const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const tell = () => listeners.forEach(f => f(get()));
  const set = c => { put(KEY, SHARE[c.s] ? SHARE[c.s](c.g) : c); put(MATHS, SHARE[c.s] ? c : null); put(BAND, bandOf(c)); tell(); };
  // a band alone (the grade button): an exact grade from another band no longer applies
  const setBand = b => { const c = get(); if (c && bandOf(c) !== b) { put(KEY, {}); put(MATHS, null); } const ok = put(BAND, b); tell(); return ok; };
  const name = c => SYL[c.s][0] + ', ' + gradeName(c.g);
  // IEB examines the CAPS content, so it uses the CAPS topic list
  const topics = c => ((window.GSS_TOPICS || {})[c.s === 'ieb' ? 'caps' : c.s] || {})[c.g] || [];
  const WORD = { G: 'In this app', P: 'Partly in this app', N: 'Not in this app yet' };
  const counts = list => ['G', 'P', 'N'].map(r => list.filter(t => t[1] === r).length);
  const summary = list => { const [g, p, n] = counts(list); return g + ' of ' + list.length + ' topics here, ' + p + ' partly, ' + n + ' not yet'; };
  const honest = c => '“In this app” means at least nine in ten of the official learning points are here. No teacher has checked this yet, so use your textbook too.' + (c.s === 'ieb' ? ' IEB uses the CAPS topics: check your own IEB assessment guidelines.' : '');

  // progress by syllabus topic, from a Family report (labs: [{id, title, status}])
  function report(r) {
    const c = get(); if (!c) return el('p', { class: 'hint', text: 'Choose your grade with the button at the top to see progress by topic.' });
    const tried = new Set(r.labs.filter(l => l.status !== 'not started').map(l => l.id)), have = new Set(r.labs.map(l => l.id));
    const rows = topics(c).map(([t, rate, ids]) => { const l = ids.filter(i => have.has(i)); return [t, WORD[rate], l.length ? l.filter(i => tried.has(i)).length + ' of ' + l.length : 'No lab']; });
    return el('div', {}, el('h4', { text: 'Progress by topic: ' + name(c) }), el('p', { class: 'hint', text: 'Trying a lab is a start, not proof the topic is learnt. ' + honest(c) }),
      el('div', { style: 'overflow-x:auto' }, el('table', { class: 'bytopic' }, el('thead', {}, el('tr', {}, ['Topic', 'Content', 'Labs tried'].map(x => el('th', { scope: 'col', text: x })))), el('tbody', {}, rows.map(x => el('tr', {}, x.map(v => el('td', { text: v }))))))));
  }
  // the chosen grade's topic names that use this lab
  const topicsOf = id => { const c = get(); return c ? topics(c).filter(t => t[2].includes(id)).map(t => t[0]) : []; };
  // for Undo: everything the grade button writes
  const KEYS = [KEY, MATHS, BAND];
  const snapshot = () => KEYS.map(k => { try { return localStorage.getItem(k); } catch (e) { return null; } });
  const restore = was => { KEYS.forEach((k, i) => { try { was[i] == null ? localStorage.removeItem(k) : localStorage.setItem(k, was[i]); } catch (e) { } }); tell(); };
  const chosen = () => { try { return localStorage.getItem(BAND) != null || !!get(); } catch (e) { return false; } };
  window.GSS_COURSE = { get, set, band, setBand, chosen, snapshot, restore, on, topics, topicsOf, gradeName, report, SYL };
})();
