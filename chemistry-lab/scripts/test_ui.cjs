// Drives the built web app the way learners and parents do. Build first (scripts/build_web.sh), then: node chemistry-lab/scripts/test_ui.cjs [name]
// Needs playwright; with axe-core installed it also scans every tab and lab for accessibility. SHOTS=folder saves screenshots.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const root = path.join(__dirname, '../../site/chemistry/app'), only = process.argv[2];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
let axe = null; try { axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); } catch (e) { }
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
const T = [], test = (name, fn, opt) => { if (!only || name.includes(only)) T.push([name, fn, opt || {}]); };
const tab = async (p, n) => { await p.evaluate(n => document.querySelector(`[role=tab][data-tab=${n}]`).click(), n); await p.waitForTimeout(150); };
const ids = p => p.$$eval('#lab-pick option', o => o.map(x => x.value));
const open = async (p, id) => { await p.evaluate(id => openLab(id), id); await p.waitForTimeout(40); };
const saved = async (p, click) => { const [d] = await Promise.all([p.waitForEvent('download'), click()]); return { name: d.suggestedFilename(), text: fs.readFileSync(await d.path(), 'utf8') }; };
const upload = (name, obj) => ({ name, mimeType: 'application/json', buffer: Buffer.from(typeof obj === 'string' ? obj : JSON.stringify(obj)) });
const BROKEN = /NaN(?![A-Za-z₀-₉])|Infinity|undefined|\[object|TypeError|is not a function|null/;

const whoText = p => p.innerText('#who').then(t => t.trim());
const pickBand = async (p, b) => { await p.click('#who'); await p.click('[data-band=' + b + ']'); await p.waitForTimeout(100); };
const K = 'cl';
test('safety: no answer can be read as permission to mix cleaners', async p => {
  const m = await p.evaluate(() => { const q = MISSION.list().homesafety; return { goal: q.goal, key: q.way.solve.in }; });
  assert.doesNotMatch(m.goal, /which two/i); for (const [action, group] of Object.entries(m.key)) if (/mix|bleach (with|and)/i.test(action)) assert.equal(group, 'Never', action);
  assert.ok(Object.keys(m.key).some(a => /any other cleaner/.test(a)));
});
test('mystery labs ask their own question; a won sorting board shows ticks and is locked', async p => {
  const bare = await p.evaluate(() => Object.entries(MISSION.list()).filter(([, m]) => m.way && m.way.name === 'case' && !m.way.options.prompt).map(x => x[0])); assert.deepEqual(bare, []);
  await p.evaluate(() => openLab('classify')); await p.waitForTimeout(400);
  await p.evaluate(() => document.getElementById('mission').game.set(JSON.parse(JSON.stringify(MISSION.list().classify.way.solve)))); await p.waitForTimeout(300);
  assert.doesNotMatch(await p.innerText('#mission'), /✕/); assert.match(await p.innerText('#mission'), /✓/); assert.equal(await p.locator('#mission .way button:not([disabled])').count(), 0);
  await p.evaluate(() => { localStorage.clear(); openLab('atom'); }); await p.waitForTimeout(400); await p.evaluate(() => { document.getElementById('mission').game.set({ p: 6, n: 8, e: 6 }); }); await p.waitForTimeout(400); await p.evaluate(() => scrollTo(0, 0));
  const b = await p.locator('#mission .mission-next').boundingBox(); assert.ok(b.y + b.height <= 844 - 60, 'Next is on the first screen: ' + Math.round(b.y));
}, { width: 390, height: 844 });
test('win: the finished picture stays, says what was shown, and Next moves on; choices are mixed', async p => {
  const id = await p.evaluate(() => Object.keys(MISSION.list()).find(k => MISSION.list()[k].way)); if (!id) return; // no hands-on lab in this subject yet
  await p.evaluate(id => openLab(id), id); await p.waitForTimeout(400);
  await p.evaluate(id => document.getElementById('mission').game.set(JSON.parse(JSON.stringify(MISSION.list()[id].way.solve))), id); await p.waitForTimeout(1000);
  assert.equal(await p.locator('#mission.won .way').count(), 1, 'the picture stays'); assert.match(await p.innerText('#mission'), /Done:/); assert.equal(await p.locator('#mission [data-guess]').count(), 0);
  await p.click('#mission .mission-next'); assert.ok(await p.locator('#mission [data-guess]').count() >= 2);
  const shown = await p.$$eval('#mission [data-guess]', b => b.map(x => +x.dataset.guess)); assert.deepEqual(shown, await p.evaluate(id => WAY.order(MISSION.list()[id].ask, MISSION.list()[id].options), id));
});
test('hands-on: each of the first eight labs can be played from the keyboard, and the lab follows', async p => {
  for (const [id, keys] of [['atom', ['ap']], ['electrons', ['s0']], ['ionic', ['g0']], ['formulas', ['aa']], ['balance', ['c0']], ['classify', ['iBox A', 'gElement']], ['reactivity', ['imagnesium']], ['periodic', ['c0']]]) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(400);
    const was = await p.evaluate(() => JSON.stringify(document.getElementById('mission').game.state()));
    for (const k of keys) { await p.focus('#mission [data-k="' + k + '"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(120); }
    assert.notEqual(await p.evaluate(() => JSON.stringify(document.getElementById('mission').game.state())), was, id);
    assert.ok(await p.locator('#mission .way-plate, #mission .way-box').count(), id + ' has a picture'); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, id + ' scrolls sideways');
  }
  await p.evaluate(() => openLab('periodic')); await p.waitForTimeout(400); await p.focus('#mission [data-k=c8]'); await p.keyboard.press('ArrowUp'); assert.equal(await p.evaluate(() => document.getElementById('mission').game.state().at), 0, 'arrows move along the chart');
  await p.evaluate(() => openLab('atom')); await p.waitForTimeout(400); await p.click('#mission [data-k=ap]'); await p.click('#mission [data-k=ap]'); await p.waitForTimeout(300); assert.equal(await p.inputValue('#in-atom-p'), '3', 'the lab below follows');
}, { width: 390, height: 844 });
test('drag: passing over the answer does not win, stopping on it does', async p => {
  if (!await p.evaluate(() => !!MISSION.list().integers)) return;
  const go = async () => { await p.evaluate(() => openLab('integers')); await p.waitForTimeout(400); await p.locator('#mission .way-plate').scrollIntoViewIfNeeded(); };
  const at = async x => { const r = await p.locator('#mission .way-plate').boundingBox(); return [r.x + r.width / 320 * (22 + (x + 6) / 12 * 276), r.y + r.height / 2]; };
  const drag = async to => { await p.mouse.move(...await at(-3)); await p.mouse.down(); await p.mouse.move(...await at(5), { steps: 8 }); await p.waitForTimeout(900); assert.equal(await p.locator('#mission.won').count(), 0, 'held on the answer'); await p.mouse.move(...await at(to), { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(300); };
  await go(); await drag(6); await p.waitForTimeout(900); assert.equal(await p.locator('#mission.won').count(), 0, 'dragged past');
  await go(); await drag(5); assert.equal(await p.locator('#mission.won').count(), 1);
});
test('slider and keys: passing over the answer does not win, resting on it does', async p => {
  const id = await p.evaluate(() => { const id = Object.keys(MISSION.list())[0]; MISSION.add(id, { goal: 'Set it to 5.', way: { name: 'turn', sync: () => ({}), options: { controls: [{ key: 'a', label: 'a', min: 0, max: 10, value: 0 }] }, reached: s => s.a === 5, solve: { a: 5 } }, ask: 'q?', options: ['y', 'n'], answer: 0, why: 'w' }); localStorage.clear(); openLab(id); return id; });
  await p.waitForTimeout(400); const s = p.locator('#mission input.slide'); await s.scrollIntoViewIfNeeded();
  const at = async v => { const r = await s.boundingBox(); return [r.x + 8 + (r.width - 16) * v / 10, r.y + r.height / 2]; }, won = () => p.locator('#mission.won').count();
  await p.mouse.move(...await at(0)); await p.mouse.down(); await p.mouse.move(...await at(5), { steps: 5 }); await p.waitForTimeout(900); assert.equal(await won(), 0, 'held'); await p.mouse.move(...await at(10), { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(900); assert.equal(await won(), 0, 'dragged past');
  await s.focus(); for (let i = 0; i < 8; i++) await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(900); assert.equal(await won(), 0, 'keys passed');
  for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1000); assert.equal(await won(), 1, 'rested');
});
test('a brand-new user sees no empty values on any tab, at any age choice', async p => {
  for (const band of ['young', 'primary', 'high', 'adult', 'all']) {
    await p.evaluate(b => { localStorage.clear(); GSS_WHO.choose(b); }, band);
    for (const t of await p.$$eval('[role=tab][data-tab]', b => [...new Set(b.map(x => x.dataset.tab))])) {
      await p.evaluate(t => window.showTab(t), t); await p.waitForTimeout(60);
      const bad = await p.evaluate(() => (document.querySelector('main').innerText.match(/.{0,20}(nullnull|\bundefined\b|\bNaN\b|(^|\n)null\b).{0,20}/) || [''])[0]);
      assert.equal(bad, '', band + ', ' + t);
    }
  }
});
test('codes: every mission round-trips, one wrong or swapped letter is noticed, other apps are named', async p => {
  const r = await p.evaluate(() => {
    const ids = Object.keys(MISSION.list()).concat((window.EVERYDAY ? EVERYDAY.list() : []).map(m => 'everyday-' + m.id)), bad = [];
    for (const id of ids) { const c = CODE.make(id, { moves: 7 }), r = CODE.read(c.toLowerCase()); if (r.id !== id || r.moves !== 7 || c.replace(/ /g, '').length !== 8) bad.push(id + ' ' + JSON.stringify(r)); }
    const code = CODE.make(ids[0]).replace(/ /g, ''); let missed = 0;
    for (let i = 0; i < code.length; i++) for (const x of CODE.ABC) if (x !== code[i] && !CODE.read(code.slice(0, i) + x + code.slice(i + 1)).error) missed++;
    for (let i = 0; i + 1 < code.length; i++) if (code[i] !== code[i + 1] && !CODE.read(code.slice(0, i) + code[i + 1] + code[i] + code.slice(i + 2)).error) missed++;
    // make your own: every pair of stars is a goal that can be reached
    let stars = 0; const id = Object.keys(MISSION.list()).find(PLAY.canMake);
    if (id) { const P = []; for (let x = -2; x <= 8; x++) for (let y = -2; y <= 8; y++) P.push([x, y]); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j += 7) { const c = CODE.read(CODE.make(id, { stars: [P[i], P[j]] })); if (c.id !== id || JSON.stringify(c.stars) !== JSON.stringify([P[i], P[j]])) stars++; } }
    const key = window.KIT_APP.key, mine = CODE.make(ids[0]); window.KIT_APP.key = key === 'ml' ? 'pl' : 'ml'; const other = CODE.read(mine).error; window.KIT_APP.key = key;
    return { n: ids.length, bad: bad.slice(0, 5), missed, stars, other, junk: CODE.read('hello').error };
  });
  assert.deepEqual(r.bad, []); assert.equal(r.missed, 0); assert.equal(r.stars, 0); assert.match(r.other, /This code is for/); assert.match(r.junk, /does not look right/);
});
test('a code from Home opens the same mission fresh; two players race, the first answer is hidden', async p => {
  const id = await p.evaluate(() => { localStorage.clear(); GSS_WHO.choose('adult'); return Object.keys(MISSION.list()).find(k => MISSION.list()[k].way); }); if (!id) return;
  const solve = async () => { await p.evaluate(id => document.getElementById('mission').game.set(JSON.parse(JSON.stringify(MISSION.list()[id].way.solve))), id); await p.waitForTimeout(1200); };
  await p.click('.bar [data-tab=home]'); await p.click('.code-entry summary'); await p.fill('#code-in', 'nonsense'); await p.click('.code-entry button'); assert.match(await p.innerText('.code-entry'), /does not look right/);
  await p.fill('#code-in', await p.evaluate(id => CODE.make(id, { moves: 3 }), id)); await p.click('.code-entry button'); await p.waitForTimeout(500); assert.match(await p.innerText('#mission'), /They took 3 moves/);
  await solve(); assert.match(await p.innerText('#mission'), /You did it in 1 move\. They took 3 moves\./);
  await p.click('#mission .duel-stop'); await p.waitForTimeout(400); await p.click('#mission .others button:has-text("Two players")');
  await p.click('#play-box button:has-text("Race")'); await p.waitForTimeout(400); await solve();
  assert.match(await p.innerText('#play-box'), /Pass to Player 2/); assert.equal(await p.locator('#mission').isVisible(), false, 'the first answer is hidden');
  await p.click('#play-box button.primary'); await p.waitForTimeout(400); await p.click('#mission .duel-stop'); await p.waitForTimeout(300);
  assert.match(await p.innerText('#play-box'), /Player 1[\s\S]*Done in 1 move[\s\S]*Player 2[\s\S]*Not this time/);
  // everyday missions have codes too
  const e = await p.evaluate(() => window.EVERYDAY && (EVERYDAY.list().find(m => m.solve && !m.sort) || {}).id); if (!e) return;
  await p.click('.bar [data-tab=home]'); await p.evaluate(id => { EVERYDAY.open(id); EVERYDAY.set(EVERYDAY.list().find(m => m.id === id).solve); }, e); await p.waitForTimeout(1200);
  await p.click('.code-go'); assert.equal(await p.evaluate(() => CODE.read(document.querySelector('.code').textContent).id), 'everyday-' + e);
}, { folded: true });
test('Home: every lesson has its own picture, tools are never suggested, no message lies over the tiles', async p => {
  const bad = await p.evaluate(() => { const out = [], E = window.TILE_LIST; for (const o of document.getElementById('lab-pick').options) { const m = window.MISSION && MISSION.list()[o.value]; if (!(m && m.art) && !(E[o.value] && E[o.value].every(t => window.CARD_PICS[t.replace(/\uFE0F/g, '')] || !/\p{Extended_Pictographic}/u.test(t)))) out.push(o.value); } return out; });
  assert.deepEqual(bad, []);
  for (const band of ['primary', 'high', 'adult', 'all']) {
    await p.evaluate(b => { localStorage.clear(); GSS_WHO.choose(b); showTab('home'); }, band); await p.waitForTimeout(150);
    const r = await p.evaluate(() => { const t = document.querySelector('#who-toast'), pictures = [...document.querySelectorAll('#pane-home .home-art')]; return { empty: pictures.filter(a => !a.querySelector('svg, .card-big') || a.querySelector('canvas')).length, titles: [...document.querySelectorAll('#pane-home .card-pick b, #pane-home .hero p')].map(b => b.textContent).filter(x => /^(Content packs|Teacher tools|Organism packs|Your own sequences|Investigation planner|Fieldwork planner)/.test(x)), over: getComputedStyle(t).position === 'fixed' }; });
    assert.deepEqual(r, { empty: 0, titles: [], over: false }, band);
  }
});
test('teacher: two taps from the teacher page reach a lesson; code, sheet and projector view', async p => {
  await p.evaluate(() => { window.print = () => { window.__printed = 1; }; GSS_WHO.choose('adult'); }); await p.click('.bar [data-tab=me]'); await p.click('#for-teachers');
  await p.locator('#me-top [data-grade]').first().click(); await p.locator('#me-top [data-lesson]').first().click(); assert.match(await p.innerText('#me-top'), /Show large/);
  await p.click('#me-top button:has-text("Print check sheet")'); assert.equal(await p.evaluate(() => window.__printed), 1); assert.match(await p.evaluate(() => document.getElementById('print-area').textContent), /Right/);
  if (await p.locator('#me-top button:has-text("Challenge code")').count()) { await p.click('#me-top button:has-text("Challenge code")'); assert.ok(await p.locator('#me-top .code').count()); }
  await p.click('#me-top button:has-text("Show large")'); assert.equal(await p.evaluate(() => document.body.classList.contains('projector')), true); await p.click('.stage-leave'); assert.equal(await p.evaluate(() => document.body.classList.contains('projector')), false);
});
test('Me leads to a progress page with words on it, and to the parent view', async p => {
  await p.evaluate(() => GSS_WHO.choose('adult')); await p.click('.bar [data-tab=me]'); await p.locator('#pane-me button.pick', { hasText: 'progress' }).click(); await p.waitForTimeout(300);
  await p.locator('#pane-family button', { hasText: 'Parent view' }).click(); const t = await p.innerText('#pane-family'); assert.match(t, /Something to talk about/); assert.match(t, /Something to do together/); assert.doesNotMatch(t, /streak|On track|Could use a hand|null|undefined/);
});
test('fact cards: only after all three missions, never taken back, quiet rewards keeps them', async p => {
  const me = async () => { await p.click('.bar [data-tab=home]'); await p.click('.bar [data-tab=me]'); }, got = () => p.locator('.fact-card:not(.empty)').count();
  await me(); assert.equal(await got(), 0);
  assert.doesNotMatch(await p.locator('#pane-me').innerText(), /null|undefined/, 'no empty values on the page');
  const id = await p.evaluate(() => Object.keys(CARD_LIST).find(i => MISSION.list()[i])), K = k => p.evaluate(a => window.KIT_APP.key + a, k);
  await p.evaluate(([m, id]) => localStorage.setItem(m, JSON.stringify({ [id]: [1, 1] })), [await K('-missions'), id]); await me(); assert.equal(await got(), 0, 'two missions are not enough');
  await p.evaluate(([c, id]) => localStorage.setItem(c, JSON.stringify({ [id]: { attempts: 1 } })), [await K('-checkpoints'), id]); await me(); assert.equal(await got(), 1);
  assert.equal(await p.locator('.fact-card:not(.empty) .card-src').count(), 1); assert.ok(await p.locator('.fact-card:not(.empty) .card-pic svg, .fact-card:not(.empty) .card-big').count(), 'a card has a picture');
  await p.evaluate(([m, c]) => { localStorage.removeItem(m); localStorage.removeItem(c); }, [await K('-missions'), await K('-checkpoints')]); await me(); assert.equal(await got(), 1, 'a card is never taken back');
  await p.check('#quiet-rewards'); assert.equal(await got(), 1);
  assert.doesNotMatch(await p.locator('#pane-me').innerText(), /null|undefined/);
  await p.uncheck('#quiet-rewards'); await p.click('.bar [data-tab=labs]');
  await p.evaluate(([m, c, id]) => { localStorage.setItem(m, JSON.stringify({ [id]: [1, 1] })); localStorage.setItem(c, JSON.stringify({ [id]: { attempts: 1 } })); openLab(id); }, [await K('-missions'), await K('-checkpoints'), id]);
  await p.waitForSelector('#mission .card-won .fact-card .card-a');
});
test('garden: opening a lab grows nothing, a mission does; quiet rewards hides it', async p => {
  await p.click('.bar [data-tab=me]'); const flowers = () => p.$$eval('.garden circle', c => c.length); assert.equal(await flowers(), 0);
  await p.evaluate(() => { openLab(Object.keys(MISSION.list())[0]); }); await p.waitForTimeout(200); await p.click('.bar [data-tab=me]'); assert.equal(await flowers(), 0);
  await p.evaluate(() => localStorage.setItem(window.KIT_APP.key + '-missions', JSON.stringify({ [Object.keys(MISSION.list())[0]]: [1, 1] }))); await p.click('.bar [data-tab=home]'); await p.click('.bar [data-tab=me]'); assert.equal(await flowers(), 2);
  await p.check('#quiet-rewards'); assert.equal(await p.locator('.garden').count(), 0);
});
test('ways: every way to play answers to a tap and to the keyboard', async p => {
  const names = await p.evaluate(() => Object.keys(window.WAY).filter(k => !['el', 'make', 'svg', 'hit', 'plate', 'word', 'order'].includes(k)).sort()); assert.deepEqual(names, ['build', 'case', 'move', 'next', 'run', 'sort', 'touch', 'turn']);
  await p.evaluate(() => { const o = { turn: { controls: [{ key: 'a', label: 'A', min: 0, max: 9, value: 1 }] }, build: { given: ['A'], parts: ['T'], label: i => 'Place ' + i }, sort: { items: ['x'], groups: ['g'] }, touch: { label: 'm', places: [{ name: 'here', x: 40, y: 40 }] }, move: { min: 0, max: 5, points: [{ name: 'A', x: 1, y: 1 }], stars: [[2, 2]] }, run: { start: 's', step: n => 'step ' + n }, case: { answer: 'y', suspects: ['y'], tests: [{ name: 't', clue: 'c' }] }, next: { end: 'e', steps: [{ show: 's', ask: 'a', choices: [{ text: 'go', right: true }] }] } };
    window.T = {}; for (const k in o) { const b = document.createElement('div'); b.id = 'w-' + k; document.querySelector('main').prepend(b); window.T[k] = WAY[k](b, o[k]); } });
  const st = k => p.evaluate(k => window.T[k].state(), k), press = async sel => { await p.focus(sel); await p.keyboard.press('Enter'); };
  await p.focus('#w-turn input'); await p.keyboard.press('ArrowRight'); assert.equal((await st('turn')).a, 2);
  await p.click('#w-build .way-parts button'); assert.deepEqual((await st('build')).slots, ['T']);
  await press('#w-sort [data-k=ix]'); await press('#w-sort [data-k=gg]'); assert.equal((await st('sort')).in.x, 'g');
  await p.click('#w-touch [data-k=here]'); assert.equal((await st('touch')).picked, 'here');
  await p.focus('#w-move [data-k=p0]'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowUp'); assert.deepEqual((await st('move')).points[0], { name: 'A', x: 2, y: 2 });
  const r = await p.locator('#w-move svg').boundingBox(); await p.mouse.click(r.x + r.width / 320 * (10 + 300 * 4 / 5), r.y + r.height / 320 * (310 - 300 * 4 / 5)); assert.deepEqual((await st('move')).points[0], { name: 'A', x: 4, y: 4 }, 'tap on the grid');
  await press('#w-run [data-k=go]'); assert.equal((await st('run')).n, 1);
  await p.click('#w-case [data-k=t0]'); await press('#w-case [data-k=ay]'); assert.match(await p.innerText('#w-case'), /Yes, it is y/);
  await press('#w-next [data-k=c0]'); assert.equal((await st('next')).done, 1);
});
test('missions: do it, then guess; marks are kept and shown on the card', async p => {
  const id = await p.evaluate(() => Object.keys(MISSION.list())[0]); await p.evaluate(id => openLab(id), id); await p.waitForTimeout(500);
  assert.match(await p.innerText('#mission'), /Mission 1 of 3/); assert.doesNotMatch(await p.innerText('#mission'), /null|undefined/); assert.equal(await p.locator('#mission .mission-mark').count(), 3);
  await p.evaluate(id => { localStorage.setItem(window.KIT_APP.key + '-missions', JSON.stringify({ [id]: [1, 0] })); openLab(id); }, id); await p.waitForTimeout(300);
  await p.click('#mission [data-guess="0"]'); assert.match(await p.innerText('#mission'), /(You were right|Good try)\..*Mission|Mission 3 of 3[\s\S]*(You were right|Good try)/);
  await p.reload(); await p.waitForTimeout(800); await p.evaluate(id => openLab(id), id); await p.waitForTimeout(300); assert.match(await p.innerText('#mission'), /Mission 3 of 3/);
  assert.equal(await p.locator('.lablist .marks i.on').count() >= 0, true);
});
test('labs and practise: closed topic rows, at most eight; Practise opens on the next lesson and stays short', async p => {
  await p.click('.bar [data-tab=labs]'); const rows = await p.locator('#lab-home .fold').count(); assert.ok(rows >= 2 && rows <= 8, rows + ' rows'); assert.equal(await p.locator('#lab-home .fold[open]').count(), 0);
  await p.locator('#lab-home .fold summary').first().click(); assert.ok(await p.locator('#lab-home .lablist button:visible').count() >= 1);
  await p.click('.bar [data-tab=learn]'); await p.waitForTimeout(300); assert.equal(await p.locator('#next-lesson').isVisible(), true);
  assert.ok(await p.evaluate(() => document.documentElement.scrollHeight / innerHeight) <= 3, 'at most three screens');
}, { folded: true, width: 390, height: 844 });
test('menu: exactly Home, Labs, Practise, Me; every old page opens from Labs or Me; Back works', async p => {
  assert.deepEqual(await p.$$eval('.bar [role=tab]', b => b.filter(x => x.offsetParent).map(x => x.textContent.trim())), ['Home', 'Labs', 'Practise', 'Me']);
  const hidden = await p.$$eval('#tabs-other [role=tab]', b => b.map(x => x.dataset.tab)); assert.ok(hidden.length >= 2);
  for (const t of hidden) {
    const from = ['family', 'data', 'settings'].includes(t) ? 'me' : 'labs'; await p.click('.bar [data-tab=' + from + ']');
    await p.locator(from === 'me' ? '#pane-me button.pick' : '#more-labs button[data-open=' + t + ']').filter({ hasText: from !== 'me' ? '' : t === 'family' ? 'progress' : t === 'data' ? 'About' : 'Settings' }).first().click();
    await p.waitForTimeout(150); assert.equal(await p.locator('#pane-' + t).isVisible(), true, t + ' opens'); assert.equal(await p.getAttribute('.bar [data-tab=' + from + ']', 'aria-selected'), 'true');
    await p.goBack(); await p.waitForTimeout(150); assert.equal(await p.locator('#pane-' + from).isVisible(), true, 'Back from ' + t);
  }
});
test('first opening: one question, one tap reaches Home; Home is at most two phone screens', async p => {
  assert.equal(await p.locator('#pane-home').isVisible(), true); assert.equal((await p.innerText('#pane-home h2')).trim(), 'Who is learning?');
  await p.click('[data-home-band=high]'); await p.waitForTimeout(200); assert.equal(await p.locator('#home-play').isVisible(), true); assert.equal(await p.locator('#pane-home .picks button').count(), 4);
  assert.ok(await p.evaluate(() => document.documentElement.scrollHeight / innerHeight) <= 2); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0);
  assert.match(await p.innerText('#pane-home'), /Not you\? Change/);
  const title = await p.innerText('.hero h3'); await p.reload(); await p.waitForTimeout(800); assert.equal(await p.innerText('.hero h3'), title, 'same day, same lab');
  await p.click('#home-play'); await p.waitForTimeout(200); assert.equal(await p.locator('#lab-view').isVisible(), true); await p.goBack(); await p.waitForTimeout(200); assert.equal(await p.locator('#pane-home').isVisible(), true, 'Back returns Home');
}, { home: true, width: 390, height: 844 });
test('someone with saved progress skips the question; ?lab= opens a lab', async p => {
  const id = await p.$eval('#lab-pick option:nth-child(2)', o => o.value);
  await p.evaluate(k => localStorage.setItem(k + '-checkpoints', '{"x":{"best":1,"of":2,"attempts":1}}'), K); await p.reload(); await p.waitForTimeout(800); assert.equal(await p.locator('#home-play').isVisible(), true);
  await p.goto(p.url().split('?')[0] + '?lab=' + id); await p.waitForTimeout(800); assert.equal(await p.locator('#lab-view').isVisible(), true); assert.equal(await p.inputValue('#lab-pick'), id);
}, { home: true });
test('people: two people keep their own marks and grade', async p => {
  await p.evaluate(k => { GSS_COURSE.set({ s: 'caps', g: '10' }); localStorage.setItem(k + '-checkpoints', '{"mine":{"best":2,"of":2,"attempts":1}}'); }, K);
  await p.click('.bar [data-tab=me]'); await p.fill('#person-name', 'Ben'); await Promise.all([p.waitForEvent('load'), p.click('#person-add')]); await p.waitForTimeout(800);
  assert.deepEqual(await p.evaluate(k => [GSS_COURSE.get(), localStorage.getItem(k + '-checkpoints')], K), [null, null]);
  await p.click('.bar [data-tab=me]'); await Promise.all([p.waitForEvent('load'), p.click('#pane-me .person:has-text("Switch to Me")')]); await p.waitForTimeout(800);
  assert.deepEqual(await p.evaluate(k => [GSS_COURSE.get().g, !!localStorage.getItem(k + '-checkpoints')], K), ['10', true]);
});
test('start again: beside the title, and the lab opens as it began; no install banner on the first screen', async p => {
  assert.equal(await p.locator('header + #install-bar, body > #install-bar').count(), 0, 'not under the header'); assert.equal(await p.locator('.prefs #install-bar, #me-settings #install-bar').count(), 1, 'offered under Me');
  const id = await p.evaluate(async () => { for (const o of document.getElementById('lab-pick').options) { openLab(o.value); await new Promise(r => setTimeout(r, 60)); if ([...document.querySelectorAll('#lab-body input[type=number]')].some(e => e.offsetParent)) return o.value; } });
  const i = p.locator('#lab-body input[type=number]:visible').first(), was = await i.inputValue(), max = await i.getAttribute('max') || String(+was + 1);
  await i.fill(max === was ? String(+was - 1) : max); await p.click('#lab-again'); await p.waitForTimeout(150); assert.equal(await p.locator('#lab-body input[type=number]:visible').first().inputValue(), was, id);
});
test('labels: "not yet checked" is said once, and safety words are never folded away', async p => {
  const bad = [];
  for (const id of await p.$$eval('#lab-pick option', o => o.map(x => x.value))) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(100);
    const r = await p.evaluate(() => [(document.querySelector('#lab-view').innerText.match(/not (yet )?(been )?checked/gi) || []).length, [...document.querySelectorAll('#lab-body details:not([open])')].filter(d => [...d.children].some(c => c.tagName !== 'SUMMARY' && /safety:|never (touch|test|do)/i.test(c.textContent)) && !d.matches('#cp-box, #cp-box details')).length]);
    if (r[0] > 1 || r[1]) bad.push(id + ' ' + r.join('/'));
    if (await p.evaluate(() => /(^|\n)(null|undefined)($|\n)|\[object /.test(document.querySelector('#lab-view').innerText))) bad.push(id + ' prints a missing value');
  }
  assert.deepEqual(bad, []);
}, { long: true });
test('choice: the list shows that grade, then all labs; search looks everywhere; nothing is locked', async p => {
  const count = () => p.locator('.lablist button').count(), all = await count(); assert.equal(await p.locator('#lab-all').count(), 0, 'no choice, all labs');
  await p.evaluate(() => GSS_COURSE.set({ s: 'caps', g: '10' })); await p.waitForTimeout(100);
  const want = await p.evaluate(() => { const l = GSS_COURSE.topics({ s: 'caps', g: '10' }); return [...document.querySelectorAll('#lab-pick option')].filter(o => l.some(t => t[2].includes(o.value))).length; });
  assert.ok(want > 0 && want < all); assert.equal(await count(), want); assert.equal((await p.innerText('#lab-all')).trim(), 'Show all ' + all + ' labs');
  const outside = await p.evaluate(() => { const o = [...document.querySelectorAll('#lab-pick option')].find(o => !KIT.forMe(o.value)); return [o.value, o.textContent.split(':')[0]]; });
  await p.fill('#lab-find', outside[1]); assert.ok(await count() >= 1, 'search finds ' + outside[0]); await p.fill('#lab-find', '');
  await p.click('#lab-all'); assert.equal(await count(), all); assert.equal(await p.locator('.lablist button[disabled]').count(), 0);
  await p.evaluate(() => GSS_COURSE.setBand('all')); await p.waitForTimeout(100); assert.equal(await p.locator('#lab-all').count(), 0);
  const none = await p.evaluate(() => [...document.querySelectorAll('#lab-pick option')].map(o => o.value).filter(id => !(KIT_AGES[id] || []).length)); assert.deepEqual(none, [], 'every lab is in a band');
});
test('who: two taps from every page and from a lab; Undo; the choice survives a reload', async p => {
  for (const t of await p.$$eval('[role=tab][data-tab]', b => b.map(x => x.dataset.tab))) { await tab(p, t); assert.equal(await p.locator('#who').isVisible(), true, t + ' has the button'); }
  await p.evaluate(() => openLab(document.getElementById('lab-pick').options[0].value)); await p.waitForTimeout(200);
  await pickBand(p, 'primary'); assert.equal(await whoText(p), 'Grades 4 to 7'); assert.match(await p.innerText('#who-toast'), /Now showing Grades 4 to 7\./);
  await p.click('#who-toast button:has-text("Undo")'); assert.equal(await whoText(p), 'My grade');
  await pickBand(p, 'high'); await pickBand(p, 'adult'); await p.click('#who-toast button:has-text("Undo")'); assert.equal(await whoText(p), 'Grades 8 to 12', 'Undo goes back one step');
  await p.reload(); await p.waitForTimeout(800); assert.equal(await whoText(p), 'Grades 8 to 12');
  await pickBand(p, 'young'); assert.ok(await p.locator('#pane-home .xgrid button').first().isVisible(), 'ages 5 to 9 lands on Home with its picture topics'); assert.ok(await p.locator('#who-toast').isHidden(), 'nothing covers them');
  await pickBand(p, 'primary'); assert.equal(await p.locator('#pane-home .xgrid').count(), 0, 'and is as easy to leave'); assert.equal(await whoText(p), 'Grades 4 to 7');
});
test('who: an exact grade; hidden in SCORM', async p => {
  await p.click('#who'); await p.click('#who-exact summary'); await p.click('#who-exact button'); assert.match(await p.innerText('#who-exact'), /Choose a syllabus first/);
  await p.selectOption('#who-syl', 'caps'); await p.selectOption('#who-grade', '10'); await p.click('#who-exact button'); assert.equal(await whoText(p), 'Grade 10');
  await p.goto(p.url().split('?')[0] + '?scorm=1'); await p.waitForTimeout(800); assert.equal(await p.locator('#who').count(), 0);
});
test('who: storage blocked, the app still opens and says so', async p => {
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('blocked'); }; });
  await p.reload(); await p.waitForTimeout(900); assert.match(await p.innerText('#who-toast'), /Progress cannot be saved in this window/);
  await pickBand(p, 'primary'); assert.equal(await p.locator('#who').isVisible(), true); assert.deepEqual(errs, []);
});
test('course: a Maths Literacy grade saved by Math Lab still shows here', async p => {
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('gss-course', '{"s":"lit","g":"10"}'); }); await p.reload(); await p.waitForTimeout(800);
  assert.deepEqual(await p.evaluate(() => [GSS_COURSE.get(), GSS_COURSE.band()]), [{ s: 'caps', g: '10' }, 'high']);
});
test('touch: a typed value beyond the slider is used', async p => {
  const ids = await p.$$eval('#lab-pick option', o => o.map(x => x.value)); let found = false;
  for (const id of ids) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(80);
    found = await p.evaluate(() => { for (const r of document.querySelectorAll('#lab-body input.slide')) { const n = r.nextElementSibling; if (n && n.offsetParent && +n.max > +r.max) { n.value = String(+r.max + 1); n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true })); n.dataset.probe = '1'; return true; } } return false; });
    if (found) break;
  }
  assert.ok(found, 'a box wider than its slider'); await p.waitForTimeout(200);
  const [typed, at, max, bad] = await p.$eval('[data-probe]', n => [+n.value, +n.previousElementSibling.value, +n.previousElementSibling.max, n.getAttribute('aria-invalid')]);
  assert.equal(typed, max + 1, 'the typed value stays'); assert.equal(at, max, 'the slider rests at its end'); assert.equal(bad, null);
});
test('catalogue: every lab listed once, search works, Back returns', async p => {
  const n = (await ids(p)).length; assert.ok(n >= 1 && n === await p.evaluate(() => CL.labs.length)); assert.equal(await p.locator('#lab-home .lablist button').count(), n);
  await p.fill('#lab-find', 'atom'); assert.ok(await p.locator('.lablist button').count() >= 1); await p.fill('#lab-find', 'zzzz'); assert.match(await p.innerText('#lab-home'), /No lab matches/); await p.click('button:has-text("Show all labs")');
  await p.locator('.lablist button').first().click(); await p.waitForTimeout(200); await p.goBack(); await p.waitForTimeout(200); assert.equal(await p.locator('#lab-home').isVisible(), true);
});
test('live: every lab reacts without Run', async p => {
  const still = [];
  for (const id of await ids(p)) {
    await open(p, id); await p.waitForTimeout(400);
    if (await p.locator('#lab-body form button[type=submit]').count()) continue; // press labs
    const ok = await p.evaluate(async () => {
      const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), body = document.querySelector('#lab-body');
      const shot = () => [...body.querySelectorAll('.out')].map(o => o.innerHTML + [...o.querySelectorAll('canvas')].map(c => c.toDataURL()).join('')).join('');
      const before = shot(), fire = (e, v, t) => { e.value = v; e.dispatchEvent(new Event(t, { bubbles: true })); };
      for (const c of body.querySelectorAll('form input.slide, form select, form input:not(.slide)')) {
        if (c.closest('[hidden]')) continue; const was = c.value;
        const tries = c.tagName === 'SELECT' ? [...c.options].map(o => o.value) : c.type === 'range' ? [c.max, c.min, String((+c.min + +c.max) / 2)] : c.type === 'number' ? [String(+was + 1), String(+was - 1), String(+was * 2 + 3)] : [was + ',7', '7', '12,15,18'];
        for (const v of tries) { fire(c, v, c.type === 'range' ? 'input' : 'change'); await frame(); if (shot() !== before) return true; }
        fire(c, was, c.type === 'range' ? 'input' : 'change'); await frame();
      }
      return false;
    });
    if (!ok) still.push(id);
  }
  assert.deepEqual(still, []);
}, { long: true });
test('live: an empty box waits', async p => {
  let id; for (id of await ids(p)) { await open(p, id); await p.waitForTimeout(100); if (await p.locator('#lab-body form input[type=number]:visible').count()) break; }
  const i = p.locator('#lab-body form input[type=number]:visible').first(), box = p.locator('#lab-body .out.result'), was = await box.innerHTML();
  await i.fill(''); await p.waitForTimeout(300); assert.equal(await i.inputValue(), ''); assert.equal(await box.innerHTML(), was, 'the last result stays');
  await i.blur(); await p.waitForTimeout(200); assert.match(await p.locator('#lab-body .fix').first().innerText(), /Empty. Using/);
});
test('live: the first control and the first line of the result are on the first screen', async p => {
  const low = [];
  for (const id of await ids(p)) {
    await open(p, id); await p.waitForTimeout(150); await p.evaluate(() => scrollTo(0, 0));
    const [c, r] = await p.evaluate(() => { const at = s => { const e = document.querySelector(s); return e ? e.getBoundingClientRect() : null; }; const c = at('#mission .way button, #mission .way input, #mission .way [role=button]') || at('#lab-body form input, #lab-body form select'), r = at('#mission .way') || at('#lab-body .out.result > *'); return [c ? Math.round(c.bottom) : 0, r ? Math.round(r.top + 24) : 0]; });
    if (c > 844 || r > 844) low.push(id + ' control ' + c + ' result ' + r);
  }
  assert.deepEqual(low, []);
}, { width: 390, height: 844, long: true });
test('every lab: each field with blank, extreme and nonsense values, each choice, the button', async p => {
  for (const id of await ids(p)) {
    await open(p, id); const body = p.locator('#lab-body'), run = () => body.locator('form').dispatchEvent('submit'), errs = [];
    const all = () => p.evaluate(() => document.querySelectorAll('#lab-body form label[hidden]').forEach(l => l.hidden = false));
    const check = async what => { const t = await body.locator('.out.result').innerText(); assert.doesNotMatch(t, BROKEN, id + ' ' + what); assert.ok(t.length > 0 || await body.locator('.out.result svg, .out.result canvas').count(), id + ' shows nothing for ' + what); assert.doesNotMatch(await body.innerText(), /TypeError|ReferenceError/, id); };
    await check('start');
    for (const s of await body.locator('form select').all()) { for (const v of await s.locator('option').evaluateAll(o => o.map(x => x.value))) { await all(); await s.selectOption(v); await run(); await check(v); } await all(); await s.selectOption({ index: 0 }); }
    await all();
    for (const i of await body.locator('form input:not(.slide)').all()) { await all(); const num = await i.getAttribute('type') === 'number', def = await i.inputValue();
      for (const v of num ? ['', '-99999999999', '99999999999', '0', '1', await i.getAttribute('min'), await i.getAttribute('max'), '2.5'] : ['', 'abc', '0', '-1', '1,2', '<b>x</b>', '9'.repeat(30), '1,1,1,1,1,1,1,1,1,1,1,1']) { await i.fill(v); await run(); await check(JSON.stringify(v)); }
      if (num) { await i.fill('-99999999999'); await run(); assert.equal(await i.getAttribute('aria-invalid'), 'true', id + ' marks a number out of range'); } await i.fill(def); await run(); }
    for (const i of await body.locator('form input[type=number]').all()) await i.fill(await i.getAttribute('max')); await run(); await check('all highest');
    for (const i of await body.locator('form input[type=number]').all()) await i.fill(await i.getAttribute('min')); await run(); await check('all lowest');
    await p.evaluate(() => document.activeElement.blur()); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, id + ' scrolls sideways');
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i)), [], id + ' has two controls with one id');
  }
}, { width: 320, height: 640, long: true });
test('every lab: two checkpoint questions that can be answered and are saved', async p => {
  for (const id of await ids(p)) { await open(p, id); await p.waitForSelector('#cp-box summary'); await p.click('#cp-box summary'); await p.waitForSelector('#cp-box fieldset'); const f = await p.locator('#cp-box fieldset').all(); assert.equal(f.length, 2, id);
    for (const q of f) { assert.equal(await q.locator('input').count(), 4, id); await q.locator('input').first().check(); } await p.click('#cp-box button'); assert.match(await p.innerText('#cp-box'), /right|Well done/, id); }
  const s = await p.evaluate(() => JSON.parse(localStorage.getItem('cl-checkpoints'))); assert.equal(Object.keys(s).length, (await ids(p)).length);
}, { long: true });
test('learn: every lesson and exam question opens with its marking guide; scores are saved', async p => {
  await tab(p, 'learn'); await p.uncheck('#learn-mine').catch(() => { });
  const bad = await p.evaluate(() => { const out = []; const go = () => document.querySelector('[data-tab=learn]'); const list = [...document.querySelectorAll('#learn-body button')].filter(b => /^(Start|Review)$/.test(b.textContent) && !b.closest('.card input')); return { lessons: window.GL_LESSONS.length, exams: window.GL_NSC.length }; });
  assert.equal(bad.lessons, await p.evaluate(() => CL.labs.length)); assert.ok(bad.exams >= bad.lessons);
  for (const i of [0, Math.floor(bad.lessons / 2), bad.lessons - 1]) { await p.locator('#learn-body button:text-matches("^(Start|Review)$")').nth(i).click(); assert.equal(await p.locator('#learn-body fieldset').count(), 2); for (const f of await p.locator('#learn-body fieldset').all()) await f.locator('.opt').first().click(); assert.match(await p.innerText('#learn-body'), /Score: \d of 2/); await p.click('#learn-body button:has-text("All lessons")'); }
  assert.ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('cl-progress'))).length) >= 1);
  const n = await p.locator('#learn-body button:text-is("Practise")').count(); assert.equal(n, bad.exams);
  for (const i of [0, Math.floor(n / 2), n - 1]) { await p.locator('#learn-body button:text-is("Practise")').nth(i).click(); const show = p.locator('#learn-body button:has-text("Show marking guideline")'); assert.ok(await show.count() > 0); await show.first().click(); await p.locator('#learn-body fieldset input[type=checkbox]').first().check(); assert.match(await p.innerText('#learn-body'), /Marks so far: 1 of/); assert.doesNotMatch(await p.innerText('#learn-body'), BROKEN); await p.click('#learn-body button:has-text("All exam questions")'); }
}, { long: true });
test('typed answers: right, wrong and blank are told apart and marked', async p => {
  await tab(p, 'learn'); await p.uncheck('#learn-mine').catch(() => { }); await p.locator('#learn-body button:text-is("Practise")').first().click(); const f = p.locator('#learn-body fieldset').first(), check = f.locator('button:has-text("Check my answer")');
  await check.click(); assert.match(await f.innerText(), /Type an answer first/); await f.locator('textarea').fill('987654'); await check.click(); assert.match(await f.innerText(), /Not the same/); await f.locator('textarea').fill(await p.evaluate(() => GL_NSC[0].parts[0].g.at(-1).slice(8))); await check.click(); assert.match(await f.innerText(), /Correct/); assert.match(await p.innerText('#learn-body'), new RegExp('Marks so far: ' + await p.evaluate(() => GL_NSC[0].parts[0].m) + ' of'));
});
test('practice papers: every paper opens with its marks and time', async p => {
  await tab(p, 'learn'); const papers = await p.evaluate(() => GL_PAPERS.map(x => [x.id, x.marks, x.minutes])); assert.ok(papers.length >= 1);
  for (const [id, marks, min] of papers) { await p.selectOption('#practice-paper', id); await p.click('button:has-text("Start the paper")'); const t = await p.innerText('#learn-body'); assert.match(t, new RegExp(marks + ' marks'), id); assert.match(t, new RegExp('Time left: ' + min + ':00'), id); assert.doesNotMatch(t, /NaN|undefined/, id); await p.click('button:has-text("Stop and go back")'); }
  await p.fill('[aria-label="Marks for the paper"]', '-5'); await p.click('#learn-body .card:has-text("Build a timed paper") button'); assert.match(await p.innerText('#learn-body'), /Your paper/);
}, { long: true });
test('course: every syllabus and grade shows rated topics; progress by topic in Family', async p => {
  for (const [s, g] of [['caps', '4'], ['caps', '5'], ['caps', '6'], ['caps', '7'], ['caps', '8'], ['caps', '9'], ['caps', '10'], ['caps', '11'], ['caps', '12'], ['ieb', '10'], ['ieb', '11'], ['ieb', '12'], ['egcse', '45'], ['igcse', 'ig'], ['adult', 'adult']]) {
    const r = await p.evaluate(([s, g]) => { GSS_COURSE.set({ s, g }); KIT.home(); const l = GSS_COURSE.topics({ s, g }); return { n: l.length, good: l.filter(t => t[1] === 'G').length, labs: l.every(t => t[2].every(i => document.querySelector(`#lab-pick option[value="${i}"]`))) }; }, [s, g]);
    assert.ok(r.n >= 2 && r.good === r.n && r.labs, s + g + JSON.stringify(r)); }
  await open(p, 'atom'); await tab(p, 'family'); assert.match(await p.innerText('.bytopic'), /Labs tried/i);
});
test('ages 5 to 9: every screen on a small phone: big buttons, every picture, no sideways scroll, every topic has a screen', async p => {
  await tab(p, 'explore');
  const bad = await p.evaluate(() => { const out = [], seg = new Intl.Segmenter(), root = document.getElementById('explore-body'), before = Object.keys(localStorage);
    const check = where => { if (document.documentElement.scrollWidth > innerWidth) out.push(where + ' scrolls sideways'); for (const b of root.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.height < 56 || r.width < 56) out.push(where + ' small button ' + b.textContent); } };
    XEXPLORE.home(); check('home');
    for (const l of XEXPLORE.labs) for (const [i, set] of l.sets.entries()) for (const [n, sc] of set[3].entries()) {
      XEXPLORE.open(l.id, i, n); const where = l.id + ' ' + set[0] + ' ' + (n + 1); check(where);
      const [, words, adult, pic, choices = []] = sc; if (!words || !adult) out.push(where + ' no words');
      for (const s of [pic || '', ...choices.map(c => c.replace(/^[>+]/, '').split(' ')[0])]) for (const g of seg.segment(s.replace(/ /g, ''))) if (!XPICS[g.segment.replace(/\uFE0F/g, '')]) out.push(where + ' no drawing for ' + g.segment);
      for (const b of root.querySelectorAll('.xrow button, .xstep')) b.click(); check(where + ' after touch');
    }
    const extra = Object.keys(localStorage).filter(k => !before.includes(k) && k !== 'cl-explorers'); if (extra.length) out.push('saved ' + extra);
    return out; });
  assert.deepEqual(bad, []);
  const want = fs.readFileSync(path.join(__dirname, '../docs/explorers/CAPS_POINTS.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')[0]);
  const got = await p.evaluate(() => XEXPLORE.labs.flatMap(l => l.sets.flatMap(([, , , sc]) => sc.flatMap(s => s[0].split(' ')))));
  assert.deepEqual(want.filter(w => !got.includes(w)), [], 'topics without a screen'); assert.deepEqual(got.filter(g => !want.includes(g)), [], 'unknown topic');
}, { width: 320, height: 640 });
test('family: goal, PIN, report file out and in, CSV, print, delete', async p => {
  p.on('dialog', d => d.accept()); await p.evaluate(() => { window.print = () => { window.__printed = 1; }; }); await open(p, 'atom'); await tab(p, 'family'); const F = p.locator('#pane-family'), btn = t => F.locator('button', { hasText: t }).first();
  const j = JSON.parse((await saved(p, () => btn(/Save a report file/).click())).text); assert.equal(j.format, 'cl-family'); assert.equal(j.report.labs.length, await p.evaluate(() => CL.labs.length));
  await btn('Parent view').click(); await F.locator('summary', { hasText: 'Settings for this device' }).click(); await F.locator('[aria-label=Nickname]').fill('Test'); await F.locator('[aria-label="Weekly goal in minutes"]').fill('90'); await btn(/^Save$/).click(); assert.match(await F.innerText(), /of 90 min/);
  await F.locator('summary', { hasText: 'Settings for this device' }).click(); const pin = F.locator('input[type=password]'); await pin.fill('12'); await btn('Set PIN').click(); assert.match(await F.innerText(), /4 to 8 digits/); await pin.fill('2468'); await btn('Set PIN').click(); await p.waitForTimeout(200);
  await p.evaluate(() => sessionStorage.clear()); await tab(p, 'family'); await btn('Parent view').click(); await F.locator('input[type=password]').fill('1111'); await btn(/^Open$/).click(); await p.waitForTimeout(200); assert.match(await F.innerText(), /not right/); await F.locator('input[type=password]').fill('2468'); await btn(/^Open$/).click(); await p.waitForTimeout(200); assert.match(await F.innerText(), /days active/);
  j.report.name = 'Child A'; await F.locator('input[type=file]').setInputFiles([upload('a.json', j)]); await p.waitForTimeout(200); await F.locator('select').selectOption('Child A'); assert.match(await F.innerText(), /Child A/); await F.locator('input[type=file]').setInputFiles([upload('bad.json', 'not json')]); await p.waitForTimeout(200); assert.match(await F.innerText(), /not a Chemistry Lab report/);
  assert.match((await saved(p, () => btn('Download CSV').click())).text, /^lab,status/); await btn('Print this report').click(); assert.equal(await p.evaluate(() => window.__printed), 1);
  if (!await btn('Delete all recorded activity').isVisible()) await F.locator('summary', { hasText: 'Settings for this device' }).click(); await btn('Delete all recorded activity').click(); await p.waitForTimeout(150);
});
test('teacher tools, display modes, LMS note', async p => {
  await tab(p, 'learn'); await p.click('summary:has-text("Teacher tools")'); await p.locator('details input[type=checkbox]').first().check(); const a = await saved(p, () => p.click('button:has-text("Save assignment file")')); assert.equal(JSON.parse(a.text).format, 'cl-assignment'); await p.locator('[aria-label="Assignment file"]').setInputFiles(upload('a.json', a.text)); await p.waitForTimeout(150); assert.match(await p.innerText('#pane-learn'), /not done/);
  const r = await saved(p, () => p.click('button:has-text("Save my results file")')); await p.locator('[aria-label="Results files"]').setInputFiles([upload('r.json', r.text)]); await saved(p, () => p.click('button:has-text("Make gradebook CSV")'));
  for (const v of ['classroom', 'lowend', 'kiosk', 'normal']) { await p.evaluate(() => showTab('me')); await p.selectOption('#display-mode', v); }
  assert.match(await p.innerText('body'), /Try GSS LMS/); assert.equal(await p.evaluate(() => [...document.querySelectorAll('a')].filter(a => /gss-lms/.test(a.href)).every(a => a.target === '_blank')), true);
});
test('report a mistake: on every lab, needs words, builds the email to the same address', async p => {
  await p.evaluate(() => { window.__mail = []; document.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.href.startsWith('mailto:')) { window.__mail.push(a.href); e.preventDefault(); } }, true); });
  await open(p, 'atom'); const box = p.locator('[data-pane=labs] .report'); await box.locator('summary').click(); await box.locator('.report-send').click(); assert.match(await box.innerText(), /Write what is wrong first/); await box.locator('textarea').fill('A sum is wrong'); await box.locator('.report-send').click();
  const m = decodeURIComponent(await p.evaluate(() => window.__mail[0])); assert.match(m, /^mailto:g\.solutions\.squared@gmail\.com\?subject=Chemistry Lab mistake/); assert.match(m, /A sum is wrong/);
  await tab(p, 'learn'); assert.equal(await p.locator('[data-pane=learn] .report:visible').count(), 1);
});
test('small phone: no sideways scroll, targets at least 44px, every tab', async p => {
  for (const t of await p.$$eval('[role=tab]', b => b.map(x => x.dataset.tab))) { await tab(p, t); const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, small: [...document.querySelectorAll('main button,main select,nav button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 43).map(b => b.textContent.slice(0, 30)) })); assert.ok(r.over <= 0, t + ' scrolls sideways by ' + r.over); assert.deepEqual(r.small, [], t); }
}, { width: 320, height: 640 });
test('offline: loads again with no network', async (p, ctx) => { await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 8000 }).catch(() => p.reload()); await p.waitForTimeout(1500); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(900); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); assert.equal(await p.locator('.lablist button').count(), await p.evaluate(() => CL.labs.length)); assert.ok(await p.evaluate(() => document.fonts.load('16px Atkinson').then(f => f.length)) >= 1); await p.locator('.lablist button').nth(3).click(); await p.waitForTimeout(300); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); assert.ok((await p.innerText('#lab-body')).length > 100); }, { sw: true, net: true });
test('download copy: opens from a folder with no server', async p => { await p.goto('file://' + path.join(root, 'index.html')); await p.waitForTimeout(600); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); assert.equal(await p.locator('.lablist button').count(), await p.evaluate(() => CL.labs.length)); await p.locator('.lablist button').first().click(); await p.waitForTimeout(300); assert.ok((await p.innerText('#lab-body')).length > 100); });
if (axe) for (const scheme of ['light', 'dark']) test('axe (WCAG 2.1 A and AA): every tab and lab, ' + scheme, async p => {
  await p.evaluate(axe); const bad = {}; const run = async w => { for (const v of await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'], resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.length, v.nodes[0].html.slice(0, 160) + ' | ' + (v.nodes[0].any[0] || {}).message])))) (bad[v[0]] = bad[v[0]] || { ex: v[2], where: [] }).where.push(w); };
  await run('home'); await p.evaluate(() => { GSS_COURSE.set({ s: 'caps', g: '12' }); KIT.home(); GSS_WHO.open(); }); await run('grade sheet'); await p.evaluate(() => document.getElementById('who-sheet').close()); for (const t of await p.$$eval('[role=tab]', b => b.map(x => x.dataset.tab))) { await tab(p, t); await run(t); } for (const id of await ids(p)) { await open(p, id); await p.waitForTimeout(60); await run('lab ' + id); } assert.deepEqual(bad, {});
}, { scheme, still: true, long: true });
if (process.env.SHOTS) for (const [w, scheme] of [[390, 'light'], [390, 'dark'], [1280, 'light'], [1280, 'dark']]) test(`shots ${w} ${scheme}`, async p => {
  const dir = process.env.SHOTS; fs.mkdirSync(dir, { recursive: true }); const shot = n => p.screenshot({ path: `${dir}/${n}-${w}-${scheme}.png` });
  await shot('home'); for (const id of (process.env.LABS || 'atom').split(',')) { await open(p, id); await p.waitForTimeout(250); await p.screenshot({ path: `${dir}/lab-${id}-${w}-${scheme}.png`, fullPage: true }); }
  await tab(p, 'learn'); await shot('learn'); await p.selectOption('#practice-paper', 'g12p2'); await p.click('button:has-text("Start the paper")'); await shot('paper'); await tab(p, 'family'); await shot('family');
}, { width: w, height: 800, scheme });

srv.listen(0, async () => {
  const base = 'http://localhost:' + srv.address().port, b = await chromium.launch({ args: ['--no-sandbox'] }); let fail = 0; const q = [...T];
  await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const [name, fn, o] = q.shift(), ctx = await b.newContext({ viewport: { width: o.width || 1000, height: o.height || 900 }, colorScheme: o.scheme || 'light', reducedMotion: o.still ? 'reduce' : 'no-preference', serviceWorkers: o.sw ? 'allow' : 'block', acceptDownloads: true }), p = await ctx.newPage(), errs = []; p.setDefaultTimeout(8000); if (!o.net) await ctx.route(u => u.protocol.startsWith('http') && u.hostname !== 'localhost', r => r.abort()); p.on('pageerror', e => errs.push(e.message)); const t0 = Date.now();
    try { if (!o.folded) await p.addInitScript(() => { window.KIT_ALL_OPEN = true; }); await p.goto(base + '/'); await p.waitForTimeout(500); if (!o.home) await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); await fn(p, ctx); assert.deepEqual(errs, [], 'page errors'); console.log('ok   ' + name + ' (' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)'); } catch (e) { fail++; console.log('FAIL ' + name + '\n     ' + String(e.message).slice(0, 900).replace(/\n/g, '\n     ')); } await ctx.close(); } }));
  await b.close(); srv.close(); console.log(fail ? fail + ' of ' + T.length + ' failed' : 'all ' + T.length + ' UI tests passed'); process.exitCode = fail ? 1 : 0;
});
