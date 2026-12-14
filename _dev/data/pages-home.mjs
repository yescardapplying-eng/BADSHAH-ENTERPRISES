import {
  BIZ,
  orgSchema,
  PHONE_SVG,
  renderAssetSlot,
  renderCtaBanner,
  renderFaqSection,
  WA_SVG,
  waLink,
  escapeHtml
} from '../lib/layout.mjs';

const HOME_FAQS = [
  {
    q: 'What does Badshah Enterprises manufacture?',
    a: 'Badshah Enterprises manufactures uPVC doors and windows in Jonka, Tinpahar, Sahibganj, Jharkhand. Customers can explore the available product catalogue and contact the manufacturing team about specific designs and configurations.'
  },
  {
    q: 'What are the benefits of uPVC doors and windows?',
    a: 'uPVC doors and windows can offer practical benefits such as low maintenance, modern appearance, improved insulation and weather resistance. Actual performance depends on the frame, glazing, hardware, sealing and installation.'
  },
  {
    q: 'How can I get a quotation for uPVC windows?',
    a: 'Contact Badshah Enterprises through WhatsApp or phone and share your product requirements, approximate measurements, quantity and location. The team can discuss available options and provide the applicable quotation.'
  },
  {
    q: 'Are free site visits and measurements available?',
    a: 'Badshah Enterprises advertises free site visits and measurements. Contact the team to confirm whether the service is available in your location and whether any purchase conditions apply.'
  },
  {
    q: 'What warranty is available on uPVC doors and windows?',
    a: 'Badshah Enterprises advertises a 20-year warranty. Customers should confirm the covered products and components, together with the applicable warranty conditions, before placing an order.'
  },
  {
    q: 'Does Badshah Enterprises deliver uPVC products across Jharkhand?',
    a: 'Badshah Enterprises is based in Sahibganj, Jharkhand. Customers from different districts can contact the team to confirm product availability, delivery arrangements, applicable charges and measurement support.'
  }
];

