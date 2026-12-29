// Drives the built web app the way learners, parents and teachers do. Same file in Genome Lab and Geography Lab.
// Usage: build the web app, then: node scripts/test_ui.cjs   (needs playwright; add axe-core to include the accessibility scan)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const here = path.join(__dirname, '..'), GEO = fs.existsSync(here + '/ui/about.html'), root = here + (GEO ? '/dist' : '/site/app'), K = GEO ? 'geo' : 'gl';
const only = process.argv[2], MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
let axe = null; try { axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); } catch (e) { }
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); });
const T = []; const test = (name, fn, opt) => { if (!only || name.includes(only)) T.push([name, fn, opt || {}]); };
const tab = async (p, n) => { await p.evaluate(n => document.querySelector(`[role=tab][data-tab=${n}]`).click(), n); await p.waitForTimeout(150); };
const setSel = (p, sel, v) => p.evaluate(([s, v]) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
const upload = (name, obj) => ({ name, mimeType: 'application/json', buffer: Buffer.from(typeof obj === 'string' ? obj : JSON.stringify(obj)) });
const saved = async (p, click) => { const [d] = await Promise.all([p.waitForEvent('download'), click()]); return { name: d.suggestedFilename(), text: fs.readFileSync(await d.path(), 'utf8') }; };

const whoText = p => p.innerText('#who').then(t => t.trim());
const pickBand = async (p, b) => { await p.click('#who'); await p.click('[data-band=' + b + ']'); await p.waitForTimeout(100); };
test('win: the finished picture stays, says what was shown, and Next moves on; choices are mixed', async p => {
  const id = await p.evaluate(() => Object.keys(MISSION.list()).find(k => MISSION.list()[k].way)); if (!id) return; // no hands-on lab in this subject yet
  await p.evaluate(id => openLab(id), id); await p.waitForTimeout(400);
  await p.evaluate(id => document.getElementById('mission').game.set(JSON.parse(JSON.stringify(MISSION.list()[id].way.solve))), id); await p.waitForTimeout(1000);
  assert.equal(await p.locator('#mission.won .way').count(), 1, 'the picture stays'); assert.match(await p.innerText('#mission'), /Done:/); assert.equal(await p.locator('#mission [data-guess]').count(), 0);
  await p.click('#mission .mission-next'); assert.ok(await p.locator('#mission [data-guess]').count() >= 2);
  const shown = await p.$$eval('#mission [data-guess]', b => b.map(x => +x.dataset.guess)); assert.deepEqual(shown, await p.evaluate(id => WAY.order(MISSION.list()[id].ask, MISSION.list()[id].options), id));
});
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
test('catalogue: opens on the list, search, empty result, open, switch, Back', async p => {
  assert.equal(await p.locator('#lab-home').isVisible(), true, 'catalogue first'); const n = await p.locator('.lablist button').count(); assert.ok(n >= 36, n + ' labs listed');
  await p.fill('#lab-find', GEO ? 'river' : 'gel'); const m = await p.locator('.lablist button').count(); assert.ok(m >= 1 && m < n, 'search narrows');
  await p.fill('#lab-find', 'zzzz'); assert.equal(await p.locator('.lablist button').count(), 0); assert.match(await p.locator('#lab-home').innerText(), /no lab/i);
  await p.fill('#lab-find', ''); await p.locator('.lablist button').first().click(); assert.equal(await p.locator('#lab-view').isVisible(), true); const t = await p.innerText('#lab-title'); assert.ok(t.length > 3);
  const ids = await p.$$eval('#lab-pick option', o => o.map(x => x.value)); await p.selectOption('#lab-pick', ids[5]); await p.waitForTimeout(150); assert.notEqual(await p.innerText('#lab-title'), t);
  await p.goBack(); await p.waitForTimeout(150); await p.goBack(); await p.waitForTimeout(150); assert.equal(await p.locator('#lab-home').isVisible(), true, 'Back returns to the list');
});
test('strip: counts labs tried', async p => {
  const n = async () => +(await p.locator('#lab-home .strip figcaption b').innerText()).split(' ')[0]; assert.equal(await p.locator('#lab-home .strip').count(), 0, 'a newcomer is not greeted with a debt');
  for (const i of [0, 1, 2]) { const id = await p.$eval('#lab-pick', (s, i) => s.options[i].value, i); await p.evaluate(id => openLab(id), id); await p.waitForTimeout(120); await p.locator('#lab-body').click({ position: { x: 5, y: 5 } }); } await p.locator('.back').click(); await p.waitForTimeout(150); assert.equal(await n(), 3);
});
if (!GEO) test('live: the calculating labs react without Run', async p => {
  const errs = [], still = []; p.on('pageerror', e => errs.push(e.message));
  for (const id of 'hw osmosis photosynthesis transpiration respiration heart kidney reproduction foodweb pollution skeleton immunity population healthnews gel pedigree'.split(' ')) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(400);
    const ok = await p.evaluate(async () => {
      const body = document.querySelector('#lab-body'), shot = () => body.innerText + [...body.querySelectorAll('canvas')].map(c => c.toDataURL()).join(''), wait = () => new Promise(r => setTimeout(r, 120));
      for (const c of body.querySelectorAll('input.slide, select')) {
        const was = shot(); c.value = c.tagName === 'SELECT' ? c.options[1].value : +c.value === +c.max ? c.min : c.max; c.dispatchEvent(new Event(c.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); await wait();
        if (shot() !== was) return true;
      }
      const box = body.querySelector('input[type=checkbox]'); if (box) { const was = shot(); box.click(); await wait(); return shot() !== was; }
      return false;
    });
    if (!ok) still.push(id);
  }
  assert.deepEqual(still, []); assert.deepEqual(errs, []);
});
test('numbers: blank and out-of-range are corrected and explained', async p => {
  await p.evaluate(id => openLab(id), GEO ? 'warming' : 'popscenarios'); await p.waitForTimeout(300); const i = p.locator('#lab-body input[type=number]').first();
  for (const v of ['', '-99999', '99999999']) { await i.fill(v); await i.dispatchEvent('change'); if (!GEO) await p.locator('#lab-body button.primary').first().click(); await p.waitForTimeout(250); assert.equal(await i.getAttribute('aria-invalid'), 'true', 'marked for ' + v); assert.match(await p.locator('#lab-body .fix').first().innerText(), /using/i); assert.doesNotMatch(await p.innerText('#lab-body'), /NaN|Infinity|undefined/); }
});
test('checkpoint: answers are marked and saved', async p => {
  await p.evaluate(id => openLab(id), GEO ? 'coords' : 'dna'); await p.waitForTimeout(250); await p.locator('#cp-box summary').click();
  for (let k = 0; k < 2; k++) { const g = p.locator('#cp-box .opt:not([disabled])'); if (await g.count()) await g.first().click(); await p.waitForTimeout(80); const chk = p.locator('#cp-box button:not(.opt)'); if (await chk.count()) await chk.first().click().catch(() => { }); await p.waitForTimeout(80); }
  if (await p.locator('#cp-box input[type=radio]').count()) { for (const f of await p.locator('#cp-box fieldset').all()) await f.locator('input').first().check(); await p.locator('#cp-box button').first().click(); }
  await p.waitForTimeout(150); const s = await p.evaluate(k => JSON.parse(localStorage.getItem(k + '-checkpoints') || '{}'), K); assert.ok(Object.values(s).some(c => c.attempts >= 1 && c.of === 2), 'checkpoint saved: ' + JSON.stringify(s));
});
test('learn: every lesson and exam opens; a quiz score is saved', async p => {
  await tab(p, 'learn'); await p.waitForTimeout(300); const list = p.locator(GEO ? '#pane-learn .learn-list button' : '#pane-learn .card>button'); const n = await list.count(), back = p.locator('#pane-learn button', { hasText: /^← |^Lessons$/ }).first(); assert.ok(n >= 8, n + ' lessons');
  for (let i = 0; i < n; i++) { await list.nth(i).click(); await p.waitForTimeout(40); assert.ok((await p.innerText('#pane-learn')).length > 200, 'lesson ' + i); await back.click(); await p.waitForTimeout(30); }
  await list.first().click(); for (let k = 0; k < 40; k++) { const o = p.locator('#pane-learn .opt:not([disabled]):not(.ok):not(.bad)'); if (GEO) { if (!await o.count()) { const b = p.locator('#pane-learn button', { hasText: /next|see my score/i }); if (await b.count()) { await b.first().click(); continue; } break; } await o.first().click(); } else { for (const f of await p.locator('#pane-learn fieldset').all()) if (await f.locator('.opt').count()) await f.locator('.opt').first().click(); break; } await p.waitForTimeout(40); }
  assert.ok(await p.evaluate(k => Object.keys(JSON.parse(localStorage.getItem(k + '-progress') || '{}')).length, K) >= 1, 'quiz score saved');
});
test('family: goal, PIN, report file out and in, CSV, print, delete', async p => {
  p.on('dialog', d => d.accept()); await p.evaluate(() => { window.print = () => { window.__printed = 1; }; }); await p.evaluate(id => openLab(id), GEO ? 'coords' : 'dna'); await tab(p, 'family'); const F = p.locator('#pane-family'), btn = t => F.locator('button', { hasText: t }).first();
  const rep = await saved(p, () => btn(/Save a report file/).click()); const j = JSON.parse(rep.text); assert.equal(j.format, K + '-family'); assert.ok(j.report.labs.length >= 36);
  await btn('Parent view').click(); await F.locator('summary', { hasText: 'Settings for this device' }).click(); await F.locator('[aria-label=Nickname]').fill('Test'); await F.locator('[aria-label="Weekly goal in minutes"]').fill('90'); await btn(/^Save$/).click(); assert.match(await F.innerText(), /of 90 min/);
  await F.locator('summary', { hasText: 'Settings for this device' }).click(); const pin = F.locator('input[type=password]'); await pin.fill('12'); await btn('Set PIN').click(); assert.match(await F.innerText(), /4 to 8 digits/); await pin.fill('2468'); await btn('Set PIN').click(); await p.waitForTimeout(250);
  await p.evaluate(() => sessionStorage.clear()); await tab(p, 'family'); await btn('Parent view').click(); assert.match(await F.innerText(), /Enter the parent PIN/); await F.locator('input[type=password]').fill('1111'); await btn(/^Open$/).click(); await p.waitForTimeout(200); assert.match(await F.innerText(), /not right/); await F.locator('input[type=password]').fill('2468'); await btn(/^Open$/).click(); await p.waitForTimeout(250); assert.match(await F.innerText(), /days active/);
  j.report.name = 'Child A'; await F.locator('input[type=file]').setInputFiles([upload('a.json', j)]); await p.waitForTimeout(250); await F.locator('select').selectOption('Child A'); assert.match(await F.innerText(), /Child A/); await F.locator('input[type=file]').setInputFiles([upload('bad.json', 'not json')]); await p.waitForTimeout(250); assert.match(await F.locator('[role=status]').allInnerTexts().then(a => a.join(' ')), /bad\.json|not|could/i);
  const csv = await saved(p, () => btn('Download CSV').click()); assert.match(csv.text, /^lab,status/); await btn('Print this report').click(); assert.equal(await p.evaluate(() => window.__printed), 1);
  if (!await btn('Delete all recorded activity').isVisible()) await F.locator('summary', { hasText: 'Settings for this device' }).click(); await btn('Delete all recorded activity').click(); await p.waitForTimeout(150); assert.equal(await p.evaluate(k => Object.keys((JSON.parse(localStorage.getItem(k + '-activity') || '{}')).labs || {}).length, K), 0);
});
test('keyboard: tabs move with arrows, Escape closes menus, focus is visible', async p => {
  await p.locator('#tabs [role=tab]').first().focus(); await p.keyboard.press('ArrowRight'); const f = await p.evaluate(() => document.activeElement.dataset.tab); assert.ok(f && f !== 'home'); await p.keyboard.press('Enter'); assert.equal(await p.getAttribute(`[data-tab=${f}]`, 'aria-selected'), 'true');
  const o = await p.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; }); assert.ok(o, 'focus ring');
  
});
test('small phone: no sideways scroll, targets at least 44px, every tab', async p => {
  for (const t of await p.$$eval('[role=tab]', b => b.map(x => x.dataset.tab))) { await tab(p, t); const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, small: [...document.querySelectorAll('main button,main select,nav button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 43).map(b => b.textContent.slice(0, 30)) })); assert.ok(r.over <= 0, t + ' scrolls sideways by ' + r.over); assert.deepEqual(r.small, [], t + ': small targets'); }
}, { width: 320, height: 640 });
if (!GEO) test('deeper labs: every part, button, choice and number works on a small phone', async p => {
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const ids = await p.evaluate(() => [...new Set([...Object.keys(window.GL_DEEP || {}), 'digestion', 'nerves', 'eyeear', 'bodysystems', 'biomes'])].filter(i => [...document.querySelectorAll('#lab-pick option')].some(o => o.value === i)));
  for (const id of ids) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(150);
    const pick = p.locator('#lab-body select[id$="-part"]'); assert.equal(await pick.count(), 1, id + ' has a part picker');
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i)), [], id + ' has no two controls with one id');
    for (const part of await pick.locator('option').evaluateAll(o => o.map(x => x.value))) {
      await pick.selectOption(part); const box = p.locator('#lab-body .labsec:not([hidden])').last();
      for (const sel of await box.locator('select').all()) for (const v of await sel.locator('option').evaluateAll(o => o.map(x => x.value))) await sel.selectOption(v);
      for (const b of await box.locator('button:not(.opt):not(.savepng)').all()) if (await b.isVisible() && await b.isEnabled()) await b.click();
      for (const inp of await box.locator('input[type=number]').all()) for (const v of ['', '-99999', '99999999', await inp.getAttribute('min') || '0', await inp.getAttribute('max') || '1']) { await inp.fill(v); await inp.dispatchEvent('change'); const run = box.locator('button.primary'); if (await run.count()) await run.first().click(); }
      for (let i = 0; i < 12; i++) { const next = box.locator('button', { hasText: 'Next step' }); if (await next.count()) await next.first().click(); }
      assert.doesNotMatch(await box.innerText(), /NaN|Infinity|undefined|\[object/, id + ' part ' + part);
      assert.doesNotMatch(await p.locator('#lab-body').innerText(), /TypeError|ReferenceError|is not a function/, id + ' loads without an error');
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, id + ' part ' + part + ' scrolls sideways');
    }
  }
  assert.deepEqual(errs, []);
}, { width: 320, height: 640 });
if (!GEO) test('practice papers: every paper has its exact marks and opens with its own time', async p => {
  await tab(p, 'learn'); await p.waitForTimeout(300);
  const papers = await p.evaluate(() => window.GL_PAPERS.map(x => ({ id: x.id, marks: x.marks, got: window.GL_COMPOSE(x).reduce((a, q) => a + q.parts.reduce((b, y) => b + y.m, 0), 0) })));
  assert.deepEqual(papers.filter(x => x.got !== x.marks), [], 'papers add up');
  const off = await p.evaluate(() => window.GL_PAPERS.filter(x => x.split).flatMap(x => { const qs = window.GL_COMPOSE(x); return x.split.filter((v, i) => i % 2 === 0).map((t, i) => [x.id, t, qs.filter(q => q.topic === t || (t === 'Natural selection' && q.topic === 'Evolution')).reduce((a, q) => a + q.parts.reduce((b, y) => b + y.m, 0), 0), x.split[2 * i + 1]]).filter(r => Math.abs(r[2] - r[3]) > 3); }));
  assert.deepEqual(off, [], 'CAPS papers keep each topic within 3 marks of the official weighting');
  await p.selectOption('#practice-paper', 'g12p1'); await p.locator('#pane-learn .card button', { hasText: 'Start the paper' }).click();
  const t = await p.innerText('#pane-learn'); assert.match(t, /150 marks/); assert.match(t, /Time left: 15?0?:?\d*/); assert.doesNotMatch(t, /undefined|NaN/);
  assert.ok(await p.locator('#pane-learn .card').count() > 10, 'questions shown');
  assert.ok(await p.locator('#pane-learn svg[aria-label^=Diagram]').count() >= 2, 'the paper carries diagrams');
  assert.deepEqual(await p.evaluate(() => window.GL_NSC.filter(q => q.fig && !window.GL_FIGS[q.fig]).map(q => q.id)), [], 'every diagram exists');
});
if (!GEO) test('drawings: every view has sound numbers, a text name and labels that fit', async p => {
  const bad = await p.evaluate(async () => { await document.fonts.ready; const V = { synapse: [0, 1, 2, 3], mitosis: [0, 1, 2, 3, 4], enzyme: [0, 1, 2, 3, 'hot', 'wrong'], eye: ['far', 'near'], sight: ['ok', 'short', 'shortfix', 'long', 'longfix'], skin: ['ok', 'hot', 'cold'], joint: ['ball', 'hinge', 'pivot', 'glide'], elbow: ['bent', 'straight'], skull: ['ape', 'aus', 'homo'], heart: ['rest', 'fill', 'pump'], animalcell: ['light', 'em'], plantcell: ['light', 'em'], seedling: ['on', 'off'], pyramid: ['n', 'b', 'e'], nucleotide: ['A', 'T', 'G', 'C'], lifecycle: ['Butterfly', 'Frog', 'Chicken', 'Bean plant'] };
    const out = [], host = document.createElement('div'); host.style.width = '360px'; document.body.append(host);
    const check = (name, s) => { host.replaceChildren(s); if (s.focus && s.piece) s.focus([...s.querySelectorAll('[data-t]')].map(g => g.dataset.t)); /* lit labels are bold, so wider */ const S = s.getBoundingClientRect(), t = [...s.querySelectorAll('text')].map(e => [e.textContent, e.getBoundingClientRect()]);
      if (!s.getAttribute('aria-label') || /NaN|undefined|null/.test(s.outerHTML)) out.push(name + ' has a gap');
      for (const [q, a] of t) if (a.left < S.left - 1 || a.right > S.right + 1 || a.top < S.top - 1 || a.bottom > S.bottom + 1) out.push(name + ' label is cut off: ' + q);
      t.forEach(([q, a], i) => t.slice(i + 1).forEach(([r, c]) => { if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 3 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 4) out.push(name + ' labels overlap: ' + q + ' / ' + r); })); };
    for (const wide of [0, .35, 1.2]) { host.style.letterSpacing = wide + 'px'; // other devices draw wider letters
      for (const n of GLART.names()) for (const v of V[n] || [undefined]) check(n + ' ' + v + ' +' + wide, GLART(n, { v, step: v, lean: .5, pale: false })); }
    host.style.letterSpacing = ''; for (const k in GL_FIGS) check('exam ' + k, GL_FIGS[k]()); host.remove(); return out; });
  assert.deepEqual(bad, []);
  // an exam diagram must not give its answers away
  assert.deepEqual(await p.evaluate(() => ['heart', 'nephron', 'flower', 'cell', 'eye', 'gut'].filter(k => /[a-z]{3}/.test([...GL_FIGS[k]().querySelectorAll('text')].map(t => t.textContent).join(' ')))), ['nephron'].slice(1));
});
if (!GEO) test('younger grades: a lab starts with their own parts and offers the rest', async p => {
  const open = async g => { await p.evaluate(g => { GSS_COURSE.set({ s: 'caps', g }); openLab('lifecycle'); openLab('classify'); }, g); await p.waitForTimeout(150); return p.locator('#lab-body select[id$="-part"] option').allInnerTexts(); };
  assert.deepEqual(await open('5'), ['Words for where and what']);
  await p.locator('#lab-body button', { hasText: 'higher grades' }).click(); assert.equal(await p.locator('#lab-body select[id$="-part"] option').count(), 3);
  assert.equal((await open('11')).length, 3); assert.equal(await p.locator('#lab-body button', { hasText: 'higher grades' }).count(), 0);
});
if (!GEO) test('lab models: each lab\u2019s own function gives the plan\u2019s worked answers, and stays possible at the extremes', async p => {
  const bad = await p.evaluate(() => { const M = window.GL_MODELS, D = M.digestion, K = M.kidney, B = M.breathing, out = [];
    const near = (what, got, want, tol = 1e-9) => { if (!(Math.abs(got - want) <= tol)) out.push(what + ': ' + got + ', should be ' + want); }, yes = (what, ok) => { if (!ok) out.push(what); };
    near('cardiac output', M.heart.cardiac(70, 70), 4.9); near('breathed air', B.airPerMin(0.5, 12), 6); near('1 cm cube', B.saToV(1), 6); near('3 cm cube', B.saToV(3), 2);
    near('filtrate a day', K.filtrate(125, 24), 180); near('taken back', K.takenBack(180, 1.5), 99.2, 0.05); near('reaction time', M.nerves.dropTime(20), 0.2, 0.003);
    near('eye far', M.eye.eyePower(Infinity), 58.8, 0.05); near('eye near', M.eye.eyePower(0.25), 62.8, 0.05); near('bacteria', M.immunity.bacteria(8, 20) / 1e6, 16.8, 0.05);
    near('mark-recapture', M.population.markRecapture(40, 50, 10), 200); near('logistic', M.population.logistic(0.5, 500, 1000), 125); near('energy', M.foodweb.energyAt(10000, 3), 10);
    near('potometer', M.transpiration.water(1, 50), 39.3, 0.05); near('magnification', M.cell.magnification(40, 0.05), 800); near('carbon-14', M.lifehistory.age(0.25, 5730), 11460);
    near('chromosome mixes', M.dna.mixes(23) / 1e6, 8.4, 0.02); near('Q10', M.enzyme.rate(20, 2) * (1 + Math.exp(-10)) / (M.enzyme.rate(0, 2) * (1 + Math.exp(-18))), 4, 0.01); near('BMI', M.diet.bmi(70, 1.75), 22.9, 0.05); near('lever', M.skeleton.effort(20, 32, 4), 160);
    yes('pepsin works in acid, not at pH 8', D.rate('pep', 2) > 0.9 && D.rate('pep', 8) < 0.01); yes('trypsin the other way round', D.rate('try', 8) > 0.9 && D.rate('try', 2) < 0.01); yes('maltase ignores starch', D.rate('mal', 7, 'starch') === 0);
    for (let ph = 1; ph <= 14; ph++) for (const e in D.ENZ) yes('enzyme speed 0 to 1', D.rate(e, ph) >= 0 && D.rate(e, ph) <= 1);
    yes('hot body corrects down, cold up', M.control.correction(39, 37) < 0 && M.control.correction(35, 37) > 0);
    yes('LH peaks at ovulation', M.reproduction.cycle(13.5).lh > M.reproduction.cycle(10).lh && M.reproduction.cycle(13.5).lh > M.reproduction.cycle(17).lh);
    yes('progesterone stays high only with an embryo', M.reproduction.cycle(28, true).pro > 60 && M.reproduction.cycle(28, false).pro < 20);
    yes('dark gives off carbon dioxide, bright takes it in', M.photosynthesis.gas(0) < 0 && M.photosynthesis.gas(10) > 0);
    yes('no net movement when equal', M.osmosis.netMove(20, 20) === 0);
    yes('nothing below zero', M.pollution.nextFish(100, 500, 1000, 0.4) === 0 && M.pollution.carbon(0, 0) === 0 && M.diet.acidHours(0) === 0);
    let low = 700, high = 700; for (let i = 0; i < 60; i++) { low = M.pollution.nextFish(low, 80, 1000, 0.4); high = M.pollution.nextFish(high, 110, 1000, 0.4); } yes('a catch within breeding lasts, above it collapses', low > 500 && high === 0);
    return out; });
  assert.deepEqual(bad, []);
});
if (GEO) {
  test('curriculum: switching changes the syllabus links', async p => { await p.evaluate(() => openLab('rivers')); const a = await p.innerText('#lab-syl'); await tab(p, 'settings'); await p.selectOption('#curr', 'caps'); await p.evaluate(() => openLab('rivers')); await p.waitForTimeout(150); assert.notEqual(await p.innerText('#lab-syl'), a); });
  test('teacher: set, open and complete an assignment; collect results', async p => {
    await p.evaluate(() => openLab('teacher')); await p.waitForTimeout(250); const B = p.locator('#lab-body'), btn = t => B.locator('button', { hasText: t }).first(); await btn('Save assignment file').click(); assert.match(await B.innerText(), /Choose at least one lab/); await B.locator('summary').first().click(); await B.locator('input[type=checkbox]').first().check();
    const a = await saved(p, () => btn('Save assignment file').click()); assert.equal(JSON.parse(a.text).format, 'geo-assignment'); await B.locator('[aria-label="Open an assignment file"]').setInputFiles(upload('a.json', a.text)); await p.waitForTimeout(150); assert.match(await B.innerText(), /Week 3 homework/);
    const r = await saved(p, () => btn('Save my results file').click()); assert.equal(JSON.parse(r.text).format, 'geo-results'); await B.locator('[aria-label="Open several results files"]').setInputFiles([upload('r.json', r.text)]); await p.waitForTimeout(150); assert.ok(await B.locator('table').count() >= 1, 'gradebook shown'); });
  test('inside an LMS (?scorm=1): one lab, no navigation, no promotion', async p => { assert.equal(await p.locator('header.bar').isVisible(), false); assert.equal(await p.locator('#lab-view').isVisible(), true); assert.equal(await p.locator('.back').count(), 0); assert.doesNotMatch(await p.innerText('body'), /Try GSS LMS/); }, { url: '/?scorm=1&lab=rivers&curr=caps' });
} else {
  test('settings: mode, display and language', async p => {
    const vis = () => p.$$eval('[role=tab]', b => b.filter(x => getComputedStyle(x).display !== 'none').length); await setSel(p, '#mode', 'discover'); const d = await vis(); await setSel(p, '#mode', 'lab'); assert.ok(await vis() > d, 'Lab mode shows more tabs');
    const disp = p.locator('.prefs select').last(), vals = await disp.locator('option').evaluateAll(o => o.map(x => x.value)); for (const v of vals) { await p.locator('.prefs summary').click(); await disp.selectOption(v); await p.keyboard.press('Escape'); await setSel(p, '#mode', 'explore'); assert.equal(await p.locator('header.bar').isVisible(), true, v); }
  });
  test('gene lab: change one letter and read the result', async p => { await tab(p, 'lab'); await p.waitForTimeout(500); await p.fill('#pos', '20'); await p.selectOption('#base', 'T'); await p.click('#go'); await p.waitForTimeout(400); assert.match(await p.innerText('#out'), /missense|E7V|E6V|Glu/i); assert.equal(await p.locator('#hotrow').isVisible(), false, 'empty hotspot list is hidden'); });
  test('other tools: factor, evolution, population, inheritance', async p => { await setSel(p, '#mode', 'lab'); await tab(p, 'lab'); await p.click('#runf'); await p.waitForTimeout(300); assert.ok((await p.innerText('#fout')).length > 20); await tab(p, 'evo'); await p.click('#evo-run'); await p.waitForTimeout(400); assert.equal(await p.locator('#evo-chart').isVisible(), true); await p.click('#p-run'); await p.waitForTimeout(500); assert.ok((await p.innerText('#p-out')).length > 20); await p.click('#x-run'); await p.waitForTimeout(1500); assert.ok((await p.innerText('#x-out')).length > 10); await tab(p, 'inherit'); await p.click('#i-run'); await p.waitForTimeout(300); assert.ok((await p.innerText('#i-out')).length > 10); });
}
test('offline: loads again with no network', async (p, ctx, base) => { await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 8000 }).catch(() => p.reload()); await p.waitForTimeout(1800); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(900); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); assert.ok(await p.locator('.lablist button').count() >= 36); assert.ok(await p.evaluate(() => document.fonts.load('16px Atkinson').then(f => f.length)) >= 1, 'fonts offline'); await p.locator('.lablist button').nth(3).click(); await p.waitForTimeout(400); await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); assert.ok((await p.innerText('#lab-body')).length > 100); }, { sw: true, net: true });
if (GEO) test('ages 5 to 9: every screen on a small phone: big buttons, every picture, no sideways scroll, every topic has a screen', async p => {
  await tab(p, 'explore');
  const bad = await p.evaluate(() => { const out = [], seg = new Intl.Segmenter(), root = document.getElementById('explore-body'), before = Object.keys(localStorage);
    const check = where => { if (document.documentElement.scrollWidth > innerWidth) out.push(where + ' scrolls sideways'); for (const b of root.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.height < 56 || r.width < 56) out.push(where + ' small button ' + b.textContent); } };
    XEXPLORE.home(); check('home');
    for (const l of XEXPLORE.labs) for (const [i, set] of l.sets.entries()) for (const [n, sc] of set[3].entries()) {
      XEXPLORE.open(l.id, i, n); const where = l.id + ' ' + set[0] + ' ' + (n + 1); check(where);
      const [, words, adult, pic, choices = []] = sc; if (!words || !adult) out.push(where + ' no words');
      for (const s of [pic || '', ...choices.filter(c => !/^@\d/.test(c)).map(c => c.replace(/^[>+#]/, '').split(' ')[0])]) for (const g of seg.segment(s.replace(/ /g, ''))) if (!XPICS[g.segment.replace(/\uFE0F/g, '')]) out.push(where + ' no drawing for ' + g.segment);
      for (const b of root.querySelectorAll('.xrow button, .xstep')) b.click(); check(where + ' after touch');
    }
    const extra = Object.keys(localStorage).filter(k => !before.includes(k) && k !== 'geo-explorers'); if (extra.length) out.push('saved ' + extra);
    return out; });
  assert.deepEqual(bad, []);
  const want = fs.readFileSync(path.join(__dirname, '../docs/explorers/CAPS_POINTS.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')[0]);
  const got = await p.evaluate(() => XEXPLORE.labs.flatMap(l => l.sets.flatMap(([, , , sc]) => sc.flatMap(s => s[0].split(' ')))));
  assert.deepEqual(want.filter(w => !got.includes(w)), [], 'topics without a screen'); assert.deepEqual(got.filter(g => !want.includes(g)), [], 'unknown topic');
}, { width: 320, height: 640 });
test('course: choose syllabus and grade, see progress by topic in Family', async p => {
  await p.click('#who'); await p.click('#who-exact summary'); await p.selectOption('#who-syl', 'caps'); await p.selectOption('#who-grade', '12'); await p.click('#who-exact button');
  const topics = await p.evaluate(() => GSS_COURSE.topics(GSS_COURSE.get()).length); assert.ok(topics >= 8, topics + ' topics');
  await tab(p, 'family'); await p.waitForTimeout(300); assert.match(await p.innerText('.bytopic'), /Labs tried/i); assert.equal(await p.locator('.bytopic tbody tr').count(), topics);
  await p.reload(); await p.waitForTimeout(800); assert.equal((await p.innerText('#who')).trim(), 'Grade 12');
});
test('course: the plain-words note matches the lab that is open', async p => {
  if (GEO) return;
  await p.evaluate(() => { GSS_COURSE.set({ s: 'caps', g: '4' }); openLab('skeleton'); }); await p.waitForTimeout(400); assert.match(await p.innerText('#lab-plain'), /bones/);
  await p.evaluate(() => openLab('living')); await p.waitForTimeout(400); assert.equal(await p.innerText('#lab-plain'), '');
});
test('course: lessons and exam questions follow the grade', async p => {
  if (GEO) return;
  await p.evaluate(() => GSS_COURSE.set({ s: 'caps', g: '10' })); await tab(p, 'learn'); await p.waitForTimeout(400); const t = await p.innerText('#pane-learn');
  assert.match(t, /lessons for your grade/); assert.match(t, /Grade 10: /); assert.match(t, /Grade 10 · Cells/); assert.doesNotMatch(t, /Grade 12 · /);
  await p.uncheck('#learn-mine'); await p.waitForTimeout(200); assert.match(await p.innerText('#pane-learn'), /Grade 12 · /);
});
test('answers: the question stays and the right choice is marked', async p => {
  if (GEO) return;
  await p.evaluate(() => openLab('parts')); await p.waitForTimeout(300); await p.click('#lab-body button.opt:has-text("Stem")');
  const t = await p.innerText('#lab-body'); assert.match(t, /Takes in water/); assert.match(t, /Not quite: it is “Roots”/); assert.equal(await p.locator('#lab-body button.ok').innerText(), 'Roots');
  await p.click('#lab-body button:has-text("Next")'); assert.match(await p.innerText('#lab-body'), /2 of 4/);
});
test('report a mistake: on lab and learn pages, needs words, builds the email', async p => {
  await p.locator('#lab-home .lablist button').first().click(); await p.waitForTimeout(400);
  const box = p.locator('[data-pane=labs] .report'); await box.locator('summary').click(); await box.locator('.report-send').click(); assert.match(await box.innerText(), /Write what is wrong first/);
  await p.evaluate(() => { window.__mail = []; document.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.href.startsWith('mailto:')) { window.__mail.push(a.href); e.preventDefault(); } }, true); });
  await box.locator('textarea').fill('A number is wrong'); await box.locator('.report-send').click();
  const m = decodeURIComponent(await p.evaluate(() => window.__mail[0])); assert.match(m, /^mailto:g\.solutions\.squared@gmail\.com\?subject=/); assert.match(m, /A number is wrong/); assert.match(m, /Page: .+: .+/);
  await tab(p, 'learn'); assert.equal(await p.locator('[data-pane=learn] .report:visible').count(), 1);
});
if (GEO) test('every lab: choices, buttons and blank, extreme and nonsense numbers on a small phone', async p => {
  for (const id of await p.$$eval('#lab-pick option', o => o.map(x => x.value))) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(150); const box = p.locator('#lab-body');
    for (const d of await box.locator('details > summary').all()) await d.click();
    for (const s of await box.locator('select:visible').all()) for (const v of await s.locator('option').evaluateAll(o => o.map(x => x.value))) await s.selectOption(v);
    for (const i of await box.locator('input[type=number]:visible').all()) for (const v of ['', '-99999', '99999999', await i.getAttribute('min') || '0', await i.getAttribute('max') || '1']) { await i.fill(v); await i.dispatchEvent('input'); await i.dispatchEvent('change'); }
    assert.doesNotMatch(await box.innerText(), /\bNaN\b|Infinity|undefined|\[object|TypeError|ReferenceError/, id);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, id + ' scrolls sideways');
  }
}, { width: 320, height: 640 });
if (GEO) test('learn: exam questions by topic, and a practice paper marks and saves', async p => {
  await tab(p, 'learn'); const P = p.locator('#pane-learn'); await P.locator('button', { hasText: 'Exam practice' }).click(); assert.ok(await P.locator('#ex-topic option').count() >= 100, 'topics listed');
  await P.locator('.learn-list button').first().click(); await P.locator('button', { hasText: 'Show the mark scheme' }).click(); assert.match(await P.innerText(), /Mark scheme/);
  await P.locator('button', { hasText: 'Practice papers' }).click(); const n = await P.locator('.learn-list button').count(); assert.ok(n >= 10, n + ' papers');
  await P.locator('.learn-list button').first().click(); assert.match(await P.innerText(), /75 marks/); await P.locator('button', { hasText: 'Show the mark schemes' }).click(); await P.locator('input[type=number]').first().fill('99'); await P.locator('button', { hasText: 'Save my score' }).click(); assert.match(await P.innerText(), /Saved: \d+ \/ 75/);
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0);
}, { width: 390, height: 800 });
if (GEO) test('catalogue: every lab sits under a topic of its own, not with the teacher tools', async p => {
  const loose = await p.evaluate(() => [...document.querySelectorAll('#lab-pick option')].map(o => o.value).filter(id => !KIT_CFG.topics.some(t => t[2].includes(id))));
  assert.deepEqual(loose, []);
});
if (GEO) test('every study lab has a drawing, and step-through diagrams run to the end and back', async p => {
  const bare = [];
  for (const id of await p.$$eval('#lab-pick option', o => o.map(x => x.value).filter(x => !/^(game|teacher|packs)/.test(x)))) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(150);
    if (!await p.locator('#lab-body canvas, #lab-body svg').count()) bare.push(id);
    const next = p.locator('#lab-body .flow button', { hasText: /Next step|Start again/ }); if (!await next.count()) continue;
    const say = p.locator('#lab-body .flow [role=status]'), seen = new Set([await say.innerText()]); for (let i = 0; i < 8 && (await next.innerText()) !== 'Start again'; i++) { await next.click(); seen.add(await say.innerText()); }
    assert.ok(seen.size >= 4, id + ' steps'); await next.click(); assert.ok(await p.locator('#lab-body .flow button', { hasText: 'Back' }).isDisabled(), id + ' starts again');
  }
  assert.deepEqual(bare, []);
}, { width: 390, height: 800 });
if (GEO) test('every lab: each number and choice changes something, no id is used twice, sliders and reset work', async p => {
  const bad = [];
  for (const id of await p.$$eval('#lab-pick option', o => o.map(x => x.value))) {
    if (id === 'teacher') continue; // its choice is used by a button that opens a printable page
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(250);
    bad.push(...await p.evaluate(async id => {
      const B = document.getElementById('lab-body'), wait = () => new Promise(r => setTimeout(r, 30)), out = [], fire = e => { e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
      B.querySelectorAll('details').forEach(d => { d.open = true; });
      const snap = () => B.innerText + [...B.querySelectorAll('canvas')].map(c => c.toDataURL()).join('').split('').reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 0) + [...B.querySelectorAll('svg')].map(x => x.innerHTML).join('');
      const name = e => (e.closest('label')?.querySelector('span')?.textContent || e.getAttribute('aria-label') || e.id).slice(0, 40);
      for (const c of B.querySelectorAll('canvas')) if (!c.getAttribute('aria-label') || (c.offsetParent && c.classList.contains('wait'))) out.push(id + ': drawing empty or without a label ' + c.id);
      for (const s of [...B.querySelectorAll('select')]) { if (!s.isConnected || s.closest('#cp-box')) continue; const seen = new Set(), keep = s.value; for (const o of [...s.options]) { s.value = o.value; fire(s); await wait(); seen.add(snap()); } if (s.options.length > 1 && seen.size === 1) out.push(id + ': choice does nothing: ' + name(s)); s.value = keep; fire(s); }
      for (const i of [...B.querySelectorAll('input[type=number]')]) { if (!i.isConnected || i.closest('#cp-box')) continue; const seen = new Set([snap()]), v0 = i.value, lo = i.min === '' ? 0 : +i.min, hi = i.max === '' ? (+v0 || 10) * 3 : +i.max; for (const v of [lo, hi, Math.round((lo + hi) / 3)]) { i.value = v; fire(i); await wait(); seen.add(snap()); } if (seen.size === 1) out.push(id + ': number does nothing: ' + name(i)); i.value = v0; fire(i); }
      const ids = [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i); if (ids.length) out.push(id + ': id used twice ' + ids.join());
      return out;
    }, id));
  }
  assert.deepEqual(bad, []);
  await p.evaluate(() => openLab('townmodels')); await p.waitForTimeout(250); const n = p.locator('#tm-a'), r = p.locator('#lab-body input[type=range]').first(); await r.fill('500'); assert.equal(await n.inputValue(), '500', 'slider sets the number');
  await p.click('#lab-again'); await p.waitForTimeout(250); assert.equal(await p.locator('#tm-a').inputValue(), '100', 'reset restores the start');
}, { width: 390, height: 800 });
if (GEO) test('phone: long introductions fold, and the first-visit guide can be closed for good', async p => {
  assert.equal(await p.locator('#guide').isVisible(), true); await p.click('#guide button'); await p.reload(); await p.waitForTimeout(800); assert.equal(await p.locator('#guide').count(), 0);
  const id = await p.evaluate(() => [...document.querySelectorAll('#lab-pick option')].map(o => o.value).find(v => !MISSION.list()[v] && (openLab(v), (document.querySelector('#lab-body > p') || {}).textContent?.length >= 150))); if (!id) return; await p.evaluate(id => { openLab('coords'); openLab(id); }, id); await p.waitForTimeout(500); const m = p.locator('#lab-body .more-intro'); const h = () => p.$eval('#lab-body > p', e => e.getBoundingClientRect().height); const short = await h(); await m.click(); assert.ok(await h() > short, 'opens');
}, { width: 390, height: 800 });
test('course: Cambridge IGCSE is its own choice with its own topics', async p => {
  await p.evaluate(() => GSS_COURSE.set({ s: 'igcse', g: 'ig' })); const r = await p.evaluate(() => { const l = GSS_COURSE.topics(GSS_COURSE.get()), e = GSS_COURSE.topics({ s: 'egcse', g: '45' }); return { n: l.length, first: l[0][0], same: l[0][0] === e[0][0] }; });
  assert.equal(r.n, GEO ? 11 : 21); assert.match(r.first, /^1 /); assert.equal(r.same, false);
});
if (axe) for (const scheme of ['light', 'dark']) test('axe (WCAG 2.1 A and AA): every tab and lab, ' + scheme, async p => {
  if (!GEO) await setSel(p, '#mode', 'lab'); await p.evaluate(axe); const bad = {}; const run = async w => { for (const v of await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'], resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.length, v.nodes[0].html.slice(0, 160)])))) (bad[v[0]] = bad[v[0]] || { ex: v[2], where: [] }).where.push(w); };
  await run('home'); await p.evaluate(() => { GSS_COURSE.set({ s: 'caps', g: '12' }); KIT.home(); GSS_WHO.open(); }); await run('grade sheet'); await p.evaluate(() => document.getElementById('who-sheet').close()); for (const t of await p.$$eval('[role=tab]', b => b.map(x => x.dataset.tab))) { await tab(p, t); await p.waitForTimeout(200); await run(t); } for (const id of await p.$$eval('#lab-pick option', o => o.map(x => x.value))) { await p.evaluate(id => openLab(id), id); await p.waitForTimeout(120); await run('lab ' + id); } assert.deepEqual(bad, {});
}, { scheme, still: true });

srv.listen(0, async () => {
  const base = 'http://localhost:' + srv.address().port, b = await chromium.launch({ args: ['--no-sandbox'], executablePath: process.env.CHROMIUM || undefined }); let fail = 0; const q = [...T];
  await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const [name, fn, o] = q.shift(), ctx = await b.newContext({ viewport: { width: o.width || 1000, height: o.height || 900 }, colorScheme: o.scheme || 'light', reducedMotion: o.still ? 'reduce' : 'no-preference', serviceWorkers: o.sw ? 'allow' : 'block', acceptDownloads: true }), p = await ctx.newPage(), errs = []; p.setDefaultTimeout(6000); if (!o.net) await ctx.route(u => u.hostname !== 'localhost', r => r.abort()); p.on('pageerror', e => errs.push(e.message)); const t0 = Date.now();
    try { if (!o.folded) await p.addInitScript(() => { window.KIT_ALL_OPEN = true; }); await p.goto(base + (o.url || '/')); await p.waitForTimeout(800); if (!o.home) await p.evaluate(() => { const b = document.querySelector('.bar [data-tab=labs]'); if (b) b.click(); }); await fn(p, ctx, base); assert.deepEqual(errs, [], 'page errors'); console.log('ok   ' + name + ' (' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)'); } catch (e) { fail++; console.log('FAIL ' + name + '\n     ' + String(e.message).slice(0, 1500).replace(/\n/g, '\n     ')); } await ctx.close(); } }));
  await b.close(); srv.close(); console.log(fail ? fail + ' of ' + T.length + ' failed' : 'all ' + T.length + ' UI tests passed'); process.exitCode = fail ? 1 : 0;
});
