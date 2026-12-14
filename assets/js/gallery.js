/**
 * Badshah Enterprises - Product & Project Gallery Switcher (gallery.js)
 */
(function () {
  'use strict';

  function initGalleries() {
    var galleries = document.querySelectorAll('[data-product-gallery]');
    galleries.forEach(function (gallery) {
      var mainCaption = gallery.querySelector('[data-gallery-caption]');
      var mainSlot = gallery.querySelector('[data-gallery-main]');
      var thumbs = gallery.querySelectorAll('[data-gallery-thumb]');

      thumbs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          thumbs.forEach(function (t) {
            t.setAttribute('aria-pressed', 'false');
          });
          btn.setAttribute('aria-pressed', 'true');

          var file = btn.getAttribute('data-file');
          var title = btn.getAttribute('data-title');
          var assetId = btn.getAttribute('data-asset-id');

          if (mainCaption && title) {
            mainCaption.textContent = title;
          }

          if (mainSlot) {
            var fileEl = mainSlot.querySelector('.asset-slot__file');
            var idEl = mainSlot.querySelector('.asset-slot__id');
            if (fileEl && file) fileEl.textContent = file;
            if (idEl && assetId) idEl.textContent = assetId;
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initGalleries);
})();
