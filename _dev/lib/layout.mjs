import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..', '..');
const CONFIG = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'site.config.json'), 'utf8'));

export const BIZ = CONFIG.business;
export const SITE_URL = (CONFIG.siteUrl || '').replace(/\/+$/, '');
export const LAST_MOD = CONFIG.lastModified;

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function waLink(message) {
  return `https://wa.me/${BIZ.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.01 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.64 1.78 6.67L2.56 29.33l6.83-1.79a13.28 13.28 0 0 0 6.62 1.76h.01c7.36 0 13.33-5.98 13.33-13.34 0-3.56-1.39-6.91-3.91-9.43a13.24 13.24 0 0 0-9.43-3.86zm7.78 18.96c-.33.92-1.91 1.76-2.66 1.87-.68.1-1.55.15-2.5-.16-.58-.18-1.32-.43-2.27-.84-3.99-1.72-6.6-5.73-6.8-6-.2-.26-1.62-2.16-1.62-4.12 0-1.96 1.03-2.92 1.39-3.32.36-.4.79-.5 1.06-.5.26 0 .53 0 .76.01.24.01.57-.09.89.68.33.79 1.12 2.74 1.22 2.94.1.2.17.43.03.69-.13.26-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.41.41-.18.81.23.4 1.04 1.71 2.23 2.77 1.53 1.37 2.82 1.79 3.22 1.99.4.2.63.17.86-.1.23-.26.99-1.15 1.25-1.55.26-.4.53-.33.89-.2.36.13 2.31 1.09 2.71 1.29.4.2.66.3.76.46.1.17.1.96-.23 1.88z"/></svg>`;

export const PHONE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;

export const CHEVRON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="6 9 12 15 18 9"/></svg>`;

export const MENU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;

export const CLOSE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

export function relPrefix(routePath) {
  if (routePath === '404.html') return '/';
  const clean = routePath.replace(/(?:^|\/)index\.html$/, '').replace(/^\/+|\/+$/g, '');
  if (!clean) return '';
  const depth = clean.split('/').length;
  return '../'.repeat(depth);
}

function getWebpDimensions(filePath) {
  try {
    const buf = fs.readFileSync(filePath);
    if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') {
      return {
        w: (buf[24] | (buf[25] << 8) | (buf[26] << 16)) + 1,
        h: (buf[27] | (buf[28] << 8) | (buf[29] << 16)) + 1
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function renderHomeHeroPicture({ prefix = '', alt = 'Contemporary residence with white uPVC sliding doors and windows' }) {
  const deskRel = 'assets/images/hero/home-hero-upvc-doors-windows-jharkhand.webp';
  const mobRel = 'assets/images/hero/home-hero-upvc-mobile.webp';
  const deskDims = getWebpDimensions(path.join(ROOT_DIR, deskRel)) || { w: 1024, h: 576 };
  const mobDims = getWebpDimensions(path.join(ROOT_DIR, mobRel)) || { w: 819, h: 1024 };

  return `<picture class="home-hero-picture">
  <source media="(max-width: 767px)" srcset="${prefix}${mobRel}" width="${mobDims.w}" height="${mobDims.h}" type="image/webp">
  <img src="${prefix}${deskRel}" alt="${escapeHtml(alt)}" width="${deskDims.w}" height="${deskDims.h}" loading="eager" fetchpriority="high" decoding="async">
</picture>`;
}

/**
 * Renders an actual <img> with exact intrinsic dimensions when the file exists on disk,
 * or a zero-404 architectural placeholder if absent.
 */
export function renderAssetSlot({
  id,
  folder,
  filename,
  ratio = '16/9',
  width = 1024,
  height = 576,
  alt,
  prefix = '',
  eager = false,
  contain = false,
  caption = '',
  objectPosition = '',
  extraAttrs = ''
}) {
  const relFile = `assets/images/${folder}/${filename}`;
  const diskPath = path.join(ROOT_DIR, relFile);
  const ratioClass = ratio.replace('/', 'x');

  if (fs.existsSync(diskPath)) {
    const actualDims = getWebpDimensions(diskPath);
    const w = actualDims ? actualDims.w : width;
    const h = actualDims ? actualDims.h : height;
    const fetchAttr = eager ? ' loading="eager" fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"';
    const frameClass = contain ? 'media-frame media-frame--contain' : 'media-frame';
    const posStyle = objectPosition ? ` style="object-position:${objectPosition};"` : '';
    const imgHtml = `<div class="${frameClass}" style="aspect-ratio:${ratio};"${extraAttrs}><img src="${prefix}${relFile}" alt="${escapeHtml(alt)}" width="${w}" height="${h}"${fetchAttr}${posStyle}></div>`;
    if (caption) {
      return `<figure style="margin:0;">${imgHtml}<figcaption class="media-caption">${escapeHtml(caption)}</figcaption></figure>`;
    }
    return imgHtml;
  }

  return `<figure class="asset-slot asset-slot--${ratioClass}" data-asset-id="${escapeHtml(id)}" data-expected-src="${prefix}${relFile}" data-expected-alt="${escapeHtml(alt)}"${extraAttrs}>
  <figcaption class="asset-slot__label">
    <span class="asset-slot__id">${escapeHtml(id)}</span>
    <span class="asset-slot__file">${escapeHtml(relFile)}</span>
    <span class="asset-slot__meta">Ratio ${escapeHtml(ratio.replace('/', ':'))} &bull; ${width} &times; ${height}px &bull; Asset Pending</span>
  </figcaption>
</figure>`;
}

export function renderBreadcrumbs(items, prefix) {
  const listHtml = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      if (isLast) {
        return `<li class="breadcrumbs__item" aria-current="page">${escapeHtml(item.label)}</li>`;
      }
      return `<li class="breadcrumbs__item"><a href="${prefix}${item.href}">${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
  <div class="container">
    <ol class="breadcrumbs__list">${listHtml}</ol>
  </div>
</nav>`;
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      const entry = {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label
      };
      if (SITE_URL && item.href !== undefined) {
        entry.item = `${SITE_URL}/${item.href}`;
      }
      return entry;
    })
  };
}

export function orgSchema() {
  const obj = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BIZ.officialName,
    alternateName: BIZ.displayName,
    telephone: ['+917219839831', '+918252515567'],
    sameAs: [BIZ.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jonka, Tinpahar',
      addressLocality: 'Sahibganj',
      addressRegion: 'Jharkhand',
      postalCode: '816116',
      addressCountry: 'IN'
    }
  };
  if (SITE_URL) {
    obj.url = SITE_URL;
    obj.logo = `${SITE_URL}/assets/images/branding/badshah-enterprises-logo.png`;
  }
  return obj;
}

export function renderFaqSection({ id = 'faq', heading = 'Frequently Asked Questions', eyebrow = 'Common Questions', intro = '', items, grey = false }) {
  const bgClass = grey ? 'section section--grey' : 'section';
  const faqHtml = items
    .map((faq, idx) => {
      const qId = `${id}-q-${idx + 1}`;
      const aId = `${id}-a-${idx + 1}`;
      return `<div class="faq-item" data-reveal data-reveal-delay="${idx * 70}">
  <h3>
    <button type="button" class="faq-trigger" id="${qId}" aria-expanded="false" aria-controls="${aId}">
      <span>${escapeHtml(faq.q)}</span>
      <span class="faq-icon">${CHEVRON_SVG}</span>
    </button>
  </h3>
  <div class="faq-panel" id="${aId}" role="region" aria-labelledby="${qId}">
    <div class="faq-panel__inner">
      <div class="faq-answer"><p>${escapeHtml(faq.a)}</p></div>
    </div>
  </div>
</div>`;
    })
    .join('\n');

  return `<section class="${bgClass}" id="${id}">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">${escapeHtml(eyebrow)}</span>
      <h2>${escapeHtml(heading)}</h2>
      ${intro ? `<p class="lead">${escapeHtml(intro)}</p>` : ''}
    </div>
    <div class="faq-list" data-faq-accordion>
      ${faqHtml}
    </div>
  </div>
</section>`;
}

export function renderCtaBanner({
  heading = 'Find the Right uPVC Solution for Your Space',
  description = 'Discuss your door and window requirements directly with Badshah Enterprises. Explore available designs, request a quotation and confirm delivery options with our team.',
  waMessage = 'Hello Badshah Enterprises, I am interested in your uPVC doors and windows. Please share the available product options and quotation details.',
  product = '',
  district = ''
}) {
  return `<section class="section section--navy">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">Direct Manufacturer Contact</span>
      <h2>${escapeHtml(heading)}</h2>
      <p class="lead">${escapeHtml(description)}</p>
      <div class="hero__actions" style="justify-content:center;">
        <a class="btn btn--whatsapp" href="${waLink(waMessage)}" target="_blank" rel="noopener noreferrer" data-track-event="whatsapp_click" data-cta-location="final_banner" data-channel="whatsapp" data-product="${escapeHtml(product)}" data-district="${escapeHtml(district)}">${WA_SVG} WhatsApp Us</a>
        <a class="btn btn--yellow" href="${BIZ.primaryPhoneHref}" data-track-event="phone_click" data-cta-location="final_banner" data-channel="phone" data-product="${escapeHtml(product)}" data-district="${escapeHtml(district)}">${PHONE_SVG} Call Now</a>
      </div>
      <p style="margin-top:16px;font-size:0.9rem;opacity:0.88;">Primary Phone: <a href="${BIZ.primaryPhoneHref}" style="color:var(--color-yellow);font-weight:700;">${BIZ.primaryPhoneDisplay}</a> &bull; Secondary: <a href="${BIZ.secondaryPhoneHref}" style="color:var(--color-yellow);font-weight:700;">${BIZ.secondaryPhoneDisplay}</a></p>
    </div>
  </div>
</section>`;
}

export function renderPage({
  routePath,
  title,
  description,
  activeNav = '',
  pageType = 'page',
  districts = [],
  breadcrumbs = null,
  schemas = [],
  ogImage = '',
  bodyHtml,
  noindex = false
}) {
  const prefix = relPrefix(routePath);
  const homeHref = prefix || './';
  const defaultWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC doors and windows. Please share the available product options and quotation details.');
  const logoAlt = 'Badshah Enterprises – uPVC Doors and Windows';

  const canonicalTag = SITE_URL && !noindex
    ? `<link rel="canonical" href="${SITE_URL}/${routePath.replace(/^\/+|index\.html$/g, '')}">`
    : '';
  const ogUrlTag = SITE_URL
    ? `<meta property="og:url" content="${SITE_URL}/${routePath.replace(/^\/+|index\.html$/g, '')}">`
    : '';
  const resolvedOgImg = ogImage ? (SITE_URL ? `${SITE_URL}/${ogImage}` : `${prefix}${ogImage}`) : '';
  const ogImageTag = resolvedOgImg ? `<meta property="og:image" content="${resolvedOgImg}">` : '';
  const robotsTag = noindex ? `<meta name="robots" content="noindex, follow">` : `<meta name="robots" content="index, follow">`;

  const districtMegaItems = districts
    .map((d) => `<li><a class="nav-dropdown__link" href="${prefix}service-areas/${d.slug}/">${escapeHtml(d.name)}</a></li>`)
    .join('');

  const districtMobileItems = districts
    .map((d) => `<li><a href="${prefix}service-areas/${d.slug}/">${escapeHtml(d.name)} (${escapeHtml(d.hindi)})</a></li>`)
    .join('');

  const footerDistrictItems = districts
    .map((d) => `<li><a href="${prefix}service-areas/${d.slug}/">${escapeHtml(d.name)}</a></li>`)
    .join('');

  const schemaTags = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${robotsTag}
  ${canonicalTag}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(BIZ.displayName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  ${ogUrlTag}
  ${ogImageTag}
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" sizes="512x512" href="${prefix}assets/images/branding/badshah-enterprises-site-icon.png">
  <link rel="apple-touch-icon" href="${prefix}assets/images/branding/badshah-enterprises-site-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}assets/css/main.css">
  <link rel="stylesheet" href="${prefix}assets/css/components.css">
  <link rel="stylesheet" href="${prefix}assets/css/responsive.css">
  ${schemaTags}
</head>
<body data-page-type="${escapeHtml(pageType)}">
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <!-- Global Sticky Header -->
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand-logo" href="${homeHref}" aria-label="Badshah Enterprises Home">
        <img src="${prefix}assets/images/branding/badshah-enterprises-logo.png" alt="${escapeHtml(logoAlt)}" width="1024" height="341">
      </a>

      <nav class="desktop-nav" aria-label="Main Navigation">
        <ul class="nav-list">
          <li class="nav-item"><a class="nav-link" href="${homeHref}"${activeNav === 'home' ? ' aria-current="page"' : ''}>Home</a></li>
          <li class="nav-item"><a class="nav-link" href="${prefix}about-us/"${activeNav === 'about' ? ' aria-current="page"' : ''}>About Us</a></li>
          <li class="nav-item nav-item--has-dropdown">
            <a class="nav-link nav-dropdown-trigger" href="${prefix}products/" aria-expanded="false"${activeNav === 'products' ? ' aria-current="page"' : ''}>Products ${CHEVRON_SVG}</a>
            <div class="nav-dropdown">
              <ul class="nav-dropdown__list">
                <li><a class="nav-dropdown__link" href="${prefix}products/">All Products</a></li>
                <li><a class="nav-dropdown__link" href="${prefix}products/upvc-windows/">uPVC Windows</a></li>
                <li><a class="nav-dropdown__link" href="${prefix}products/upvc-doors/">uPVC Doors</a></li>
                <li><a class="nav-dropdown__link" href="${prefix}products/upvc-sliding-windows/">uPVC Sliding Windows</a></li>
                <li><a class="nav-dropdown__link" href="${prefix}products/upvc-sliding-doors/">uPVC Sliding Doors</a></li>
              </ul>
            </div>
          </li>
          <li class="nav-item"><a class="nav-link" href="${prefix}manufacturing/"${activeNav === 'manufacturing' ? ' aria-current="page"' : ''}>Manufacturing</a></li>
          <li class="nav-item"><a class="nav-link" href="${prefix}projects/"${activeNav === 'projects' ? ' aria-current="page"' : ''}>Projects</a></li>
          <li class="nav-item"><a class="nav-link" href="${prefix}offers/"${activeNav === 'offers' ? ' aria-current="page"' : ''}>Offers</a></li>
          <li class="nav-item nav-item--has-dropdown">
            <a class="nav-link nav-dropdown-trigger" href="${prefix}service-areas/" aria-expanded="false"${activeNav === 'service-areas' ? ' aria-current="page"' : ''}>Service Areas ${CHEVRON_SVG}</a>
            <div class="nav-dropdown nav-dropdown--mega">
              <a class="nav-dropdown__hub" href="${prefix}service-areas/">All 24 Jharkhand Districts Hub &rarr;</a>
              <ul class="nav-dropdown__mega-grid">${districtMegaItems}</ul>
            </div>
          </li>
          <li class="nav-item"><a class="nav-link" href="${prefix}contact-us/"${activeNav === 'contact' ? ' aria-current="page"' : ''}>Contact Us</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a class="btn btn--whatsapp btn--sm" href="${defaultWa}" target="_blank" rel="noopener noreferrer" data-track-event="whatsapp_click" data-cta-location="header" data-channel="whatsapp">${WA_SVG} WhatsApp Us</a>
        <a class="btn btn--primary btn--sm" href="${BIZ.primaryPhoneHref}" data-track-event="phone_click" data-cta-location="header" data-channel="phone">${PHONE_SVG} Call Now</a>
      </div>

      <button type="button" class="menu-toggle" data-menu-open aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
        ${MENU_SVG}
      </button>
    </div>
  </header>

  <!-- Mobile Navigation Drawer -->
  <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
    <div class="mobile-drawer__panel">
      <div class="mobile-drawer__header">
        <a class="brand-logo" href="${homeHref}">
          <img src="${prefix}assets/images/branding/badshah-enterprises-logo.png" alt="${escapeHtml(logoAlt)}" width="1024" height="341">
        </a>
        <button type="button" class="menu-toggle" data-menu-close aria-label="Close navigation menu">
          ${CLOSE_SVG}
        </button>
      </div>
      <div class="mobile-drawer__body">
        <ul class="mobile-nav-list">
          <li class="mobile-nav-item"><a class="mobile-nav-link" href="${homeHref}">Home</a></li>
          <li class="mobile-nav-item"><a class="mobile-nav-link" href="${prefix}about-us/">About Us</a></li>
          <li class="mobile-nav-item">
            <button type="button" class="mobile-nav-toggle" data-mobile-sub-toggle aria-expanded="false" aria-controls="mobile-sub-products">
              <span>Products</span>${CHEVRON_SVG}
            </button>
            <ul class="mobile-submenu" id="mobile-sub-products">
              <li><a href="${prefix}products/">All Products</a></li>
              <li><a href="${prefix}products/upvc-windows/">uPVC Windows</a></li>
              <li><a href="${prefix}products/upvc-doors/">uPVC Doors</a></li>
              <li><a href="${prefix}products/upvc-sliding-windows/">uPVC Sliding Windows</a></li>
              <li><a href="${prefix}products/upvc-sliding-doors/">uPVC Sliding Doors</a></li>
            </ul>
          </li>
          <li class="mobile-nav-item"><a class="mobile-nav-link" href="${prefix}manufacturing/">Manufacturing</a></li>
          <li class="mobile-nav-item"><a class="mobile-nav-link" href="${prefix}projects/">Projects</a></li>
          <li class="mobile-nav-item"><a class="mobile-nav-link" href="${prefix}offers/">Offers</a></li>
          <li class="mobile-nav-item">
            <button type="button" class="mobile-nav-toggle" data-mobile-sub-toggle aria-expanded="false" aria-controls="mobile-sub-areas">
              <span>Service Areas (24 Districts)</span>${CHEVRON_SVG}
            </button>
            <ul class="mobile-submenu" id="mobile-sub-areas">
              <li><a href="${prefix}service-areas/">Service Areas Hub</a></li>
              ${districtMobileItems}
            </ul>
          </li>
          <li class="mobile-nav-item"><a class="mobile-nav-link" href="${prefix}contact-us/">Contact Us</a></li>
        </ul>
        <div class="mobile-drawer__ctas">
          <a class="btn btn--whatsapp" href="${defaultWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
    </div>
  </div>

  <main id="main-content">
    ${breadcrumbs ? renderBreadcrumbs(breadcrumbs, prefix) : ''}
    ${bodyHtml}
  </main>

  <!-- Global Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-logo-box" href="${homeHref}" aria-label="Badshah Enterprises Home">
            <img src="${prefix}assets/images/branding/badshah-enterprises-logo.png" alt="${escapeHtml(logoAlt)}" width="1024" height="341">
          </a>
          <p style="font-size:0.9rem;">Badshah Enterprises is a uPVC doors and windows manufacturing business based in Sahibganj, Jharkhand. Contact our team to explore available products and discuss your requirements.</p>
          <div class="cluster" style="margin-top:12px;">
            <a class="btn btn--whatsapp btn--sm" href="${defaultWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
          </div>
        </div>

        <div>
          <h3 class="footer-heading">Quick Links</h3>
          <ul class="footer-links">
            <li><a href="${homeHref}">Home</a></li>
            <li><a href="${prefix}about-us/">About Us</a></li>
            <li><a href="${prefix}products/">Products</a></li>
            <li><a href="${prefix}manufacturing/">Manufacturing</a></li>
            <li><a href="${prefix}projects/">Projects</a></li>
            <li><a href="${prefix}offers/">Offers</a></li>
            <li><a href="${prefix}contact-us/">Contact Us</a></li>
            <li><a href="${prefix}noor-web/">Noor Web</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Products &amp; Policies</h3>
          <ul class="footer-links">
            <li><a href="${prefix}products/upvc-windows/">uPVC Windows</a></li>
            <li><a href="${prefix}products/upvc-doors/">uPVC Doors</a></li>
            <li><a href="${prefix}products/upvc-sliding-windows/">uPVC Sliding Windows</a></li>
            <li><a href="${prefix}products/upvc-sliding-doors/">uPVC Sliding Doors</a></li>
            <li><a href="${prefix}blog/">Blog</a></li>
            <li><a href="${prefix}privacy-policy/">Privacy Policy</a></li>
            <li><a href="${prefix}terms-and-conditions/">Terms &amp; Conditions</a></li>
            <li><a href="${prefix}refund-policy/">Refund Policy</a></li>
            <li><a href="${prefix}warranty-policy/">Warranty Policy</a></li>
            <li><a href="${prefix}delivery-policy/">Delivery Policy</a></li>
            <li><a href="${prefix}sitemap/">Sitemap</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Contact Details</h3>
          <ul class="footer-links">
            <li><strong>Factory:</strong> ${escapeHtml(BIZ.factoryShort)}</li>
            <li><strong>Shop:</strong> ${escapeHtml(BIZ.shopShort)}</li>
            <li><strong>Primary Phone:</strong> <a href="${BIZ.primaryPhoneHref}">${BIZ.primaryPhoneDisplay}</a></li>
            <li><strong>Secondary Phone:</strong> <a href="${BIZ.secondaryPhoneHref}">${BIZ.secondaryPhoneDisplay}</a></li>
            <li><strong>Instagram:</strong> <a href="${BIZ.instagramUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(BIZ.instagramHandle)}</a></li>
            <li><strong>GSTIN (Supplied):</strong> ${escapeHtml(BIZ.gstin)}</li>
          </ul>
        </div>
      </div>

      <div class="footer-districts">
        <div class="cluster" style="justify-content:space-between;">
          <h3 class="footer-heading" style="margin:0;">Service Areas Across Jharkhand</h3>
          <a href="${prefix}service-areas/" style="font-size:0.86rem;font-weight:700;color:var(--color-yellow);">View Service Areas Hub &rarr;</a>
        </div>
        <ul class="footer-districts__grid">
          ${footerDistrictItems}
        </ul>
      </div>

      <div class="footer-bottom">
        <div>&copy; <span data-current-year>2026</span> Badshah Enterprises. All Rights Reserved.</div>
        <div class="footer-credit"><span class="developer-credit">Designed by <a href="${BIZ.developerUrl}" target="_blank" rel="nofollow noopener noreferrer" data-track-event="noorweb_outbound_click">Noor Web</a></span></div>
      </div>
    </div>
  </footer>

  <!-- Floating Desktop WhatsApp Button -->
  <a class="floating-whatsapp" href="${defaultWa}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with Badshah Enterprises" data-track-event="whatsapp_click" data-cta-location="floating_button" data-channel="whatsapp">
    ${WA_SVG}
    <span>WhatsApp Us</span>
  </a>

  <!-- Mobile Sticky Contact Bar -->
  <div class="mobile-sticky-bar" aria-label="Quick Contact Actions">
    <a class="mobile-sticky-bar__call" href="${BIZ.primaryPhoneHref}" data-track-event="phone_click" data-cta-location="mobile_sticky" data-channel="phone">
      ${PHONE_SVG}
      <span>Call Now</span>
    </a>
    <a class="mobile-sticky-bar__wa" href="${defaultWa}" target="_blank" rel="noopener noreferrer" data-track-event="whatsapp_click" data-cta-location="mobile_sticky" data-channel="whatsapp">
      ${WA_SVG}
      <span>WhatsApp</span>
    </a>
  </div>

  <script src="${prefix}assets/js/main.js" defer></script>
  <script src="${prefix}assets/js/navigation.js" defer></script>
  <script src="${prefix}assets/js/animations.js" defer></script>
  <script src="${prefix}assets/js/testimonials.js" defer></script>
  <script src="${prefix}assets/js/faq.js" defer></script>
  <script src="${prefix}assets/js/gallery.js" defer></script>
</body>
</html>`;
}
