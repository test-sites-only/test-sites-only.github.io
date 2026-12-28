// Index filters: dropdown pills narrow the game list; count updates.
(function () {
  var rows = Array.prototype.slice.call(document.querySelectorAll('.slot[data-genre]'));
  var state = { genre: '', era: '', ctl: '', state: '' };
  var shown = document.querySelector('[data-shown]');

  function inEra(year, era) {
    if (!era) return true;
    var p = era.split('-');
    return year >= +p[0] && year <= +p[1];
  }
  function apply() {
    var n = 0;
    rows.forEach(function (r) {
      var ok = (!state.genre || r.dataset.genre === state.genre) &&
               inEra(+r.dataset.year, state.era) &&
               (!state.ctl || r.dataset.ctl.indexOf(state.ctl) > -1) &&
               (!state.state || r.dataset.state === state.state);
      r.classList.toggle('is-hidden', !ok);
      if (ok) n++;
    });
    shown.textContent = n;
  }
  function closeAll() { document.querySelectorAll('.drop-list').forEach(function (p) { p.hidden = true; }); }

  document.querySelectorAll('[data-dd]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var pop = document.querySelector('[data-pop="' + btn.dataset.dd + '"]');
      var open = pop.hidden;
      closeAll();
      pop.hidden = !open;
    });
  });
  document.querySelectorAll('[data-f]').forEach(function (opt) {
    opt.addEventListener('click', function () {
      state[opt.dataset.f] = opt.dataset.v;
      document.querySelector('[data-dd="' + opt.dataset.f + '"]').classList.toggle('is-set', !!opt.dataset.v);
      closeAll(); apply();
    });
  });
  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  var top = document.querySelector('[data-top]');
  if (top) top.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo(0, 0); });
})();
