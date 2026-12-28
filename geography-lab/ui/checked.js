// Says under a lab's name whether a teacher has checked it (shared by every lab; keep the copies identical).
// The list comes from checked-data.js, written by scripts/sign_off.mjs: a sign-off is dropped when the words change.
(function () {
  function start() {
    const title = document.getElementById('lab-title'), pick = document.getElementById('lab-pick');
    if (!title || !pick) return;
    const mark = document.createElement('p');
    mark.className = 'checked-mark hint';
    const draw = () => {
      const s = (window.GSS_CHECKED || {})[pick.value];
      mark.textContent = s ? `Checked by a teacher, ${new Date(s.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}${s.name ? ' (' + s.name + ')' : ''}` : 'Not yet checked by a teacher';
      mark.hidden = !title.textContent.trim();
      if (title.nextElementSibling !== mark) title.after(mark);
    };
    new MutationObserver(draw).observe(title, { childList: true, characterData: true, subtree: true });
    draw();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
