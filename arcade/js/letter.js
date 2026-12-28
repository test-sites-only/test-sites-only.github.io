// Newsletter form: no network, just a friendly confirmation.
(function () {
  var f = document.querySelector('[data-letter]');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.querySelector('[data-letter-note]').textContent = 'Thanks! Check your inbox to confirm.';
    f.reset();
  });
})();
