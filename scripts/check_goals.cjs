// Home words each mission goal as a question only when it reads right. Built apps are not needed: every goal is read from
// each app's missions.js, and the first words shown as written are listed so none slips through.
const fs = require('fs'), path = require('path'), assert = require('assert/strict'), { chromium } = require('playwright');
const repo = path.join(__dirname, '..'), home = fs.readFileSync(path.join(repo, 'shared/ui/home.js'), 'utf8');
const DO = new RegExp(home.match(/const DO = \/(.*)\/;/)[1]), ask = eval('(' + home.match(/const ask = (m => .*);/)[1] + ')');
// first words that are not something to do; a new word must go here or into DO in shared/ui/home.js
const NOT = new Set('0.5 1, 200 84 A An At Carts Every Figures For Forces Friction From Goats HBB How Hydro Hydrogen INS In It Large Light Living Of On One Seen Sides Ten The These This Three Two What Which Who With You Zinc'.split(' '));
const ROOT = { genome: 'site/app', math: 'site/math/app', physics: 'site/physics/app', chemistry: 'site/chemistry/app', geography: 'geography-lab/dist' };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
(async () => {
  const http = require('http'), browser = await chromium.launch(); let bad = 0;
  for (const app of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ROOT)) {
    const srv = http.createServer((q, r) => { let f = path.join(repo, ROOT[app], q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || '' }); r.end(e ? '' : d); }); });
    await new Promise(done => srv.listen(0, done));
    const p = await browser.newPage({ serviceWorkers: 'block' });
    await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForTimeout(900);
    const goals = await p.evaluate(() => Object.values(MISSION.list()).map(m => m.goal));
    const plain = goals.filter(goal => ask({ goal }) === goal), unknown = plain.map(g => g.split(/[\s,:]+/)[0]).filter(w => !NOT.has(w) && !DO.test(w + ' the'));
    for (const goal of goals) if (ask({ goal }) !== goal) assert.match(ask({ goal }), /^Can you [^.?!]*(\.\d[^.?!]*)*\?$/, app + ': ' + goal);
    if (unknown.length) bad++;
    console.log((unknown.length ? 'FAIL ' : 'ok   ') + app + ': ' + (goals.length - plain.length) + ' of ' + goals.length + ' goals asked as "Can you…?", ' + plain.length + ' shown as written' + (unknown.length ? '; new first words: ' + [...new Set(unknown)].join(' ') : ''));
    console.log('     first words shown as written: ' + [...new Set(plain.map(g => g.split(/[\s,:]+/)[0]))].sort().join(' '));
    await p.close(); srv.close();
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
