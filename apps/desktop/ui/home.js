// The same four places in every app: Home, Labs, Practise, Me. One source (shared/ui).
(function () {
  const A = window.KIT_APP;
  const hash = s => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  // what Home offers: the same day and choice give the same answer; labs already tried come last
  function pick(band, done, date, pool, lead) {
    const ids = pool || [], fresh = ids.filter(i => !done.has(i)), from = fresh.length >= 4 ? fresh : ids;
    if (!from.length) return { main: null, next: [], puzzle: null };
    const at = hash(date + band) % from.length, turn = from.slice(at).concat(from.slice(0, at));
    // lead: labs with missions; one of them that suits the choice goes first
    const goals = (lead || []).filter(i => ids.includes(i)), open = goals.filter(i => !done.has(i)), L = open.length ? open : goals;
    const main = L.length ? L[hash(date + band) % L.length] : turn[0], rest = turn.filter(i => i !== main);
    return { main, next: rest.slice(0, 3), puzzle: rest[3 + hash('puzzle' + date) % Math.max(1, rest.length - 3)] || rest[rest.length - 1] || null };
  }
  window.KIT_HOME = { pick };
  if (typeof document === 'undefined') return;
  const $ = id => document.getElementById(id);
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  // one quiet moving picture per subject
  const ART = {
    gl: '<g class="sway">' + Array.from({ length: 11 }, (_, i) => { const x = 20 + i * 28, y = 60 + 34 * Math.sin(i * .7); return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (120 - y) + '"/><circle cx="' + x + '" cy="' + y + '" r="9"/><circle cx="' + x + '" cy="' + (120 - y) + '" r="9"/>'; }).join('') + '</g>',
    ml: '<path d="M20 105 Q160 -75 300 105" fill="none"/><line x1="10" y1="105" x2="310" y2="105"/><circle class="ride" r="11"/>',
    pl: '<line x1="100" y1="10" x2="220" y2="10"/><g class="swing"><line x1="160" y1="10" x2="160" y2="88"/><circle cx="160" cy="98" r="16"/></g>',
    cl: '<circle cx="160" cy="60" r="18"/><g class="spin"><ellipse cx="160" cy="60" rx="90" ry="36" fill="none"/><circle cx="250" cy="60" r="8"/></g><ellipse cx="160" cy="60" rx="36" ry="54" fill="none"/>',
    geo: '<circle cx="160" cy="60" r="54" fill="none"/><line x1="106" y1="60" x2="214" y2="60"/><ellipse class="turn" cx="160" cy="60" rx="54" ry="54" fill="none"/><ellipse class="turn late" cx="160" cy="60" rx="54" ry="54" fill="none"/>'
  };
  const svg = inner => { const d = el('div', { class: 'home-art', 'aria-hidden': 'true' }); d.innerHTML = '<svg viewBox="0 0 320 120">' + inner + '</svg>'; return d; };
  // the picture of the lab offered: its mission's own drawing, else what the lab itself draws from its opening values
  function art(id, small) {
    const m = window.MISSION && MISSION.list()[id]; if (m && m.art) return svg(m.art);
    try {
      const E = window.ML || window.PL || window.CL, L = E && E.labs.find(l => l.id === id), r = L && L.run(E.values(L)), line = r && (r.line || (r.lines || [])[0]);
      if (r && r.svg) return el('div', { class: 'home-art drawn', 'aria-hidden': 'true' }, E.svg(r.svg, ''));
      if (line || (r && r.bars)) {
        const c = el('canvas', { width: '520', height: '240' }), box = el('div', { class: 'home-art drawn', 'aria-hidden': 'true' }, c), C = window.GLH.C, colour = (s, i) => Object.assign({ color: [C.purple, C.teal, C.orange][i % 3] }, s);
        requestAnimationFrame(() => { if (line) KIT.lineChart(c, line.series.map(colour), line.o); else KIT.bars(c, r.bars.cats, r.bars.series.map(colour), {}); }); return box;
      }
    } catch (e) { }
    // on a card without its own drawing: the map symbol or base colours of its topic, so cards do not all look alike
    const t = window.KIT_CFG.topics.find(t => t[2].includes(id));
    if (small && t) return el('div', { class: 'home-art swatch', 'aria-hidden': 'true' }, el('span', { class: 'key k-' + t[0] }));
    return svg(ART[A.key] || ART.gl);
  }
  // "Can you …?" reads right only for one sentence that starts with something to do; any other goal is shown as written
  const DO = /^(Add|Balance|Borrow|Bring|Build|Burn|Catch|Change|Choose|Clear|Count|Crack|Cut|Dilute|Drag|Drop|Earn|Empty|Expand|Fence|Fill|Find|Finish|Fit|Follow|Get|Give|Heat|Hit|Hold|Join|Keep|Land|Let|Lift|Light(?= th)|Look|Lose|Make|Mark|Match|Measure|Move|Multiply|Name|Open|Pair|Pass|Pick|Plan|Pump|Push|Put|Raise|Rank|Read|Roll|Save|Send|Set|Shape|Share|Show|Simplify|Slide|Solve|Sort|Start|Stop|Stretch|Swing|Switch|Take|Tap|Test|Throw|Toss|Translate|Trap|Travel|Turn|Use|Wire|Write|Zoom)\b/;
  const ask = m => DO.test(m.goal) && !/[.?!] |[?!]$/.test(m.goal) ? 'Can you ' + m.goal.charAt(0).toLowerCase() + m.goal.slice(1).replace(/\.$/, '') + '?' : m.goal;
  const PRIMARY = ['home', 'labs', 'learn', 'me'], FROM_ME = ['family', 'data', 'settings'];
  const labOf = id => { const o = [...$('lab-pick').options].find(o => o.value === id); if (!o) return null; const [t, ...r] = o.textContent.split(': '); return { id, title: t, sub: r.join(': ') }; };
  const allIds = () => [...$('lab-pick').options].filter(o => !o.disabled).map(o => o.value);
  const open = id => { window.showTab('labs'); window.openLab(id); };
  const push = tab => { try { if ((history.state || {}).tab !== tab) history.pushState({ tab }, ''); } catch (e) { } };
  const goto = tab => { push(tab); window.showTab(tab); scrollTo(0, 0); };
  let opens = 9;

  // a long list of topics shows six (a different six each day); the rest open in place
  function some(grid) {
    const t = [...grid.children]; if (t.length <= 8) return grid;
    const at = (new Date().getDate() * 6) % t.length, first = [...t.slice(at), ...t.slice(0, at)]; first.forEach((b, i) => { b.hidden = i >= 6; grid.append(b); });
    grid.append(el('button', { type: 'button', class: 'xbtn xmore', text: 'More pictures', onclick: e => { first.forEach(b => { b.hidden = false; }); e.target.remove(); } })); return grid;
  }
  function drawHome() {
    const box = $('pane-home'), G = window.GSS_COURSE, done = window.KIT.tried();
    if (G && !G.chosen() && !done.size && window.GSS_WHO) {
      box.replaceChildren(el('h2', { text: 'Who is learning?' }), ...GSS_WHO.bands.map(([k, t]) => el('button', { type: 'button', class: 'who-band', 'data-home-band': k, onclick: () => GSS_WHO.choose(k) }, GSS_WHO.pic(k), el('span', { text: t }))),
        el('p', { class: 'hint', text: 'You can change this any time, with the button at the top.' })); return;
    }
    // ages 5 to 9 go straight to the picture topics
    if (G && G.chosen() && G.band() === 'young' && window.XEXPLORE && $('pane-explore')) {
      box.replaceChildren(el('h2', { class: 'sr-only', text: 'Home' }), window.GSS_WHO ? el('p', { class: 'notyou' }, el('span', { text: 'Showing: ' + GSS_WHO.label() + '. ' }), el('button', { type: 'button', text: 'Not you? Change', onclick: () => GSS_WHO.open() })) : '',
        el('h3', { text: 'Touch a picture' }), some(XEXPLORE.tiles(() => goto('explore'), () => goto('home')))); return;
    }
    const ids = allIds(), mine = ids.filter(window.KIT.forMe), today = new Date(), p = pick(G ? G.band() : 'all', done, today.getFullYear() + '-' + today.getMonth() + '-' + today.getDate(), mine.length >= 5 ? mine : ids, window.MISSION ? Object.keys(MISSION.list()) : []), goal = window.MISSION && MISSION.list()[p.main];
    const main = labOf(p.main), card = l => l && el('li', {}, el('button', { type: 'button', class: 'pick card-pick', onclick: () => open(l.id) }, art(l.id, true), el('b', { text: l.title }), l.sub ? el('span', { text: l.sub }) : null));
    box.replaceChildren(el('h2', { class: 'sr-only', text: 'Home' }),
      opens <= 3 && G && window.GSS_WHO ? el('p', { class: 'notyou' }, el('span', { text: 'Showing: ' + GSS_WHO.label() + '. ' }), el('button', { type: 'button', text: 'Not you? Change', onclick: () => GSS_WHO.open() })) : '',
      window.EVERYDAY && G && G.chosen() && G.band() === 'adult' ? EVERYDAY.tiles() : '',
      main ? el('section', { class: 'hero' }, art(main.id), el('h3', { text: goal ? ask(goal) : main.title }), goal ? el('p', { text: main.title }) : main.sub ? el('p', { text: main.sub }) : '', el('button', { type: 'button', class: 'primary', id: 'home-play', text: 'Play', onclick: () => open(main.id) })) : '',
      el('h3', { text: 'Next for you' }), el('ul', { class: 'picks' }, p.next.map(labOf).map(card)),
      p.puzzle ? el('h3', { text: 'Today’s puzzle: what happens if you change it?' }) : '', p.puzzle ? el('ul', { class: 'picks' }, card(labOf(p.puzzle))) : '', window.PLAY ? PLAY.entry() : '');
  }

  // a picture that gains a flower with each mission done, one bed per topic; opening a lab earns nothing
  function garden() {
    if (!window.MISSION) return null;
    const C = window.KIT_CFG, ids = Object.keys(MISSION.list()), beds = C.topics.map(t => [t[1], t[2].filter(i => ids.includes(i))]).filter(b => b[1].length);
    return el('section', { class: 'garden', 'aria-label': 'My garden of missions' }, el('h3', { text: 'My garden' }), el('p', { class: 'hint', text: 'Each mission you finish grows a flower.' }), beds.map(([name, labs]) => {
      const on = labs.reduce((n, i) => n + MISSION.marks(i).filter(Boolean).length, 0), all = labs.length * 3, d = el('div', { role: 'img', 'aria-label': name + ': ' + on + ' of ' + all + ' flowers' });
      d.innerHTML = '<svg viewBox="0 0 ' + all * 24 + ' 40">' + Array.from({ length: all }, (_, i) => '<path d="M' + (i * 24 + 12) + ' 40v-' + (i < on ? 22 : 6) + '"/>' + (i < on ? '<circle cx="' + (i * 24 + 12) + '" cy="14" r="8"/>' : '')).join('') + '</svg>';
      return el('div', {}, el('span', { text: name + ': ' + on + ' of ' + all }), d);
    }));
  }
  const quiet = () => { try { return localStorage.getItem('gss-quiet') === '1'; } catch (e) { return false; } };
  function drawMe() {
    const box = $('me-top'), P = window.PEOPLE, link = (t, tab) => el('li', {}, el('button', { type: 'button', class: 'pick', onclick: () => goto(tab) }, el('b', { text: t })));
    const l = P && P.list ? P.list() : null, msg = el('p', { class: 'hint', role: 'status' }), name = el('input', { type: 'text', id: 'person-name', maxlength: '20', size: '16' });
    const use = id => { if (P.use(id)) location.reload(); else msg.textContent = 'Could not switch: this window cannot save. Nothing changed.'; };
    box.replaceChildren(...[el('h2', { text: 'Me' }), window.KIT.tried().size ? el('p', { text: window.KIT.tried().size + ' of ' + allIds().length + ' labs tried.' }) : null,
      window.GSS_COURSE && GSS_COURSE.band() === 'young' && window.XEXPLORE ? el('p', { class: 'hint', text: 'Picture games for ages 5 to 9. Pictures: Twemoji, CC BY 4.0. No teacher has checked them yet.' }) : null,
      quiet() ? null : garden(),
      window.FACTCARDS ? FACTCARDS.section(id => (labOf(id) || {}).title) : null,
      el('ul', { class: 'picks' }, link('My progress and parent view', 'family'), $('pane-data') ? link('About ' + A.name, 'data') : null, $('pane-settings') ? link('Settings and help', 'settings') : null),
      l ? el('section', { 'aria-label': 'People' }, el('h3', { text: 'Who uses this device' }), el('ul', { class: 'picks' }, l.all.map(x => el('li', {}, el('button', { type: 'button', class: 'pick person', 'aria-pressed': String(x.id === l.cur), onclick: () => use(x.id) }, el('b', { text: x.name }), el('span', { text: x.id === l.cur ? 'Now using' : 'Switch to ' + x.name }))))),
        el('p', {}, el('label', {}, el('span', { text: 'Nickname of another person' }), el('br'), name), ' ', el('button', { type: 'button', id: 'person-add', text: 'Add and switch', onclick: () => { if (!name.value.trim()) { msg.textContent = 'Type a nickname first.'; name.focus(); return; } const id = P.add(name.value); if (id) use(id); else msg.textContent = 'Could not save.'; } })), msg) : ''].filter(Boolean));
  }

  function start() {
    if (new URLSearchParams(location.search).get('scorm') === '1' || !window.showTab || !$('tabs')) return;
    const tabs = $('tabs'), main = document.querySelector('main'), tab = n => document.querySelector('[role=tab][data-tab=' + n + ']');
    for (const n of ['home', 'me']) { tabs.append(el('button', { role: 'tab', type: 'button', 'data-tab': n, text: n === 'home' ? 'Home' : 'Me', 'aria-selected': 'false' })); main.prepend(el('section', { id: 'pane-' + n, role: 'tabpanel', 'data-pane': n, hidden: '' })); }
    for (const [n, t] of [['labs', 'Labs'], ['learn', 'Practise']]) { const b = tab(n); b.textContent = t; b.removeAttribute('data-t'); b.classList.remove('explore-up', 'lab-only'); }
    // every other page stays, and is opened from Labs or Me
    const rest = el('div', { id: 'tabs-other', hidden: '' }); document.body.append(rest);
    for (const b of [...document.querySelectorAll('.bar [role=tab]')]) if (!PRIMARY.includes(b.dataset.tab)) rest.append(b);
    PRIMARY.forEach(n => tabs.append(tab(n))); const more = $('more'); if (more) more.remove();
    for (const b of tabs.children) { b.onclick = () => goto(b.dataset.tab); }
    for (const b of rest.children) { const pane = $('pane-' + b.dataset.tab), from = FROM_ME.includes(b.dataset.tab) ? 'me' : 'labs'; if (pane) pane.prepend(el('p', {}, el('button', { type: 'button', class: 'to-' + from, text: '‹ ' + (from === 'me' ? 'Me' : 'Labs'), onclick: () => goto(from) }))); }
    // settings that sat in the header move to Me
    const me = $('pane-me'), prefs = document.querySelector('.bar .prefs');
    me.append(el('div', { id: 'me-top' })); const set = el('section', { id: 'me-settings', class: 'top' }, prefs ? el('h3', { text: 'Display and settings' }) : null); me.append(set);
    if (prefs) { set.append(...prefs.querySelector('.pop').childNodes); prefs.remove(); }
    const q = el('input', { type: 'checkbox', id: 'quiet-rewards', onchange: e => { try { localStorage.setItem('gss-quiet', e.target.checked ? '1' : '0'); } catch (x) { } document.body.classList.toggle('quiet', e.target.checked); drawMe(); } });
    q.checked = quiet(); document.body.classList.toggle('quiet', quiet()); set.append(el('label', { class: 'chk' }, q, ' Quiet rewards: no garden or mission dots'));
    const more2 = [...rest.children].filter(b => !FROM_ME.includes(b.dataset.tab));
    if (more2.length && $('lab-home')) $('lab-home').after(el('section', { id: 'more-labs' }, el('h3', { text: 'More to explore' }), el('ul', { class: 'picks' }, more2.map(b => el('li', {}, el('button', { type: 'button', class: 'pick', 'data-open': b.dataset.tab, onclick: () => { push(b.dataset.tab); b.click(); scrollTo(0, 0); } }, el('b', { text: b.textContent || b.dataset.tab })))))));
    const plain = window.showTab;
    window.showTab = name => {
      plain(name);
      for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === name)); // some apps only mark their own bar
      const parent = PRIMARY.includes(name) ? name : FROM_ME.includes(name) ? 'me' : 'labs'; tab(parent).setAttribute('aria-selected', 'true');
      document.body.classList.toggle('kid', !!(window.GSS_COURSE && GSS_COURSE.chosen() && GSS_COURSE.band() === 'young') && (name === 'home' || name === 'explore'));
      document.body.dataset.page = name; if (name === 'home') drawHome(); if (name === 'me') drawMe();
    };
    addEventListener('popstate', e => { const s = e.state || {}; window.showTab(s.lab ? 'labs' : s.tab || 'home'); }, true);
    if (window.GSS_COURSE) GSS_COURSE.on(() => { if (!$('pane-home').hidden) drawHome(); document.body.classList.toggle('kid', GSS_COURSE.band() === 'young' && ['home', 'explore'].includes(document.body.dataset.page)); });
    try { opens = (+localStorage.getItem('gss-opens') || 0) + 1; localStorage.setItem('gss-opens', opens); } catch (e) { }
    const want = new URLSearchParams(location.search).get('lab');
    try { history.replaceState({ tab: 'home' }, ''); } catch (e) { }
    if (want && allIds().includes(want)) open(want); else window.showTab('home');
    document.body.classList.add('has-home');
  }
  // Genome Lab builds its menu after its engine has loaded, so wait for the menu and the catalogue
  const ready = (n = 0) => { if (window.KIT_CFG && document.body.classList.contains('has-nav') && $('lab-home')) start(); else if (n < 600) setTimeout(() => ready(n + 1), 50); };
  if (document.readyState === 'complete') ready(); else addEventListener('load', () => ready());
})();
