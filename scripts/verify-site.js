const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'docs', '.vitepress', 'dist');

function walk(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, list);
    else if (e.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const htmlFiles = walk(distDir).filter((f) => !f.endsWith('404.html'));
const titles = new Map();
const dupTitles = [];
const missingCanonical = [];
let jsonLdErrors = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file);
  const tMatch = html.match(/<title>([^<]+)<\/title>/);
  const t = tMatch ? tMatch[1] : '(none)';
  if (titles.has(t)) dupTitles.push({ title: t, a: titles.get(t), b: rel });
  else titles.set(t, rel);

  if (!html.includes('<link rel="canonical" href="https://tizirank2027.blog')) {
    missingCanonical.push(rel);
  }

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const m of ldMatches) {
    try { JSON.parse(m[1]); } catch { jsonLdErrors++; }
  }
}

// Verify all exact affiliate URLs appear in built output
const expectedUrls = [
  'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
  'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  'https://fugui0077.shenxingaff.com/#/?code=5L345JjO'
];

const assetsDir = path.join(distDir, 'assets');
const bundleText = fs.readdirSync(assetsDir)
  .filter((f) => f.endsWith('.js'))
  .map((f) => fs.readFileSync(path.join(assetsDir, f), 'utf8'))
  .join('\n');

const missingAffUrls = expectedUrls.filter((u) => !bundleText.includes(u));

const countFiles = (sub) => fs.existsSync(path.join(distDir, 'images', sub))
  ? fs.readdirSync(path.join(distDir, 'images', sub)).length
  : 0;

console.log(JSON.stringify({
  htmlPagesChecked: htmlFiles.length,
  duplicateTitles: dupTitles,
  missingCanonical,
  jsonLdErrors,
  missingAffiliateUrls: missingAffUrls,
  brandLogosInDist: countFiles('brands'),
  clientLogosInDist: countFiles('clients'),
  aiLogosInDist: countFiles('ai-tools')
}, null, 2));
