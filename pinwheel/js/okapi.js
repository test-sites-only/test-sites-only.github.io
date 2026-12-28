/* OKAPI Studio: okapi.js (vanilla, no dependencies) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Selected-work slideshow */
  function slideshow(root) {
    var slides = $$('[data-slide]', root), dots = $$('[data-go]', root), title = $('[data-show-title]', root);
    var i = 0, t = null;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
      title.textContent = slides[i].getAttribute('data-title');
    }
    function play() { stop(); t = setInterval(function () { show(i + 1); }, 4800); }
    function stop() { if (t) clearInterval(t); }
    dots.forEach(function (d) { d.addEventListener('click', function () { show(+d.getAttribute('data-go')); play(); }); });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', play);
    play();
  }

  /* Sticky jump nav: mark the section in view */
  function jumpNav(nav) {
    var links = $$('.o-jump__link', nav);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.getElementById(a.getAttribute('href').slice(1)); if (s) io.observe(s); });
  }

  /* Identities carousel: tabs move the track so the chosen card is centred */
  function identities(root) {
    var tabs = $$('[data-id]', root), track = $('[data-ids-track]', root), cards = $$('.o-ids__card', track);
    function go(n) {
      var w = cards[0].offsetWidth + 22;
      var offset = (root.clientWidth - cards[0].offsetWidth) / 2 - n * w;
      track.style.transform = 'translateX(' + offset + 'px)';
      tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === n); });
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { go(+t.getAttribute('data-id')); }); });
    window.addEventListener('resize', function () { go(tabs.findIndex(function (t) { return t.classList.contains('is-on'); })); });
    go(1);
  }

  function notes(root) {
    $$('[data-note-x]', root).forEach(function (b) {
      b.addEventListener('click', function () { b.closest('.o-note').classList.add('is-off'); });
    });
  }

  function search() {
    var b = $('[data-search-toggle]'), f = $('[data-search]');
    b.addEventListener('click', function () { f.hidden = !f.hidden; if (!f.hidden) $('input', f).focus(); });
  }

  function live(el) {
    var out = $('[data-live-count]', el);
    setInterval(function () { out.textContent = 3 + Math.floor(Math.random() * 3); }, 5000);
  }

  function consent(box) {
    var ok = false;
    try { ok = localStorage.getItem('okapi-consent') === 'yes'; } catch (e) {}
    if (ok) { box.classList.add('is-gone'); return; }
    $('[data-consent-ok]', box).addEventListener('click', function () {
      try { localStorage.setItem('okapi-consent', 'yes'); } catch (e) {}
      box.classList.add('is-gone');
    });
  }

  function signup(form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); $('[data-signup-ok]', form).hidden = false; form.reset(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var el;
    if ((el = $('[data-show]'))) slideshow(el);
    if ((el = $('[data-jump]'))) jumpNav(el);
    if ((el = $('[data-ids]'))) identities(el);
    if ((el = $('[data-notes]'))) notes(el);
    if ((el = $('[data-live]'))) live(el);
    if ((el = $('[data-consent]'))) consent(el);
    if ((el = $('[data-signup]'))) signup(el);
    search();
  });
})();
