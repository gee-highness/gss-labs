// Writes what the apps really ask into the rows of docs/MISSIONS.md. Usage: node scripts/sync_missions.cjs
const vm = require('vm'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), file = root + '/docs/MISSIONS.md';
let doc = fs.readFileSync(file, 'utf8'), n = 0;
// ids repeat across subjects (classify, shapes, vectors), so each app writes only inside its own section
const parts = doc.split(/^(?=## )/m);
for (const [d, title] of [['apps/desktop', 'Genome'], ['math-lab', 'Math'], ['physics-lab', 'Physics'], ['chemistry-lab', 'Chemistry'], ['geography-lab', 'Geography']]) {
  const at = parts.findIndex(x => x.startsWith('## ' + title)); if (at < 0) throw new Error('no section ' + title);
  vm.runInNewContext(fs.readFileSync(root + '/' + d + '/ui/missions.js', 'utf8'), { window: {}, MISSION: { list: () => new Proxy({}, { get: () => ({ way: { options: {} } }) }), add: (id, m) => {
    parts[at] = parts[at].replace(new RegExp('^(\\| `' + id + '` \\| [^|]+\\|)[^|]+\\|[^|]+\\|$', 'm'), (_, head) => { n++; return head + ' ' + m.goal.replace(/\.$/, '') + ' | ' + m.ask.replace(/\|/g, '/') + ' |'; });
  } } });
}
doc = parts.join('');
fs.writeFileSync(file, doc); console.log(n + ' rows');
