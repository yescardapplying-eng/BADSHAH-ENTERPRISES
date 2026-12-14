/**
 * Badshah Enterprises - Single-Open Animated FAQ Accordion (faq.js)
 */
(function () {
  'use strict';

  function initFaqAccordions() {
    var lists = document.querySelectorAll('[data-faq-accordion]');
    if (!lists.length) return;

    lists.forEach(function (list) {
      var items = Array.prototype.slice.call(list.querySelectorAll('.faq-item'));

      // Ensure all items start collapsed on JS enhancement except any marked default-open
      items.forEach(function (item) {
        var btn = item.querySelector('.faq-trigger');
        var isOpen = item.classList.contains('is-open');
        if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      list.addEventListener('click', function (e) {
        var trigger = e.target.closest('.faq-trigger');
        if (!trigger) return;

        var clickedItem = trigger.closest('.faq-item');
        if (!clickedItem) return;

        var wasOpen = clickedItem.classList.contains('is-open');

        // Close any open item in this FAQ group
        items.forEach(function (item) {
          if (item.classList.contains('is-open')) {
            item.classList.remove('is-open');
            var btn = item.querySelector('.faq-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
          }
        });

        // Open clicked item if it was previously closed
        if (!wasOpen) {
          clickedItem.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initFaqAccordions);
})();
