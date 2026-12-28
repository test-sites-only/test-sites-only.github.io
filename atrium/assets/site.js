/* MAPLA: site.js (vanilla, no dependencies) */
(function () {
  'use strict';

  function onReady(fn) {
    if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  // Sticky nav: add .stuck once the header has scrolled away (shows the small arch mark)
  function stickyNav() {
    var nav = document.querySelector('[data-sticky-nav]');
    var header = document.querySelector('.site-header');
    if (!nav || !header || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('stuck', !entries[0].isIntersecting);
    }).observe(header);
  }

  // Ticker pause / play
  function ticker() {
    var box = document.querySelector('[data-ticker]');
    if (!box) return;
    var btn = box.querySelector('[data-ticker-toggle]');
    btn.addEventListener('click', function () {
      var paused = box.classList.toggle('is-paused');
      btn.setAttribute('aria-label', paused ? 'Reprendre' : 'Mettre en pause');
    });
  }

  // Collection carousel: one card per click
  function carousel() {
    var root = document.querySelector('[data-carousel]');
    if (!root) return;
    var track = root.querySelector('[data-carousel-track]');
    var cards = track.children, i = 0;
    function go(n) {
      var visible = 4, max = Math.max(0, cards.length - visible);
      i = Math.min(max, Math.max(0, n));
      track.style.transform = 'translateX(' + (-cards[0].offsetWidth * i) + 'px)';
    }
    root.querySelector('[data-carousel-prev]').addEventListener('click', function () { go(i - 1); });
    root.querySelector('[data-carousel-next]').addEventListener('click', function () { go(i + 1); });
  }

  // Language toggle (visual only on this page)
  function lang() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-lang]').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      });
    });
  }

  // Newsletter forms
  function newsletter() {
    document.querySelectorAll('[data-nl]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = f.querySelector('button');
        btn.textContent = 'Merci !';
        f.reset();
      });
    });
  }

  // Cookie layer
  function cookie() {
    var box = document.querySelector('[data-cookie]');
    if (!box) return;
    var ok = false;
    try { ok = localStorage.getItem('mapla-cookie') === '1'; } catch (e) {}
    if (ok) { box.classList.add('is-hidden'); return; }
    box.querySelector('[data-cookie-ok]').addEventListener('click', function () {
      try { localStorage.setItem('mapla-cookie', '1'); } catch (e) {}
      box.classList.add('is-hidden');
    });
  }

  onReady(function () { stickyNav(); ticker(); carousel(); lang(); newsletter(); cookie(); });
})();
