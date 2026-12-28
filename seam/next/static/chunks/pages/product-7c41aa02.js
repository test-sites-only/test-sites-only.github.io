/* page chunk: /[locale]/[gender]/[category]/[slug] (product detail) */
(self.__KB_CHUNKS = self.__KB_CHUNKS || []).push(["pages/product", function (module) {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var data = JSON.parse($("#__NEXT_DATA__").textContent).props.pageProps;

  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) { return null; }
  }

  /* recommendations: rendered client-side from page props */
  function RecCard(item) {
    var off = Math.round((1 - item.price / item.was) * 100);
    return '<li class="rec-card"><a href="#" class="block">' +
      '<div class="rec-card__img"><img src="' + item.image + '" alt="" loading="lazy"/></div>' +
      '<p class="rec-card__name">' + item.name + '</p>' +
      '<p class="rec-card__price">' + data.product.currency + ' ' + item.price +
      '<em>-' + off + '%</em><s>' + data.product.currency + ' ' + item.was + '</s></p></a></li>';
  }
  $("[data-recs-list]").innerHTML = data.recommendations.map(RecCard).join("");

  /* drag to scroll the recommendation rail */
  (function () {
    var track = $("[data-recs-track]"), down = false, startX = 0, startLeft = 0;
    track.addEventListener("pointerdown", function (e) { down = true; startX = e.clientX; startLeft = track.scrollLeft; track.classList.add("is-dragging"); });
    window.addEventListener("pointerup", function () { down = false; track.classList.remove("is-dragging"); });
    track.addEventListener("pointermove", function (e) { if (down) track.scrollLeft = startLeft - (e.clientX - startX); });
  })();

  /* header hides on scroll down, returns on scroll up */
  (function () {
    var header = $("[data-header]"), last = 0;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      header.classList.toggle("is-hidden", y > 200 && y > last);
      last = y;
    }, { passive: true });
    $("[data-search-open]").addEventListener("click", function () {
      var sheet = $("[data-search-sheet]");
      sheet.classList.toggle("is-open");
      if (sheet.classList.contains("is-open")) $("input", sheet).focus();
    });
  })();

  /* thumbnail rail scrolls to the matching image and tracks the one in view */
  (function () {
    var thumbs = $$("[data-thumb]");
    thumbs.forEach(function (t) {
      t.addEventListener("click", function () {
        $("#pdp-image-" + t.getAttribute("data-thumb")).scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = en.target.id.replace("pdp-image-", "");
        thumbs.forEach(function (t) { t.classList.toggle("ring-1", t.getAttribute("data-thumb") === i); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("[data-gallery] figure").forEach(function (f) { io.observe(f); });
  })();

  /* colour swatches */
  $$("[data-colour]").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("[data-colour]").forEach(function (x) { x.classList.toggle("ring-1", x === b); });
      $("[data-info] h1").nextElementSibling.textContent = b.getAttribute("data-colour");
    });
  });

  /* size select + add to bag */
  (function () {
    var list = $("[data-size-list]"), label = $("[data-size-label]"), chosen = null, count = 0;
    $("[data-size-toggle]").addEventListener("click", function () { list.classList.toggle("hidden"); });
    $$("[data-size-opt]").forEach(function (o) {
      o.addEventListener("click", function () { chosen = o.textContent; label.textContent = "Size " + chosen; list.classList.add("hidden"); $("[data-add-msg]").classList.add("hidden"); });
    });
    $("[data-add]").addEventListener("click", function () {
      if (!chosen) { $("[data-add-msg]").classList.remove("hidden"); return; }
      count += 1;
      $("[data-bag-count]").textContent = "(" + count + ")";
      this.textContent = "Added, size " + chosen;
    });
  })();

  /* accordions */
  $$("[data-acc]").forEach(function (acc) {
    $("[data-acc-head]", acc).addEventListener("click", function () {
      acc.classList.toggle("is-open");
      $("[data-acc-sign]", acc).textContent = acc.classList.contains("is-open") ? "–" : "+";
    });
  });

  /* club pop-up */
  (function () {
    var club = $("[data-club]");
    if (store("kb_club_closed")) club.classList.add("hidden");
    $("[data-club-close]").addEventListener("click", function () { club.classList.add("hidden"); store("kb_club_closed", "1"); });
    $("[data-club-open]").addEventListener("click", function () { club.classList.remove("hidden"); });
    $("[data-club-form]").addEventListener("submit", function (e) {
      e.preventDefault(); this.classList.add("hidden"); $("[data-club-done]").classList.remove("hidden");
    });
  })();

  /* cookie dialog */
  (function () {
    var box = $("[data-cookies]");
    if (store("kb_cookies")) box.classList.add("hidden");
    function done(v) { store("kb_cookies", v); box.classList.add("hidden"); }
    $("[data-cookies-accept]").addEventListener("click", function () { done("all"); });
    $("[data-cookies-reject]").addEventListener("click", function () { done("necessary"); });
    $("[data-cookies-manage]").addEventListener("click", function () { $("[data-cookies-panel]").classList.toggle("hidden"); });
    $("[data-cookies-reopen]").addEventListener("click", function () { box.classList.remove("hidden"); });
  })();

  module.exports = { hydrated: true };
}]);
