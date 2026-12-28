/* Pelican Bagworks theme: product-info.js */
(function () {
  'use strict';

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    var root = document.querySelector('product-info');
    if (!root) return;
    var product = {};
    try { product = JSON.parse(document.getElementById('ProductJSON-template--product__main').textContent); } catch (e) {}

    // Colour swatches -> colour name + price
    var swatches = root.querySelectorAll('[data-swatches] .swatch');
    var nameEl = root.querySelector('[data-colour-name]');
    var priceEl = root.querySelector('[data-price]');
    var selected = 'Harbour Blue';
    swatches.forEach(function (sw) {
      sw.addEventListener('click', function () {
        swatches.forEach(function (s) { s.classList.toggle('is-selected', s === sw); });
        selected = sw.dataset.colour;
        nameEl.textContent = selected;
        priceEl.textContent = sw.dataset.price;
      });
    });

    // Thumbnails -> scroll to media; active thumbnail follows scroll
    var thumbs = root.querySelectorAll('[data-thumbs] .thumbnail');
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        var target = document.getElementById(t.dataset.target);
        if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 23, behavior: 'smooth' });
      });
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          thumbs.forEach(function (t) { t.classList.toggle('is-active', t.dataset.target === en.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      root.querySelectorAll('.product__media-item').forEach(function (m) { io.observe(m); });
    }

    // Add to cart -> count + drawer
    var form = root.querySelector('[data-type="add-to-cart-form"]');
    var count = document.querySelector('[data-cart-count]');
    var drawer = document.querySelector('[data-cart-drawer]');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      count.textContent = String(parseInt(count.textContent, 10) + 1);
      var btn = form.querySelector('[data-add]');
      btn.classList.add('is-added'); btn.textContent = 'Added';
      setTimeout(function () { btn.classList.remove('is-added'); btn.textContent = 'Add To Cart'; }, 1600);
      if (drawer) {
        drawer.classList.remove('is-empty');
        drawer.querySelector('.drawer__empty').hidden = true;
        var line = drawer.querySelector('.drawer__item'); line.hidden = false;
        drawer.querySelector('[data-cart-line]').textContent = selected + (product.vendor ? '' : '');
        drawer.classList.add('is-open');
      }
    });
  });
})();
