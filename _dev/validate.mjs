import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_') || entry.name === 'assets') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

const files = walkHtml(ROOT);
const errors = [];
const h1Map = new Map();
let totalBtnChecks = 0;
let totalImgChecks = 0;

for (const file of files) {
  const relFile = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  if (/<form[\s>]/i.test(html)) errors.push(`${relFile}: contains <form>`);
  if (/announcement-bar/i.test(html)) errors.push(`${relFile}: still references announcement-bar`);
  if (/asset-slot/i.test(html)) errors.push(`${relFile}: still contains unreplaced .asset-slot placeholder`);
  if (/instagram-upvc-video|instagram-manufacturing-video|Instagram\s*&amp;\s*Reels/i.test(html)) {
    errors.push(`${relFile}: contains excluded Instagram video/reel reference`);
  }

  // Header & Mobile drawer must NOT contain Blog or Noor Web links
  const headerMatch = html.match(/<header[\s\S]*?<\/header>/i);
  const drawerMatch = html.match(/<div class="mobile-drawer"[\s\S]*?<main\b/i);
  if (headerMatch && (/href="[^"]*blog\//i.test(headerMatch[0]) || /href="[^"]*noor-web\//i.test(headerMatch[0]))) {
    errors.push(`${relFile}: Header must not contain Blog or Noor Web link`);
  }
  if (drawerMatch && (/href="[^"]*blog\//i.test(drawerMatch[0]) || /href="[^"]*noor-web\//i.test(drawerMatch[0]))) {
    errors.push(`${relFile}: Mobile drawer must not contain Blog or Noor Web link`);
  }

  // Footer MUST contain Blog and Noor Web links
  const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
  if (!footerMatch || !/href="[^"]*blog\//i.test(footerMatch[0]) || !/href="[^"]*noor-web\//i.test(footerMatch[0])) {
    errors.push(`${relFile}: Footer missing Blog or Noor Web internal link`);
  }

  // Single unique H1
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${relFile}: H1 count is ${h1Matches.length}`);
  } else {
    const h1Text = h1Matches[0][1].replace(/<[^>]+>/g, '').trim();
    if (h1Map.has(h1Text)) errors.push(`${relFile}: Duplicate H1 "${h1Text}" (also in ${h1Map.get(h1Text)})`);
    h1Map.set(h1Text, relFile);
  }

  // CTA button word count <= 3
  const btnMatches = [...html.matchAll(/<a\b[^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)];
  for (const m of btnMatches) {
    const label = m[1].replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<[^>]+>/g, '').replace(/&\w+;/g, ' ').trim();
    const words = label.split(/\s+/).filter(Boolean);
    totalBtnChecks++;
    if (words.length > 3) errors.push(`${relFile}: CTA exceeds 3 words -> "${label}" (${words.length})`);
  }

  // Local href / src / srcset resolution check
  const attrMatches = [...html.matchAll(/(?:^|\s)(?:href|src|srcset)="([^"]+)"/gi)];
  for (const m of attrMatches) {
    const val = m[1];
    if (
      val.startsWith('http://') ||
      val.startsWith('https://') ||
      val.startsWith('tel:') ||
      val.startsWith('mailto:') ||
      val.startsWith('#')
    ) continue;

    if (/\.(?:webp|png|svg)$/i.test(val)) totalImgChecks++;
    const cleanVal = val.split('#')[0].split('?')[0];
    const targetPath = cleanVal.startsWith('/')
      ? path.join(ROOT, cleanVal.slice(1))
      : path.resolve(path.dirname(file), cleanVal);

    if (fs.existsSync(targetPath)) {
      if (fs.statSync(targetPath).isDirectory() && !fs.existsSync(path.join(targetPath, 'index.html'))) {
        errors.push(`${relFile}: Directory link missing index.html -> ${val}`);
      }
    } else {
      errors.push(`${relFile}: Broken local reference -> ${val}`);
    }
  }
}

console.log(`Validated ${files.length} HTML files, ${totalBtnChecks} CTA buttons, ${totalImgChecks} local image references.`);
if (errors.length) {
  console.error(`Found ${errors.length} error(s):\n` + errors.join('\n'));
  process.exit(1);
} else {
  console.log('ALL MASTER PROMPT 03 AUDIT CHECKS PASSED!');
}
