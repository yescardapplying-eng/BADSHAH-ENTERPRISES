import { BIZ, breadcrumbSchema, renderAssetSlot, renderFaqSection } from '../lib/layout.mjs';

const NOOR_WEB_FAQS = [
  {
    q: 'What is Noor Web?',
    a: 'Noor Web is a website development and digital marketing agency based in Ambernath West, Maharashtra. Its advertised services include responsive website development, SEO and online advertising.'
  },
  {
    q: 'Who developed the Badshah Enterprises website?',
    a: 'The website has been designed by Noor Web, according to the supplied website development information.'
  },
  {
    q: 'Does Noor Web develop mobile-friendly business websites?',
    a: 'Noor Web advertises responsive website design and development services for businesses. Visit its official website for current service details.'
  },
  {
    q: 'How can I contact Noor Web?',
    a: 'Visit the official Noor Web website at https://noorweb.in/ for its current contact information and available services.'
  }
];

export function buildNoorWebPage() {
  const breadcrumbs = [{ label: 'Home', href: '' }, { label: 'Noor Web' }];

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Noor Web – Our Website Design Partner',
    description: 'Meet Noor Web, the website development agency behind Badshah Enterprises. Explore its responsive web design, SEO and digital marketing services.',
    about: {
      '@type': 'Organization',
      name: 'Noor Web',
      url: BIZ.developerUrl
    }
  };

  const bodyHtml = `
<!-- Section 02: Typography-Led Hero -->
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Website Design Partner</span>
        <h1>Noor Web &ndash; Our Website Design Partner</h1>
        <p class="lead">Noor Web is a website development and digital marketing agency based in Ambernath West, Maharashtra. As the agency behind the Badshah Enterprises website, Noor Web focuses on creating professional digital experiences that help businesses present their products, communicate clearly with customers and improve online discoverability.</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${BIZ.developerUrl}" target="_blank" rel="nofollow noopener noreferrer" data-track-event="noorweb_outbound_click">Visit Noor Web</a>
          <a class="btn btn--outline" href="../blog/why-manufacturing-businesses-need-seo-friendly-websites/">Read Our Blog</a>
        </div>
        <p style="font-size:0.82rem;color:var(--color-text-muted);margin-top:12px;"><em>Disclosure:</em> Badshah Enterprises is a uPVC doors and windows manufacturer based in Sahibganj, Jharkhand. Noor Web is an independent website development and digital marketing agency based in Ambernath West, Maharashtra.</p>
      </div>
      <div>
        ${renderAssetSlot({ id: 'NW-BLOG-IMG', folder: 'blogs', filename: 'blog-noor-web-manufacturing-website-seo.webp', ratio: '16/9', width: 1200, height: 675, alt: 'Laptop and smartphone displaying an illustrative manufacturing product catalogue website', prefix: '../', eager: true })}
      </div>
    </div>
  </div>
</section>

<!-- Section 03: About Noor Web -->
<section class="section">
  <div class="container">
    <div class="prose" data-reveal>
      <span class="eyebrow">Agency Overview</span>
      <h2>About Noor Web</h2>
      <p>Noor Web works with product businesses and service providers to structure clear, mobile-responsive websites built around real customer enquiries. Headquartered in Ambernath West, Maharashtra, the agency combines frontend website development with search-focused page organization and digital advertising support.</p>
      <p>Rather than relying on cluttered templates, Noor Web emphasizes clean visual hierarchy, accessible mobile navigation, fast-loading static or structured pages and straightforward contact paths such as WhatsApp and direct click-to-call integration.</p>
    </div>
  </div>
</section>

<!-- Section 04: Digital Services -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header" data-reveal>
      <span class="eyebrow">Agency Capabilities</span>
      <h2>Digital Solutions for Growing Businesses</h2>
      <p class="lead">Core service areas advertised by Noor Web for businesses looking to strengthen their online presence.</p>
    </div>
    <div class="grid grid-3">
      <article class="feature-card" data-reveal>
        <div class="feature-card__icon">01</div>
        <h3>Website Design &amp; Development</h3>
        <p style="color:var(--color-text-muted);margin:0;">Responsive layouts tailored for mobile, tablet and desktop visitors with organized navigation, clear product presentation and practical enquiry paths.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="80">
        <div class="feature-card__icon">02</div>
        <h3>Search Engine Optimization</h3>
        <p style="color:var(--color-text-muted);margin:0;">Search-intent planning, semantic HTML structure, clean URL architecture, on-page metadata and technical crawlability improvements.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="160">
        <div class="feature-card__icon">03</div>
        <h3>Google Business Profile</h3>
        <p style="color:var(--color-text-muted);margin:0;">Accurate business details, service categories and local profile presentation to support nearby customer discovery.</p>
      </article>
      <article class="feature-card" data-reveal>
        <div class="feature-card__icon">04</div>
        <h3>Meta Advertising</h3>
        <p style="color:var(--color-text-muted);margin:0;">Targeted campaign management across Facebook and Instagram platforms designed to connect relevant audiences with business offerings.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="80">
        <div class="feature-card__icon">05</div>
        <h3>Google Ads</h3>
        <p style="color:var(--color-text-muted);margin:0;">Search advertising campaigns structured to reach prospective buyers actively researching products or local suppliers.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="160">
        <div class="feature-card__icon">06</div>
        <h3>Customer Enquiry Optimization</h3>
        <p style="color:var(--color-text-muted);margin:0;">Clear call-to-action placement, mobile sticky contact controls and direct WhatsApp or phone call pathways for effortless buyer outreach.</p>
      </article>
    </div>
  </div>
</section>

<!-- Section 05 & 06: Manufacturing Websites & This Website Scope -->
<section class="section">
  <div class="container">
    <div class="grid grid-2">
      <article class="feature-card" data-reveal>
        <span class="eyebrow">Manufacturing Focus</span>
        <h2>Why Manufacturers Need a Professional Website</h2>
        <p>Homeowners, civil contractors and builders compare suppliers online before picking up the phone. A dedicated digital product catalogue helps manufacturers explain window and door styles, illustrate applications, share authentic factory details and show regional service coverage clearly.</p>
        <p style="margin-bottom:0;">Instead of repeating basic explanations on every phone call, helpful buyer guides and organized product pages answer common specification questions upfront.</p>
      </article>
      <article class="feature-card" data-reveal data-reveal-delay="90">
        <span class="eyebrow">Project Scope</span>
        <h2>The Badshah Enterprises Website</h2>
        <ul class="card__features" style="margin-bottom:0;">
          <li>Pure static multi-page HTML5, CSS3 and Vanilla JavaScript architecture.</li>
          <li>Responsive product catalogue for uPVC windows, doors, sliding windows and sliding doors.</li>
          <li>District-specific purchasing guidance across 24 Jharkhand service-area pages.</li>
          <li>Optimized local WebP assets with clean aspect ratios and lazy loading.</li>
          <li>Seven educational blog guides alongside HTML sitemap and JSON-LD markup.</li>
          <li>Direct WhatsApp and click-to-call customer enquiry integration.</li>
        </ul>
      </article>
    </div>
  </div>
</section>

<!-- Section 07: Development Approach -->
<section class="section section--grey">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">Workflow</span>
      <h2>A Practical Approach to Business Websites</h2>
    </div>
    <div class="grid grid-3">
      <div class="process-step" data-reveal><div class="process-step__num">01</div><h3>Business Discovery</h3><p style="color:var(--color-text-muted);margin:0;">Understanding product lines, target regions and how buyers prefer to enquire.</p></div>
      <div class="process-step" data-reveal data-reveal-delay="80"><div class="process-step__num">02</div><h3>Content &amp; Structure</h3><p style="color:var(--color-text-muted);margin:0;">Organizing clear headings, product details, FAQs and internal navigation paths.</p></div>
      <div class="process-step" data-reveal data-reveal-delay="160"><div class="process-step__num">03</div><h3>Responsive Build &amp; Launch</h3><p style="color:var(--color-text-muted);margin:0;">Testing mobile, tablet and desktop usability, image performance and search readiness.</p></div>
    </div>
  </div>
</section>

<!-- Section 08: Noor Web FAQs (4 FAQs) -->
${renderFaqSection({
  id: 'noorweb-faq',
  heading: 'Frequently Asked Questions About Noor Web',
  eyebrow: 'Agency FAQs',
  items: NOOR_WEB_FAQS
})}

<!-- Section 09: Agency-Specific CTA (Separate from Badshah WhatsApp/Phone!) -->
<section class="section section--navy">
  <div class="container">
    <div class="section-header section-header--center" data-reveal>
      <span class="eyebrow">External Agency Referral</span>
      <h2>Explore Noor Web&rsquo;s Digital Services</h2>
      <p class="lead">If you are interested in developing a professional website or learning more about digital marketing for your business, visit Noor Web&rsquo;s official website directly. (Note: Website design enquiries are handled via noorweb.in, not through the Badshah Enterprises factory phone.)</p>
      <div class="hero__actions" style="justify-content:center;">
        <a class="btn btn--yellow" href="${BIZ.developerUrl}" target="_blank" rel="nofollow noopener noreferrer" data-track-event="noorweb_outbound_click">Visit Noor Web</a>
        <a class="btn btn--outline-light" href="../blog/why-manufacturing-businesses-need-seo-friendly-websites/">Read Our Blog</a>
      </div>
    </div>
  </div>
</section>`;

  return {
    routePath: 'noor-web/index.html',
    title: 'Noor Web | Website Design Partner of Badshah Enterprises',
    description: 'Meet Noor Web, the website development agency behind Badshah Enterprises. Explore its responsive web design, SEO and digital marketing services.',
    activeNav: '',
    pageType: 'developer_partner',
    ogImage: 'assets/images/blogs/blog-noor-web-manufacturing-website-seo.webp',
    breadcrumbs,
    schemas: [breadcrumbSchema(breadcrumbs), webPageSchema],
    bodyHtml
  };
}
