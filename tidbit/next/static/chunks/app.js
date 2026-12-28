/* Marginalia client chunk: year dial, typewriter card, postcard stamp hover */
(function () {
  "use strict";
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  // Year dial: the red hand points at a year between 1100 and 2000 that drifts with the clock's seconds.
  function dial() {
    var hand = document.querySelector("[data-dial-hand]");
    var label = document.querySelector("[data-dial-year]");
    if (!hand || !label) return;
    function tick() {
      var now = new Date();
      var t = (now.getMinutes() * 60 + now.getSeconds()) / 3600; // 0..1 over the hour
      var year = Math.round(1100 + t * 1000);
      hand.style.transform = "rotate(" + (t * 360).toFixed(2) + "deg)";
      label.textContent = "ANNO " + year;
    }
    tick();
    setInterval(tick, 1000);
  }

  // Typewriter card: types its sentence, waits, clears, repeats.
  function typer() {
    document.querySelectorAll("[data-typer]").forEach(function (el) {
      var text = el.getAttribute("data-typer");
      var out = el.querySelector("[data-typer-out]");
      var i = 0, dir = 1;
      setInterval(function () {
        i += dir;
        if (i > text.length + 12) dir = -3;
        if (i <= 0) { i = 0; dir = 1; }
        out.textContent = text.slice(0, Math.max(0, Math.min(i, text.length)));
      }, 110);
    });
  }

  // Stamp: a small tilt on hover.
  function stamp() {
    var s = document.querySelector("[data-stamp]");
    if (!s) return;
    s.style.transition = "transform .25s";
    s.addEventListener("mouseenter", function () { s.style.transform = "rotate(-4deg)"; });
    s.addEventListener("mouseleave", function () { s.style.transform = ""; });
  }

  // Cards keep their designed positions, but are nudged down whenever text
  // wrapping or image scaling at the current width would make them overlap.
  function settle() {
    var cards = [].slice.call(document.querySelectorAll("[data-card]"));
    if (!cards.length) return;
    var main = cards[0].offsetParent, GAP = 12;
    cards.forEach(function (c) { if (!c.dataset.top) c.dataset.top = parseFloat(c.style.top); });
    cards.sort(function (a, b) { return a.dataset.top - b.dataset.top || a.offsetLeft - b.offsetLeft; });
    var placed = [], bottom = 0;
    cards.forEach(function (c) {
      var top = +c.dataset.top, l = c.offsetLeft, r = l + c.offsetWidth;
      placed.forEach(function (p) {
        if (l < p.r - 1 && p.l < r - 1) top = Math.max(top, p.b + GAP);
      });
      c.style.top = top + "px";
      var b = top + c.offsetHeight;
      placed.push({ l: l, r: r, b: b });
      bottom = Math.max(bottom, b);
    });
    main.style.height = Math.ceil(bottom + 22) + "px";
  }

  ready(function () { dial(); typer(); stamp(); settle(); });
  window.addEventListener("load", settle);
  window.addEventListener("resize", settle);
  if (document.fonts) document.fonts.ready.then(settle);
})();
