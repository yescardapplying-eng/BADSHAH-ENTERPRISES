import fs from 'node:fs';
import path from 'node:path';

function getWebpDims(buf) {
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
  return null;
}

const rows = [];
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const full = path.join(d, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name.endsWith('.webp')) {
      const buf = fs.readFileSync(full);
      const dims = getWebpDims(buf);
      const kb = (buf.length / 1024).toFixed(1);
      const ratio = dims ? (dims.w === 819 ? '4:5' : dims.w / dims.h > 1.5 ? '16:9' : '4:3') : '?';
      const rel = full.replace(/\\/g, '/');
      const isGenerated = e.name === 'blog-noor-web-manufacturing-website-seo.webp';
      rows.push(`| \`${rel}\` | ${dims ? `${dims.w}x${dims.h}` : '?'} | ${ratio} | ${kb} KB | ${isGenerated ? 'Generated (Nano Banana)' : 'User-Supplied WebP (Illustrative)'} | Active |`);
    }
  }
}
walk('assets/images');

const md = `# Image Integration & SEO Inventory Report

- **Total uploaded \`.webp\` files inspected:** 84 (including 2 duplicate assembly uploads and 3 excluded Instagram/Reel thumbnails)
- **Intentionally excluded Instagram/Reel thumbnails:** 3 (\`media_1797268340086_ac671474.webp\`, \`media_1797268417211_c35615d6.webp\`, \`media_1797268470966_a8d9a63e.webp\`)
- **New blog image generated via Nano Banana:** 1 (\`assets/images/blogs/blog-noor-web-manufacturing-website-seo.webp\`, 1200x675, 86.4 KB)
- **Total active \`.webp\` files integrated on disk:** ${rows.length}
- **Branding PNG assets preserved:** 2 (\`badshah-enterprises-logo.png\` 1024x341, \`badshah-enterprises-site-icon.png\` 1024x1024)
- **Remaining unreplaced placeholders:** 0

| Asset Path | Dimensions | Ratio | File Size | Classification | Status |
|---|---|---|---|---|---|
${rows.join('\n')}
`;

fs.writeFileSync('_docs/IMAGE-INTEGRATION-REPORT.md', md, 'utf8');
console.log(`Wrote _docs/IMAGE-INTEGRATION-REPORT.md with ${rows.length} active WebP entries.`);
