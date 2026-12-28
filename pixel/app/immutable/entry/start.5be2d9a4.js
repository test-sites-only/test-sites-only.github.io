// Ida Marlow: client runtime (hand-written; mirrors a SvelteKit prerendered page hydrating)
(function () {
  'use strict';
  var root = document.querySelector('.page');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // cards tilt in from the bottom the first time they enter the viewport (and stay in)
  var items = $$('.wall-item');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (it) { io.observe(it); });
  } else {
    root.classList.add('no-io');
  }

  // live clocks
  function fmt(d) {
    var h = d.getUTCHours(), m = d.getUTCMinutes(), ap = h < 12 ? 'AM' : 'PM';
    h = h % 12 || 12;
    return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function tick() {
    var now = Date.now();
    $$('[data-tz]').forEach(function (el) {
      el.textContent = fmt(new Date(now + (+el.getAttribute('data-tz')) * 60000));
    });
    var local = $('[data-clock-local]');
    if (local) {
      var d = new Date(now + 60 * 60000);
      local.innerHTML = months[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear() + '<br>' +
        d.getUTCHours() + ':' + (d.getUTCMinutes() < 10 ? '0' : '') + d.getUTCMinutes();
    }
  }
  tick(); setInterval(tick, 30000);

  // case-study overlay
  var cases = {};
  try { cases = JSON.parse($('[data-sveltekit-cases]').textContent); } catch (e) {}
  var ov = $('[data-overlay]');
  function open(id) {
    var c = cases[id]; if (!c) return;
    $('[data-ov-title]').textContent = c.t;
    $('[data-ov-img]').src = c.i;
    $('[data-ov-body]').textContent = c.b;
    ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false');
  }
  $$('[data-case]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(a.getAttribute('data-case')); });
  });
  $('[data-close]').addEventListener('click', function (e) {
    e.preventDefault(); ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true');
  });
})();
