import fs from 'node:fs';
import path from 'node:path';
import { renderPage, SITE_URL, LAST_MOD } from './lib/layout.mjs';
import { BLOGS, renderBlogPostPage } from './data/blogs.mjs';
import { DISTRICTS, renderDistrictPage } from './data/districts.mjs';
import { buildHomePage } from './data/pages-home.mjs';
import { buildProductPages } from './data/pages-products.mjs';
import { buildBusinessAndUtilityPages } from './data/pages-business.mjs';
import { buildNoorWebPage } from './data/page-noor-web.mjs';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

function writeStaticFile(relPath, content) {
  const fullPath = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
}

function buildAll() {
  const allPages = [];

  // 1. Homepage
  allPages.push(buildHomePage(BLOGS, DISTRICTS));

  // 2. Product Pages (5)
  allPages.push(...buildProductPages());

  // 3. Business, Hub, Contact, Blog Listing, Policy (5), Sitemap, 404 (13)
  allPages.push(...buildBusinessAndUtilityPages(BLOGS, DISTRICTS));

  // 3b. Dedicated Noor Web Partner Page
  allPages.push(buildNoorWebPage());

  // 4. Individual Blog Articles (7)
  for (const blog of BLOGS) {
    allPages.push(renderBlogPostPage(blog, BLOGS, DISTRICTS));
  }

  // 5. All 24 Jharkhand District Landing Pages
  for (const district of DISTRICTS) {
    allPages.push(renderDistrictPage(district, DISTRICTS));
  }

  // Emit HTML files
  const titles = new Map();
  const descriptions = new Map();
  const indexableRoutes = [];

  for (const page of allPages) {
    const html = renderPage({
      ...page,
      districts: DISTRICTS
    });
    writeStaticFile(page.routePath, html);

    if (titles.has(page.title)) {
      console.warn(`[WARN] Duplicate title: "${page.title}" (${page.routePath} vs ${titles.get(page.title)})`);
    }
    titles.set(page.title, page.routePath);

    if (descriptions.has(page.description)) {
      console.warn(`[WARN] Duplicate description: ${page.routePath}`);
    }
    descriptions.set(page.description, page.routePath);

    if (!page.noindex) {
      const cleanRoute = page.routePath === 'index.html' ? '' : page.routePath.replace(/index\.html$/, '');
      indexableRoutes.push(cleanRoute);
    }
  }

  // Write robots.txt (omit Sitemap URL until production domain is confirmed)
  const robotsLines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /_dev/',
    'Disallow: /_docs/'
  ];
  if (SITE_URL) {
    robotsLines.push(`Sitemap: ${SITE_URL}/sitemap.xml`);
  } else {
    robotsLines.push('# Sitemap: https://YOUR-CONFIRMED-DOMAIN/sitemap.xml (set siteUrl in _dev/site.config.json and rebuild)');
  }
  writeStaticFile('robots.txt', robotsLines.join('\n') + '\n');

  // Build XML sitemap template (and live sitemap.xml only when SITE_URL is confirmed)
  const makeSitemapXml = (baseUrl) => {
    const urls = indexableRoutes
      .map((r) => `  <url>\n    <loc>${baseUrl}/${r}</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n  </url>`)
      .join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  };

  writeStaticFile('_dev/sitemap.template.xml', makeSitemapXml('https://EXAMPLE-DOMAIN-PENDING'));
  if (SITE_URL) {
    writeStaticFile('sitemap.xml', makeSitemapXml(SITE_URL));
  }

  console.log(`Built ${allPages.length} static HTML pages (${indexableRoutes.length} indexable routes + 404.html).`);
}

buildAll();
