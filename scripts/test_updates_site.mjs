// node scripts/test_updates_site.mjs: the update site is put together from releases, and latest.json lists every platform.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildPack } from './build_pack.mjs';
import { latest } from './latest_json.mjs';
import { buildSite } from './build_updates_site.mjs';

const dir = mkdtempSync(join(tmpdir(), 'site-'));
const releases = join(dir, 'releases'), site = join(dir, 'site');

function release(n, channels, body) {
  const src = join(dir, 'src' + n), out = join(dir, 'out' + n), tag = join(releases, 'content-math-' + n);
  mkdirSync(src, { recursive: true }); mkdirSync(tag, { recursive: true });
  writeFileSync(join(src, 'index.html'), body);
  const m = buildPack({ subject: 'math', channel: 'test', number: n, src, out });
  execFileSync('zip', ['-qr', join(tag, 'pack.zip'), 'files'], { cwd: out });
  for (const c of channels) {
    writeFileSync(join(tag, c + '.manifest.json'), JSON.stringify({ ...m, channel: c }));
    writeFileSync(join(tag, c + '.manifest.json.sig'), 'sig ' + c + n);
  }
  return m.files[0].sha256;
}
const one = release(202601010000, ['test', 'live'], 'one');
const two = release(202601020000, ['test', 'live'], 'two');
const three = release(202601030000, ['test'], 'three');
const old = release(202512010000, ['test', 'live'], 'zero');
mkdirSync(join(releases, 'apps-latest'));
writeFileSync(join(releases, 'apps-latest', 'latest-org.x.json'), '{}');
writeFileSync(join(releases, 'apps-latest', 'latest-org.x.json.sig'), 'sig');

buildSite(releases, site);
const read = p => readFileSync(join(site, p), 'utf8');
assert.equal(JSON.parse(read('math/live/manifest.json')).number, 202601020000);
assert.equal(JSON.parse(read('math/test/manifest.json')).number, 202601030000);
assert.equal(read('math/live/manifest.json.sig'), 'sig live202601020000');
for (const [hash, body] of [[one, 'one'], [two, 'two'], [three, 'three']]) assert.equal(read('files/' + hash), body);
assert.ok(!existsSync(join(site, 'files', old)), 'files nobody can ask for are left out');
assert.equal(read('apps/org.x/latest.json'), '{}');
assert.equal(read('apps/org.x/latest.json.sig'), 'sig');
assert.match(read('vercel.json'), /no-cache/);

const asset = (name, size) => ({ name, size, url: 'https://github.test/dl/' + name });
assert.deepEqual(latest('1.2.0', [asset('Lab_1.2.0_amd64.deb', 1), asset('Lab_1.2.0_amd64.AppImage', 2), asset('Lab_1.2.0_x64_en-US.msi', 3), asset('Lab_1.2.0_x64-setup.exe', 4),
  asset('Lab_1.2.0_universal.dmg', 5), asset('Lab-android.apk', 6), asset('lab-offline.zip', 7)]), {
  version: '1.2.0',
  platforms: {
    linux: { url: 'https://github.test/dl/Lab_1.2.0_amd64.AppImage', size: 2 },
    windows: { url: 'https://github.test/dl/Lab_1.2.0_x64-setup.exe', size: 4 },
    macos: { url: 'https://github.test/dl/Lab_1.2.0_universal.dmg', size: 5 },
    android: { url: 'https://github.test/dl/Lab-android.apk', size: 6 },
  },
});
assert.throws(() => latest('1.0.0', [asset('lab-offline.zip', 7)]), /installer/);
rmSync(dir, { recursive: true });
console.log('update site: newest live and test copies, their files, and every installer with its size');
