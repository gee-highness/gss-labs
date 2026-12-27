// Is every syllabus point taught? A point counts only when its word shows in a lab or a lesson, not in a question, quiz option or answer.
// Run after building: node scripts/check_taught.cjs [--missing] [--report] [--selftest]   (needs playwright)
// own: in a lab or lesson linked to the topic. other: taught, but nowhere linked. untaught: nowhere.
// The crawl opens every lab, choice and study part. It can miss a screen, so look at each hit by hand. --report never fails.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const here = path.join(__dirname, '..'), GEO = fs.existsSync(here + '/ui/about.html'), root = here + (GEO ? '/dist' : '/site/app'), has = a => process.argv.includes(a);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let p = path.join(root, q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
// what a learner reads in one place: everything but questions, the report form and the line that only names syllabuses
const readBox = box => { const c = box.cloneNode(true); c.querySelectorAll('#cp-box, .report, .syl, #lab-syl, script, style').forEach(e => e.remove()); let t = ''; const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); while (w.nextNode()) t += ' ' + w.currentNode.data; for (const e of c.querySelectorAll('[aria-label]')) t += ' ' + e.getAttribute('aria-label'); return t; };
async function collect(p, boxSel) {
  return p.evaluate(async ({ boxSel, read }) => {
    const readBox = eval(read), box = document.querySelector(boxSel); if (!box) return ''; const wait = () => new Promise(z => setTimeout(z, 25));
    let text = readBox(box);
    const selects = () => [...box.querySelectorAll('select')].filter(s => !s.closest('#cp-box, .report'));
    for (let i = 0; i < selects().length; i++) { const n = selects()[i].options.length; for (let k = 0; k < Math.min(n, 80); k++) { const s = selects()[i]; if (!s) break; s.selectedIndex = k; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); await wait(); text += readBox(box); } }
    // step-through diagrams and "show" buttons
    for (const b of [...box.querySelectorAll('button')]) { if (b.closest('#cp-box, .report') || !b.isConnected || !/next|step|show|run|compare|build|draw|check|reveal|explain/i.test(b.textContent)) continue; for (let k = 0; k < 12 && b.isConnected && !b.disabled; k++) { b.click(); await wait(); text += readBox(box); if (!/next|step/i.test(b.textContent)) break; } }
    return text;
  }, { boxSel, read: '(' + readBox.toString() + ')' });
}
const norm = t => t.toLowerCase().replace(/\s+/g, ' ');
function points() {
  return fs.readFileSync(here + '/docs/SYLLABUS_POINTS.txt', 'utf8').split('\n').filter(l => l && l[0] !== '#').map(line => { const at = line.split('|'); return { key: at.slice(0, 3).join('|'), pts: at.slice(3).join('|').split(';').map(p => { const [name, find] = p.split('~'); return [name, new RegExp(/^\\b|^\(/.test(find || '') ? find : '\\b(?:' + (find || name).toLowerCase() + ')')]; }) }; });
}
srv.listen(0, async () => {
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), p = await (await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' })).newPage();
  p.on('dialog', d => d.dismiss());
  await p.goto('http://localhost:' + srv.address().port + '/'); await p.waitForSelector('#lab-pick option', { state: 'attached' }); await p.waitForTimeout(800);
  const where = new Map(), add = (id, t) => where.set(id, (where.get(id) || '') + ' ' + norm(t));
  const open = async id => { await p.evaluate(id => openLab(id), id); await p.waitForTimeout(250); };
  if (has('--selftest')) {
    await open((await p.$$eval('#lab-pick option', o => o.map(x => x.value)))[0]);
    await p.evaluate(() => { const B = document.getElementById('lab-body'), mk = (cls, id, w) => { const e = document.createElement('div'); e.className = cls; if (id) e.id = id; e.textContent = w; B.append(e); }; mk('note', '', 'zzfixturenote'); mk('card', 'cp-box', 'zzfixturequiz'); });
    const t = await collect(p, '#lab-body'), L = await p.evaluate(() => JSON.stringify((window.GL_LESSONS || window.GEO_LESSONS || []).map(l => ({ ...l, qs: [{ q: 'zzfixtureanswer' }], quiz: [['zzfixtureanswer']] })).map(lessonText => lessonText)));
    const lessons = lessonWords(JSON.parse(L).concat({ lab: 'x', notes: ['zzfixturelesson'], steps: [] })); await b.close(); srv.close();
    const ok = t.includes('zzfixturenote') && !t.includes('zzfixturequiz') && ![...lessons.values()].join(' ').includes('zzfixtureanswer') && lessons.get('x').includes('zzfixturelesson') && lessons.size > 10;
    console.log(ok ? 'check_taught self-test OK' : 'FAIL self-test: a lab note must count and a question must not'); process.exit(ok ? 0 : 1);
  }
  for (const id of await p.$$eval('#lab-pick option', o => o.map(x => x.value))) { await open(id); add(id, await p.innerText('#lab-title').catch(() => '')); add(id, await collect(p, '#lab-body')); }
  if (!GEO) for (const [id, tab] of [['gene', 'lab'], ['inherit', 'inherit'], ['evo', 'evo'], ['cancer', 'cancer'], ['med', 'med']]) { await p.evaluate(n => document.querySelector(`[role=tab][data-tab=${n}]`).click(), tab); await p.waitForTimeout(400); add(id, await collect(p, `[data-pane="${tab}"]`)); }
  for (const [id, t] of lessonWords(await p.evaluate(() => window.GL_LESSONS || window.GEO_LESSONS))) add(id, norm(t));
  const topics = await p.evaluate(() => window.GSS_TOPICS), all = [...where.values()].join(' '), left = [];
  let own = 0, total = 0;
  for (const { key, pts } of points()) {
    const [syl, g, name] = key.split('|'), row = ((topics[syl] || {})[g] || []).find(r => r[0] === name), mine = (row ? row[2] : []).map(id => where.get(id) || '').join(' ');
    for (const [pt, re] of pts) { total++; if (re.test(mine)) own++; else left.push([re.test(all) ? 'other' : 'untaught', key, pt, [...where].filter(([, t]) => re.test(t)).map(x => x[0]).join(' ')]); }
  }
  await b.close(); srv.close();
  if (has('--missing')) for (const x of left) console.log(x.join('\t'));
  const n = s => left.filter(x => x[0] === s).length, distinct = s => new Set(left.filter(x => x[0] === s).map(x => x[2])).size;
  console.log(`taught: ${own} of ${total} points own; ${n('other')} taught only elsewhere (${distinct('other')} different); ${n('untaught')} untaught (${distinct('untaught')} different)`);
  process.exit(left.length && !has('--report') ? 1 : 0);
});
// the reading parts of the lessons: title and steps or notes, never the questions
function lessonWords(list) { const m = new Map(); for (const l of list || []) m.set(l.lab, (m.get(l.lab) || '') + ' ' + [l.title, ...(l.steps || []), ...(l.notes || [])].join(' ')); return m; }
