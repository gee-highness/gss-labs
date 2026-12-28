// The words of each lab live in content/<subject>.json. The app reads them from words.js.
//   node scripts/words.mjs <subject> <folder>   writes <folder>/words.js   (web builds)
//   node scripts/words.mjs all                  refreshes the committed copies the desktop app and check them in CI
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(fileURLToPath(import.meta.url), '../..');
/** Where each subject's lessons and questions are. */
export const CONTENT = {
  genome: { dir: 'apps/desktop/ui', files: ['checkpoints.js', 'lessons-data.js', 'nsc-bank.js', 'exam-bio.js', 'exam-topics.js', 'labs*.js', 'explorers/*.js'] },
  geography: { dir: 'geography-lab/ui', files: ['checkpoints.js', 'labs*.js', 'lessons-deep.js', 'exam-labs.js', 'exam-long.js', 'papers.js', 'explorers/sets.js'] },
  math: { dir: 'math-lab/ui', files: ['labs/*.js', 'papers.js', 'proofs.js', 'explorers/sets.js'] },
  physics: { dir: 'physics-lab/ui', files: ['labs/*.js', 'papers.js', 'explorers/sets.js'] },
  chemistry: { dir: 'chemistry-lab/ui', files: ['labs/*.js', 'papers.js', 'explorers/sets.js'] },
};

export function words(subject) {
  const file = join(root, 'content', subject + '.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

let all;
/** A lab file with its words put back, for scripts that run or search the code. */
export function expand(source) {
  all ||= Object.assign({}, ...Object.keys(CONTENT).map(words));
  return source.replace(/WORDS\['([a-z]+\.\d+)'\]/g, (whole, k) => (k in all ? "'" + all[k].replace(/[\\']/g, '\\$&').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + "'" : whole));
}

// it loads first, so it also counts script errors: a downloaded version with any is not kept (updates.js)
export const script = subject => `window.GSS_ERRORS = 0; addEventListener('error', () => window.GSS_ERRORS++);\nwindow.WORDS = ${JSON.stringify(words(subject)).replace(/</g, '\\u003c')};\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [subject, folder] = process.argv.slice(2);
  if (subject === 'all') for (const [s, { dir }] of Object.entries(CONTENT)) writeFileSync(join(root, dir, 'words.js'), script(s));
  else writeFileSync(join(folder, 'words.js'), script(subject));
}
