// Offcut Print Lab: the only script on the site.
// Sets the ink level, a clock in the footer and the page-weight counter.

(function () {
  var INK = 62; // percent of ink left in today's drum, updated by hand each morning

  var status = document.getElementById("ink_status");
  var level = document.getElementById("ink_level");
  var inkText = document.getElementById("ink_text");
  if (level) level.textContent = INK + "%";
  if (inkText) inkText.textContent = INK + "%";

  var clock = document.getElementById("clock");
  function tick() {
    var d = new Date();
    var hh = ("0" + d.getHours()).slice(-2);
    var mm = ("0" + d.getMinutes()).slice(-2);
    if (clock) clock.textContent = hh + ":" + mm;
  }
  tick();
  setInterval(tick, 30000);

  // Page weight: sum what the browser actually transferred; keep the printed
  // figure if the browser cannot tell us (e.g. when opened from disk).
  window.addEventListener("load", function () {
    var out = document.getElementById("kib");
    if (!out || !window.performance || !performance.getEntriesByType) return;
    var total = 0;
    performance.getEntriesByType("navigation").concat(performance.getEntriesByType("resource")).forEach(function (e) {
      total += e.transferSize || e.encodedBodySize || 0;
    });
    if (total > 0) out.textContent = (total / 1024).toFixed(1);
  });
})();
