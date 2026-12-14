/**
 * Badshah Enterprises - Scroll-Triggered Reveal Animations (animations.js)
 * Progressive viewport reveals as the visitor scrolls, with stagger support.
 */
(function () {
  'use strict';

  function initScrollAnimations() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof window.IntersectionObserver !== 'function') {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    // Apply subtle automatic stagger for sibling cards inside grids/lists
    var containers = document.querySelectorAll('.grid, .faq-list, .district-grid');
    containers.forEach(function (wrap) {
      var children = wrap.querySelectorAll('[data-reveal]');
      children.forEach(function (child, idx) {
        if (!child.hasAttribute('data-reveal-delay')) {
          child.setAttribute('data-reveal-delay', String(Math.min(idx * 90, 360)));
        }
      });
    });

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = el.getAttribute('data-reveal-delay');
          if (delay) {
            el.style.transitionDelay = delay + 'ms';
          }
          requestAnimationFrame(function () {
            el.classList.add('is-visible');
          });
          obs.unobserve(el);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -65px 0px'
      }
    );

    elements.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      // Only immediately reveal elements genuinely in the upper half of initial load;
      // everything else animates smoothly as the visitor scrolls into it.
      if (rect.top >= 0 && rect.top < window.innerHeight * 0.45) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initScrollAnimations);
})();
