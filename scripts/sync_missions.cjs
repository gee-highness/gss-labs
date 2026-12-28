// Writes what the apps really ask into the rows of docs/MISSIONS.md. Usage: node scripts/sync_missions.cjs
const vm = require('vm'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), file = root + '/docs/MISSIONS.md';
let doc = fs.readFileSync(file, 'utf8'), n = 0;
for (const d of ['apps/desktop', 'math-lab', 'physics-lab', 'chemistry-lab', 'geography-lab']) {
  vm.runInNewContext(fs.readFileSync(root + '/' + d + '/ui/missions.js', 'utf8'), { MISSION: { add: (id, m) => {
    doc = doc.replace(new RegExp('^(\\| `' + id + '` \\| [^|]+\\|)[^|]+\\|[^|]+\\|$', 'm'), (_, head) => { n++; return head + ' ' + m.goal.replace(/\.$/, '') + ' | ' + m.ask.replace(/\|/g, '/') + ' |'; });
  } } });
}
fs.writeFileSync(file, doc); console.log(n + ' rows');
