/* Pelican Bagworks theme: global.js */
(function () {
  'use strict';

  // Custom elements used by the theme markup (no shadow DOM, behaviour attached below).
  ['sticky-header', 'details-modal', 'variant-radios', 'product-form', 'product-info', 'media-gallery',
   'product-recommendations', 'cart-drawer', 'localization-modal'].forEach(function (name) {
    if (!customElements.get(name)) customElements.define(name, class extends HTMLElement {});
  });

  document.documentElement.classList.remove('no-js');

  function onReady(fn) {
    if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  onReady(function () {
    // Promo banner close
    var promo = document.querySelector('[data-promo]');
    var promoClose = document.querySelector('[data-promo-close]');
    if (promo && promoClose) promoClose.addEventListener('click', function () { promo.classList.add('is-hidden'); });

    // Region modal: open on load, closes on backdrop / X / CTA
    var modal = document.querySelector('[data-region-modal]');
    if (modal) {
      document.querySelectorAll('[data-region-close]').forEach(function (el) {
        el.addEventListener('click', function () { modal.classList.remove('is-open'); });
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') modal.classList.remove('is-open'); });
      var openers = document.querySelectorAll('[data-open-region]');
      openers.forEach(function (b) { b.addEventListener('click', function () { modal.classList.add('is-open'); }); });
    }

    // Cart drawer
    var drawer = document.querySelector('[data-cart-drawer]');
    var cartIcon = document.getElementById('cart-icon-bubble');
    if (drawer) {
      var close = function () { drawer.classList.remove('is-open'); };
      document.querySelector('[data-cart-close]').addEventListener('click', close);
      drawer.addEventListener('click', function (e) { if (e.target === drawer) close(); });
      if (cartIcon) cartIcon.addEventListener('click', function (e) { e.preventDefault(); drawer.classList.add('is-open'); });
    }

    // Radio pill: toggles a scrolling "now playing" ticker
    var radio = document.querySelector('[data-radio]');
    if (radio) radio.addEventListener('click', function () {
      radio.setAttribute('aria-pressed', radio.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });

    // Newsletter
    var news = document.querySelector('[data-newsletter]');
    if (news) news.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = news.querySelector('input');
      input.value = 'THANK YOU';
      news.classList.add('is-done');
    });
  });
})();
