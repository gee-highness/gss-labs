// Every mission can be reached, and is not already reached when the lab opens. A lesson docs/MISSIONS.md calls Build it, Sort it,
// Move the point, Touch the picture, Crack the case or Next move must really be played that way. Build the web apps first.
// Usage: node scripts/check_missions.cjs [genome|math|physics|chemistry|geography ...]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const repo = path.join(__dirname, '..'), ROOT = { genome: 'site/app', math: 'site/math/app', physics: 'site/physics/app', chemistry: 'site/chemistry/app', geography: 'geography-lab/dist' };
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css' };
// lab id -> the hands-on way docs/MISSIONS.md names for it, per subject (ids repeat across subjects)
const WAYS = { 'Build it': 'build', 'Sort it': 'sort', 'Move the point': 'move', 'Touch the picture': 'touch', 'Crack the case': 'case', 'Next move': 'next' };
const TITLE = { genome: 'Genome', math: 'Math', physics: 'Physics', chemistry: 'Chemistry', geography: 'Geography' };
const sections = fs.readFileSync(path.join(repo, 'docs/MISSIONS.md'), 'utf8').split(/^(?=## )/m);
const named = app => Object.fromEntries([...sections.find(x => x.startsWith('## ' + TITLE[app])).matchAll(/^\| `([a-z0-9]+)` \| ([^|]+?) \|/gm)].filter(m => WAYS[m[2]]).map(m => [m[1], WAYS[m[2]]]));
const planned = app => [...sections.find(x => x.startsWith('## ' + TITLE[app])).matchAll(/^\| `([a-z0-9]+)` \| ([^|]+?) \|/gm)].filter(m => m[2] !== 'Tool').map(m => m[1]);
// every figure a Geography mission typed is compared with the app's data files, and each "which is best" answer is worked out again
const geoData = n => JSON.parse(fs.readFileSync(path.join(repo, 'geography-lab/ui', n + '.json'), 'utf8'));
function figures(all) {
  const C = geoData('climate').places, B = Object.values(geoData('worldbank').countries), Q = geoData('quakes').events, out = [];
  const place = n => C.find(p => p.name === n), land = n => B.find(c => c.name === n), sum = a => a.reduce((x, y) => x + y, 0), near = (a, b) => Math.abs(a - b) < 0.05;
  const same = (id, what, ok) => { if (!ok) out.push(id + ': ' + what + ' differs from the data'); };
  const only = (id, names, got) => { if (names.slice().sort().join() !== got.slice().sort().join()) out.push(id + ': the data says the answer is ' + names.join(', ') + ', the lab says ' + got.join(', ')); };
  for (const [id, f] of Object.entries(all)) {
    for (const [n, rain] of Object.entries(f.rain || {})) same(id, n + ' rain', place(n).rain.join() === rain.join());
    if (f.pop) { for (const [n, a, b] of f.pop) same(id, n + ' population', land(n).data['2000'].pop === a && land(n).data['2020'].pop === b); const gr = n => land(n).data['2020'].pop / land(n).data['2000'].pop; only(id, f.pop.map(c => c[0]).filter(n => gr(n) > gr('Eswatini')), f.answers); }
    if (f.life) { for (const [n, m, y] of f.life) same(id, n + ' money or life', near(land(n).data['2020'].gdp, m) && near(land(n).data['2020'].life, y)); const low = f.life.map(c => c[0]).filter(n => land(n).data['2020'].gdp < 10000), best = Math.max(...low.map(n => land(n).data['2020'].life)); only(id, low.filter(n => land(n).data['2020'].life >= best), f.answers); }
    if (f.use) { const e = n => land(n).latest.energy, per = n => land(n).data['2023'].gdp / e(n)[0]; for (const [n, u, m] of f.use) same(id, n + ' energy or money in 2023', e(n)[1] === 2023 && near(e(n)[0], u) && near(land(n).data['2023'].gdp, m)); const best = Math.max(...f.use.map(c => per(c[0]))); only(id, f.use.map(c => c[0]).filter(n => per(n) >= best), f.answers); }
    if (f.sa) { for (const [n, lon, lat, r] of f.sa) same(id, n, near(place(n).lon, lon) && near(place(n).lat, lat) && sum(place(n).rain) === r); const low = Math.min(...f.sa.map(v => sum(place(v[0]).rain))); only(id, f.sa.map(v => v[0]).filter(n => sum(place(n).rain) <= low), f.answers); }
    for (const [n, lon, lat] of f.places || []) same(id, n + ' position', near(place(n).lon, lon) && near(place(n).lat, lat));
    for (const [n, lon, lat, r] of f.wet || []) same(id, n + ' weather', near(place(n).lon, lon) && near(place(n).lat, lat) && sum(place(n).rain) === r);
    if (f.rings) { const count = ([, lon, lat]) => Q.filter(q => ((q[0] - lon) / 14) ** 2 + ((q[1] - lat) / 10) ** 2 <= 1).length, n = f.rings.map(r => [r[0], count(r)]); console.log('     quake rings: ' + n.map(x => x.join(' ')).join(', ')); only(id, n.filter(x => x[1] >= 50).map(x => x[0]), f.answers); for (const [name, k] of n) if (!f.answers.includes(name)) same(id, name + ' is quiet', k <= 2); }
  }
  return out;
}
(async () => {
  const b = await chromium.launch(); let bad = 0;
  await Promise.all((process.argv.length > 2 ? process.argv.slice(2) : Object.keys(ROOT)).map(async app => {
    const srv = http.createServer((q, r) => { let p = path.join(repo, ROOT[app], decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); });
    await new Promise(r => srv.listen(0, r));
    // each page has its own storage, so several can work through the labs at once
    const open = async () => { const p = await b.newPage({ serviceWorkers: 'block' }); await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForTimeout(1200); return p; };
    const p = await open(), pages = [p, await open(), await open(), await open()];
    const share = (list, fn) => { const q = [...list]; return Promise.all(pages.map(async pg => { while (q.length) await fn(pg, q.shift()); })); };
    const ids = await p.evaluate(() => Object.keys(MISSION.list())); const none = planned(app).filter(id => !ids.includes(id));
    console.log('     ' + app + ': ' + (planned(app).length - none.length) + ' of ' + planned(app).length + ' planned lessons have a mission');
    if (none.length) { bad++; console.log('FAIL ' + app + ' planned lessons with no mission (' + none.length + '): ' + none.join(' ')); }
    if (!ids.length) { srv.close(); return; }
    await share(ids, async (p, id) => {
      try {
        await p.evaluate(id => { localStorage.clear(); openLab(id); }, id); await p.waitForTimeout(600);
        const done = () => p.evaluate(id => MISSION.marks(id)[0], id); assert.equal(await done(), false, 'already reached at the start');
        assert.doesNotMatch(await p.evaluate(() => document.getElementById('mission').textContent), /\[object|undefined|NaN/, 'the board prints a missing value');
        const q = await p.evaluate(id => { const m = MISSION.list()[id]; return { solve: m.solve, way: m.way ? m.way.solve : null, play: m.way && m.way.play }; }, id);
        if (q.play) { // luck decides: a fixed seed, and the listed buttons pressed until the goal is met
          await p.evaluate(() => { window.GL_SEED = 11; });
          for (let n = 0; n < 120 && !await done(); n++) await p.evaluate(k => { const b = document.querySelector('#mission [data-k="' + k + '"]'); if (b) b.click(); }, q.play[n % q.play.length]);
          await p.evaluate(() => { window.GL_SEED = null; });
          q.way = null; q.solve = {};
        }
        if (q.way) await p.evaluate(st => document.getElementById('mission').game.set(st), q.way);
        else for (const [k, v] of Object.entries(q.solve)) {
          if (k === 'press') { await p.locator('#lab-body button:text-is("' + v + '")').first().click(); continue; }
          for (const x of [v].flat()) await p.evaluate(([id, k, x]) => { const c = document.getElementById('in-' + id + '-' + k) || document.getElementById(k); c.value = x; for (const t of ['input', 'change']) c.dispatchEvent(new Event(t, { bubbles: true })); return new Promise(r => setTimeout(r, 450)); }, [id, k, x]);
        }
        await p.waitForTimeout(900); assert.equal(await done(), true, 'the recorded solution does not reach the goal');
        const next = p.locator('#mission .mission-next'); if (await next.count()) await next.click(); await p.click('#mission [data-guess="0"]'); assert.equal(await p.evaluate(id => MISSION.marks(id)[1], id), true, 'a guess counts');
        console.log('ok   ' + app + ' ' + id);
      } catch (e) { bad++; console.log('FAIL ' + app + ' ' + id + ': ' + e.message.split('\n')[0]); }
    });
    // Math follow-up answers are worked out again, not taken on trust
    { const r = await p.evaluate(() => { const all = Object.entries(MISSION.list()), ids = f => all.filter(f).map(x => x[0]); return { goals: ids(([, m]) => m.goalProof && m.goalProof() === true), badGoals: ids(([, m]) => m.goalProof && m.goalProof() !== true), facts: ids(([, m]) => m.fact), wrong: ids(([, m]) => !m.fact && (!m.proof || m.proof() !== true)) }; }); console.log('     ' + app + ': ' + r.goals.length + ' goals worked out, ' + (ids.length - r.wrong.length - r.facts.length) + ' questions worked out, ' + r.facts.length + ' facts'); if (r.wrong.length || r.badGoals.length) { bad++; console.log('FAIL ' + app + ' not proved: ' + r.wrong.concat(r.badGoals.map(x => x + ' (goal)')).join(' ')); } }
    // hands-on ways and pictures, over every lesson of the subject
    if (app === 'geography') {
      // a mission that puts a number beside a place from the data files must say which figures it uses
      const names = [...geoData('climate').places.map(p => p.name), ...Object.values(geoData('worldbank').countries).map(c => c.name)];
      const loose = await p.evaluate(names => Object.entries(MISSION.list()).filter(([, m]) => !m.figures).flatMap(([k, m]) => { const texts = []; const walk = v => { if (typeof v === 'string') texts.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); }; walk([m.goal, m.ask, m.options, m.why, m.way]); return texts.flatMap(t => t.split(/(?<=[.?!])\s+/)).filter(t => /\d/.test(t) && names.some(n => new RegExp('\\b' + n.replace(/[^\w ]/g, '.') + '\\b').test(t))).map(t => k + ': "' + t + '" names a place beside a number and lists no figures'); }), names);
      if (loose.length) { bad++; console.log('FAIL geography\n     ' + loose.join('\n     ')); }
    }
    if (app === 'geography') { const all = await p.evaluate(() => Object.fromEntries(Object.entries(MISSION.list()).filter(([, m]) => m.figures).map(([k, m]) => [k, m.figures]))); const wrong = figures(all); if (wrong.length) { bad++; wrong.forEach(w => console.log('FAIL geography ' + w)); } else console.log('     geography: figures in ' + Object.keys(all).length + ' missions match the data files'); }
    const need = named(app), have = await p.evaluate(() => Object.fromEntries(Object.entries(MISSION.list()).map(([k, m]) => [k, m.way ? m.way.name : null])));
    const missing = Object.keys(need).filter(k => have[k] !== need[k]), plain = [], wordy = [];
    const all = await p.$$eval('#lab-pick option', o => o.map(x => x.value));
    await share(all, async (p, id) => {
      await p.evaluate(id => { localStorage.clear(); openLab(id); }, id); await p.waitForTimeout(500); // as a newcomer sees it
      // touching, dragging and turning promise a picture: the board must draw shapes, not only words
      if (['touch', 'move', 'turn'].includes(have[id]) && await p.evaluate(() => document.querySelectorAll('#mission .way svg :is(rect, circle, ellipse, path, line, polygon)').length < 2)) wordy.push(id);
      if (!await p.evaluate(() => [...document.querySelectorAll('#lab-view svg, #lab-view canvas, #lab-view img')].some(e => { const r = e.getBoundingClientRect(); return r.width > 100 && r.height > 60; }))) plain.push(id);
    });
    // the right choice must not sit in the first place more than chance allows
    const first = await p.evaluate(() => { let n = 0, f = 0; for (const m of Object.values(MISSION.list())) { n++; if (WAY.order(m.ask, m.options)[0] === m.answer) f++; if (m.way && m.way.name === 'next') for (const st of m.way.options.steps) if (st.choices.length > 1) { n++; if (st.choices[WAY.order(st.ask, st.choices.map(c => c.text))[0]].right) f++; } } return [f, n]; });
    console.log('     ' + app + ': the right choice is shown first ' + first[0] + ' of ' + first[1] + ' times');
    if (first[1] >= 8 && first[0] / first[1] > 0.65) { bad++; console.log('FAIL ' + app + ' the right choice is usually first'); }
    console.log('     ' + app + ': ' + (Object.keys(need).length - missing.length) + ' of ' + Object.keys(need).length + ' hands-on lessons use their way; ' + plain.length + ' of ' + all.length + ' lessons have no picture' + (process.env.WHICH ? ': ' + plain.join(' ') : ''));
    if (wordy.length) { bad++; console.log('FAIL ' + app + ' promises a picture and shows only words: ' + wordy.join(' ')); }
    if (missing.length) { bad++; console.log('FAIL ' + app + ' needs a way to play: ' + missing.join(' ')); }
    for (const pg of pages) await pg.close(); srv.close();
  }));
  await b.close(); process.exit(bad ? 1 : 0);
})();