export function buildHomePage(blogs, districts) {
  const quoteWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC doors and windows. Please share the available product options and quotation details.');
  const slidingWinWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC Sliding Windows. Please share the available designs, measurement options and quotation details.');
  const slidingDoorWa = waLink('Hello Badshah Enterprises, I am interested in your uPVC Sliding Doors. Please share the available designs, measurement options and quotation details.');
  const offerWa = waLink('Hello Badshah Enterprises, I would like to know more about your current uPVC doors and windows offers. Please confirm the applicable terms and availability.');

  const testimonialSlots = Array.from({ length: 8 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return `<div class="testimonial-slide">
  <article class="review-card review-card--pending" data-review-status="pending">
    <div class="review-card__head">
      <div class="review-card__avatar" aria-hidden="true">${num}</div>
      <div>
        <h3 style="font-size:1rem;margin:0;">Verified Review Slot ${num}</h3>
        <span style="font-size:0.78rem;color:var(--color-text-muted);">Awaiting Client Submission</span>
      </div>
    </div>
    <div class="review-card__stars" aria-label="Rating pending verified review">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
    <p class="review-card__body">Reserved slot for genuine, owner-approved customer feedback from Google Reviews or verified buyers. No fabricated reviews or ratings are displayed.</p>
    <div class="review-card__foot">
      <span>Status: Pending Approval</span>
      <span>Slot ${num} / 08</span>
    </div>
  </article>
</div>`;
  }).join('\n');

  const bodyHtml = `
<!-- Section 01: Premium Hero -->
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Direct From The Manufacturer</span>
        <h1>uPVC Doors &amp; Windows Manufacturer in Jharkhand</h1>
        <p class="hero__subtitle">Manufactured by Us. Designed for Your Home.</p>
        <p class="lead">Discover modern uPVC doors and windows from Badshah Enterprises, based in Sahibganj, Jharkhand. Explore practical designs for residential and commercial spaces and discuss your requirements directly with our manufacturing team.</p>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${quoteWa}" target="_blank" rel="noopener noreferrer" data-track-event="whatsapp_click" data-cta-location="hero" data-channel="whatsapp">${WA_SVG} Get Quote</a>
          <a class="btn btn--primary" href="${BIZ.primaryPhoneHref}" data-track-event="phone_click" data-cta-location="hero" data-channel="phone">${PHONE_SVG} Call Now</a>
          <a class="btn btn--outline" href="products/">View Products</a>
        </div>
      </div>
      <div>
        ${renderAssetSlot({ id: 'HOME-HERO-01', folder: 'hero', filename: 'home-hero-upvc-doors-windows-jharkhand.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Modern architectural home in Jharkhand fitted with uPVC doors and windows manufactured by Badshah Enterprises', eager: true })}
        <p style="font-size:0.78rem;color:var(--color-text-muted);margin-top:6px;">Optional mobile hero variant reserved: <code>assets/images/hero/home-hero-upvc-mobile.webp</code> (4:5, 1080&times;1350px).</p>
      </div>
    </div>
  </div>
</section>

<!-- Section 02: Business Trust Indicators -->
<section class="trust-strip" aria-label="Key Business Highlights">
  <div class="container">
    <div class="trust-strip__grid">
      <div class="trust-item"><span class="trust-item__dot"></span><span>Own Manufacturing</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Free Quotation</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Free Measurement*</span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span><a href="warranty-policy/" style="color:#FFFFFF;text-decoration:underline;">20-Year Warranty*</a></span></div>
      <div class="trust-item"><span class="trust-item__dot"></span><span>Direct Customer Support</span></div>
    </div>
  </div>
</section>

<!-- Section 03: Main Product Categories -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Product Categories</span>
      <h2>Explore Our uPVC Doors &amp; Windows</h2>
      <p class="lead">Discover practical door and window solutions suited to modern homes, commercial spaces and renovation projects.</p>
    </div>
    <div class="grid grid-2">
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'HOME-CAT-WIN', folder: 'products', filename: 'home-category-upvc-windows.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Modern uPVC windows manufactured by Badshah Enterprises' })}
        <div class="card__body">
          <span class="card__tag">Window Category</span>
          <h3 class="card__title">uPVC Windows</h3>
          <p class="card__text">Explore modern uPVC window designs with practical opening options suited to different spaces and customer requirements.</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="products/upvc-windows/">View Windows</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="100">
        ${renderAssetSlot({ id: 'HOME-CAT-DOOR', folder: 'products', filename: 'home-category-upvc-doors.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Modern uPVC doors for residential and balcony entrances' })}
        <div class="card__body">
          <span class="card__tag">Door Category</span>
          <h3 class="card__title">uPVC Doors</h3>
          <p class="card__text">Discover uPVC door solutions that combine modern appearance, everyday functionality and practical design.</p>
          <div class="card__actions">
            <a class="btn btn--primary" href="products/upvc-doors/">View Doors</a>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- Section 04: About Badshah Enterprises -->
<section class="section section--grey">
  <div class="container">
    <div class="grid grid-2" style="align-items:center;">
      <div data-reveal="left">
        ${renderAssetSlot({ id: 'HOME-ABOUT-01', folder: 'about', filename: 'home-about-badshah-enterprises.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Badshah Enterprises uPVC doors and windows manufacturing business in Sahibganj' })}
      </div>
      <div data-reveal="right">
        <span class="eyebrow">About Our Business</span>
        <h2>Your Direct uPVC Doors &amp; Windows Manufacturer</h2>
        <p>Badshah Enterprises is a uPVC doors and windows manufacturing business based in Jonka, Tinpahar, Sahibganj, Jharkhand. With its manufacturing facility in Jonka and a shop in Udhwa, the business connects customers directly with its product and manufacturing team.</p>
        <p>Whether you are planning a new home, replacing existing windows or exploring door and window solutions for a commercial space, our team can help you understand the available products and discuss your requirements.</p>
        <div class="cluster">
          <a class="btn btn--navy" href="about-us/">About Us</a>
          <a class="btn btn--outline" href="contact-us/">Contact Us</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Section 05: Featured Products -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Confirmed Products</span>
      <h2>Discover Our Featured uPVC Products</h2>
      <p class="lead">Explore confirmed product lines manufactured for practical everyday performance across residential and commercial spaces.</p>
    </div>
    <div class="grid grid-2">
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'PROD-SW-CARD', folder: 'products', filename: 'product-upvc-sliding-windows.webp', ratio: '4/3', width: 1200, height: 900, alt: 'White uPVC sliding window with horizontal glass panels' })}
        <div class="card__body">
          <span class="card__tag">Featured Window</span>
          <h3 class="card__title">uPVC Sliding Windows</h3>
          <p class="card__text">A practical window design featuring horizontal sliding operation, suitable for spaces where outward-opening windows may be inconvenient.</p>
          <ul class="card__features">
            <li>Space-saving horizontal track gliding without inward or outward swing.</li>
            <li>Practical daylight access and controlled room ventilation.</li>
            <li>Easy routine cleaning and straightforward hardware operation.</li>
          </ul>
          <div class="card__actions">
            <a class="btn btn--primary" href="products/upvc-sliding-windows/">View Details</a>
            <a class="btn btn--whatsapp" href="${slidingWinWa}" target="_blank" rel="noopener noreferrer" data-track-event="product_enquiry_click" data-product="uPVC Sliding Windows">${WA_SVG} Get Quote</a>
          </div>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="100">
        ${renderAssetSlot({ id: 'PROD-SD-CARD', folder: 'products', filename: 'product-upvc-sliding-doors.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Glazed uPVC sliding door beside a residential balcony' })}
        <div class="card__body">
          <span class="card__tag">Featured Door</span>
          <h3 class="card__title">uPVC Sliding Doors</h3>
          <p class="card__text">Explore sliding door solutions for balconies, living areas and suitable openings where convenient access and natural light are important.</p>
          <ul class="card__features">
            <li>Wide glazed panels bringing natural daylight into living areas.</li>
            <li>Smooth horizontal opening suited for balconies and patios.</li>
            <li>Custom opening size discussions directly with our manufacturing team.</li>
          </ul>
          <div class="card__actions">
            <a class="btn btn--primary" href="products/upvc-sliding-doors/">View Details</a>
            <a class="btn btn--whatsapp" href="${slidingDoorWa}" target="_blank" rel="noopener noreferrer" data-track-event="product_enquiry_click" data-product="uPVC Sliding Doors">${WA_SVG} Get Quote</a>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- Section 06: Product Benefits -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">Material Advantages</span>
      <h2>Benefits of Modern uPVC Doors &amp; Windows</h2>
      <p class="lead">Actual performance depends on appropriate profile selection, glazing, sealing, hardware and installation quality.</p>
    </div>
    <div class="grid grid-3">
      <article class="feature-card" data-reveal>
        <div class="feature-card__icon">01</div>
        <h3>Noise Reduction</h3>
        <p style="color:var(--color-text-muted);margin:0;">Suitable glazing, sealing and frame configurations can help reduce external noise.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="80">
        <div class="feature-card__icon">02</div>
        <h3>Weather Resistance</h3>
        <p style="color:var(--color-text-muted);margin:0;">Correctly specified and installed products can help protect interiors against wind and rain exposure.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="160">
        <div class="feature-card__icon">03</div>
        <h3>Energy Efficiency</h3>
        <p style="color:var(--color-text-muted);margin:0;">Appropriate glazing and frame configurations can help improve thermal insulation.</p>
      </article>
      <article class="feature-card" data-reveal>
        <div class="feature-card__icon">04</div>
        <h3>Low Maintenance</h3>
        <p style="color:var(--color-text-muted);margin:0;">uPVC generally requires routine cleaning rather than regular painting or polishing.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="80">
        <div class="feature-card__icon">05</div>
        <h3>Modern Appearance</h3>
        <p style="color:var(--color-text-muted);margin:0;">Clean frame designs can complement contemporary interiors and building styles.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="160">
        <div class="feature-card__icon">06</div>
        <h3>Practical Functionality</h3>
        <p style="color:var(--color-text-muted);margin:0;">Different opening styles can accommodate varying ventilation and space requirements.</p>
      </article>
    </div>
  </div>
</section>

<!-- Section 07: Why Choose Badshah Enterprises -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Why Choose Us</span>
      <h2>Why Choose Badshah Enterprises?</h2>
    </div>
    <div class="grid grid-4">
      <div class="feature-card" data-reveal><h3>Own Manufacturing Facility</h3><p style="color:var(--color-text-muted);margin:0;">Frames fabricated at our facility in Jonka, Tinpahar, Sahibganj rather than resold anonymously.</p></div>
      <div class="feature-card" data-reveal data-reveal-delay="60"><h3>Direct Manufacturer Communication</h3><p style="color:var(--color-text-muted);margin:0;">Speak straight with our team about dimensions, glazing, hardware and project schedules.</p></div>
      <div class="feature-card" data-reveal data-reveal-delay="120"><h3>Product-Focused Guidance</h3><p style="color:var(--color-text-muted);margin:0;">Practical advice matching room ventilation, clearance and opening sizes to suitable designs.</p></div>
      <div class="feature-card" data-reveal data-reveal-delay="180"><h3>Free Quotation</h3><p style="color:var(--color-text-muted);margin:0;">Share your opening list on WhatsApp or call to review clear, requirement-based pricing.</p></div>
      <div class="feature-card" data-reveal><h3>Site Measurement Availability</h3><p style="color:var(--color-text-muted);margin:0;">Free site visit and measurement advertised—confirm availability for your district and order size.</p></div>
      <div class="feature-card" data-reveal data-reveal-delay="60"><h3>Local Business Presence</h3><p style="color:var(--color-text-muted);margin:0;">Physical workshop in Jonka, Tinpahar and shop presence in Udhwa, Sahibganj.</p></div>
      <div class="feature-card" data-reveal data-reveal-delay="120"><h3>Applicable Promotional Offers</h3><p style="color:var(--color-text-muted);margin:0;">Explore promotional discounts and multi-window delivery offers subject to confirmed terms.</p></div>
      <div class="feature-card" data-reveal data-reveal-delay="180"><h3>Warranty Support</h3><p style="color:var(--color-text-muted);margin:0;">Advertised 20-year warranty—review exact component coverage and conditions before ordering.</p></div>
    </div>
  </div>
</section>

<!-- Section 08: Manufacturing Showcase -->
<section class="section section--grey">
  <div class="container">
    <div class="grid grid-2" style="align-items:center;">
      <div data-reveal="left">
        <span class="eyebrow">Factory &amp; Workshop</span>
        <h2>Manufactured with Attention to Your Requirements</h2>
        <p>From reviewing opening dimensions to cutting, assembling and checking finished frames at Jonka, Tinpahar, Sahibganj, our manufacturing workflow focuses on clean execution and clear communication with every buyer.</p>
        <div class="cluster">
          <a class="btn btn--navy" href="manufacturing/">Our Factory</a>
          <a class="btn btn--whatsapp" href="${quoteWa}" target="_blank" rel="noopener noreferrer">${WA_SVG} WhatsApp Us</a>
        </div>
      </div>
      <div data-reveal="right">
        ${renderAssetSlot({ id: 'HOME-MFG-MAIN', folder: 'manufacturing', filename: 'home-manufacturing-factory-jonka.webp', ratio: '16/9', width: 1920, height: 1080, alt: 'Badshah Enterprises manufacturing facility in Jonka, Tinpahar, Sahibganj' })}
      </div>
    </div>
    <div class="grid grid-3" style="margin-top:24px;">
      ${renderAssetSlot({ id: 'HOME-MFG-01', folder: 'manufacturing', filename: 'manufacturing-upvc-profile-cutting.webp', ratio: '4/3', width: 1200, height: 900, alt: 'uPVC profile cutting workshop photograph' })}
      ${renderAssetSlot({ id: 'HOME-MFG-02', folder: 'manufacturing', filename: 'manufacturing-upvc-frame-assembly.webp', ratio: '4/3', width: 1200, height: 900, alt: 'uPVC door and window frame assembly process' })}
      ${renderAssetSlot({ id: 'HOME-MFG-03', folder: 'manufacturing', filename: 'manufacturing-upvc-quality-check.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Finished uPVC frame inspection at Badshah Enterprises' })}
    </div>
  </div>
</section>

<!-- Section 09: Special Offers -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Promotional Highlights</span>
      <h2>Explore Our Latest Offers</h2>
      <p class="lead">Review current promotional highlights and confirm exact eligibility, locations and validity directly with our team.</p>
    </div>
    <div class="grid grid-3">
      <article class="offer-card offer-card--featured" data-reveal>
        <span class="card__tag card__tag--alert">Limited Offer</span>
        <h3>Up to 10% Instant Discount</h3>
        <p>Available on eligible uPVC door and window products—confirm applicable items and current validity when requesting your quotation.</p>
        <div class="offer-card__meta">Subject to eligible products &amp; confirmation.</div>
      </article>
      <article class="offer-card" data-reveal data-reveal-delay="70">
        <span class="card__tag card__tag--promo">Delivery Offer</span>
        <h3>Free Home Delivery on 5 Windows</h3>
        <p>Advertised free delivery associated with the purchase of five uPVC windows—confirm exact quantity rules and serviceable locations.</p>
        <div class="offer-card__meta">Confirm route &amp; minimum order terms.</div>
      </article>
      <article class="offer-card" data-reveal data-reveal-delay="140">
        <span class="card__tag">Site Support</span>
        <h3>Free Site Visit &amp; Measurement</h3>
        <p>Verify opening dimensions accurately before production—confirm whether free measurement covers your district and project size.</p>
        <div class="offer-card__meta">Confirm location coverage with our team.</div>
      </article>
      <article class="offer-card" data-reveal>
        <span class="card__tag">Planning</span>
        <h3>Free Quotation</h3>
        <p>Share your approximate sizes, quantity and design preferences on WhatsApp or call to receive a transparent requirement discussion.</p>
        <div class="offer-card__meta">No obligation enquiry via WhatsApp or call.</div>
      </article>
      <article class="offer-card" data-reveal data-reveal-delay="70">
        <span class="card__tag card__tag--promo">Long-Term Care</span>
        <h3>Advertised 20-Year Warranty</h3>
        <p>Review exact covered components, exclusions and maintenance terms directly before finalizing your order.</p>
        <div class="offer-card__meta"><a href="warranty-policy/">Review Warranty Policy &rarr;</a></div>
      </article>
    </div>
    <div class="cluster" style="margin-top:24px;">
      <a class="btn btn--navy" href="offers/">View Offers</a>
      <a class="btn btn--whatsapp" href="${offerWa}" target="_blank" rel="noopener noreferrer" data-track-event="offer_enquiry_click" data-channel="whatsapp">${WA_SVG} Get Quote</a>
    </div>
  </div>
</section>

<!-- Section 10: Product Applications -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Applications</span>
      <h2>uPVC Solutions for Different Spaces</h2>
      <p class="lead">Representative space types where uPVC doors and windows can be specified according to room requirements.</p>
    </div>
    <div class="grid grid-4">
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'APP-HOME', folder: 'applications', filename: 'application-upvc-residential-home.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Residential home suited for uPVC doors and windows' })}
        <div class="card__body"><h3 class="card__title">Residential Homes</h3><p class="card__text">Practical windows and doors for bedrooms, kitchens and living rooms.</p></div>
      </article>
      <article class="card" data-reveal data-reveal-delay="70">
        ${renderAssetSlot({ id: 'APP-APT', folder: 'applications', filename: 'application-upvc-apartment.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Apartment spaces using compact uPVC sliding windows' })}
        <div class="card__body"><h3 class="card__title">Apartments</h3><p class="card__text">Space-efficient horizontal sliding operation for multi-storey flats.</p></div>
      </article>
      <article class="card" data-reveal data-reveal-delay="140">
        ${renderAssetSlot({ id: 'APP-BAL', folder: 'applications', filename: 'application-upvc-balcony.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Balcony opening suited for glazed uPVC sliding doors' })}
        <div class="card__body"><h3 class="card__title">Balconies</h3><p class="card__text">Glazed sliding doors allowing daylight and unobstructed patio access.</p></div>
      </article>
      <article class="card" data-reveal data-reveal-delay="210">
        ${renderAssetSlot({ id: 'APP-COM', folder: 'applications', filename: 'application-upvc-commercial-space.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Commercial space suited for clean uPVC partitions and windows' })}
        <div class="card__body"><h3 class="card__title">Commercial &amp; Renovation</h3><p class="card__text">Suitable for offices, clinics, new construction and frame upgrades.</p></div>
      </article>
    </div>
  </div>
</section>

<!-- Section 11: Projects Showcase (Pending Genuine Client Photographs) -->
<section class="section" data-projects-section data-status="pending-approval">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Portfolio Preview</span>
      <h2>Explore Our Completed Projects</h2>
      <p class="lead">Reserved for authentic, owner-approved completed installation photographs. No artificial or unverified project images are published.</p>
    </div>
    <div class="grid grid-4">
      ${renderAssetSlot({ id: 'PROJ-01', folder: 'projects', filename: 'project-upvc-windows-01.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Completed uPVC windows project photograph 01' })}
      ${renderAssetSlot({ id: 'PROJ-02', folder: 'projects', filename: 'project-upvc-windows-02.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Completed uPVC windows project photograph 02' })}
      ${renderAssetSlot({ id: 'PROJ-03', folder: 'projects', filename: 'project-upvc-sliding-door-01.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Completed uPVC sliding door project photograph' })}
      ${renderAssetSlot({ id: 'PROJ-04', folder: 'projects', filename: 'project-upvc-installation-01.webp', ratio: '4/3', width: 1200, height: 900, alt: 'Completed uPVC installation photograph' })}
    </div>
    <div class="cluster" style="margin-top:20px;">
      <a class="btn btn--outline" href="projects/">View Projects</a>
    </div>
  </div>
</section>

<!-- Section 12: Customer Order Process -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">How It Works</span>
      <h2>From Product Enquiry to Delivery</h2>
    </div>
    <div class="grid grid-4">
      <div class="process-step" data-reveal><div class="process-step__num">01</div><h3>Contact Us</h3><p style="color:var(--color-text-muted);margin:0;">Contact the team directly through WhatsApp or phone.</p></div>
      <div class="process-step" data-reveal data-reveal-delay="70"><div class="process-step__num">02</div><h3>Discuss Requirements</h3><p style="color:var(--color-text-muted);margin:0;">Discuss product type, measurements, quantity, location and configurations.</p></div>
      <div class="process-step" data-reveal data-reveal-delay="140"><div class="process-step__num">03</div><h3>Confirm Quotation</h3><p style="color:var(--color-text-muted);margin:0;">Review the applicable quotation, warranty terms and order conditions.</p></div>
      <div class="process-step" data-reveal data-reveal-delay="210"><div class="process-step__num">04</div><h3>Manufacturing &amp; Delivery</h3><p style="color:var(--color-text-muted);margin:0;">Confirm manufacturing, delivery and installation arrangements where applicable.</p></div>
    </div>
  </div>
</section>

<!-- Section 13: Instagram & Video Showcase -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Instagram &amp; Reels</span>
      <h2>See Our Products and Manufacturing</h2>
      <p class="lead">Follow <a href="${BIZ.instagramUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(BIZ.instagramHandle)}</a> or watch our supplied Instagram Reels directly.</p>
    </div>
    <div class="grid grid-3">
      <article class="card" data-reveal>
        ${renderAssetSlot({ id: 'VID-01', folder: 'videos', filename: 'instagram-upvc-video-01.webp', ratio: '9/16', width: 720, height: 1280, alt: 'Badshah Enterprises Instagram Reel 01 preview' })}
        <div class="card__body">
          <h3 class="card__title">Instagram Reel 01</h3>
          <p class="card__text">Watch our supplied reel directly on Instagram without slowing down initial page load.</p>
          <a class="btn btn--outline btn--sm" href="${BIZ.reels[0]}" target="_blank" rel="noopener noreferrer">View Instagram</a>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="80">
        ${renderAssetSlot({ id: 'VID-02', folder: 'videos', filename: 'instagram-upvc-video-02.webp', ratio: '9/16', width: 720, height: 1280, alt: 'Badshah Enterprises Instagram Reel 02 preview' })}
        <div class="card__body">
          <h3 class="card__title">Instagram Reel 02</h3>
          <p class="card__text">View our second supplied Instagram Reel directly on the official profile.</p>
          <a class="btn btn--outline btn--sm" href="${BIZ.reels[1]}" target="_blank" rel="noopener noreferrer">View Instagram</a>
        </div>
      </article>
      <article class="card" data-reveal data-reveal-delay="160">
        ${renderAssetSlot({ id: 'VID-03', folder: 'videos', filename: 'instagram-manufacturing-video-01.webp', ratio: '9/16', width: 720, height: 1280, alt: 'Badshah Enterprises manufacturing profile video thumbnail' })}
        <div class="card__body">
          <h3 class="card__title">Official Profile</h3>
          <p class="card__text">Explore regular product updates and reels on ${escapeHtml(BIZ.instagramHandle)}.</p>
          <a class="btn btn--primary btn--sm" href="${BIZ.instagramUrl}" target="_blank" rel="noopener noreferrer">View Instagram</a>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- Section 14: Service Areas -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Jharkhand Coverage</span>
      <h2>Explore Our Service Areas in Jharkhand</h2>
      <p class="lead">Badshah Enterprises is based in Sahibganj, Jharkhand. Select your district to explore relevant uPVC window and door guidance and contact our team to confirm delivery availability.</p>
    </div>
    <div class="district-grid">
      ${districts.map((d) => `<a class="district-pill" href="service-areas/${d.slug}/"><span>${escapeHtml(d.name)}</span><span class="district-pill__hi">${escapeHtml(d.hindi)}</span></a>`).join('\n      ')}
    </div>
    <div class="cluster" style="margin-top:22px;">
      <a class="btn btn--navy" href="service-areas/">Service Areas</a>
    </div>
  </div>
</section>

<!-- Section 15: Blog Previews (3 Featured Articles) -->
<section class="section">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Customer Guides</span>
      <h2>Helpful Guides for uPVC Doors &amp; Windows</h2>
      <p class="lead">Practical guides written to help homeowners, builders and contractors choose the right specifications.</p>
    </div>
    <div class="grid grid-3">
      ${blogs.slice(0, 3).map((b, i) => `<article class="card" data-reveal data-reveal-delay="${i * 80}">
        ${renderAssetSlot({ id: b.assetId, folder: 'blogs', filename: b.image, ratio: '16/9', width: 1200, height: 675, alt: b.imageAlt })}
        <div class="card__body">
          <span class="card__tag">${escapeHtml(b.category)}</span>
          <h3 class="card__title"><a href="blog/${b.slug}/">${escapeHtml(b.title)}</a></h3>
          <p class="card__text">${escapeHtml(b.excerpt)}</p>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="blog/${b.slug}/">Read More</a>
          </div>
        </div>
      </article>`).join('\n')}
    </div>
    <div class="cluster" style="margin-top:22px;">
      <a class="btn btn--outline" href="blog/">Explore More</a>
    </div>
  </div>
</section>

<!-- Section 16: Customer Testimonials (Immediately Above Homepage FAQs!) -->
<section class="section section--grey" id="customer-testimonials">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">Customer Feedback</span>
      <h2>What Our Customers Say</h2>
      <p class="lead">Eight verified review slots configured for genuine customer feedback upon owner approval (2000ms autoplay, right-to-left).</p>
    </div>
    <div class="testimonials-wrap" data-testimonial-carousel role="region" aria-roledescription="carousel" aria-label="Customer Testimonials">
      <div class="testimonials-viewport">
        <div class="testimonials-track">
          ${testimonialSlots}
        </div>
      </div>
      <div class="carousel-controls">
        <div class="carousel-btns">
          <button type="button" class="carousel-btn" data-carousel-prev aria-label="Previous testimonial">Prev</button>
          <button type="button" class="carousel-btn" data-carousel-next aria-label="Next testimonial">Next</button>
          <button type="button" class="carousel-btn" data-carousel-pause aria-pressed="false">Pause</button>
        </div>
        <div class="carousel-dots" data-carousel-dots aria-label="Testimonial pagination"></div>
      </div>
    </div>
  </div>
</section>

<!-- Section 17: Homepage FAQs (Exactly 6 FAQs, Immediately Below Testimonials) -->
${renderFaqSection({
  id: 'home-faq',
  heading: 'Frequently Asked Questions',
  eyebrow: 'Quick Answers',
  items: HOME_FAQS,
  grey: false
})}

<!-- Section 18: Final Conversion Banner -->
${renderCtaBanner({})}`;

  return {
    routePath: 'index.html',
    title: 'uPVC Doors & Windows Manufacturer in Jharkhand | Badshah',
    description: 'Explore uPVC doors and windows from Badshah Enterprises in Sahibganj, Jharkhand. Contact our manufacturing team for product enquiries and quotations.',
    activeNav: 'home',
    pageType: 'homepage',
    schemas: [orgSchema()],
    bodyHtml
  };
}
