/* Ponpoko Goods: site.js */
(function () {
  'use strict';

  var fixedBar = document.querySelector('.js-fixed-bar');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var show = window.pageYOffset > 220;
      fixedBar.classList.toggle('is-visible', show);
      fixedBar.setAttribute('aria-hidden', show ? 'false' : 'true');
      ticking = false;
    });
  }

  function openModal(id) {
    var m = document.querySelector('.js-modal[data-modal-id="' + id + '"]');
    if (!m) return;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    var input = m.querySelector('input');
    if (input) input.focus();
  }
  function closeModals() {
    document.querySelectorAll('.js-modal.is-open').forEach(function (m) {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.remove('no-js');
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.querySelectorAll('.js-search-trigger').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); openModal('search'); });
    });
    document.querySelectorAll('.js-modal-open').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); openModal(el.getAttribute('data-modal')); });
    });
    document.querySelectorAll('.js-modal-close').forEach(function (el) {
      el.addEventListener('click', closeModals);
    });
    document.querySelectorAll('.js-modal').forEach(function (m) {
      m.addEventListener('click', function (e) { if (e.target === m) closeModals(); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModals(); });

    // tiny cart: remembers a count per visitor
    var count = 0;
    try { count = parseInt(localStorage.getItem('ponpoko-cart') || '0', 10) || 0; } catch (err) {}
    document.querySelectorAll('.js-cart-count').forEach(function (el) { el.textContent = count; });
  });
})();
