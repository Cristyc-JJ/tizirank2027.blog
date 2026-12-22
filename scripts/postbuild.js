const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'docs', '.vitepress', 'dist');
const sitemapPath = path.join(distDir, 'sitemap.xml');
const robotsPath = path.join(distDir, 'robots.txt');
const htaccessPath = path.join(distDir, '.htaccess');
const pagefindDir = path.join(distDir, 'pagefind');

console.log('--- Postbuild Check ---');
console.log('dist exists:', fs.existsSync(distDir));
console.log('sitemap.xml exists:', fs.existsSync(sitemapPath));
console.log('robots.txt exists:', fs.existsSync(robotsPath));
console.log('.htaccess exists:', fs.existsSync(htaccessPath));
console.log('pagefind dir exists:', fs.existsSync(pagefindDir));

if (!fs.existsSync(sitemapPath)) {
  console.error('ERROR: sitemap.xml missing!');
  process.exit(1);
}
if (!fs.existsSync(pagefindDir)) {
  console.error('ERROR: pagefind index missing!');
  process.exit(1);
}
console.log('All postbuild checks passed.');
