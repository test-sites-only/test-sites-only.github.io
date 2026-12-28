/* Ines Valtonen Ruiz: site.js: project index overlay, click-to-zoom, wheel routing for pinned columns */
(function () {
  'use strict';
  var index = document.getElementById('page-index');
  var zoom = document.getElementById('zoom-layer');

  function toggleIndex(e) {
    e.preventDefault();
    var open = !index.classList.contains('is-open');
    index.classList.toggle('is-open', open);
    index.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function openZoom(item) {
    zoom.innerHTML = '';
    var clone = item.cloneNode(true);
    clone.classList.remove('zoomable');
    clone.removeAttribute('id');
    clone.style.width = item.offsetWidth + 'px';
    zoom.appendChild(clone);
    zoom.classList.add('is-open');
    zoom.setAttribute('aria-hidden', 'false');
  }
  function closeZoom() {
    zoom.classList.remove('is-open');
    zoom.setAttribute('aria-hidden', 'true');
    zoom.innerHTML = '';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-toggle="index"]').forEach(function (a) { a.addEventListener('click', toggleIndex); });
    document.querySelectorAll('#page-index a[href^="#p-"]').forEach(function (a) {
      a.addEventListener('click', function () { index.classList.remove('is-open'); });
    });
    document.querySelectorAll('media-item.zoomable').forEach(function (m) {
      m.addEventListener('click', function () { openZoom(m); });
    });
    zoom.addEventListener('click', closeZoom);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeZoom(); index.classList.remove('is-open'); } });
  });
})();
