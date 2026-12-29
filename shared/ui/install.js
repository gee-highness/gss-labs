// "Install app" on the web versions: saves the whole lab for use without internet, then installs it.
// Not shown inside the installed app, a desktop installer or a page opened from a file.
(function () {
  const me = document.currentScript, mb = me && me.dataset.mb;
  if ((window.__TAURI__ && !window.__TAURI__.web) || location.protocol === 'file:' || !('serviceWorker' in navigator)) return;
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  let offer = null, bar, btn, msg;
  const say = t => { if (msg) msg.textContent = t; };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; });
  addEventListener('appinstalled', () => { say('Installed. Open it from your home screen or app list.'); if (btn) btn.hidden = true; });
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  const steps = () => apple ? 'To install: tap Share, then "Add to Home Screen".'
    : /Firefox/.test(navigator.userAgent) ? 'To install: open the browser menu, then "Install" or "Add to Home screen". On a computer, use Chrome or Edge.'
    : 'To install: open the browser menu, then "Install app" or "Add to Home screen".';
  async function install() {
    btn.disabled = true;
    say('Saving the lab on this device' + (mb ? ' (about ' + mb + ' MB)' : '') + '…');
    const prompt = offer; offer = null;
    let asked = null;
    if (prompt) { try { prompt.prompt(); asked = prompt.userChoice; } catch (e) { asked = null; } } // must run straight from the tap
    let saved = false;
    try { await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(no, 60000))]); saved = true; } catch (e) { /* slow or failed */ }
    if (saved && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    const choice = asked ? await asked : null;
    btn.disabled = false;
    if (!saved) return say('Could not save the lab. Check your internet and tap Install app again.');
    if (choice && choice.outcome === 'accepted') { btn.hidden = true; return say('Installed. It now works without internet.'); }
    say('Saved: it now works without internet. ' + (choice ? 'Tap Install app to try again.' : steps()));
  }
  function show() {
    bar = document.createElement('div'); bar.id = 'install-bar';
    bar.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:8px 0';
    btn = document.createElement('button'); btn.type = 'button'; btn.id = 'install-app'; btn.textContent = 'Install app'; btn.onclick = install;
    msg = document.createElement('span'); msg.className = 'hint'; msg.setAttribute('role', 'status'); msg.textContent = 'Use it without internet.';
    bar.append(btn, msg);
    // under Settings, so it is never in the way of the first screen
    const settings = document.querySelector('#me-settings') || document.querySelector('.prefs .pop, #pane-settings'), head = document.querySelector('body > header');
    settings ? settings.append(bar) : head ? head.after(bar) : document.body.prepend(bar);
  }
  // after the page has built its Me page
  document.readyState === 'complete' ? show() : addEventListener('load', show);
})();
