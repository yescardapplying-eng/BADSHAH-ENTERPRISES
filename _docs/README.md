# Badshah Enterprises – Pure Static Website Architecture

## Overview
This project is a 100% pure static multi-page HTML5, CSS3, and Vanilla JavaScript website built for **BADSHAH ENTERPRISES** (uPVC Doors & Windows Manufacturing, Jonka, Tinpahar, Sahibganj, Jharkhand – 816116).

- **Production output:** Root directory (`index.html`, `about-us/`, `products/`, `manufacturing/`, `projects/`, `offers/`, `service-areas/`, `contact-us/`, `blog/`, policies, `sitemap/`, `404.html`, `robots.txt`, `assets/`).
- **Zero runtime dependencies:** No Node.js, PHP, WordPress, CMS, database, React/Next.js, or build server is required to serve the website on any conventional static host.
- **Development generator (`_dev/`):** Used only during development to maintain consistent header/footer markup, regenerate pages when new client photos are dropped into `assets/images/`, and emit `sitemap.xml` once the production domain is confirmed. Do not deploy `_dev/` or `_docs/` publicly (or exclude them in hosting settings).

## How to Swap Client Photos Later
1. Drop the client-provided `.webp` photographs into the exact folders and filenames listed in `_docs/ASSET-MANIFEST.md`.
2. Run:
   ```powershell
   node _dev/build.mjs
   node _dev/validate.mjs
   ```
3. `_dev/build.mjs` automatically detects every existing file on disk inside `assets/images/` and replaces its `.asset-slot` placeholder with a responsive `<img>` tag (`width`, `height`, `alt`, `loading="lazy"` or eager LCP priority on hero images).

## How to Configure Production Domain & XML Sitemap
1. Open `_dev/site.config.json` and set `"siteUrl": "https://your-confirmed-domain.com"`.
2. Run `node _dev/build.mjs`.
3. This automatically generates `sitemap.xml`, updates `robots.txt` with the absolute `Sitemap:` directive, adds `<link rel="canonical">` and `og:url` across all 49 indexable pages, and enriches JSON-LD schema URLs.

## Static Hosting & Custom 404 Configuration
- Ensure directory index files (`index.html`) are served automatically for clean URLs like `/about-us/`, `/products/upvc-windows/`, and `/service-areas/ranchi/`.
- Configure your static host to serve `/404.html` with an actual **HTTP 404** status code (do not redirect unknown URLs to `/`).
  - **Netlify / Cloudflare Pages:** Serves `404.html` automatically with HTTP 404.
  - **Apache (.htaccess):** `ErrorDocument 404 /404.html`
  - **Nginx:** `error_page 404 /404.html;`
