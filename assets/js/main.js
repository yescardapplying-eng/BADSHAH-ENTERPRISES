/**
 * Badshah Enterprises - Core Initialization (main.js)
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  function updateCopyrightYear() {
    var yearEls = document.querySelectorAll('[data-current-year]');
    var currentYear = String(new Date().getFullYear());
    yearEls.forEach(function (el) {
      el.textContent = currentYear;
    });
  }

  function initConversionTrackingHooks() {
    document.addEventListener('click', function (event) {
      var target = event.target.closest('[data-track-event]');
      if (!target || typeof window.gtag !== 'function') {
        return;
      }

      var eventName = target.getAttribute('data-track-event');
      window.gtag('event', eventName, {
        page_path: window.location.pathname,
        page_type: document.body.getAttribute('data-page-type') || 'page',
        product_name: target.getAttribute('data-product') || '',
        district_name: target.getAttribute('data-district') || '',
        cta_location: target.getAttribute('data-cta-location') || '',
        contact_channel: target.getAttribute('data-channel') || ''
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      updateCopyrightYear();
      initConversionTrackingHooks();
    });
  } else {
    updateCopyrightYear();
    initConversionTrackingHooks();
  }
})();
