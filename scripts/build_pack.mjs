// node scripts/build_pack.mjs <subject> <test|live> [number] [--changes "one line"] [--src folder] [--out folder] [--fixes id,id]
// Makes what the update site serves: files/<sha256> and <subject>/<channel>/manifest.json, ready to sign.
// The folder packed is the one the subject's installer is made from, so build the web app first.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SHELL_API = 1;
export const SHELLS = { genome: 'apps/desktop', geography: 'geography-lab/desktop', math: 'math-lab/desktop', physics: 'physics-lab/desktop', chemistry: 'chemistry-lab/desktop' };
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function number(at = new Date()) {
  return Number(at.toISOString().replace(/\D/g, '').slice(0, 12));
}

export function source(subject) {
  const tauri = join(root, SHELLS[subject], 'src-tauri');
  return resolve(tauri, JSON.parse(readFileSync(join(tauri, 'tauri.conf.json'), 'utf8')).build.frontendDist);
}

/** Ids of the suggested fixes already in this subject's words. */
function appliedFixes(subject) {
  const file = join(root, 'fixes/applied', subject + '.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
}

const list = (dir, under = '') => readdirSync(join(dir, under), { withFileTypes: true })
  .flatMap(e => (e.isDirectory() ? list(dir, under + e.name + '/') : [under + e.name]));

export function buildPack({ subject, channel, number: n = number(), src, out, changes = '', fixes = appliedFixes(subject) }) {
  if (!Object.hasOwn(SHELLS, subject)) throw new Error('unknown subject ' + subject);
  if (!['test', 'live'].includes(channel)) throw new Error('unknown channel ' + channel);
  src ||= source(subject);
  mkdirSync(join(out, 'files'), { recursive: true });
  mkdirSync(join(out, subject, channel), { recursive: true });
  const files = list(src).sort().map(path => {
    const data = readFileSync(join(src, path)), sha256 = createHash('sha256').update(data).digest('hex');
    writeFileSync(join(out, 'files', sha256), data);
    return { path, sha256, size: data.length };
  });
  if (!files.some(f => f.path === 'index.html')) throw new Error('no index.html in ' + src);
  const manifest = { subject, channel, number: n, min_shell: SHELL_API, changes, fixes, files };
  writeFileSync(join(out, subject, channel, 'manifest.json'), JSON.stringify(manifest));
  return manifest;
}

/** Writes <file>.sig with the secret key file. */
export function sign(file, secretKeyFile) {
  execFileSync('minisign', ['-S', '-s', secretKeyFile, '-m', file, '-x', file + '.sig'], { stdio: ['pipe', 'pipe', 'inherit'] });
}

/** A throwaway key pair for tests. Real keys are made by the owner (docs/UPDATES.md). */
export function testKeys(dir) {
  const pub = join(dir, 'test.pub'), secret = join(dir, 'test.key');
  execFileSync('minisign', ['-G', '-W', '-f', '-p', pub, '-s', secret], { stdio: 'pipe' });
  return { public: readFileSync(pub, 'utf8').trim().split('\n').pop(), secret };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = {};
  for (let i = args.length - 2; i >= 0; i--) if (args[i].startsWith('--')) opt[args[i].slice(2)] = args.splice(i, 2)[1];
  const [subject, channel, n] = args;
  const m = buildPack({ subject, channel, number: n ? Number(n) : undefined, src: opt.src, out: opt.out || join(root, 'out'), changes: opt.changes, fixes: opt.fixes?.split(',') });
  console.log(`${m.subject} ${m.channel} ${m.number}: ${m.files.length} files, ${m.files.reduce((s, f) => s + f.size, 0)} bytes`);
}
