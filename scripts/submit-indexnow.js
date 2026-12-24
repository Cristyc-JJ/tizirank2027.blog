const fs = require('fs');
const path = require('path');

const HOST = 'tizirank2027.blog';
const KEY = 'eb7a62043fe449888c96373073972bbf';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(__dirname, '..', 'docs', '.vitepress', 'dist', 'sitemap.xml');

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('sitemap.xml not found. Run npm run docs:build first.');
    process.exit(1);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  console.log(`Found ${urlList.length} URLs in sitemap.xml.`);

  // 1. Verify live key file is reachable first
  try {
    const keyRes = await fetch(KEY_LOCATION);
    const keyBody = (await keyRes.text()).trim();
    console.log(`Live key check: HTTP ${keyRes.status}, matches=${keyBody === KEY}`);
    if (!keyRes.ok || keyBody !== KEY) {
      console.log('Key file is not yet live on production. Please wait for Cloudflare Pages deployment and re-run:');
      console.log('  node scripts/submit-indexnow.js');
      process.exit(2);
    }
  } catch (err) {
    console.log('Cannot reach live domain yet:', err.message);
    process.exit(2);
  }

  // 2. Submit to IndexNow API
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList
  };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });
  const text = await res.text();
  console.log(`IndexNow API response: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(text);
}

main();
