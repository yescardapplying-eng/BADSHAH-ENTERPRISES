import { BIZ, breadcrumbSchema, escapeHtml, PHONE_SVG, renderAssetSlot, renderCtaBanner, renderFaqSection, waLink, WA_SVG } from '../lib/layout.mjs';
import { DISTRICTS } from './districts-list.mjs';

export { DISTRICTS };

export function renderDistrictPage(district, allDistricts) {
  const prefix = '../../';
  const assetId = `DIST-${district.slug.toUpperCase()}`;

  const guidanceHtml = district.guidanceSections
    .map((sec, idx) => `<article class="feature-card" data-reveal data-reveal-delay="${idx * 70}">
  <h3>${escapeHtml(sec.h2)}</h3>
  <p style="margin-bottom:0;color:var(--color-text-muted);">${escapeHtml(sec.p)}</p>
</article>`)
    .join('\n');

  const extraImagesHtml = district.extraImages
    ? `<div class="grid grid-2" style="margin-top:24px;">
        ${district.extraImages.map((img) => `<div data-reveal>${renderAssetSlot({ id: img.id, folder: 'service-areas', filename: img.filename, ratio: '4/3', width: 1024, height: 768, alt: img.alt, prefix, caption: 'Illustrative uPVC workshop/showroom view.' })}</div>`).join('\n')}
      </div>`
    : '';

  // Select 4 nearby/useful published district links without dumping all 23 links in main body
  const currentIdx = allDistricts.findIndex((d) => d.slug === district.slug);
  const relatedDistricts = [];
  for (let i = 1; i <= 4; i++) {
    const nextD = allDistricts[(currentIdx + i) % allDistricts.length];
    if (nextD && nextD.slug !== district.slug) relatedDistricts.push(nextD);
  }
  if (district.slug !== 'sahibganj' && !relatedDistricts.some((d) => d.slug === 'sahibganj')) {
    relatedDistricts[3] = allDistricts.find((d) => d.slug === 'sahibganj');
  }

  const bodyHtml = `
<!-- Section 02: District-Specific Hero -->
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Jharkhand District Enquiry &bull; ${escapeHtml(district.name)} (${escapeHtml(district.hindi)})</span>
        <h1>${escapeHtml(district.h1)}</h1>
        <p class="lead">${escapeHtml(district.intro[0])}</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink(district.waMessage)}" target="_blank" rel="noopener noreferrer" data-track-event="whatsapp_click" data-cta-location="district_hero" data-channel="whatsapp" data-district="${escapeHtml(district.name)}">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}" data-track-event="phone_click" data-cta-location="district_hero" data-channel="phone" data-district="${escapeHtml(district.name)}">${PHONE_SVG} Call Now</a>
          <a class="btn btn--outline" href="${prefix}products/">View Products</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: assetId, folder: 'service-areas', filename: district.heroImage, ratio: '16/9', width: 1920, height: 1080, alt: district.heroAlt, prefix, eager: true })}
      </div>
    </div>
  </div>
</section>

<!-- Section 03: Business & Service Information Strip -->
<section class="trust-strip" aria-label="Manufacturer Verification">
  <div class="container">
    <div class="trust-strip__grid">
      <div class="trust-item"><span class="trust-item__dot"></span><span>Manufactured in Sahibganj</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Direct Factory Enquiries</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Free Quotation Discussion</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Confirm Delivery Coverage</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Advertised 20-Yr Warranty*</span></div>
    </div>
  </div>
</section>

<!-- Section 04: Unique District Introduction -->
<section class="section">
  <div class="container">
    <div class="prose" data-reveal>
      <span class="eyebrow">${escapeHtml(district.name)} Enquiry Focus</span>
      <h2>Supporting ${escapeHtml(district.name)} Customers Directly from Sahibganj</h2>
      <p>${escapeHtml(district.intro[1])}</p>
      <p><strong>Key Planning Focus:</strong> ${escapeHtml(district.angle)}</p>
      <p><em>Note:</em> Badshah Enterprises operates its manufacturing facility in Jonka, Tinpahar, Sahibganj and its shop in Udhwa, Sahibganj—not as a separate branch inside ${escapeHtml(district.name)}. Contact our team directly to confirm delivery availability, site measurement eligibility and applicable quotation conditions for your location.</p>
    </div>
  </div>
</section>

<!-- Section 05: Relevant Product Catalogue -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Confirmed Catalogue</span>
      <h2>uPVC Door &amp; Window Options for ${escapeHtml(district.name)}</h2>
      <p class="lead">Explore confirmed product categories from Badshah Enterprises suited to residential and commercial requirements.</p>
    </div>
    <div class="grid grid-4">
      <article class="card" data-reveal>
        <div class="card__body">
          <span class="card__tag">Category</span>
          <h3 class="card__title">uPVC Windows</h3>
          <p class="card__text">Practical window systems designed around your opening dimensions, ventilation needs and glazing preferences.</p>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="${prefix}products/upvc-windows/">View Windows</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="70">
        <div class="card__body">
          <span class="card__tag">Category</span>
          <h3 class="card__title">uPVC Doors</h3>
          <p class="card__text">Clean architectural uPVC doors suited to balconies, living spaces and practical interior or exterior access.</p>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="${prefix}products/upvc-doors/">View Doors</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="140">
        <div class="card__body">
          <span class="card__tag">Featured</span>
          <h3 class="card__title">uPVC Sliding Windows</h3>
          <p class="card__text">Horizontally gliding window panels ideal where outward shutter swing is inconvenient around walkways or furniture.</p>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="${prefix}products/upvc-sliding-windows/">View Details</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="210">
        <div class="card__body">
          <span class="card__tag">Featured</span>
          <h3 class="card__title">uPVC Sliding Doors</h3>
          <p class="card__text">Wide glazed sliding door configurations bringing daylight and convenient indoor-outdoor access to balconies and patios.</p>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="${prefix}products/upvc-sliding-doors/">View Details</a>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- Section 06: District-Specific Purchasing Guidance -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Local Decision Guidance</span>
      <h2>What to Consider Before Ordering in ${escapeHtml(district.name)}</h2>
    </div>
    <div class="grid grid-2">
      ${guidanceHtml}
    </div>
  </div>
</section>

<!-- Section 07 & 08: Manufacturing, Direct Supply & Product Benefits -->
<section class="section section--grey">
  <div class="container">
    <div class="grid grid-2" style="align-items:start;">
      <div class="feature-card" data-reveal>
        <span class="eyebrow">Direct Manufacturing</span>
        <h2>Manufactured in Sahibganj, Jharkhand</h2>
        <p>Badshah Enterprises manufactures uPVC doors and windows at its workshop in Jonka, Tinpahar, Sahibganj – 816116, with a local shop in Udhwa. Communicating directly with the manufacturing team helps clarify frame options, glazing, hardware and custom sizing before production.</p>
        <div class="cluster" style="margin-top:14px;">
          <a class="btn btn--navy btn--sm" href="${prefix}manufacturing/">Our Factory</a>
          <a class="btn btn--outline btn--sm" href="${prefix}about-us/">About Us</a>
        </div>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="90">
        <span class="eyebrow">Practical Benefits</span>
        <h2>Why Property Owners Choose uPVC</h2>
        <ul class="card__features">
          <li>Routine cleaning without regular repainting or wood polishing.</li>
          <li>Moisture-resistant frame material suited for seasonal rain exposure.</li>
          <li>Multi-chambered profiles and suitable glazing support thermal and acoustic comfort.</li>
          <li>Space-saving horizontal sliding operation for tight rooms and balconies.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- Section 09, 10 & 11: Delivery, Towns & Active Offers -->
<section class="section">
  <div class="container">
    <div class="grid grid-3">
      <div class="feature-card" data-reveal>
        <h3>Delivery &amp; Measurement</h3>
        <p style="color:var(--color-text-muted);">Badshah Enterprises advertises free site visit/measurement and free delivery on purchase of five uPVC windows, subject to location confirmation and order conditions.</p>
        <p style="margin-bottom:0;font-size:0.88rem;"><strong>Action:</strong> Confirm exact ${escapeHtml(district.name)} availability and transport charges on WhatsApp before ordering.</p>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h3>Areas Within ${escapeHtml(district.name)}</h3>
        <p style="color:var(--color-text-muted);">Enquiries are welcomed from ${escapeHtml(district.towns.join(', '))} and surrounding blocks of ${escapeHtml(district.name)} (${escapeHtml(district.hindi)}).</p>
        <p style="margin-bottom:0;font-size:0.84rem;color:var(--color-text-muted);">Official district portal reference: <a href="${district.nicUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(district.nicUrl)}</a></p>
      </div>
      <div class="offer-card" data-reveal data-reveal-delay="160">
        <h3>Applicable Promotional Offers</h3>
        <p style="color:var(--color-text-muted);">Explore up to 10% instant discount, free quotation and advertised 20-year warranty terms on eligible products.</p>
        <div class="cluster" style="margin-top:auto;">
          <a class="btn btn--yellow btn--sm" href="${prefix}offers/">View Offers</a>
        </div>
      </div>
    </div>
    ${extraImagesHtml}
  </div>
</section>

<!-- Section 12 & 13: Product Gallery & Customer Enquiry Checklist -->
<section class="section section--grey">
  <div class="container">
    <div class="grid grid-2" style="align-items:center;">
      <div data-reveal>
        ${renderAssetSlot({ id: `${assetId}-GALLERY`, folder: 'products', filename: 'product-upvc-sliding-windows.webp', ratio: '4/3', width: 1200, height: 900, alt: `Representative uPVC sliding window product image for ${district.name} enquiries`, prefix })}
        <p style="font-size:0.82rem;color:var(--color-text-muted);margin-top:8px;">Representative product showcase. Client photographs pending upload.</p>
      </div>
      <div data-reveal data-reveal-delay="80">
        <span class="eyebrow">Simple Enquiry Checklist</span>
        <h2>How to Request Your ${escapeHtml(district.name)} Quotation</h2>
        <p>No lengthy online forms required—simply send these details directly on WhatsApp or call our team:</p>
        <ol>
          <li><strong>Product Type:</strong> uPVC sliding windows, sliding doors or general window/door needs.</li>
          <li><strong>Approximate Dimensions:</strong> Width &times; height per opening (in feet or inches).</li>
          <li><strong>Quantity &amp; Stage:</strong> Total number of openings and construction or renovation stage.</li>
          <li><strong>Exact Location:</strong> Town, block and PIN code in ${escapeHtml(district.name)}.</li>
        </ol>
        <div class="cluster">
          <a class="btn btn--whatsapp" href="${waLink(district.waMessage)}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Section 14: District-Specific FAQs -->
${renderFaqSection({ id: 'district-faq', heading: `FAQs for ${district.name} Customers`, eyebrow: `${district.name} Questions`, items: district.faqs })}

<!-- Section 15 & 16: Related Resources & Nearby Service Areas -->
<section class="section section--grey">
  <div class="container">
    <div class="grid grid-2">
      <div class="feature-card" data-reveal>
        <h3>Helpful Product &amp; Buying Guides</h3>
        <ul class="footer-links" style="color:var(--color-charcoal);">
          ${district.relatedLinks.map((l) => `<li style="margin-bottom:10px;"><a href="${prefix}${l.href}" style="color:var(--color-blue);font-weight:600;">${escapeHtml(l.label)} &rarr;</a></li>`).join('')}
        </ul>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h3>Other Jharkhand Service Areas</h3>
        <div class="cluster" style="margin-top:10px;">
          ${relatedDistricts.map((rd) => `<a class="btn btn--outline btn--sm" href="../${rd.slug}/">${escapeHtml(rd.name)}</a>`).join('')}
          <a class="btn btn--navy btn--sm" href="../">All 24 Districts</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Section 17: Final Conversion Banner -->
${renderCtaBanner({
  heading: `Discuss uPVC Doors & Windows for ${district.name}`,
  description: `Connect directly with Badshah Enterprises in Sahibganj to discuss ${district.name} delivery availability, opening dimensions and quotations.`,
  waMessage: district.waMessage,
  district: district.name
})}`;

  const breadcrumbs = [
    { label: 'Home', href: '' },
    { label: 'Service Areas', href: 'service-areas/' },
    { label: district.name }
  ];

  return {
    routePath: `service-areas/${district.slug}/index.html`,
    title: district.seoTitle,
    description: district.metaDescription,
    activeNav: 'service-areas',
    pageType: 'district_landing',
    ogImage: `assets/images/service-areas/${district.heroImage}`,
    breadcrumbs,
    schemas: [breadcrumbSchema(breadcrumbs)],
    bodyHtml
  };
}
