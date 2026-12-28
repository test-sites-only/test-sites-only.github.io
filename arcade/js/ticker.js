// Genre ticker: keep the scroll speed constant whatever the content width.
(function () {
  var runs = document.querySelectorAll('.tk-run');
  function tune() {
    runs.forEach(function (r) {
      var px = r.scrollWidth / 2;               // content is doubled for a seamless loop
      var speed = r.classList.contains('tk-slow') ? 90 : 120; // px per second
      r.style.animationDuration = (px / speed).toFixed(1) + 's';
    });
  }
  window.addEventListener('load', tune);
  window.addEventListener('resize', tune);
})();
