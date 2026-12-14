# Test & Verification Report – Badshah Enterprises

**Date:** 2026-12-14  
**Scope:** Full static website build (`d:\BADSHAH ENTERPRISES`) covering 50 HTML pages (19 core/business/policy/utility pages + 6 blog articles + 24 Jharkhand district landing pages + `404.html`).

## 1. Automated Static Audit (`node _dev/validate.mjs`) — PASSED
- **Total static HTML files verified:** 50 (49 indexable routes + `404.html`)
- **Total CTA buttons verified (`<= 3 words`):** 960 — **PASS**
- **Forms check (`0` `<form>` elements across all pages):** **PASS**
- **Unique `<h1>` per page (50/50):** **PASS**
- **Unique `<title>` and `<meta name="description">` per page (50/50):** **PASS**
- **Broken local `href`/`src` references:** 0 — **PASS**
- **Branding assets present & verified on disk:**
  - `assets/images/branding/badshah-enterprises-logo.png` (1024x341, 3:1)
  - `assets/images/branding/badshah-enterprises-site-icon.png` (1024x1024, 1:1)
  - `assets/icons/whatsapp.svg`
- **Pending photography slots:** Prepared using zero-404 `.asset-slot` architectural placeholders (`0` broken `<img>` 404 requests).

## 2. Live Browser Visual & Interactive Testing — BLOCKED / NOT COMPLETED
Attempted live browser inspection via Chrome DevTools on `http://127.0.0.1:4173/`.
- **Status:** Blocked (`Could not find DevToolsActivePort for chrome at C:\Users\DELL\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).
- **Pending manual/browser checks once Chrome remote debugging (`chrome://inspect/#remote-debugging`) is enabled:**
  - Desktop (`1440px`), Tablet (`768px`), Mobile (`375px` / `320px`) horizontal overflow & visual layout verification
  - Live runtime verification of scroll reveals (`animations.js`), 8-slot testimonial carousel (`testimonials.js`), single-open FAQ accordion (`faq.js`), mobile drawer (`navigation.js`), product gallery switcher (`gallery.js`), and Contact Us Google Maps iframe rendering.
  - Real-world Lighthouse / Core Web Vitals measurement on final hosting after domain and client photography are supplied.
