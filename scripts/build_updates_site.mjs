// node scripts/build_updates_site.mjs <releases folder> <site folder>
// The releases folder holds one folder per GitHub release with its files: content-<subject>-<number> and apps-latest.
// Out comes the whole static update site. It is rebuilt from the releases every time, so the releases are the record.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export function buildSite(releases, site) {
  const content = readdirSync(releases).map(tag => ({ tag, m: tag.match(/^content-([a-z]+)-(\d+)$/) })).filter(r => r.m)
    .map(r => ({ dir: join(releases, r.tag), subject: r.m[1], number: Number(r.m[2]) })).sort((a, b) => b.number - a.number);
  mkdirSync(join(site, 'files'), { recursive: true });
  for (const subject of new Set(content.map(r => r.subject))) {
    for (const channel of ['test', 'live']) {
      const have = content.filter(r => r.subject === subject && existsSync(join(r.dir, channel + '.manifest.json.sig')));
      if (!have.length) continue;
      const to = join(site, subject, channel);
      mkdirSync(to, { recursive: true });
      for (const end of ['', '.sig']) copyFileSync(join(have[0].dir, `${channel}.manifest.json${end}`), join(to, 'manifest.json' + end));
      // the one before stays too, for a download that is half way through
      for (const [i, r] of have.slice(0, 2).entries()) {
        const tmp = mkdtempSync(join(tmpdir(), 'pack-'));
        execFileSync('unzip', ['-q', join(r.dir, 'pack.zip'), 'files/*', '-d', tmp]);
        for (const { sha256 } of JSON.parse(readFileSync(join(r.dir, channel + '.manifest.json'), 'utf8')).files) {
          if (!/^[0-9a-f]{64}$/.test(sha256)) throw new Error('bad hash in ' + r.dir);
          if (existsSync(join(tmp, 'files', sha256))) copyFileSync(join(tmp, 'files', sha256), join(site, 'files', sha256));
          else if (!i) throw new Error(`${r.dir} is missing file ${sha256}`);
        }
        rmSync(tmp, { recursive: true });
      }
    }
  }
  const apps = join(releases, 'apps-latest');
  for (const name of existsSync(apps) ? readdirSync(apps) : []) {
    const m = name.match(/^latest-([A-Za-z0-9.-]+)\.json(\.sig)?$/);
    if (!m) continue;
    mkdirSync(join(site, 'apps', m[1]), { recursive: true });
    copyFileSync(join(apps, name), join(site, 'apps', m[1], 'latest.json' + (m[2] || '')));
  }
  writeFileSync(join(site, 'vercel.json'), JSON.stringify({ headers: [{ source: '/(.*)(manifest|latest).json(.*)', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }] }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) buildSite(...process.argv.slice(2));
