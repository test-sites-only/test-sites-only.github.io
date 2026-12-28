// Cookie bar: remembers the choice, hides itself.
(function () {
  var bar = document.querySelector('[data-consent]');
  if (!bar) return;
  var saved = null;
  try { saved = localStorage.getItem('continue-consent'); } catch (e) {}
  if (saved) { bar.classList.add('is-closed'); return; }
  bar.querySelectorAll('button[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('continue-consent', b.getAttribute('data-consent')); } catch (e) {}
      bar.classList.add('is-closed');
    });
  });
})();
