// gh release view <tag> --json assets | node scripts/latest_json.mjs <lab folder> <out folder>
// Writes latest-<app id>.json: the version and, for each kind of device, where the installer is and how big it is.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const WANTED = { linux: ['.AppImage', '.deb'], windows: ['.exe', '.msi'], macos: ['.dmg'], android: ['.apk'] };

export function latest(version, assets) {
  const platforms = {};
  for (const [platform, ends] of Object.entries(WANTED)) {
    const found = ends.map(end => assets.find(a => a.name.endsWith(end))).find(Boolean);
    if (found) platforms[platform] = { url: found.url, size: found.size };
  }
  if (!Object.keys(platforms).length) throw new Error('this release has no installer');
  return { version, platforms };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [lab, out] = process.argv.slice(2);
  const conf = JSON.parse(readFileSync(join(lab, 'src-tauri/tauri.conf.json'), 'utf8'));
  const { assets } = JSON.parse(readFileSync(0, 'utf8'));
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, `latest-${conf.identifier}.json`), JSON.stringify(latest(conf.version, assets)));
}
