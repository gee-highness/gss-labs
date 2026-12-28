// "Updates and sharing" (shared by every lab app; keep the copies identical). Only inside the installed app.
// Nothing is checked or downloaded until a person taps. Spec: docs/superpowers/specs/2026-12-28-lab-content-updates-design.md
(function () {
  const T = window.__TAURI__;
  if (!T || T.web) return; // the website has a shim of its own: nothing to update there
  const I = (cmd, args) => T.core.invoke(cmd, args);
  const NAMES = { genome: 'Genome', geography: 'Geography', math: 'Maths', physics: 'Physics', chemistry: 'Chemistry' };
  const name = s => NAMES[s] || s;
  const el = (t, a, ...k) => { const e = document.createElement(t); for (const n in a) n === 'text' ? e.textContent = a[n] : n.startsWith('on') ? e[n] = a[n] : a[n] !== false && a[n] != null && e.setAttribute(n, a[n] === true ? '' : a[n]); e.append(...k.flat().filter(x => x != null && x !== false)); return e; };
  const button = (text, onclick, primary, more = {}) => el('button', { type: 'button', text, onclick, class: primary ? 'primary' : null, ...more });
  const size = n => (n >= 1e6 ? +(n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB');
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const channel = () => (load('upd-testing', false) ? 'test' : 'live');

  let dialog, status = [], info = { mobile: false }, found = null, app = null, preview = null, fileBytes = null;
  let busy = null, message = '', retry = null, done = null, room = null, roomTimer = 0;

  const say = (text, again = null) => { message = text; retry = again; render(); };
  // every action goes through here, so a failure is always shown in words
  const run = async (fn, again) => { message = ''; retry = null; try { await fn(); } catch (e) { busy = null; say(String(e), again); } };

  const ago = t => { const d = Math.floor((Date.now() - t) / 864e5); return d < 1 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; };
  const day = iso => new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  const check = () => run(async () => {
    busy = { check: true }; render();
    // the app's own version is asked first and on its own: neither answer is lost when the other fails
    try { app = await I('app_check'); } catch (e) { app = null; }
    const list = await I('update_check', { channel: channel() });
    found = list; save('upd-checked', Date.now()); busy = null; render();
  }, check);

  const update = list => run(async () => {
    const total = list.reduce((s, f) => s + f.size, 0);
    if (!await I('free_space_ok', { size: total })) return say(`There is not enough space for ${size(total)}. Free some space and try again.`);
    busy = { total, before: 0, now: 0 }; render();
    const stop = await T.event.listen('lab-update-progress', e => { if (busy) { busy.now = busy.before + e.payload.done; const bar = dialog.querySelector('progress'), words = dialog.querySelector('.upd-progress'); if (bar) { bar.value = busy.now; words.textContent = `${size(busy.now).replace(/ .B$/, '')} of ${size(total)}`; } } });
    try {
      for (const f of list) { await I('update_apply', { subject: f.subject, channel: channel() }); busy.before += f.size; }
    } finally { stop(); }
    busy = null;
    await reloadWith(list.map(f => ({ subject: f.subject, changes: f.changes })));
  }, () => update(list));

  // the new screens only show after a reload; say afterwards what changed
  const reloadWith = async done => { sessionStorage.setItem('upd-done', JSON.stringify(done)); await I('update_reload'); };

  const undo = () => run(async () => {
    for (const d of done) await I('update_undo', { subject: d.subject });
    done = null; await I('update_reload');
  });

  const pick = input => run(async () => {
    const file = input.files[0];
    if (!file) return;
    fileBytes = new Uint8Array(await file.arrayBuffer());
    preview = { size: file.size, items: await I('update_preview', fileBytes) };
    render();
  });

  const importFile = () => run(async () => {
    const loaded = (await I('update_import', fileBytes)).filter(i => i.outcome === 'will_load');
    preview = fileBytes = null;
    if (!loaded.length) return say('Nothing was loaded.');
    await reloadWith(loaded.map(i => ({ subject: i.subject, changes: i.changes })));
  });

  const share = () => run(async () => {
    const subjects = status.length > 1 ? [...dialog.querySelectorAll('input[name=share]:checked')].map(i => i.value) : status.map(s => s.subject);
    if (!subjects.length) return say('Tick a subject to share.');
    const saved = await I('update_export', { subjects });
    say(saved ? (info.mobile ? 'Choose where to send it in the share menu.' : `Saved ${saved}. Send it, or copy it to a memory stick.`) : '');
  });

  const fetchNearby = () => run(async () => {
    const address = dialog.querySelector('input[name=address]').value, code = dialog.querySelector('input[name=code]').value;
    save('upd-teacher', address);
    const items = await I('class_fetch', { address, code });
    const loaded = items.filter(i => i.outcome === 'will_load');
    if (!loaded.length) return say(items.find(i => i.message)?.message || 'You already have these lessons.');
    await reloadWith(loaded.map(i => ({ subject: i.subject, changes: i.changes })));
  });

  const startClass = () => run(async () => {
    room = { ...await I('class_start'), count: 0 }; render();
    const count = async () => { if (!room) return; room.count = await I('class_count'); const p = dialog.querySelector('.upd-count'); if (p) p.textContent = devices(room.count); };
    await count(); roomTimer = setInterval(count, 3000);
  });
  const devices = n => `${n} ${n === 1 ? 'device has' : 'devices have'} asked for the lessons.`;
  const stopClass = () => { if (!room) return; room = null; clearInterval(roomTimer); I('class_stop'); render(); };

  // drawing

  const fixIsIn = () => {
    const sent = load('fix-sent', []), have = new Set(status.flatMap(s => s.fixes));
    return sent.filter(f => have.has(f.id)).map(f => el('p', { class: 'upd-note' }, el('b', { text: 'Your fix is in. ' }), `“${f.words}” Thank you.`));
  };

  function rows() {
    return status.map(s => {
      const f = found?.find(x => x.subject === s.subject);
      const where = f && !f.needs_app ? f.changes : s.date ? 'Updated ' + day(s.date) : 'Came with the app';
      const right = f?.needs_app ? el('span', { class: 'hint', text: 'New lessons need the newer app.' })
        : f ? button('Update ' + size(f.size), () => update([f]), found.length === 1, { 'aria-label': null, disabled: !!busy })
          : found ? el('span', { text: 'Up to date' }) : null;
      return el('li', { class: 'upd-row' }, el('span', {}, el('b', { text: name(s.subject) }), el('br', {}), el('span', { class: 'hint', text: where })), right);
    });
  }

  function online() {
    const ready = (found || []).filter(f => !f.needs_app), checked = load('upd-checked', 0);
    return [
      el('p', { text: 'Best: update here yourself, over the internet.' }),
      el('ul', { class: 'upd-list' }, rows()),
      busy?.total != null && el('div', {}, el('progress', { max: busy.total, value: busy.now, 'aria-label': 'Downloading' }), el('p', { class: 'hint upd-progress', text: `0 of ${size(busy.total)}` }), button('Cancel', () => I('update_cancel'))),
      el('div', { class: 'upd-bar' },
        ready.length > 1 && !busy && button('Update all ' + size(ready.reduce((s, f) => s + f.size, 0)), () => update(ready), true),
        button(busy?.check ? 'Checking…' : 'Check for updates', check, !found, { disabled: !!busy }),
        el('span', { class: 'hint', text: checked ? 'Last checked ' + ago(checked) : 'Not checked yet' })),
      app && el('div', { class: 'upd-app' }, el('span', {}, el('b', { text: `A new version of the app is out (${size(app.size)})` }), el('br', {}), el('span', { class: 'hint', text: 'It opens in your browser. Then install it.' })), button('Get it', () => run(() => I('app_download')))),
    ];
  }

  function fromFile() {
    const can = status.filter(s => s.shareable), all = can.reduce((s, x) => s + x.size, 0);
    const input = el('input', { type: 'file', accept: info.mobile ? null : '.labupdate', hidden: true, onchange: e => pick(e.target) });
    const words = { will_load: 'newer than yours: will load', not_in_app: 'not part of this app: skipped', already_have: 'you already have this: skipped' };
    const will = preview?.items.filter(i => i.outcome === 'will_load') || [];
    return el('details', { class: 'upd-files', open: preview && true }, el('summary', { text: 'No internet? Use a file' }),
      status.length > 1 && el('fieldset', {}, el('legend', { text: 'What to share' }), status.map(s => el('label', { class: 'chk' }, el('input', { type: 'checkbox', name: 'share', value: s.subject, checked: s.shareable, disabled: !s.shareable }), ' ' + name(s.subject) + (s.shareable ? ` (${size(s.size)})` : ': nothing to share yet. Update first.')))),
      el('div', { class: 'upd-bar' }, button('Load a file', () => input.click()), button('Share lessons', share, false, { disabled: !can.length }), input),
      el('p', { class: 'hint', text: can.length ? `A shared file holds lessons only, no names or marks. Up to ${size(all)}.` : 'Nothing to share yet. Update first.' }),
      preview && el('div', { class: 'upd-preview' }, el('h3', { text: `This file has (${size(preview.size)})` }),
        el('ul', {}, preview.items.map(i => el('li', {}, el('b', { text: name(i.subject) + ' ' }), words[i.outcome] || i.message))),
        el('div', { class: 'upd-bar' }, will.length > 0 && button('Load ' + will.map(i => name(i.subject)).join(' and '), importFile, true), button('Cancel', () => { preview = fileBytes = null; render(); }))));
  }

  function teachers() {
    return el('details', { class: 'upd-teachers', open: room && true }, el('summary', { text: 'For teachers' }),
      el('h3', { text: 'Share with a class' }),
      el('p', { class: 'hint', text: 'Same Wi-Fi. No internet needed.' }),
      !info.mobile && (room ? el('div', {}, el('p', { text: 'Learners type this:' }), el('p', { class: 'upd-code' }, el('b', { text: room.address }), el('br', {}), 'Code ', el('b', { text: room.code })), el('p', { class: 'hint upd-count', role: 'status', text: devices(room.count) }), button('Stop sharing', stopClass))
        : button('Share with my class', startClass)),
      el('div', { class: 'upd-join' }, el('label', {}, 'Teacher’s address ', el('input', { name: 'address', value: load('upd-teacher', ''), autocomplete: 'off' })), el('label', {}, 'Code ', el('input', { name: 'code', autocomplete: 'off', size: '8' })), el('br', {}), button('Get from a teacher nearby', fetchNearby)),
      el('h3', { text: 'Fix a mistake' }),
      el('p', {}, button('Suggest a fix', () => { dialog.close(); window.GSS_FIX?.start(status); }, false, { disabled: !window.GSS_FIX })),
      el('h3', { text: 'Test copies' }),
      el('label', { class: 'chk' }, el('input', { type: 'checkbox', name: 'testing', checked: load('upd-testing', false), onchange: e => { save('upd-testing', e.target.checked); found = null; render(); } }), ' Try lessons before learners get them'));
  }

  function render() {
    if (!dialog) return;
    // keep what was opened and typed
    const open = [...dialog.querySelectorAll('details[open]')].map(d => d.className), typed = Object.fromEntries([...dialog.querySelectorAll('.upd-join input')].map(i => [i.name, i.value]));
    const focused = document.activeElement?.closest?.('dialog') === dialog ? document.activeElement.textContent : null;
    dialog.replaceChildren(...[
      el('div', { class: 'upd-head' }, el('h2', { id: 'upd-title', text: 'Updates and sharing' }), button('Close', () => dialog.close())),
      done && el('div', { class: 'upd-done upd-note', role: 'status' }, done.map(d => el('p', {}, el('b', { text: name(d.subject) + ': Updated. ' }), d.changes)), button('Undo', undo)),
      ...fixIsIn(),
      ...online().filter(Boolean),
      el('p', { class: 'upd-msg', role: 'status', text: message }),
      retry && button('Try again', retry),
      fromFile(), teachers()].filter(Boolean));
    for (const d of dialog.querySelectorAll('details')) if (open.includes(d.className)) d.open = true;
    for (const i of dialog.querySelectorAll('.upd-join input')) if (typed[i.name] != null) i.value = typed[i.name];
    if (focused) [...dialog.querySelectorAll('button,summary')].find(b => b.textContent === focused)?.focus();
  }

  async function show() {
    if (!dialog.open) dialog.showModal();
    await run(async () => { [status, info] = await Promise.all([I('update_status'), I('lab_info')]); window.GSS_UPDATE = status.map(s => s.subject + ' ' + s.number).join(', '); render(); });
  }

  const CSS = `#upd{width:min(640px,100% - 16px);max-height:calc(100% - 16px);border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:16px}#upd::backdrop{background:rgb(0 0 0/.5)}
.upd-head,.upd-bar,.upd-row,.upd-app{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between}.upd-bar{justify-content:flex-start;margin:10px 0}.upd-head h2{margin:0}
.upd-list{list-style:none;padding:0;margin:0}.upd-row,.upd-app{border-top:1px solid var(--line);padding:10px 0}.upd-note{background:var(--good-bg);color:var(--good);border-radius:var(--r);padding:8px 12px}
.upd-code{font-size:1.6rem;overflow-wrap:anywhere}#upd progress{width:100%}#upd fieldset{border:1px solid var(--line);border-radius:var(--r)}#upd .upd-msg:empty{display:none}#upd input:not([type=checkbox]){max-width:100%}`;

  function start() {
    document.head.append(el('style', { text: CSS }));
    dialog = el('dialog', { id: 'upd', 'aria-labelledby': 'upd-title' });
    dialog.addEventListener('close', stopClass);
    document.body.append(dialog);
    const home = document.querySelector('[data-pane="labs"]') || document.querySelector('main');
    home.append(el('p', { class: 'upd-open' }, button('Updates and sharing', show)));
    // the first screen is drawn and no script failed (words.js counts): this version works. Otherwise it rolls back.
    requestAnimationFrame(() => requestAnimationFrame(() => { if (!window.GSS_ERRORS) I('update_confirm', { subject: null }).catch(() => { }); }));
    run(async () => {
      [status, info] = await Promise.all([I('update_status'), I('lab_info')]);
      window.GSS_UPDATE = status.map(s => s.subject + ' ' + s.number).join(', ');
      const after = sessionStorage.getItem('upd-done');
      if (after) { sessionStorage.removeItem('upd-done'); done = JSON.parse(after); await show(); }
      const bytes = new Uint8Array(await I('update_opened'));
      if (bytes.length && !sessionStorage.getItem('upd-opened')) { sessionStorage.setItem('upd-opened', '1'); fileBytes = bytes; preview = { size: bytes.length, items: await I('update_preview', bytes) }; await show(); }
    });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
