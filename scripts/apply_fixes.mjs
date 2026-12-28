// node scripts/apply_fixes.mjs: applies fixes/inbox/*.json (the review page's accepted.json) to content/<lab>.json.
// A fix whose old words no longer match is set aside in fixes/second-look.json, never applied blind.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHELLS } from './build_pack.mjs';

const read = (file, empty) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : empty);
const save = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const markup = s => /<[a-z!/]|&#|javascript:/i.test(s);

export function applyFixes(root) {
  const inbox = join(root, 'fixes/inbox'), applied = [], again = [], texts = {};
  const files = existsSync(inbox) ? readdirSync(inbox).filter(f => f.endsWith('.json')).sort() : [];
  for (const fix of files.flatMap(f => read(join(inbox, f)).fixes)) {
    const file = Object.hasOwn(SHELLS, fix.subject) && join(root, 'content', fix.subject + '.json');
    const text = file && (texts[fix.subject] ||= read(file, {}));
    const now = text && Object.hasOwn(text, fix.key) ? text[fix.key] : null;
    // the old words are the whole text, or one part of a question record
    const times = now && fix.old ? now.split(fix.old).length - 1 : 0;
    const why = !file ? 'no such subject'
      : now === null ? 'no such sentence'
        : now !== fix.old && !times ? 'the words have changed since'
          : now !== fix.old && times > 1 ? 'the words are there more than once'
            : typeof fix.new !== 'string' || !fix.new.trim() ? 'no new words'
              : now !== fix.old && fix.new.includes('|') ? 'has a | that would break the question'
                : markup(fix.new) && !markup(fix.old) ? 'has markup' : '';
    if (why) again.push({ ...fix, why });
    else { text[fix.key] = now === fix.old ? fix.new : now.split(fix.old).join(fix.new); applied.push(fix); }
  }
  const subjects = [...new Set(applied.map(f => f.subject))];
  mkdirSync(join(root, 'fixes/applied'), { recursive: true });
  for (const subject of subjects) {
    save(join(root, 'content', subject + '.json'), texts[subject]);
    // the ids travel in the update, so a teacher's device can say "Your fix is in"
    const ids = join(root, 'fixes/applied', subject + '.json');
    save(ids, [...new Set([...read(ids, []), ...applied.filter(f => f.subject === subject).map(f => String(f.id))])]);
  }
  if (again.length) save(join(root, 'fixes/second-look.json'), [...read(join(root, 'fixes/second-look.json'), []), ...again]);
  for (const f of files) rmSync(join(inbox, f));
  return { applied, again, subjects };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { applied, again, subjects } = applyFixes(join(fileURLToPath(import.meta.url), '../..'));
  console.error(`${applied.length} applied, ${again.length} for a second look`);
  for (const f of again) console.error(`  ${f.id} ${f.key}: ${f.why}`);
  console.log(subjects.join(' '));
}
