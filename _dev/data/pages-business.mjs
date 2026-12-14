import { BIZ, breadcrumbSchema, escapeHtml, LAST_MOD, PHONE_SVG, renderAssetSlot, renderCtaBanner, renderFaqSection, WA_SVG, waLink } from '../lib/layout.mjs';

export function buildBusinessAndUtilityPages(blogs, districts) {
  const pages = [];

  // 1. About Us (/about-us/)
  pages.push({
    routePath: 'about-us/index.html',
    title: 'About Badshah Enterprises | uPVC Manufacturer Sahibganj',
    description: 'Learn about Badshah Enterprises, its uPVC doors and windows manufacturing business in Jonka, Tinpahar, Sahibganj, and its shop in Udhwa.',
    activeNav: 'about',
    pageType: 'about',
    ogImage: 'assets/images/about/about-badshah-enterprises-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'About Us' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'About Us' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">About Badshah Enterprises</span>
        <h1>About Badshah Enterprises</h1>
        <p class="lead">A uPVC doors and windows manufacturing business based in Jonka, Tinpahar, Sahibganj, Jharkhand—connecting homeowners, builders and contractors directly with our manufacturing team.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I would like to learn more about your uPVC manufacturing and products.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'ABOUT-HERO', folder: 'about', filename: 'about-badshah-enterprises-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Badshah Enterprises uPVC doors and windows showroom and factory overview', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-2" style="align-items:center;">
      <div data-reveal>
        <h2>A uPVC Manufacturing Business Based in Sahibganj</h2>
        <p>Badshah Enterprises operates its own uPVC doors and windows manufacturing facility at Jonka, Tinpahar, Sahibganj, Jharkhand – 816116, complemented by a shop location in Udhwa, Sahibganj.</p>
        <p>Rather than acting solely as an anonymous reseller, we work directly with customers across Sahibganj and districts across Jharkhand to understand each opening requirement and prepare tailored quotations.</p>
        <h3>Direct Communication with Our Manufacturing Team</h3>
        <p>Speaking directly with the business behind your frames makes it easier to review practical opening options, discuss glass choices, clarify hardware details and confirm delivery coordination without confusion.</p>
      </div>
      <div data-reveal data-reveal-delay="80">
        ${renderAssetSlot({ id: 'ABOUT-TEAM', folder: 'about', filename: 'about-badshah-enterprises-team.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative Badshah Enterprises staff team in navy uniforms at consultation desk', prefix: '../', objectPosition: 'center top', caption: 'Illustrative team presentation.' })}
      </div>
    </div>
  </div>
</section>

<section class="section section--grey">
  <div class="container">
    <div class="grid grid-2">
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'ABOUT-FAC', folder: 'about', filename: 'about-factory-jonka-tinpahar.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Badshah Enterprises manufacturing factory in Jonka, Tinpahar', prefix: '../' })}
        <div class="card__body">
          <h3>Door and Window Solutions for Modern Spaces</h3>
          <p class="card__text">Our manufacturing unit in Jonka, Tinpahar produces uPVC sliding windows and uPVC sliding doors suited to new homes, renovations and commercial spaces.</p>
          <a class="btn btn--navy btn--sm" href="../manufacturing/">Our Factory</a>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="90">
        ${renderAssetSlot({ id: 'ABOUT-SHOP', folder: 'about', filename: 'about-shop-udhwa.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Badshah Enterprises shop locality in Udhwa, Sahibganj', prefix: '../' })}
        <div class="card__body">
          <h3>Our Approach to Customer Requirements</h3>
          <p class="card__text">With a shop presence in Udhwa, Sahibganj alongside direct WhatsApp and phone support, we help buyers review measurements, offers and warranty details transparently.</p>
          <a class="btn btn--primary btn--sm" href="../contact-us/">Contact Us</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Explore Further</span>
      <h2>Explore Our Manufacturing Facility &amp; Products</h2>
    </div>
    <div class="cluster">
      <a class="btn btn--primary" href="../products/">View Products</a>
      <a class="btn btn--outline" href="../products/upvc-windows/">View Windows</a>
      <a class="btn btn--outline" href="../products/upvc-doors/">View Doors</a>
      <a class="btn btn--outline" href="../service-areas/">Service Areas</a>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'about-faq',
  heading: 'About Badshah Enterprises FAQs',
  grey: true,
  items: [
    { q: 'Where are the Badshah Enterprises factory and shop located?', a: 'Our manufacturing facility is in Jonka, Tinpahar, Sahibganj, Jharkhand – 816116, and our shop is in Udhwa, Sahibganj.' },
    { q: 'Does Badshah Enterprises accept direct customer and contractor enquiries?', a: 'Yes. Homeowners, builders, civil contractors and commercial buyers can contact us directly on WhatsApp or phone.' },
    { q: 'Can I visit the factory or shop in Sahibganj?', a: 'Please call +91 72198 39831 or +91 82525 15567 before visiting to confirm availability and exact directions.' }
  ]
})}
${renderCtaBanner({})}`
  });

  // 2. Manufacturing (/manufacturing/)
  pages.push({
    routePath: 'manufacturing/index.html',
    title: 'uPVC Manufacturing Facility | Badshah Enterprises Jharkhand',
    description: 'Discover the manufacturing business of Badshah Enterprises in Jonka, Tinpahar, Sahibganj. Explore its uPVC door and window manufacturing approach.',
    activeNav: 'manufacturing',
    pageType: 'manufacturing',
    ogImage: 'assets/images/manufacturing/manufacturing-factory-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Manufacturing' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Manufacturing' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Jonka, Tinpahar &bull; Sahibganj</span>
        <h1>Our uPVC Doors &amp; Windows Manufacturing Facility</h1>
        <p class="lead">Badshah Enterprises operates its own uPVC manufacturing workshop in Jonka, Tinpahar, Sahibganj – 816116, connecting customers directly with product preparation and requirement discussions.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I would like to know more about your uPVC manufacturing facility and discuss a project.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'MFG-HERO', folder: 'manufacturing', filename: 'manufacturing-factory-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Badshah Enterprises uPVC manufacturing facility hero', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Workshop Overview</span>
      <h2>Genuine Manufacturing Presence in Sahibganj</h2>
      <p class="lead">Representative workshop and fabrication process illustrations below explain the typical stages behind custom uPVC frames.</p>
    </div>
    <div class="grid grid-3">
      <div data-reveal>${renderAssetSlot({ id: 'MFG-EXT', folder: 'manufacturing', filename: 'manufacturing-factory-exterior.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative uPVC factory bay exterior with stacked frames', prefix: '../', caption: 'Illustrative factory exterior.' })}</div>
      <div data-reveal data-reveal-delay="70">${renderAssetSlot({ id: 'MFG-INT', folder: 'manufacturing', filename: 'manufacturing-factory-interior.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative uPVC manufacturing floor with machines and window carts', prefix: '../', caption: 'Illustrative workshop interior.' })}</div>
      <div data-reveal data-reveal-delay="140">${renderAssetSlot({ id: 'MFG-MCH', folder: 'manufacturing', filename: 'manufacturing-upvc-machinery.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative dual-head corner welding machine with white uPVC frame', prefix: '../', caption: 'Illustrative frame welding machinery.' })}</div>
      <div data-reveal>${renderAssetSlot({ id: 'MFG-CUT', folder: 'manufacturing', filename: 'manufacturing-profile-cutting.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative industrial saw cutting white uPVC window profile', prefix: '../', caption: 'Illustrative profile cutting station.' })}</div>
      <div data-reveal data-reveal-delay="70">${renderAssetSlot({ id: 'MFG-ASM', folder: 'manufacturing', filename: 'manufacturing-frame-assembly.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative technician fastening uPVC window frame corner', prefix: '../', caption: 'Illustrative corner fastening.' })}</div>
      <div data-reveal data-reveal-delay="140">${renderAssetSlot({ id: 'MFG-FIN', folder: 'manufacturing', filename: 'manufacturing-finished-products.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative finished white uPVC windows and doors stacked on transport carts', prefix: '../', caption: 'Illustrative finished frames ready for dispatch.' })}</div>
    </div>
    <div class="feature-card" style="margin-top:28px;" data-reveal>
      <h2>Advantages of Direct Manufacturer Communication</h2>
      <p>Communicating directly with our manufacturing team helps verify opening dimensions, frame configurations, glass options, hardware specifications, delivery scheduling and warranty terms clearly before production starts.</p>
      <div class="cluster">
        <a class="btn btn--primary" href="../products/">View Products</a>
        <a class="btn btn--outline" href="../blog/buying-upvc-direct-from-manufacturer/">Read Manufacturer Guide</a>
      </div>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'mfg-faq',
  heading: 'Manufacturing FAQs',
  grey: true,
  items: [
    { q: 'Where are Badshah Enterprises uPVC doors and windows manufactured?', a: 'Manufacturing takes place at our facility in Jonka, Tinpahar, Sahibganj, Jharkhand – 816116.' },
    { q: 'Can I confirm custom opening dimensions with the factory team?', a: 'Yes. Share your approximate sizes for an initial estimate, then confirm final dimensions before manufacturing begins.' },
    { q: 'Can customers outside Sahibganj enquire directly with the factory?', a: 'Yes. Customers across Jharkhand can contact us to confirm product options, delivery availability and transport arrangements.' }
  ]
})}
${renderCtaBanner({})}`
  });

  // 3. Projects (/projects/)
  pages.push({
    routePath: 'projects/index.html',
    title: 'uPVC Doors & Windows Projects | Badshah Enterprises',
    description: 'Explore genuine uPVC door and window projects completed by Badshah Enterprises and discover suitable solutions for different spaces.',
    activeNav: 'projects',
    pageType: 'projects',
    ogImage: 'assets/images/projects/projects-upvc-doors-windows-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Projects' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Projects' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Authentic Project Portfolio</span>
        <h1>Our uPVC Doors &amp; Windows Projects</h1>
        <p class="lead">Dedicated gallery for genuine, owner-approved uPVC door and window installations by Badshah Enterprises. Authentic client project photographs will appear here once supplied and approved.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I would like to discuss a residential or commercial uPVC project.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'PROJ-HERO', folder: 'projects', filename: 'projects-upvc-doors-windows-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Badshah Enterprises uPVC projects portfolio hero', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="notice"><strong>Illustrative Design Inspiration:</strong> The visuals below illustrate uPVC window, balcony door and installation concepts for planning purposes—not verified photographs of completed client installations. Contact our team on WhatsApp for genuine work updates.</div>
    <div class="grid grid-2">
      <div data-reveal>${renderAssetSlot({ id: 'PROJ-01', folder: 'projects', filename: 'project-upvc-windows-01.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative architectural uPVC window wall with transom glazing', prefix: '../', caption: 'Illustrative transom window concept.' })}</div>
      <div data-reveal data-reveal-delay="80">${renderAssetSlot({ id: 'PROJ-02', folder: 'projects', filename: 'project-upvc-windows-02.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative installation team fitting white uPVC sliding window', prefix: '../', caption: 'Illustrative window fitting concept.' })}</div>
      <div data-reveal>${renderAssetSlot({ id: 'PROJ-03', folder: 'projects', filename: 'project-upvc-sliding-door-01.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative three-panel white uPVC balcony sliding door', prefix: '../', caption: 'Illustrative balcony door concept.' })}</div>
      <div data-reveal data-reveal-delay="80">${renderAssetSlot({ id: 'PROJ-04', folder: 'projects', filename: 'project-upvc-installation-01.webp', ratio: '4/3', width: 1024, height: 768, alt: 'Illustrative technician checking sliding door alignment', prefix: '../', caption: 'Illustrative sliding door alignment.' })}</div>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'projects-faq',
  heading: 'Project Enquiry FAQs',
  grey: true,
  items: [
    { q: 'Can I request real photos of recent Badshah Enterprises products?', a: 'Yes. Message our team on WhatsApp or visit our Instagram profile @badsha_grill_store to view shared product clips and photos.' },
    { q: 'Can Badshah Enterprises work from building elevation or opening schedules?', a: 'Yes. Share your window and door schedule on WhatsApp so our team can review quantities and configurations.' },
    { q: 'Do you handle both single-home renovations and multi-opening builds?', a: 'Yes, subject to confirmed opening specifications, quantity and delivery arrangements.' }
  ]
})}
${renderCtaBanner({})}`
  });

  // 4. Offers (/offers/)
  pages.push({
    routePath: 'offers/index.html',
    title: 'uPVC Doors & Windows Offers | Badshah Enterprises',
    description: 'Explore current offers on eligible uPVC doors and windows from Badshah Enterprises. Contact our team to confirm discounts and delivery conditions.',
    activeNav: 'offers',
    pageType: 'offers',
    ogImage: 'assets/images/offers/offers-upvc-doors-windows-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Offers' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Offers' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Promotional Highlights</span>
        <h1>Special Offers on uPVC Doors &amp; Windows</h1>
        <p class="lead">Review promotional highlights supplied by Badshah Enterprises. Please confirm current offer validity, eligible products and location conditions directly with our team before ordering.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I would like to know more about your current uPVC doors and windows offers. Please confirm the applicable terms and availability.')}" target="_blank" rel="noopener noreferrer" data-track-event="offer_enquiry_click">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'OFFER-HERO', folder: 'offers', filename: 'offers-upvc-doors-windows-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Special offers on uPVC doors and windows from Badshah Enterprises', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-3">
      <article class="offer-card offer-card--featured" data-reveal>
        <span class="card__tag card__tag--alert">Offer 01</span>
        <h2>Up to 10% Instant Discount</h2>
        <p>Instant promotional discount advertised on eligible products. Confirm eligible items, minimum quantities and active validity directly with our team.</p>
        <div class="offer-card__meta">Eligibility &amp; validity confirmed upon enquiry.</div>
      </article>
      <article class="offer-card" data-reveal data-reveal-delay="70">
        <span class="card__tag card__tag--promo">Offer 02</span>
        <h2>Free Home Delivery</h2>
        <p>Advertised free delivery on purchase of five uPVC windows. Confirm whether your order meets the exact window count and destination route eligibility.</p>
        <div class="offer-card__meta"><a href="../delivery-policy/">See Delivery Policy &rarr;</a></div>
      </article>
      <article class="offer-card" data-reveal data-reveal-delay="140">
        <span class="card__tag">Offer 03</span>
        <h2>Free Site Measurement</h2>
        <p>Advertised free site visit and measurement support. Confirm serviceable districts and any minimum order requirements before scheduling.</p>
        <div class="offer-card__meta">Subject to location &amp; schedule confirmation.</div>
      </article>
      <article class="offer-card" data-reveal>
        <span class="card__tag">Offer 04</span>
        <h2>Free Quotation</h2>
        <p>Share your approximate dimensions, quantity and product preferences via WhatsApp or call to receive a requirement-based quotation.</p>
        <div class="offer-card__meta">Available via WhatsApp &amp; direct phone.</div>
      </article>
      <article class="offer-card" data-reveal data-reveal-delay="70">
        <span class="card__tag card__tag--promo">Offer 05</span>
        <h2>20-Year Warranty</h2>
        <p>Advertised 20-year warranty—confirm exact covered profile components, hardware exclusions and written warranty conditions prior to purchase.</p>
        <div class="offer-card__meta"><a href="../warranty-policy/">See Warranty Policy &rarr;</a></div>
      </article>
    </div>

    <div class="grid grid-2" style="margin-top:28px;">
      ${renderAssetSlot({ id: 'OFFER-DEL', folder: 'offers', filename: 'offers-upvc-windows-delivery.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Free home delivery offer illustration for uPVC windows', prefix: '../' })}
      ${renderAssetSlot({ id: 'OFFER-WAR', folder: 'offers', filename: 'offers-upvc-warranty.webp', ratio: '4/3', width: 1200, height: 900, alt: '20-year warranty highlight for Badshah Enterprises uPVC products', prefix: '../' })}
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'offers-faq',
  heading: 'Offers &amp; Eligibility FAQs',
  grey: true,
  items: [
    { q: 'How do I confirm if the up to 10% instant discount applies to my order?', a: 'Share your product selection, opening dimensions and quantity via WhatsApp or phone so our team can confirm active discount eligibility.' },
    { q: 'Does the 5-window free delivery offer apply to every district in Jharkhand?', a: 'Location eligibility and whether the condition requires five or more windows must be confirmed directly with our Sahibganj team before finalizing your order.' },
    { q: 'What does the advertised 20-year warranty cover?', a: 'Covered components, exclusions and maintenance terms are subject to written owner-approved warranty conditions—please verify them before ordering.' }
  ]
})}
${renderCtaBanner({ waMessage: waLink('Hello Badshah Enterprises, I would like to confirm eligibility for your current uPVC offers.').split('text=')[1] ? 'Hello Badshah Enterprises, I would like to know more about your current uPVC doors and windows offers. Please confirm the applicable terms and availability.' : '' })}`
  });

  // 5. Service Areas Hub (/service-areas/)
  pages.push({
    routePath: 'service-areas/index.html',
    title: 'uPVC Doors & Windows Service Areas | Jharkhand',
    description: 'Explore district-wise uPVC door and window enquiries in Jharkhand. Contact Badshah Enterprises to confirm delivery and service availability.',
    activeNav: 'service-areas',
    pageType: 'service_areas_hub',
    ogImage: 'assets/images/service-areas/service-areas-jharkhand-hero.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Service Areas' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Service Areas' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">All 24 Districts of Jharkhand</span>
        <h1>Explore Our uPVC Doors &amp; Windows Service Areas</h1>
        <p class="lead">Badshah Enterprises manufactures uPVC doors and windows in Jonka, Tinpahar, Sahibganj (with a shop in Udhwa). Select your district below to review local enquiry guidance and confirm delivery or site measurement availability.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I would like to confirm uPVC door and window delivery availability for my district in Jharkhand.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'AREA-HERO', folder: 'service-areas', filename: 'service-areas-jharkhand-hero.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'uPVC doors and windows service areas across Jharkhand', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">District Guides</span>
      <h2>All 24 Jharkhand District Enquiry Pages</h2>
      <p class="lead">Our physical factory and shop are located in Sahibganj district. Each district page provides tailored purchasing guidance and direct WhatsApp/call enquiry options to confirm service availability.</p>
    </div>
    <div class="grid grid-3">
      ${districts.map((d, idx) => `<article class="feature-card" data-reveal data-reveal-delay="${(idx % 3) * 60}">
        <span class="eyebrow">${escapeHtml(d.hindi)}</span>
        <h3 style="margin-bottom:6px;"><a href="${d.slug}/">${escapeHtml(d.name)}</a></h3>
        <p style="font-size:0.88rem;color:var(--color-text-muted);">${escapeHtml(d.angle)}</p>
        <p style="font-size:0.82rem;color:var(--color-charcoal);margin-bottom:12px;"><strong>Key Areas:</strong> ${escapeHtml(d.towns.slice(0, 3).join(', '))}</p>
        <a class="btn btn--outline btn--sm" href="${d.slug}/">Explore More</a>
      </article>`).join('\n')}
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'areas-faq',
  heading: 'Service Areas FAQs',
  grey: true,
  items: [
    { q: 'Does Badshah Enterprises have physical branches in all 24 Jharkhand districts?', a: 'No. Our manufacturing factory is located in Jonka, Tinpahar, Sahibganj and our shop is in Udhwa, Sahibganj. Customers in other districts can enquire directly to confirm delivery and measurement arrangements.' },
    { q: 'How do I check delivery charges for my district?', a: 'Share your town name, PIN code, opening count and approximate dimensions on WhatsApp so our team can confirm delivery availability and charges.' },
    { q: 'Do you accept enquiries from nearby areas of Bihar or West Bengal?', a: 'Yes, enquiries from nearby border regions of Bihar and West Bengal can be discussed directly to confirm delivery feasibility.' }
  ]
})}
${renderCtaBanner({})}`
  });

  // 6. Contact Us (/contact-us/) — NO FORMS, visual Google Maps iframes!
  pages.push({
    routePath: 'contact-us/index.html',
    title: 'Contact Badshah Enterprises | Sahibganj, Jharkhand',
    description: 'Contact Badshah Enterprises in Jonka, Tinpahar, Sahibganj for uPVC doors and windows. Call or WhatsApp our team to discuss your requirements.',
    activeNav: 'contact',
    pageType: 'contact',
    ogImage: 'assets/images/about/contact-badshah-enterprises.webp',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Contact Us' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Contact Us' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">WhatsApp &amp; Direct Call</span>
        <h1>Contact Badshah Enterprises</h1>
        <p class="hero__subtitle">Speak Directly with Our Manufacturing Team</p>
        <p class="lead">Contact Badshah Enterprises to discuss uPVC doors and windows, available designs, measurements, quotations and delivery requirements—directly via WhatsApp or phone call.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I am interested in your uPVC doors and windows. Please share the available product options and quotation details.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'CONTACT-HERO', folder: 'about', filename: 'contact-badshah-enterprises.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Contact Badshah Enterprises manufacturing team in Sahibganj', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Direct Channels</span>
      <h2>Phone, Locations &amp; Business Details</h2>
    </div>
    <div class="grid grid-3">
      <div class="feature-card" data-reveal>
        <h3>Call or WhatsApp</h3>
        <p><strong>Primary Phone:</strong><br><a href="${BIZ.primaryPhoneHref}">${BIZ.primaryPhoneDisplay}</a></p>
        <p><strong>Secondary Phone:</strong><br><a href="${BIZ.secondaryPhoneHref}">${BIZ.secondaryPhoneDisplay}</a></p>
        <p style="margin-bottom:0;"><strong>WhatsApp (Provisional):</strong><br><a href="${waLink('Hello Badshah Enterprises, I would like to discuss uPVC doors and windows.')}" target="_blank" rel="noopener noreferrer">${BIZ.primaryPhoneDisplay}</a></p>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="80">
        <h3>Factory &amp; Shop Addresses</h3>
        <p><strong>Manufacturing Factory:</strong><br>${escapeHtml(BIZ.factoryAddress)}</p>
        <p style="margin-bottom:0;"><strong>Shop Locality:</strong><br>${escapeHtml(BIZ.shopAddress)}</p>
      </div>
      <div class="feature-card" data-reveal data-reveal-delay="160">
        <h3>Social &amp; Registration</h3>
        <p><strong>Instagram:</strong><br><a href="${BIZ.instagramUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(BIZ.instagramHandle)}</a></p>
        <p style="margin-bottom:0;"><strong>GSTIN (Supplied):</strong><br>${escapeHtml(BIZ.gstin)} <br><small style="color:var(--color-text-muted);">(Pending final launch verification)</small></p>
      </div>
    </div>
  </div>
</section>

<section class="section section--grey">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Location Maps</span>
      <h2>Factory &amp; Shop Locality Maps</h2>
      <p class="lead">Locality-level Google Maps embeds displayed below (exact Google Business Profile Place IDs/pins are pending owner confirmation; call ahead before visiting).</p>
    </div>
    <div class="grid grid-2">
      <article class="map-card" data-reveal>
        <iframe
          class="map-frame"
          title="Locality map for Jonka, Tinpahar, Sahibganj manufacturing factory"
          src="https://www.google.com/maps?q=Jonka,+Tinpahar,+Sahibganj,+Jharkhand+816116&amp;output=embed"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div class="map-card__body">
          <h3>Manufacturing Factory (Locality View)</h3>
          <p style="color:var(--color-text-muted);font-size:0.9rem;">${escapeHtml(BIZ.factoryAddress)}. Displays locality-level map pending exact business pin confirmation.</p>
          <a class="btn btn--primary btn--sm" href="https://www.google.com/maps/search/?api=1&amp;query=Jonka%2C+Tinpahar%2C+Sahibganj%2C+Jharkhand+816116" target="_blank" rel="noopener noreferrer" data-track-event="directions_click">Get Directions</a>
        </div>
      </article>

      <article class="map-card" data-reveal data-reveal-delay="90">
        <iframe
          class="map-frame"
          title="Locality map for Udhwa, Sahibganj shop location"
          src="https://www.google.com/maps?q=Udhwa,+Sahibganj,+Jharkhand&amp;output=embed"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div class="map-card__body">
          <h3>Shop Locality (Locality View)</h3>
          <p style="color:var(--color-text-muted);font-size:0.9rem;">${escapeHtml(BIZ.shopAddress)}. Displays locality-level map pending exact business pin confirmation.</p>
          <a class="btn btn--primary btn--sm" href="https://www.google.com/maps/search/?api=1&amp;query=Udhwa%2C+Sahibganj%2C+Jharkhand" target="_blank" rel="noopener noreferrer" data-track-event="directions_click">Get Directions</a>
        </div>
      </article>
    </div>
  </div>
</section>

${renderFaqSection({
  id: 'contact-faq',
  heading: 'Contact &amp; Enquiry FAQs',
  items: [
    { q: 'Why is there no online contact form on this page?', a: 'Badshah Enterprises prefers direct WhatsApp and phone conversations so customers can immediately share photos, opening sizes and receive responsive quotation guidance.' },
    { q: 'Which phone numbers can I call for uPVC enquiries?', a: 'Call +91 72198 39831 (primary) or +91 82525 15567 (secondary) to speak directly with our team.' },
    { q: 'Do I need an appointment before visiting Jonka, Tinpahar or Udhwa?', a: 'Yes, we recommend calling ahead to confirm opening hours, staff availability and exact directions.' }
  ]
})}
${renderCtaBanner({})}`
  });

  // 7. Blog Listing (/blog/)
  pages.push({
    routePath: 'blog/index.html',
    title: 'uPVC Doors & Windows Guides | Badshah Enterprises',
    description: 'Read practical guides on choosing, comparing and maintaining uPVC doors and windows for homes and commercial spaces from Badshah Enterprises.',
    activeNav: 'blog',
    pageType: 'blog_listing',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Blog' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Blog' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <span class="eyebrow">Educational Resources</span>
    <h1>uPVC Doors &amp; Windows Guides</h1>
    <p class="lead">Practical, original articles to help Jharkhand homeowners, builders and contractors choose the right uPVC window and door configurations.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-3">
      ${blogs.map((b, idx) => `<article class="card" data-reveal data-reveal-delay="${(idx % 3) * 70}">
        ${renderAssetSlot({ id: b.assetId, folder: 'blogs', filename: b.image, ratio: '16/9', width: 1200, height: 675, alt: b.imageAlt, prefix: '../' })}
        <div class="card__body">
          <span class="card__tag">${escapeHtml(b.category)}</span>
          <h2 class="card__title" style="font-size:1.25rem;"><a href="${b.slug}/">${escapeHtml(b.title)}</a></h2>
          <p class="card__text">${escapeHtml(b.excerpt)}</p>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="${b.slug}/">Read More</a>
          </div>
        </div>
      </article>`).join('\n')}
    </div>
  </div>
</section>
${renderCtaBanner({})}`
  });

  // 8–12. Policy Pages (No artificial FAQs on policy pages per Section 21.4!)
  const policyConfigs = [
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy | Badshah Enterprises',
      desc: 'Privacy Policy for the Badshah Enterprises static website describing WhatsApp, phone, Google Maps and external link handling.',
      h1: 'Privacy Policy',
      paragraphs: [
        'This Privacy Policy applies to the informational and product catalogue website of Badshah Enterprises (Jonka, Tinpahar, Sahibganj, Jharkhand – 816116).',
        'No Website Contact Forms: This static website does not include enquiry forms, user accounts, login systems or online payment forms, and does not store personal form submissions on a website database.',
        'Direct WhatsApp & Phone Calls: When you choose to click a WhatsApp or telephone link, your communication takes place directly through your own WhatsApp application or telephone network according to their respective privacy policies.',
        'Third-Party Integrations: Our Contact Us page embeds interactive Google Maps iframes, and our site links to Instagram (@badsha_grill_store). Interacting with embedded maps or external links may allow those third-party platforms to process technical request data (such as IP address) under their own privacy terms.',
        'Analytics & Cookies: Optional analytics (such as Google Analytics 4) will only operate if formally approved and enabled by the business owner before public launch. Pending final owner review prior to public launch.'
      ]
    },
    {
      slug: 'terms-and-conditions',
      title: 'Terms & Conditions | Badshah Enterprises',
      desc: 'Website Terms and Conditions for Badshah Enterprises regarding product information, quotations and enquiries.',
      h1: 'Terms and Conditions',
      paragraphs: [
        'This website serves as an informational and manufacturing product catalogue for Badshah Enterprises, based in Sahibganj, Jharkhand.',
        'No Online Ordering: Clicking a WhatsApp or Call link initiates an enquiry only and does not constitute a confirmed order, binding contract or confirmed delivery schedule.',
        'Custom Specifications & Quotations: All uPVC door and window quotations depend on verified final dimensions, frame configuration, glass selection, hardware and delivery location confirmed directly with our team.',
        'Promotional Highlights: Any displayed promotional highlights—such as discount percentages, delivery offers or warranty durations—remain subject to owner-confirmed eligibility rules and written order confirmation.',
        'Pending final owner review and approval prior to public deployment.'
      ]
    },
    {
      slug: 'refund-policy',
      title: 'Refund & Cancellation Policy | Badshah Enterprises',
      desc: 'Draft Refund and Cancellation Policy notice for custom-manufactured uPVC doors and windows from Badshah Enterprises.',
      h1: 'Refund and Cancellation Policy',
      paragraphs: [
        'Badshah Enterprises manufactures uPVC doors and windows tailored to customer-verified opening dimensions and product specifications.',
        'No Online Payments on Website: Because this website does not accept online payments, shopping carts or checkout transactions, no automated online payment refunds occur through this site.',
        'Order Cancellation & Refund Terms: Exact advance payment rules, cancellation cut-offs prior to cutting/fabrication, and refund eligibility must be confirmed in writing with Badshah Enterprises at the time of placing a manufacturing order.',
        'Pending final owner-approved commercial refund and cancellation terms prior to public deployment.'
      ]
    },
    {
      slug: 'warranty-policy',
      title: 'Warranty Policy | Badshah Enterprises',
      desc: 'Warranty Policy overview for Badshah Enterprises uPVC doors and windows regarding the advertised 20-year warranty.',
      h1: 'Warranty Policy',
      paragraphs: [
        'Badshah Enterprises promotional materials advertise a 20-year warranty on uPVC doors and windows.',
        'Verification Requirement: Before confirming your order, customers are advised to request the written warranty schedule specifying exactly which components (such as uPVC profile integrity versus hardware, rollers, glass breakage or gaskets) are covered, the applicable duration for each component and standard maintenance exclusions.',
        'Proper Care: Routine cleaning with mild non-abrasive solutions and keeping sliding tracks and drainage weep holes free of construction debris helps preserve normal operation.',
        'Pending final owner-approved written warranty terms and exclusions prior to public deployment.'
      ]
    },
    {
      slug: 'delivery-policy',
      title: 'Delivery Policy | Badshah Enterprises',
      desc: 'Delivery Policy overview for Badshah Enterprises including the advertised five-window delivery highlight and Jharkhand enquiry guidance.',
      h1: 'Delivery Policy',
      paragraphs: [
        'Badshah Enterprises manufactures uPVC doors and windows in Jonka, Tinpahar, Sahibganj, Jharkhand – 816116.',
        'Promotional Delivery Offer: Promotional material references free home delivery on the purchase of five uPVC windows. Customers must confirm directly with our team whether eligibility requires five or more windows, which product models qualify and which districts/routes are covered.',
        'District Delivery & Unloading: For orders across Sahibganj, neighbouring districts or wider Jharkhand, transport arrangements, applicable charges, delivery timelines and site unloading access must be confirmed at quotation stage.',
        'Pending final owner-approved delivery radius, charge structure and schedule terms prior to public deployment.'
      ]
    }
  ];

  for (const pol of policyConfigs) {
    pages.push({
      routePath: `${pol.slug}/index.html`,
      title: pol.title,
      description: pol.desc,
      activeNav: '',
      pageType: 'policy',
      breadcrumbs: [{ label: 'Home', href: '' }, { label: pol.h1 }],
      schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: pol.h1 }])],
      bodyHtml: `
<section class="hero">
  <div class="container">
    <span class="eyebrow">Business Policy</span>
    <h1>${escapeHtml(pol.h1)}</h1>
    <p class="lead">Effective / Review Date: ${LAST_MOD}</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="prose">
      <div class="notice"><strong>Draft Notice:</strong> This policy page reflects verified current website practices without fabricating unconfirmed legal commitments. Owner confirmation is required prior to public launch.</div>
      ${pol.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n      ')}
      <p><a class="btn btn--outline btn--sm" href="../contact-us/">Contact Us</a></p>
    </div>
  </div>
</section>`
    });
  }

  // 13. HTML Sitemap (/sitemap/)
  pages.push({
    routePath: 'sitemap/index.html',
    title: 'Website Sitemap | Badshah Enterprises',
    description: 'Browse all main pages, product categories, blog guides, policy documents and 24 Jharkhand district enquiry pages on Badshah Enterprises.',
    activeNav: '',
    pageType: 'sitemap',
    breadcrumbs: [{ label: 'Home', href: '' }, { label: 'Sitemap' }],
    schemas: [breadcrumbSchema([{ label: 'Home', href: '' }, { label: 'Sitemap' }])],
    bodyHtml: `
<section class="hero">
  <div class="container">
    <span class="eyebrow">Directory</span>
    <h1>Website Sitemap</h1>
    <p class="lead">Complete crawlable directory of all static pages across the Badshah Enterprises website.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="grid grid-3">
      <div class="feature-card">
        <h2>Main Pages</h2>
        <ul class="footer-links" style="color:var(--color-charcoal);">
          <li><a href="../" style="color:var(--color-blue);">Homepage</a></li>
          <li><a href="../about-us/" style="color:var(--color-blue);">About Us</a></li>
          <li><a href="../manufacturing/" style="color:var(--color-blue);">Manufacturing</a></li>
          <li><a href="../projects/" style="color:var(--color-blue);">Projects</a></li>
          <li><a href="../offers/" style="color:var(--color-blue);">Offers</a></li>
          <li><a href="../service-areas/" style="color:var(--color-blue);">Service Areas Hub</a></li>
          <li><a href="../contact-us/" style="color:var(--color-blue);">Contact Us</a></li>
          <li><a href="../noor-web/" style="color:var(--color-blue);">Noor Web (Design Partner)</a></li>
        </ul>
      </div>
      <div class="feature-card">
        <h2>Products &amp; Policies</h2>
        <ul class="footer-links" style="color:var(--color-charcoal);">
          <li><a href="../products/" style="color:var(--color-blue);">All Products</a></li>
          <li><a href="../products/upvc-windows/" style="color:var(--color-blue);">uPVC Windows</a></li>
          <li><a href="../products/upvc-doors/" style="color:var(--color-blue);">uPVC Doors</a></li>
          <li><a href="../products/upvc-sliding-windows/" style="color:var(--color-blue);">uPVC Sliding Windows</a></li>
          <li><a href="../products/upvc-sliding-doors/" style="color:var(--color-blue);">uPVC Sliding Doors</a></li>
          <li><a href="../privacy-policy/" style="color:var(--color-blue);">Privacy Policy</a></li>
          <li><a href="../terms-and-conditions/" style="color:var(--color-blue);">Terms &amp; Conditions</a></li>
          <li><a href="../refund-policy/" style="color:var(--color-blue);">Refund Policy</a></li>
          <li><a href="../warranty-policy/" style="color:var(--color-blue);">Warranty Policy</a></li>
          <li><a href="../delivery-policy/" style="color:var(--color-blue);">Delivery Policy</a></li>
        </ul>
      </div>
      <div class="feature-card">
        <h2>Blog Guides (${blogs.length})</h2>
        <ul class="footer-links" style="color:var(--color-charcoal);">
          <li><a href="../blog/" style="color:var(--color-blue);">Blog Listing</a></li>
          ${blogs.map((b) => `<li><a href="../blog/${b.slug}/" style="color:var(--color-blue);">${escapeHtml(b.title)}</a></li>`).join('\n          ')}
        </ul>
      </div>
    </div>

    <div class="feature-card" style="margin-top:24px;">
      <h2>Jharkhand District Landing Pages (24)</h2>
      <div class="district-grid" style="margin-top:14px;">
        ${districts.map((d) => `<a class="district-pill" href="../service-areas/${d.slug}/"><span>${escapeHtml(d.name)}</span><span class="district-pill__hi">${escapeHtml(d.hindi)}</span></a>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>`
  });

  // 14. Custom 404 Error Page (/404.html)
  pages.push({
    routePath: '404.html',
    title: '404 – Page Not Found | Badshah Enterprises',
    description: 'The requested page could not be found. Return to the Badshah Enterprises homepage, browse uPVC products or contact our team.',
    activeNav: '',
    pageType: 'error_404',
    noindex: true,
    bodyHtml: `
<section class="section" style="padding-block:72px;">
  <div class="container">
    <div class="section-header section-header--center">
      <span class="eyebrow">Error 404</span>
      <h1>404 &ndash; Page Not Found</h1>
      <p class="lead" style="margin-inline:auto;">The page you are looking for may have moved or may no longer be available. Explore our products or contact Badshah Enterprises for assistance.</p>
      <div class="hero__actions" style="justify-content:center;">
        <a class="btn btn--navy" href="/">Back Home</a>
        <a class="btn btn--primary" href="/products/">View Products</a>
        <a class="btn btn--outline" href="${BIZ.primaryPhoneHref}">${PHONE_SVG} Call Now</a>
        <a class="btn btn--whatsapp" href="${waLink('Hello Badshah Enterprises, I need assistance finding a product or page on your website.')}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
      </div>
    </div>
  </div>
</section>`
  });

  return pages;
}
