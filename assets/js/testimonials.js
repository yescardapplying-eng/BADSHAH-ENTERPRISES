/**
 * Badshah Enterprises - 8-Slot Infinite Testimonial Carousel (testimonials.js)
 * Autoplay: 2000ms | Direction: Right-to-Left | Visible: 3 Desktop, 2 Tablet, 1 Mobile
 */
(function () {
  'use strict';

  function initTestimonialCarousel() {
    var root = document.querySelector('[data-testimonial-carousel]');
    if (!root) return;

    var track = root.querySelector('.testimonials-track');
    var viewport = root.querySelector('.testimonials-viewport');
    var prevBtn = root.querySelector('[data-carousel-prev]');
    var nextBtn = root.querySelector('[data-carousel-next]');
    var pauseBtn = root.querySelector('[data-carousel-pause]');
    var dotsWrap = root.querySelector('[data-carousel-dots]');
    if (!track || !viewport) return;

    var originalSlides = Array.prototype.slice.call(track.querySelectorAll('.testimonial-slide'));
    var total = originalSlides.length;
    if (!total) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var currentIndex = 0;
    var timer = null;
    var isUserPaused = reduceMotion;
    var isHoveredOrFocused = false;
    var isInView = true;
    var isTransitioning = false;

    function getVisibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    // Clone slides at both ends for seamless infinite right-to-left looping
    var cloneCount = 3;
    var prefixClones = originalSlides.slice(-cloneCount).map(function (slide) {
      var clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach(function (el) {
        el.setAttribute('tabindex', '-1');
      });
      return clone;
    });

    var suffixClones = originalSlides.slice(0, cloneCount).map(function (slide) {
      var clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach(function (el) {
        el.setAttribute('tabindex', '-1');
      });
      return clone;
    });

    prefixClones.forEach(function (c) {
      track.insertBefore(c, track.firstChild);
    });
    suffixClones.forEach(function (c) {
      track.appendChild(c);
    });

    // Build pagination dots
    var dots = [];
    if (dotsWrap) {
      for (var i = 0; i < total; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', 'Show review slot ' + (i + 1));
        dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        (function (idx) {
          dot.addEventListener('click', function () {
            goTo(idx, true);
          });
        })(i);
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    }

    function updateDots() {
      var logical = ((currentIndex % total) + total) % total;
      dots.forEach(function (dot, idx) {
        dot.setAttribute('aria-selected', idx === logical ? 'true' : 'false');
      });
    }

    function applyTransform(animate) {
      var visible = getVisibleCount();
      var stepPercent = 100 / visible;
      var offsetIndex = currentIndex + cloneCount;
      track.style.transition = animate && !reduceMotion ? 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
      track.style.transform = 'translate3d(-' + (offsetIndex * stepPercent) + '%, 0, 0)';
      updateDots();
    }

    function goTo(index, animate) {
      if (isTransitioning && animate) return;
      currentIndex = index;
      if (animate && !reduceMotion) {
        isTransitioning = true;
      }
      applyTransform(animate);
    }

    track.addEventListener('transitionend', function () {
      isTransitioning = false;
      if (currentIndex >= total) {
        currentIndex = 0;
        applyTransform(false);
      } else if (currentIndex < 0) {
        currentIndex = total - 1;
        applyTransform(false);
      }
    });

    function next() {
      goTo(currentIndex + 1, true);
    }

    function prev() {
      goTo(currentIndex - 1, true);
    }

    function stopAutoplay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (isUserPaused || isHoveredOrFocused || !isInView || document.hidden || reduceMotion) {
        return;
      }
      timer = setInterval(next, 2000);
    }

    function updatePauseButton() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', isUserPaused ? 'true' : 'false');
      pauseBtn.textContent = isUserPaused ? 'Play' : 'Pause';
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); startAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); startAutoplay(); });

    if (pauseBtn) {
      updatePauseButton();
      pauseBtn.addEventListener('click', function () {
        isUserPaused = !isUserPaused;
        updatePauseButton();
        if (isUserPaused) stopAutoplay();
        else startAutoplay();
      });
    }

    root.addEventListener('mouseenter', function () {
      isHoveredOrFocused = true;
      stopAutoplay();
    });
    root.addEventListener('mouseleave', function () {
      isHoveredOrFocused = false;
      startAutoplay();
    });
    root.addEventListener('focusin', function () {
      isHoveredOrFocused = true;
      stopAutoplay();
    });
    root.addEventListener('focusout', function () {
      isHoveredOrFocused = false;
      startAutoplay();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    if (typeof window.IntersectionObserver === 'function') {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isInView = entry.isIntersecting;
          if (isInView) startAutoplay();
          else stopAutoplay();
        });
      }, { threshold: 0.15 });
      obs.observe(root);
    }

    // Touch swipe
    var touchStartX = 0;
    viewport.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        if (delta < 0) next();
        else prev();
        startAutoplay();
      }
    }, { passive: true });

    window.addEventListener('resize', function () {
      applyTransform(false);
    });

    applyTransform(false);
    startAutoplay();
  }

  document.addEventListener('DOMContentLoaded', initTestimonialCarousel);
})();
