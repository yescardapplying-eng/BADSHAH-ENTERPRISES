/**
 * Badshah Enterprises - Product & Project Gallery Switcher (gallery.js)
 */
(function () {
  'use strict';

  function initGalleries() {
    var galleries = document.querySelectorAll('[data-product-gallery]');
    galleries.forEach(function (gallery) {
      var mainCaption = gallery.querySelector('[data-gallery-caption]');
      var mainWrap = gallery.querySelector('[data-gallery-main]');
      var thumbs = gallery.querySelectorAll('[data-gallery-thumb]');

      thumbs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          thumbs.forEach(function (t) {
            t.setAttribute('aria-pressed', 'false');
          });
          btn.setAttribute('aria-pressed', 'true');

          var src = btn.getAttribute('data-src');
          var alt = btn.getAttribute('data-alt');
          var title = btn.getAttribute('data-title');

          if (mainCaption && title) {
            mainCaption.textContent = title;
          }

          if (mainWrap && src) {
            var img = mainWrap.querySelector('img');
            if (img) {
              img.src = src;
              if (alt) img.alt = alt;
            }
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initGalleries);
})();
