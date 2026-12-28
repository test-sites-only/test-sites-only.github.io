// Play nights: three cards at a time, pager wraps around.
(function () {
  var row = document.querySelector('[data-nights]');
  if (!row) return;
  var cards = Array.prototype.slice.call(row.children);
  var per = 3, page = 0, pages = Math.ceil(cards.length / per);
  var count = document.querySelector('[data-count]');
  function show() {
    cards.forEach(function (c, i) { c.classList.toggle('is-off', Math.floor(i / per) !== page); });
    var a = page * per + 1, b = Math.min(cards.length, a + per - 1);
    count.textContent = a + '–' + b + '/' + cards.length;
  }
  document.querySelector('[data-prev]').addEventListener('click', function () { page = (page - 1 + pages) % pages; show(); });
  document.querySelector('[data-next]').addEventListener('click', function () { page = (page + 1) % pages; show(); });
  show();
})();
