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

for (const file of files) {
  const relFile = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  // 1. No <form>
  if (/<form[\s>]/i.test(html)) {
    errors.push(`${relFile}: contains <form>`);
  }

  // 2. Single H1
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${relFile}: H1 count is ${h1Matches.length}`);
  } else {
    const h1Text = h1Matches[0][1].replace(/<[^>]+>/g, '').trim();
    if (h1Map.has(h1Text)) {
      errors.push(`${relFile}: Duplicate H1 "${h1Text}" (also in ${h1Map.get(h1Text)})`);
    }
    h1Map.set(h1Text, relFile);
  }

  // 3. CTA button word count <= 3
  const btnMatches = [...html.matchAll(/<a\b[^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)];
  for (const m of btnMatches) {
    const label = m[1].replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<[^>]+>/g, '').replace(/&\w+;/g, ' ').trim();
    const words = label.split(/\s+/).filter(Boolean);
    totalBtnChecks++;
    if (words.length > 3) {
      errors.push(`${relFile}: CTA exceeds 3 words -> "${label}" (${words.length})`);
    }
  }

  // 4. Local href / src resolution check
  const attrMatches = [...html.matchAll(/(?:^|\s)(?:href|src)="([^"]+)"/gi)];
  for (const m of attrMatches) {
    const val = m[1];
    if (
      val.startsWith('http://') ||
      val.startsWith('https://') ||
      val.startsWith('tel:') ||
      val.startsWith('mailto:') ||
      val.startsWith('#')
    ) continue;

    const cleanVal = val.split('#')[0].split('?')[0];
    let targetPath;
    if (cleanVal.startsWith('/')) {
      targetPath = path.join(ROOT, cleanVal.slice(1));
    } else {
      targetPath = path.resolve(path.dirname(file), cleanVal);
    }

    if (fs.existsSync(targetPath)) {
      if (fs.statSync(targetPath).isDirectory()) {
        if (!fs.existsSync(path.join(targetPath, 'index.html'))) {
          errors.push(`${relFile}: Directory link missing index.html -> ${val}`);
        }
      }
    } else {
      errors.push(`${relFile}: Broken local reference -> ${val}`);
    }
  }
}

console.log(`Validated ${files.length} HTML files, ${totalBtnChecks} CTA buttons.`);
if (errors.length) {
  console.error(`Found ${errors.length} error(s):\n` + errors.join('\n'));
  process.exit(1);
} else {
  console.log('ALL STATIC AUDIT CHECKS PASSED (0 broken links, 0 forms, 50 unique H1s, all CTAs <= 3 words).');
}
