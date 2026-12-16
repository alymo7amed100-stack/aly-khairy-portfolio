import fs from 'node:fs';
import sharp from 'sharp';
const configured =
  process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
let html = fs.readFileSync('dist/index.html', 'utf8');
if (configured) {
  const origin = new URL(configured.startsWith('http') ? configured : 'https://' + configured)
    .origin;
  html = html.replace(
    /(<meta property=['"]og:image['"] content=['"])[^'"]+(['"])/,
    '$1' + origin + '/og.png$2',
  );
  html = html.replace(
    '</head>',
    '<link rel="canonical" href="' +
      origin +
      '/"><meta property="og:url" content="' +
      origin +
      '/"></head>',
  );
  fs.writeFileSync(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      origin +
      '/</loc></url></urlset>',
  );
  fs.writeFileSync(
    'dist/robots.txt',
    'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
  );
} else {
  fs.writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n');
}
fs.writeFileSync('dist/index.html', html);
await sharp('public/og.svg').png().toFile('dist/og.png');
console.log(
  'Generated local Open Graph image' +
    (configured
      ? ', canonical URL, robots.txt, and sitemap.'
      : ' and robots.txt. Set SITE_URL or deploy on Vercel for absolute metadata.'),
);
