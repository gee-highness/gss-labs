// Is the text easy enough for its readers? Opens every lab, lesson, exam question and page in the built app and checks each sentence against the youngest grade it serves.
// Limits (words in a sentence, Flesch-Kincaid grade of the whole text, with that grade's own syllabus terms counted as two syllables at most): Gr 4-6: 15 and 6; Gr 7-9: 20 and 8; Gr 10-12: 24 and 10; beyond school: 28 and 12.
// Run after building: node scripts/check_reading.cjs [--all]   --all lists every sentence over the limit and the long words that are not syllabus terms
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const here = path.join(__dirname, '..'), GEO = fs.existsSync(here + '/ui/about.html'), root = here + (GEO ? '/dist' : '/site/app'), all = process.argv.includes('--all');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
const LIMIT = { 4: [15, 6], 7: [20, 8], 10: [24, 10], 13: [28, 12] }, band = g => g < 7 ? 4 : g < 10 ? 7 : g < 13 ? 10 : 13;
// words the syllabus itself makes learners know: from the learning points and topic names, plus the lab's own name
const POINTS = fs.readFileSync(here + '/docs/SYLLABUS_POINTS.txt', 'utf8').toLowerCase().split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|'));
const stem = w => w.replace(/(ies|s)$/, m => m === 'ies' ? 'y' : ''), TERMS = {}; for (const b of [4, 7, 10, 13]) TERMS[b] = new Set(POINTS.filter(p => (+p[1] || 10) < b + 3).flatMap(p => p.slice(2).join(' ').match(/[a-z]{4,}/g) || []).map(stem));
const count = w => { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|[^td]ed|[^laeiouy]e)$/, '').replace(/^y/, ''); return Math.max(1, (w.match(/[aeiouy]{1,2}/g) || []).length); };
const known = (w, g) => TERMS[g].has(stem(w.toLowerCase())), syl = (w, g) => known(w, g) ? Math.min(2, count(w)) : count(w);
const sentences = t => t.replace(/\b(e\.g|i\.e|Gr|approx|vs|Dr|St)\./g, '$1').replace(/(\d)[ \u00a0](?=\d{3})/g, '$1').split(/(?<=[.!?])[”")]*\s+|\n+/).map(s => s.trim()).filter(s => (s.match(/[A-Za-z]{2,}/g) || []).length >= 4);
const words = s => s.match(/[A-Za-z][A-Za-z’'-]*/g) || [];
const grade = (ss, g) => { const w = ss.flatMap(words); return w.length < 30 ? 0 : 0.39 * w.length / ss.length + 11.8 * w.reduce((a, x) => a + syl(x, g), 0) / w.length - 15.59; };
(async () => {
  await new Promise(r => srv.listen(0, r)); const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), url = 'http://localhost:' + srv.address().port + '/', opt = { reducedMotion: 'reduce', serviceWorkers: 'block' };
  const first = await (await b.newContext(opt)).newPage(); await first.goto(url); await first.waitForFunction(() => typeof openLab === 'function' && document.querySelector('.lablist button'));
  const { ids, T, L } = await first.evaluate(() => ({ ids: [...document.querySelectorAll('#lab-pick option')].map(o => o.value).filter(Boolean), T: window.GSS_TOPICS, L: (window.GL_LESSONS || window.GEO_LESSONS).map(l => ({ id: l.id, lab: l.lab, text: [...(l.steps || l.notes), ...(l.qs || l.quiz).flatMap(q => Array.isArray(q) ? [q[0]] : [q.q, q.why, q.model])].filter(x => typeof x === 'string') })) }));
  const young = {}; for (const g of Object.values(T)) for (const [k, rows] of Object.entries(g)) for (const [, , labs] of rows) for (const l of labs) young[l] = Math.min(young[l] || 99, +k <= 12 ? +k : k === 'adult' ? 13 : 10);
  young['#page'] = 7; young['#exam'] = 10; const got = {};
  await Promise.all([0, 1, 2, 3].map(async n => { const p = await (await b.newContext(opt)).newPage(); await p.goto(url); await p.waitForFunction(() => typeof openLab === 'function');
    for (let i = n; i < ids.length; i += 4) { await p.evaluate(id => openLab(id), ids[i]); await p.waitForTimeout(350);
      got[ids[i]] = await p.evaluate(() => [...document.querySelectorAll('#lab-body p, #lab-body li, #lab-body .note, #lab-body .hint, #cp-box legend, #cp-box p')].filter(e => !e.querySelector('p,li') && !e.closest('.report')).map(e => e.textContent)); } }));
  // pages everyone reads (Grade 7 limits), exam questions (Grade 10 limits) and the landing page
  const tabs = await first.$$eval('[role=tab][data-tab]', e => e.map(x => x.dataset.tab)), pages = {};
  for (const t of tabs) { await first.evaluate(t => document.querySelector(`[role=tab][data-tab="${t}"]`).click(), t); await first.waitForTimeout(500); pages[t] = await first.evaluate(t => [...document.querySelectorAll(`[data-pane="${t}"] p, [data-pane="${t}"] li, [data-pane="${t}"] .hint, [data-pane="${t}"] .note`)].filter(e => !e.querySelector('p,li') && !e.closest('#lab-body,#cp-box')).map(e => e.textContent), t); }
  const land = fs.readFileSync(here + (GEO ? '/ui/about.html' : '/site/index.html'), 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ''); pages.landing = (land.match(/<(p|li|h[1-3])[ >][\s\S]*?<\/\1>/g) || []).map(x => x.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' '));
  const exam = await first.evaluate(() => { const out = [], walk = (v, k) => { if (typeof v === 'string') { if (/ /.test(v)) out.push(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); }; for (const k of Object.keys(window)) if (/^(GL|GEO)_(?!LESSONS|TOPICS).*(NSC|EXAM|BANK|PAPER)/i.test(k)) walk(window[k]); return out; });
  await b.close(); srv.close(); let bad = 0, long = 0;
  const judge = (kind, id, lab, list) => { const g = band(young[lab] || 13), [max, top] = LIMIT[g], ss = [...new Set(list.flatMap(sentences))], over = ss.filter(s => words(s).length > max), f = grade(ss, g), hard = [...new Set(ss.flatMap(words).filter(w => w[0] === w[0].toLowerCase() && count(w) >= (g < 10 ? 4 : 5) && !known(w, g)))];
    if (!over.length && f <= top) return; bad++; long += over.length; console.log(`${kind} ${id} (${g === 13 ? 'beyond school' : 'Grade ' + (young[lab])}): reads at grade ${f.toFixed(1)}, limit ${top}; ${over.length} long sentence(s) over ${max} words`); if (all) { over.forEach(s => console.log(`   [${words(s).length}] ${s}`)); if (hard.length) console.log('   long words: ' + hard.join(', ')); } };
  for (const id of ids) judge('lab', id, id, got[id] || []); for (const l of L) judge('lesson', l.id, l.lab, l.text);
  for (const t in pages) judge('page', t, '#page', pages[t]); if (exam.length) judge('exam questions', 'all', '#exam', exam);
  console.log(bad ? `${bad} of ${ids.length + L.length} are too hard; ${long} long sentences` : `reading level OK: ${ids.length} labs and ${L.length} lessons`); process.exit(bad ? 1 : 0);
})();
