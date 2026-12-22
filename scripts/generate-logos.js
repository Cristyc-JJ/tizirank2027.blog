const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'docs', 'public', 'images', 'brands');
fs.mkdirSync(outDir, { recursive: true });

// 懂梯帝 主站 Logo
const siteLogo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="18" fill="#F2D34F"/>
  <path d="M18 46V34h7v12h-7Zm10.5 0V26h7v20h-7ZM39 46V18h7v28h-7Z" fill="#20201E"/>
  <circle cx="42.5" cy="14" r="3.5" fill="#20201E"/>
</svg>`;
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'public', 'images', 'logo.svg'), siteLogo, 'utf8');

const marks = [
  {
    slug: 'edgenova',
    bg: '#F2D34F',
    fg: '#20201E',
    accent: '#FFFFFF',
    shape: `<path d="M17 44L32 16l15 28H17Z" fill="#20201E"/><path d="M26 44l6-12 6 12H26Z" fill="#F2D34F"/><circle cx="32" cy="16" r="3.5" fill="#FFFFFF"/>`
  },
  {
    slug: 'jilianyun',
    bg: '#FFF6CF',
    fg: '#20201E',
    shape: `<path d="M18 37c0-6.6 5.4-12 12-12 1.8 0 3.5.4 5 1.1A10 10 0 0 1 46 37H18Z" fill="#20201E"/><path d="M22 43h20" stroke="#E8C43D" stroke-width="5" stroke-linecap="round"/>`
  },
  {
    slug: 'guangnianti',
    bg: '#FFF6CF',
    fg: '#20201E',
    shape: `<circle cx="32" cy="32" r="15" stroke="#20201E" stroke-width="4.5"/><path d="M32 17v15l10 6" stroke="#E8C43D" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
  },
  {
    slug: 'sujie',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M16 40l12-16 8 10 12-14" stroke="#20201E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="20" r="4" fill="#F2D34F"/>`
  },
  {
    slug: 'kuaili',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M20 42V22l12 10 12-10v20" stroke="#20201E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="20" r="4" fill="#F2D34F"/>`
  },
  {
    slug: 'kexinyun',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M32 14l15 6v12c0 9-6.5 16.5-15 19-8.5-2.5-15-10-15-19V20l15-6Z" fill="#20201E"/><path d="M25.5 32.5l4.5 4.5 9-9" stroke="#F2D34F" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
  },
  {
    slug: 'yunjiexian',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M15 26h34M15 38h34" stroke="#20201E" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="26" r="5" fill="#F2D34F"/><circle cx="40" cy="38" r="5" fill="#F2D34F"/>`
  },
  {
    slug: 'dalaoyun',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<rect x="17" y="20" width="30" height="24" rx="8" fill="#20201E"/><path d="M25 32h14M32 25v14" stroke="#F2D34F" stroke-width="4.5" stroke-linecap="round"/>`
  },
  {
    slug: 'huanqiuti',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<circle cx="32" cy="32" r="15" stroke="#20201E" stroke-width="4.2"/><ellipse cx="32" cy="32" rx="7" ry="15" stroke="#E8C43D" stroke-width="3.8"/><path d="M17 32h30" stroke="#20201E" stroke-width="3.8"/>`
  },
  {
    slug: 'shandianshu',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M35 14L20 34h12l-3 16 15-20H32l3-16Z" fill="#20201E"/><circle cx="42" cy="18" r="4" fill="#F2D34F"/>`
  },
  {
    slug: 'liulianyun',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M32 15l13 8v18l-13 8-13-8V23l13-8Z" fill="#20201E"/><circle cx="32" cy="32" r="6" fill="#F2D34F"/>`
  },
  {
    slug: 'shenxing',
    bg: '#F4F3EF',
    fg: '#20201E',
    shape: `<path d="M16 40c8-18 20-20 32-16" stroke="#20201E" stroke-width="5" stroke-linecap="round"/><path d="M38 17l10 7-8 9" stroke="#F2D34F" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
  }
];

for (const m of marks) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="18" fill="${m.bg}"/>
  ${m.shape}
</svg>`;
  fs.writeFileSync(path.join(outDir, `${m.slug}.svg`), svg, 'utf8');
}

console.log('Generated logo.svg and', marks.length, 'brand SVG logos.');
