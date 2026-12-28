/* Worth a Detour? theme script (jQuery) */
(function ($) {
  'use strict';

  var $body = $('body');

  /* Shuffle place rows: same order for everyone on the same day */
  function seededRandom(seed) {
    return function () {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
  }
  function shufflePlaces() {
    var d = new Date();
    var rand = seededRandom(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate());
    var $wrap = $('.js-places');
    var rows = $wrap.children('.js-shuffle').get();
    for (var i = rows.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = rows[i]; rows[i] = rows[j]; rows[j] = t;
    }
    $.each(rows, function (k, el) {
      $(el).toggleClass('Place-row--reverse', k % 2 === 1);
      $wrap.append(el);
    });
  }

  /* Route map panel */
  function initRoute() {
    $('.js-map-toggle').on('click', function () {
      $body.toggleClass('is-route-open');
      $('.js-route-panel').attr('aria-hidden', !$body.hasClass('is-route-open'));
    });
  }

  /* Bottom drawer */
  function initDrawer() {
    $('.js-drawer-toggle').on('click', function () {
      $body.toggleClass('is-drawer-open');
    });
  }

  /* Scroll toggle: down to the pile, back up at the bottom */
  function initScrollToggle() {
    var $win = $(window);
    function update() {
      var atBottom = $win.scrollTop() + $win.height() >= $(document).height() - 80;
      $body.toggleClass('is-at-bottom', atBottom);
    }
    $win.on('scroll resize', update);
    update();
    $('.js-scroll-toggle').on('click', function () {
      var target = $body.hasClass('is-at-bottom') ? 0 : $('.js-pile').offset().top - 48;
      $('html, body').animate({ scrollTop: target }, 900);
    });
  }

  $(function () {
    shufflePlaces();
    initRoute();
    initDrawer();
    initScrollToggle();
  });
})(jQuery);
