/* app.js: Ardwell Library front end */
(function () {
  'use strict';

  var body = document.body;

  /* Menu overlay */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-menu]');
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  toggle.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Fade-up on scroll */
  var faders = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('faded'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    faders.forEach(function (el) { io.observe(el); });
  } else {
    faders.forEach(function (el) { el.classList.add('faded'); });
  }

  /* Back-to-top button */
  var back = document.querySelector('[data-backtop]');
  function onScroll() { back.classList.toggle('is-visible', window.scrollY > 600); }
  window.addEventListener('scroll', onScroll, { passive: true });
  back.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  onScroll();
})();
