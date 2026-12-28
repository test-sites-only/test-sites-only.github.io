/* lazy.js: tiny lazy image loader: swaps data-src into src when an image nears the viewport */
(function () {
  function load(img) {
    if (!img.dataset.src) return;
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
    img.classList.remove('lazyload');
    img.classList.add('lazyloaded');
  }
  function init() {
    var imgs = document.querySelectorAll('img.lazyload');
    if (!('IntersectionObserver' in window)) { imgs.forEach(load); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '300px 0px' });
    imgs.forEach(function (i) { io.observe(i); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
