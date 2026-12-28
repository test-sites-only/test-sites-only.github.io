/* Slow Light theme.js: custom elements + section behaviours (no dependencies) */
(function () {
  'use strict';

  /** <slideshow-component data-interval="4500"> crossfades its .rl-wide__slide children */
  class SlideshowComponent extends HTMLElement {
    connectedCallback() {
      this.slides = Array.from(this.querySelectorAll('.rl-wide__slide'));
      if (this.slides.length < 2) return;
      this.index = 0;
      const ms = Number(this.dataset.interval) || 5000;
      this.timer = setInterval(() => this.next(), ms);
    }
    disconnectedCallback() { clearInterval(this.timer); }
    next() {
      this.slides[this.index].classList.remove('is-active');
      this.index = (this.index + 1) % this.slides.length;
      this.slides[this.index].classList.add('is-active');
    }
  }
  customElements.define('slideshow-component', SlideshowComponent);

  /** <drag-scroller> click-and-drag horizontal scrolling */
  class DragScroller extends HTMLElement {
    connectedCallback() {
      let down = false, startX = 0, startLeft = 0, moved = false;
      this.addEventListener('pointerdown', (e) => { down = true; moved = false; startX = e.clientX; startLeft = this.scrollLeft; this.classList.add('is-dragging'); });
      window.addEventListener('pointerup', () => { down = false; this.classList.remove('is-dragging'); });
      this.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        this.scrollLeft = startLeft - dx;
      });
      this.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
    }
  }
  customElements.define('drag-scroller', DragScroller);

  /** <header-component> / <header-drawer> are inert wrappers on this template */
  customElements.define('header-component', class extends HTMLElement {});
  customElements.define('header-drawer', class extends HTMLElement {});

  function initServiceMenu(root) {
    const small = root.querySelector('[data-sm-small]');
    const big = root.querySelector('[data-sm-big]');
    const items = Array.from(root.querySelectorAll('.rl-topics__item'));
    const swap = (img, src) => {
      if (img.getAttribute('src') === src) return;
      img.classList.add('is-fading');
      setTimeout(() => { img.src = src; img.classList.remove('is-fading'); }, 250);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        items.forEach((i) => i.classList.toggle('is-active', i === entry.target));
        swap(small, entry.target.dataset.small);
        swap(big, entry.target.dataset.big);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    items.forEach((i) => io.observe(i));
  }

  function initTabs(root) {
    const tabs = Array.from(root.querySelectorAll('[data-tab]'));
    const panels = Array.from(root.querySelectorAll('[data-panel]'));
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((x) => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', x === t); });
      panels.forEach((p) => { p.hidden = p.dataset.panel !== t.dataset.tab; });
    }));
  }

  function initIntroFade() {
    const intro = document.querySelector('.rl-intro');
    if (!intro) return;
    const onScroll = () => { intro.style.opacity = window.scrollY > 900 ? '0' : '1'; };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initInfo() {
    const panel = document.querySelector('[data-info]');
    document.querySelectorAll('[data-info-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); panel.hidden = false; }));
    document.querySelectorAll('[data-info-close]').forEach((b) => b.addEventListener('click', () => { panel.hidden = true; }));
  }

  function initConsent() {
    const banner = document.querySelector('[data-consent]');
    if (!banner) return;
    let done = false;
    try { done = localStorage.getItem('sl-consent') !== null; } catch (_) {}
    if (done) { banner.classList.add('is-hidden'); return; }
    banner.querySelectorAll('[data-consent-btn]').forEach((b) => b.addEventListener('click', () => {
      try { localStorage.setItem('sl-consent', b.textContent.trim()); } catch (_) {}
      banner.classList.add('is-hidden');
    }));
  }

  /* idle screensaver after 40 s without input */
  function initSaver() {
    const saver = document.querySelector('[data-saver]');
    if (!saver) return;
    let t;
    const reset = () => { saver.classList.remove('is-on'); clearTimeout(t); t = setTimeout(() => saver.classList.add('is-on'), 40000); };
    ['pointermove', 'keydown', 'scroll', 'touchstart'].forEach((ev) => window.addEventListener(ev, reset, { passive: true }));
    reset();
  }

  document.documentElement.classList.replace('no-js', 'js');
  document.addEventListener('DOMContentLoaded', () => {
    const sm = document.querySelector('[data-rl-topics]'); if (sm) initServiceMenu(sm);
    const px = document.querySelector('.rl-years'); if (px) initTabs(px);
    initIntroFade(); initInfo(); initConsent(); initSaver();
  });
})();
