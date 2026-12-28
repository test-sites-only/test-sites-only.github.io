/* Moth Hall: client bundle (hand-written; carousel, menu, programme filters, quotes) */
(function () {
  "use strict";
  var qs = function (s, r) { return (r || document).querySelector(s); };
  var qsa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function Carousel(root) {
    var slides = qsa(".slide", root), dots = qsa("[data-dots] .dot", root);
    var i = 0, ms = +root.getAttribute("data-interval") || 5000, t = null;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
      dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
    }
    function play() { clearInterval(t); t = setInterval(function () { go(i + 1); }, ms); }
    dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); play(); }); });
    play();
  }

  function Menu() {
    var btn = qs("[data-menu-toggle]"), pop = qs("[data-menu]");
    if (!btn || !pop) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = pop.classList.toggle("hidden") === false;
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function () { pop.classList.add("hidden"); btn.setAttribute("aria-expanded", "false"); });
  }

  function Programme(root) {
    var list = qs("[data-list]", root), rows = qsa(".event", list);
    qsa("[data-filter]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        qsa("[data-filter]", root).forEach(function (x) { x.classList.toggle("is-on", x === b); });
        var f = b.getAttribute("data-filter");
        rows.forEach(function (r) { r.classList.toggle("is-hidden", f !== "all" && r.getAttribute("data-loc") !== f); });
      });
    });
    qsa("[data-view]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var grid = b.getAttribute("data-view") === "grid";
        list.classList.toggle("is-grid", grid);
        qsa("[data-view]", root).forEach(function (x) {
          var on = x === b;
          x.classList.toggle("btn-solid", on); x.classList.toggle("text-muted", !on);
        });
      });
    });
  }

  function Quotes(root) {
    var track = qs("[data-quote-track]", root);
    var step = function () { return qs(".quote-card", track).offsetWidth + 20; };
    qs("[data-quote-next]", root).addEventListener("click", function () { track.scrollLeft += step(); });
    qs("[data-quote-prev]", root).addEventListener("click", function () { track.scrollLeft -= step(); });
    track.scrollLeft = step() * 0.5;
  }

  document.addEventListener("DOMContentLoaded", function () {
    qsa("[data-carousel]").forEach(Carousel);
    Menu();
    var ev = qs("[data-events]"); if (ev) Programme(ev);
    var q = qs("[data-quotes]"); if (q) Quotes(q);
  });
})();
