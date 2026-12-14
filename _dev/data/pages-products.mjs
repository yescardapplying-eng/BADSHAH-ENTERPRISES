import { BIZ, breadcrumbSchema, escapeHtml, PHONE_SVG, renderAssetSlot, renderCtaBanner, renderFaqSection, WA_SVG, waLink } from '../lib/layout.mjs';

export function buildProductPages() {
  const winWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC Windows. Please share available designs and quotation details.');
  const doorWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC Doors. Please share available designs and quotation details.');
  const swWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC Sliding Windows. Please share the available designs, measurement options and quotation details.');
  const sdWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC Sliding Doors. Please share the available designs, measurement options and quotation details.');

  // 1. Main Products Catalogue (/products/)
  const productsMain = {
    routePath: 'products/index.html',
    title: 'uPVC Doors & Windows Products | Badshah Enterprises',
    description: 'Explore the uPVC doors and windows catalogue from Badshah Enterprises. Discover available designs and contact our team for product quotations.',
    activeNav: 'products',
    pageType: 'product_catalogue',
    ogImage: 'assets/images/products/products-upvc-catalogue-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Products' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Products' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Manufacturing Catalogue</span>
        <h1>Explore Our uPVC Doors &amp; Windows</h1>
        <p class="lead">Browse confirmed window and door categories manufactured by Badshah Enterprises in Sahibganj, Jharkhand. Discuss measurements, finishes and quotations directly with our team.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I would like to explore your uPVC doors and windows catalogue and request a quotation.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'PROD-CAT-HERO', folder: 'products', filename: 'products-upvc-catalogue-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Badshah Enterprises uPVC doors and windows product catalogue', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Product Categories</span>
      <h2>Main Categories &amp; Confirmed Products</h2>
    </div>
    <div class="grid grid-2">
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'CAT-WIN-01', folder: 'products', filename: 'home-category-upvc-windows.webp', ratio: '4/3', width: 1200, height: 900, alt: 'uPVC Windows category', prefix: '../' })}
        <div class="card__body">
          <span class="card__tag">Category</span>
          <h3 class="card__title">uPVC Windows</h3>
          <p class="card__text">Practical residential and commercial window solutions tailored to room ventilation, natural light and clearance needs.</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="upvc-windows/">View Windows</a>
            <a class="btn btn--whatsapp" href="${winWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="80">
        ${renderAssetSlot({ id: 'CAT-DOOR-01', folder: 'products', filename: 'home-category-upvc-doors.webp', ratio: '4/3', width: 1200, height: 900, alt: 'uPVC Doors category', prefix: '../' })}
        <div class="card__body">
          <span class="card__tag">Category</span>
          <h3 class="card__title">uPVC Doors</h3>
          <p class="card__text">Clean architectural door solutions designed for balconies, terraces, living areas and practical property access.</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="upvc-doors/">View Doors</a>
            <a class="btn btn--whatsapp" href="${doorWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'PROD-SW-01', folder: 'products', filename: 'product-upvc-sliding-windows.webp', ratio: '4/3', width: 1200, height: 900, alt: 'uPVC Sliding Windows', prefix: '../' })}
        <div class="card__body">
          <span class="card__tag">Confirmed Product</span>
          <h3 class="card__title">uPVC Sliding Windows</h3>
          <p class="card__text">Horizontally gliding window sashes ideal for bedrooms, kitchens and apartments where outward clearance is limited.</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="upvc-sliding-windows/">View Details</a>
            <a class="btn btn--whatsapp" href="${swWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="80">
        ${renderAssetSlot({ id: 'PROD-SD-01', folder: 'products', filename: 'product-upvc-sliding-doors.webp', ratio: '4/3', width: 1200, height: 900, alt: 'uPVC Sliding Doors', prefix: '../' })}
        <div class="card__body">
          <span class="card__tag">Confirmed Product</span>
          <h3 class="card__title">uPVC Sliding Doors</h3>
          <p class="card__text">Large glazed balcony and patio sliding doors maximizing natural light while preserving interior floor space.</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="upvc-sliding-doors/">View Details</a>
            <a class="btn btn--whatsapp" href="${sdWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--grey">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Comparison Guidance</span>
      <h2>Choosing Between Windows &amp; Doors for Your Openings</h2>
    </div>
    <div class="spec-table-wrap" data-reveal>
      <table class="spec-table">
        <thead>
          <tr><th>Product</th><th>Primary Use</th><th>Space Clearance</th><th>Enquiry Action</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>uPVC Sliding Windows</strong></td><td>Bedrooms, kitchens, living rooms, corridors</td><td>Glides within frame track (no outward swing)</td><td><a href="upvc-sliding-windows/">View Details</a></td></tr>
          <tr><td><strong>uPVC Sliding Doors</strong></td><td>Balconies, terraces, patio partitions</td><td>Glides horizontally without blocking seating</td><td><a href="upvc-sliding-doors/">View Details</a></td></tr>
        </tbody>
      </table>
    </div>
    <div class="cluster" style="margin-top:20px;">
      <a class="btn btn--outline" href="../blog/upvc-doors-windows-buying-guide-jharkhand/">Read Buying Guide</a>
      <a class="btn btn--outline" href="../blog/upvc-window-price-factors-jharkhand/">Read Price Factors</a>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'products-faq',
  heading: 'Product Catalogue FAQs',
  items: [
    { q: 'Which uPVC products are currently confirmed for direct enquiry?', a: 'uPVC Windows, uPVC Doors, uPVC Sliding Windows and uPVC Sliding Doors are available for direct quotation enquiries. Ask our team if you require additional custom opening configurations.' },
    { q: 'Are product prices listed online?', a: 'No. Because uPVC doors and windows are built to opening dimensions, glass choices and quantity, quotations are shared after discussing your requirements.' },
    { q: 'Can homeowners and builders order mixed quantities of windows and doors?', a: 'Yes. Share your combined opening schedule via WhatsApp or phone so the manufacturing team can quote everything together.' }
  ]
})}
${renderCtaBanner({})}`
  };

  // 2. uPVC Windows Category (/products/upvc-windows/)
  const windowsCat = {
    routePath: 'products/upvc-windows/index.html',
    title: 'uPVC Windows in Jharkhand | Badshah Enterprises',
    description: 'Discover uPVC window designs from Badshah Enterprises in Sahibganj. Explore available opening styles and enquire about suitable window options.',
    activeNav: 'products',
    pageType: 'product_category',
    ogImage: 'assets/images/products/category-upvc-windows-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Products', href: 'products/' }, { label: 'uPVC Windows' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Products', href: 'products/' }, { label: 'uPVC Windows' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Window Category</span>
        <h1>uPVC Windows for Homes &amp; Commercial Spaces</h1>
        <p class="lead">Explore uPVC window solutions from Badshah Enterprises in Sahibganj, Jharkhand—built around your opening sizes, glazing preferences and room ventilation requirements.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${winWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
          <a class="btn btn--outline" href="../upvc-sliding-windows/">View Details</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'CAT-WIN-HERO', folder: 'products', filename: 'category-upvc-windows-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Modern uPVC windows for homes and commercial buildings', prefix: '../../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-2">
      <div class="feature-card" data-reveal>
        <h2>Opening Mechanisms &amp; Frame Planning</h2>
        <p>Sliding window configurations move smoothly along horizontal tracks without projecting inside or outside the room—making them practical for apartments, narrow side passages and rooms with furniture near windows.</p>
        <p>Confirm directly with our manufacturing team which additional opening styles (such as fixed or casement panels) are currently available for your dimensions.</p>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h2>Glazing, Sealing &amp; Routine Care</h2>
        <p>Depending on room exposure and privacy requirements, discuss clear, frosted or insulated glass options alongside gasket sealing and bottom track drainage channels. Routine cleaning with mild soapy water keeps frames neat without periodic repainting.</p>
      </div>
    </div>
    <div class="cluster" style="margin-top:24px;">
      <a class="btn btn--primary" href="../upvc-sliding-windows/">View Sliding Windows</a>
      <a class="btn btn--outline" href="../../blog/upvc-windows-jharkhand-weather/">Weather Selection Guide</a>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'windows-faq',
  heading: 'uPVC Windows FAQs',
  grey: true,
  items: [
    { q: 'How do I choose between clear and frosted glass for uPVC windows?', a: 'Clear glass maximizes outdoor visibility and daylight in living spaces, while frosted or tinted glass supports privacy in bathrooms, staircases or street-facing openings.' },
    { q: 'Do uPVC windows suit both new houses and renovation work?', a: 'Yes, provided wall openings are inspected and final dimensions are verified before production.' },
    { q: 'What details help get an accurate uPVC window quotation?', a: 'Share approximate opening width and height, room count, preferred glazing and your delivery district.' }
  ]
})}
${renderCtaBanner({ waMessage: winWa, product: 'uPVC Windows' })}`
  };

  // 3. uPVC Doors Category (/products/upvc-doors/)
  const doorsCat = {
    routePath: 'products/upvc-doors/index.html',
    title: 'uPVC Doors in Jharkhand | Badshah Enterprises',
    description: 'Explore uPVC door solutions from Badshah Enterprises, Sahibganj. Discuss available designs, measurements and product requirements with our team.',
    activeNav: 'products',
    pageType: 'product_category',
    ogImage: 'assets/images/products/category-upvc-doors-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Products', href: 'products/' }, { label: 'uPVC Doors' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Products', href: 'products/' }, { label: 'uPVC Doors' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Door Category</span>
        <h1>Modern uPVC Doors for Your Space</h1>
        <p class="lead">Discover practical uPVC door designs from Badshah Enterprises—combining clean architectural profiles, natural daylight through glazed openings and smooth daily operation.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${doorWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
          <a class="btn btn--outline" href="../upvc-sliding-doors/">View Details</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'CAT-DOOR-HERO', folder: 'products', filename: 'category-upvc-doors-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Modern uPVC doors for residential balconies and living spaces', prefix: '../../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-2">
      <div class="feature-card" data-reveal>
        <h2>Space Planning for Door Openings</h2>
        <p>When planning balcony, terrace or interior partition doors, sliding configurations preserve indoor seating clearance and balcony walking space because panels move laterally within the frame track.</p>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h2>Threshold, Hardware &amp; Maintenance</h2>
        <p>Ensure floor tiling and threshold slopes are planned before final door height measurement. Keep bottom sliding tracks clear of grit and inspect locking latches periodically for effortless operation.</p>
      </div>
    </div>
    <div class="cluster" style="margin-top:24px;">
      <a class="btn btn--primary" href="../upvc-sliding-doors/">View Sliding Doors</a>
      <a class="btn btn--outline" href="../../blog/choosing-upvc-sliding-doors-windows/">Sliding Selection Guide</a>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'doors-faq',
  heading: 'uPVC Doors FAQs',
  grey: true,
  items: [
    { q: 'Where are uPVC doors commonly used in homes?', a: 'Glazed uPVC sliding doors are widely chosen for balconies, terrace entries, verandah openings and bright living room partitions.' },
    { q: 'When should balcony door height be measured?', a: 'Final door height should be confirmed after floor screed or tile thickness levels are finalized so threshold clearances stay accurate.' },
    { q: 'How can I confirm available door designs and finishes?', a: 'Contact Badshah Enterprises via WhatsApp or phone to review currently manufactured door profiles, glass options and hardware.' }
  ]
})}
${renderCtaBanner({ waMessage: doorWa, product: 'uPVC Doors' })}`
  };

  // 4. Individual Product Detail: uPVC Sliding Windows (/products/upvc-sliding-windows/)
  const slidingWindows = {
    routePath: 'products/upvc-sliding-windows/index.html',
    title: 'uPVC Sliding Windows | Badshah Enterprises Jharkhand',
    description: 'Explore uPVC sliding windows from Badshah Enterprises. Learn about practical sliding designs and discuss sizes, configurations and quotations.',
    activeNav: 'products',
    pageType: 'product_detail',
    ogImage: 'assets/images/products/product-upvc-sliding-windows-hero.webp',
    breadcrumbs: [
      { label: 'Home', href: '' },
      { label: 'Products', href: 'products/' },
      { label: 'uPVC Windows', href: 'products/upvc-windows/' },
      { label: 'uPVC Sliding Windows' }
    ],
    schemas: [
      breadcrumbSchema([
        { label: 'Home', href: '' },
        { label: 'Products', href: 'products/' },
        { label: 'uPVC Windows', href: 'products/upvc-windows/' },
        { label: 'uPVC Sliding Windows' }
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'uPVC Sliding Windows',
        description: 'Horizontally sliding uPVC windows manufactured by Badshah Enterprises in Sahibganj, Jharkhand.',
        brand: { '@type': 'Brand', name: BIZ.displayName }
      }
    ],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Manufactured Product</span>
        <h1>uPVC Sliding Windows</h1>
        <p class="lead">uPVC sliding windows feature horizontally moving panels that can provide a practical solution for spaces where traditional outward-opening windows may be inconvenient. Explore available configurations with Badshah Enterprises and discuss the window requirements for your home or commercial project.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${swWa}" target="_blank" rel="noopener noreferrer" data-track-event="product_enquiry_click" data-product="uPVC Sliding Windows">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div data-product-gallery>
        <div data-gallery-main>
          ${renderAssetSlot({ id: 'SW-HERO', folder: 'products', filename: 'product-upvc-sliding-windows-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'uPVC sliding window manufactured by Badshah Enterprises', prefix: '../../', eager: true })}
        </div>
        <p data-gallery-caption style="font-size:0.84rem;color:var(--color-text-muted);margin:8px 0;">Main Product View (product-upvc-sliding-windows-hero.webp)</p>
        <div class="gallery-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));">
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="true" data-src="../../assets/images/products/product-upvc-sliding-windows-hero.webp" data-alt="Four-panel white uPVC sliding window on modern exterior wall" data-title="Main Product View (product-upvc-sliding-windows-hero.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Main View</span></button>
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="false" data-src="../../assets/images/products/product-upvc-sliding-windows-interior.webp" data-alt="Living room interior with white two-panel uPVC sliding window" data-title="Interior Room View (product-upvc-sliding-windows-interior.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Interior</span></button>
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="false" data-src="../../assets/images/products/product-upvc-sliding-windows-frame-detail.webp" data-alt="Multi-chamber uPVC window corner frame cross-section with triple glazing and steel reinforcement" data-title="Frame Detail (product-upvc-sliding-windows-frame-detail.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Frame Detail</span></button>
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="false" data-src="../../assets/images/products/product-upvc-sliding-windows-track-detail.webp" data-alt="Diagram showing bottom sliding track, brush seal, precision rollers and multi-chamber profile" data-title="Track Detail (product-upvc-sliding-windows-track-detail.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Track Detail</span></button>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-3" style="margin-bottom:2rem;">
      <div data-reveal>${renderAssetSlot({ id: 'SW-INT', folder: 'products', filename: 'product-upvc-sliding-windows-interior.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Living room interior with white two-panel uPVC sliding window', prefix: '../../' })}</div>
      <div data-reveal data-reveal-delay="80">${renderAssetSlot({ id: 'SW-FRAME', folder: 'products', filename: 'product-upvc-sliding-windows-frame-detail.webp', ratio: '16/9', width: 1024, height: 576, alt: 'Multi-chamber uPVC window corner frame cross-section with glazing and steel reinforcement', prefix: '../../', contain: true })}</div>
      <div data-reveal data-reveal-delay="160">${renderAssetSlot({ id: 'SW-TRACK', folder: 'products', filename: 'product-upvc-sliding-windows-track-detail.webp', ratio: '4/3', width: 1024, height: 768, alt: 'uPVC sliding window bottom track, brush seal and dual rollers detail', prefix: '../../', contain: true })}</div>
    </div>

    <div class="grid grid-2">
      <div class="feature-card" data-reveal>
        <h2>How uPVC Sliding Windows Work</h2>
        <p>Panels glide horizontally along upper and lower frame tracks on precision rollers. Because panels remain parallel to the wall plane, curtains, indoor furniture and exterior walkways stay completely clear.</p>
        <h3>Practical Benefits of Sliding Windows</h3>
        <ul class="card__features">
          <li>Space-saving horizontal movement without protruding shutters.</li>
          <li>Smooth everyday opening and locking operation.</li>
          <li>Supports natural daylight alongside practical room ventilation.</li>
        </ul>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h2>Where Sliding Windows Can Be Used</h2>
        <p>Well suited to bedrooms, living rooms, kitchens, apartment corridors and office cabins where outward window projection is restricted.</p>
        <h3>Choosing the Right Window Configuration</h3>
        <p>Discuss with our manufacturing team: track configuration (2-track vs mesh-ready options where available), available frame finishes, glass type, locking hardware and exact verified wall opening dimensions.</p>
        <h3>Cleaning and Maintaining Sliding Windows</h3>
        <p>Brush or vacuum track grooves periodically to clear dust and wipe uPVC profiles with mild soap and a soft cloth.</p>
      </div>
    </div>

    <div class="feature-card" style="margin-top:24px;" data-reveal>
      <h2>Specifications &amp; Applicable Offers</h2>
      <p>Badshah Enterprises manufactures to customer opening schedules rather than publishing unverified fixed dimensions or stock glass thicknesses online. Contact our Sahibganj team to confirm current frame finishes, glass options, hardware, eligible offers (including up to 10% promotional discount and 5-window delivery terms) and advertised 20-year warranty conditions.</p>
      <div class="cluster">
        <a class="btn btn--primary" href="../upvc-sliding-doors/">View Sliding Doors</a>
        <a class="btn btn--outline" href="../../offers/">View Offers</a>
        <a class="btn btn--outline" href="../../blog/choosing-upvc-sliding-doors-windows/">Selection Guide</a>
      </div>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'sw-faq',
  heading: 'uPVC Sliding Windows FAQs',
  grey: true,
  items: [
    { q: 'What dimensions should I share for a uPVC sliding window quotation?', a: 'Share the approximate width and height of each opening, total quantity, floor level and your district location.' },
    { q: 'Can sliding windows include privacy or tinted glass?', a: 'Ask our manufacturing team which clear, frosted or tinted glass configurations are currently supported for your window dimensions.' },
    { q: 'How do I keep sliding window tracks operating smoothly?', a: 'Clear dust and grit from the bottom track regularly and ensure rainwater drainage slots stay unobstructed.' }
  ]
})}
${renderCtaBanner({ heading: 'Request a Sliding Window Quotation', waMessage: swWa, product: 'uPVC Sliding Windows' })}`
  };

  // 5. Individual Product Detail: uPVC Sliding Doors (/products/upvc-sliding-doors/)
  const slidingDoors = {
    routePath: 'products/upvc-sliding-doors/index.html',
    title: 'uPVC Sliding Doors | Badshah Enterprises Jharkhand',
    description: 'Explore modern uPVC sliding doors from Badshah Enterprises. Discuss available designs for balconies, living spaces and other suitable openings.',
    activeNav: 'products',
    pageType: 'product_detail',
    ogImage: 'assets/images/products/product-upvc-sliding-doors-hero.webp',
    breadcrumbs: [
      { label: 'Home', href: '' },
      { label: 'Products', href: 'products/' },
      { label: 'uPVC Doors', href: 'products/upvc-doors/' },
      { label: 'uPVC Sliding Doors' }
    ],
    schemas: [
      breadcrumbSchema([
        { label: 'Home', href: '' },
        { label: 'Products', href: 'products/' },
        { label: 'uPVC Doors', href: 'products/upvc-doors/' },
        { label: 'uPVC Sliding Doors' }
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'uPVC Sliding Doors',
        description: 'Glazed uPVC sliding doors for balconies and living spaces manufactured by Badshah Enterprises in Sahibganj, Jharkhand.',
        brand: { '@type': 'Brand', name: BIZ.displayName }
      }
    ],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Manufactured Product</span>
        <h1>uPVC Sliding Doors</h1>
        <p class="lead">uPVC sliding doors can provide convenient access between suitable indoor and outdoor spaces while allowing natural light through glazed configurations. Explore available designs with Badshah Enterprises and discuss the measurements and specifications required for your project.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${sdWa}" target="_blank" rel="noopener noreferrer" data-track-event="product_enquiry_click" data-product="uPVC Sliding Doors">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div data-product-gallery>
        <div data-gallery-main>
          ${renderAssetSlot({ id: 'SD-HERO', folder: 'products', filename: 'product-upvc-sliding-doors-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'uPVC sliding door manufactured by Badshah Enterprises', prefix: '../../', eager: true })}
        </div>
        <p data-gallery-caption style="font-size:0.84rem;color:var(--color-text-muted);margin:8px 0;">Main Product View (product-upvc-sliding-doors-hero.webp)</p>
        <div class="gallery-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));">
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="true" data-src="../../assets/images/products/product-upvc-sliding-doors-hero.webp" data-alt="Four-panel white uPVC sliding glass doors opening onto garden patio" data-title="Main Product View (product-upvc-sliding-doors-hero.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Main View</span></button>
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="false" data-src="../../assets/images/products/product-upvc-sliding-doors-balcony.webp" data-alt="White uPVC sliding doors beside a residential balcony sitting area" data-title="Balcony View (product-upvc-sliding-doors-balcony.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Balcony</span></button>
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="false" data-src="../../assets/images/products/product-upvc-sliding-doors-interior.webp" data-alt="Interior living and dining space connected via three-panel uPVC sliding door" data-title="Interior View (product-upvc-sliding-doors-interior.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Interior</span></button>
          <button type="button" class="gallery-thumb" data-gallery-thumb aria-pressed="false" data-src="../../assets/images/products/product-upvc-sliding-doors-hardware-detail.webp" data-alt="Close-up of white uPVC sliding door handle, lock cylinder, latch and bottom dual roller on track" data-title="Hardware Detail (product-upvc-sliding-doors-hardware-detail.webp)"><span style="display:block;padding:8px;font-size:0.75rem;font-weight:700;">Hardware</span></button>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-3" style="margin-bottom:2rem;">
      <div data-reveal>${renderAssetSlot({ id: 'SD-BAL', folder: 'products', filename: 'product-upvc-sliding-doors-balcony.webp', ratio: '4/3', width: 1024, height: 768, alt: 'White uPVC sliding door beside balcony seating', prefix: '../../' })}</div>
      <div data-reveal data-reveal-delay="80">${renderAssetSlot({ id: 'SD-INT', folder: 'products', filename: 'product-upvc-sliding-doors-interior.webp', ratio: '4/3', width: 1024, height: 768, alt: 'uPVC sliding door interior living room view', prefix: '../../' })}</div>
      <div data-reveal data-reveal-delay="160">${renderAssetSlot({ id: 'SD-HW', folder: 'products', filename: 'product-upvc-sliding-doors-hardware-detail.webp', ratio: '4/3', width: 1024, height: 768, alt: 'uPVC sliding door handle, lock cylinder and dual bottom roller detail', prefix: '../../', contain: true })}</div>
    </div>

    <div class="grid grid-2">
      <div class="feature-card" data-reveal>
        <h2>Explore Practical Sliding Door Designs</h2>
        <p>Sliding doors maximize usable living room and balcony area because large glazed sashes move cleanly side-to-side instead of swinging inward or outward.</p>
        <h3>Benefits of Sliding Door Configurations</h3>
        <ul class="card__features">
          <li>Wide glazed views bringing natural light indoors.</li>
          <li>Space-saving parallel movement for balconies and patios.</li>
          <li>Tailored panel layouts discussed directly with the manufacturer.</li>
        </ul>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h2>Suitable Spaces for uPVC Sliding Doors</h2>
        <p>Ideal for balcony access, terrace rooms, verandah passages and bright indoor partitions.</p>
        <h3>Understanding Frame and Glass Options</h3>
        <p>Confirm available frame finishes, safety glazing options, threshold levels and handle hardware directly with our Sahibganj team before ordering.</p>
        <h3>Product Care and Maintenance</h3>
        <p>Keep lower tracks clear of grit and debris, avoid forcing locked handles and clean frames gently with mild soap solution.</p>
      </div>
    </div>

    <div class="feature-card" style="margin-top:24px;" data-reveal>
      <h2>Discuss Your Sliding Door Quotation</h2>
      <p>Share opening width, finished floor-to-lintel height, balcony exposure and delivery location on WhatsApp to confirm available configurations, promotional offers and warranty terms.</p>
      <div class="cluster">
        <a class="btn btn--primary" href="../upvc-sliding-windows/">View Sliding Windows</a>
        <a class="btn btn--outline" href="../../offers/">View Offers</a>
        <a class="btn btn--outline" href="../../blog/choosing-upvc-sliding-doors-windows/">Selection Guide</a>
      </div>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'sd-faq',
  heading: 'uPVC Sliding Doors FAQs',
  grey: true,
  items: [
    { q: 'Are uPVC sliding doors suitable for upper-floor balconies?', a: 'Yes, provided opening sizes, safety glazing, drainage slots and building access for transporting finished frames are confirmed beforehand.' },
    { q: 'Should floor tiles be laid before final sliding door measurements?', a: 'Confirming final finished floor height is important so the door sill and panel clearance fit accurately.' },
    { q: 'How do I enquire about uPVC sliding door configurations?', a: 'Contact Badshah Enterprises via WhatsApp or phone with your width, height, quantity and location.' }
  ]
})}
${renderCtaBanner({ heading: 'Request a Sliding Door Quotation', waMessage: sdWa, product: 'uPVC Sliding Doors' })}`
  };

  return [productsMain, windowsCat, doorsCat, slidingWindows, slidingDoors];
}
