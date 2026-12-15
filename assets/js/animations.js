/**
 * Badshah Enterprises - Site-Wide Scroll Animations & "View More" Expanders
 * Progressive IntersectionObserver reveals across every section, image, card, icon, CTA, FAQ & review.
 */
(function () {
  'use strict';

  function autoTagRevealElements() {
    var selectors = [
      'main .section .section-header',
      'main .section .card',
      'main .section .feature-card',
      'main .section .offer-card',
      'main .section .process-step',
      'main .section .map-card',
      'main .section .faq-item',
      'main .section .district-pill',
      'main .section .trust-item',
      'main .section .spec-table-wrap',
      'main .section .notice',
      'main .section .prose > h2',
      'main .section .prose > h3',
      'main .section .prose > p',
      'main .section .prose > ul',
      'main .section .prose > ol',
      'main .section .cluster',
      'main .section .media-frame',
      '.site-footer .footer-grid > div'
    ];

    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (!el.hasAttribute('data-reveal') && !el.closest('[data-testimonial-carousel]')) {
          el.setAttribute('data-reveal', '');
        }
      });
    });

    // Stagger siblings cleanly inside grids & lists
    var containers = document.querySelectorAll('.grid, .faq-list, .district-grid, .trust-strip__grid, .footer-grid');
    containers.forEach(function (wrap) {
      var children = Array.prototype.slice.call(wrap.children).filter(function (c) {
        return c.hasAttribute('data-reveal') && !c.classList.contains('is-collapsed-extra');
      });
      children.forEach(function (child, idx) {
        child.setAttribute('data-reveal-delay', String(100 + Math.min(idx * 120, 480)));
      });
    });
  }

  function initScrollAnimations() {
    autoTagRevealElements();

    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof window.IntersectionObserver !== 'function') {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          if (el.classList.contains('is-collapsed-extra')) return;
          var delay = el.getAttribute('data-reveal-delay') || '100';
          el.style.transitionDelay = delay + 'ms';
          requestAnimationFrame(function () {
            el.classList.add('is-visible');
          });
          obs.unobserve(el);
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach(function (el) {
      if (el.classList.contains('is-collapsed-extra')) return;
      var rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  function initViewMoreExpanders() {
    var buttons = document.querySelectorAll('[data-expand-target]');
    buttons.forEach(function (btn) {
      var targetId = btn.getAttribute('data-expand-target');
      var container = targetId ? document.getElementById(targetId) : null;
      if (!container) return;

      btn.addEventListener('click', function () {
        var extraItems = Array.prototype.slice.call(container.querySelectorAll('[data-extra-item]'));
        var isExpanded = btn.getAttribute('aria-expanded') === 'true';

        if (!isExpanded) {
          extraItems.forEach(function (item, idx) {
            item.classList.remove('is-collapsed-extra');
            item.setAttribute('data-reveal', '');
            item.style.transitionDelay = (90 + idx * 110) + 'ms';
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                item.classList.add('is-visible');
              });
            });
          });
          btn.setAttribute('aria-expanded', 'true');
          btn.textContent = btn.getAttribute('data-less-label') || 'Show Less';
        } else {
          extraItems.forEach(function (item) {
            item.classList.remove('is-visible');
            item.classList.add('is-collapsed-extra');
          });
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = btn.getAttribute('data-more-label') || 'View More';
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollAnimations();
    initViewMoreExpanders();
  });
})();
