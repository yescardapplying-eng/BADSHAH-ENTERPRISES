# Header, Navigation & Removed Components Changelog

## 1. Removed Promotional Top Bar (Section 5)
- **Removed:** Entire `<div class="announcement-bar">...</div>` markup from `_dev/lib/layout.mjs` across all 52 HTML pages.
- **CSS Cleanup:** Removed all `.announcement-bar*` rules from `assets/css/components.css`.
- **Positioning:** Sticky `<header class="site-header">` now renders cleanly as the very first visible component at `top: 0` on mobile, tablet, and desktop with zero empty top strips or gaps.
- **Preserved:** Legitimate `Direct From The Manufacturer` hero eyebrow, `Offers` page, and WhatsApp/Call CTAs.

## 2. Header & Footer Navigation Updates (Sections 6 & 25)
- **Removed from Header & Mobile Drawer:** `Blog Guides` removed from `#mobile-drawer` (desktop nav already excluded Blog).
- **Primary Header Nav (8 items):** `Home`, `About Us`, `Products` (dropdown), `Manufacturing`, `Projects`, `Offers`, `Service Areas` (24-district mega menu), `Contact Us`.
- **Added to Footer Quick Links:** `Noor Web` (`href="noor-web/"`), while `Blog` (`href="blog/"`) remains in the Footer and HTML Sitemap.
- **Developer Credit Preserved:** `Designed by Noor Web` (`https://noorweb.in/` with `rel="nofollow noopener noreferrer"`).
- **Logo ALT Text Updated:** `Badshah Enterprises – uPVC Doors and Windows` across both header and footer.

## 3. Completely Removed Instagram & Reels Section (Section 8)
- **Removed:** Entire Section 13 (`Instagram & Video Showcase`) removed from `index.html` (`_dev/data/pages-home.mjs`).
- **Intentionally Excluded Assets:**
  1. `instagram-upvc-video-01.webp` (`media_1797268417211_c35615d6.webp`)
  2. `instagram-upvc-video-02.webp` (`media_1797268470966_a8d9a63e.webp`)
  3. `instagram-manufacturing-video-01.webp` (`media_1797268340086_ac671474.webp`)
- Zero video cards, play overlays, or reel embeds remain anywhere in the production HTML.
- Standalone Instagram handle link (`@badsha_grill_store`) preserved strictly as a text profile link in Footer Contact Details.

## 4. Scroll-Triggered Animation Refinement
- Updated `assets/css/main.css` (`--dur-reveal: 850ms`, `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, `translate3d(0, 34px, 0)`, subtle `1.05 -> 1` image settle) and `assets/js/animations.js` (`threshold: 0.14`, `rootMargin: '0px 0px -65px 0px'`, automatic grid card stagger up to `360ms`, immediate reveal limited strictly to top `0.45 * innerHeight` so below-the-fold sections visibly animate as the visitor scrolls). Hero H1, CTAs, and `<picture>` LCP image remain immediately visible with zero delay.
