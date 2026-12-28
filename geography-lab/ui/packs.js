// Checksummed content packs (same layout as Genome Lab: format 1, sections with SHA-256). Declarative only: a pack never runs code.
(function () {
  async function sha256(text) { if (!(window.crypto && crypto.subtle)) return null; const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  async function readPack(pack) {
    if (!pack || pack.format !== 1 || !Array.isArray(pack.sections)) throw new Error('This is not a Geography Lab content pack (format 1).');
    const data = {}; let checked = true;
    for (const s of pack.sections) { const d = await sha256(s.text); if (d === null) checked = false; else if (d !== s.sha256) throw new Error('Checksum mismatch in section "' + s.name + '": the file is damaged or was changed.'); data[s.name] = JSON.parse(s.text); }
    return { name: pack.name || 'pack', version: pack.version || '?', verified: checked, data };
  }
  window.GEO_PACKS = { readPack, sha256 };
})();
