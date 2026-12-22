const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'docs', 'public', 'images', 'brands');
fs.mkdirSync(outDir, { recursive: true });

const logos = [
  { slug: 'edgenova', url: 'https://fanqiangjichang.cc/images/brands/bianyuanjiedian.webp' },
  { slug: 'jilianyun', url: 'https://fanqiangjichang.cc/images/brands/jilianyun.webp' },
  { slug: 'guangnianti', url: 'https://fanqiangjichang.cc/images/brands/guangnianti.webp' },
  { slug: 'sujie', url: 'https://fanqiangjichang.cc/images/brands/sujie.webp' },
  { slug: 'kuaili', url: 'https://fanqiangjichang.cc/images/brands/kuaili.webp' },
  { slug: 'kexinyun', url: 'https://fanqiangjichang.cc/images/brands/kexinyun.webp' },
  { slug: 'yunjiexian', url: 'https://fanqiangjichang.cc/images/brands/yunjiexian.webp' },
  { slug: 'dalaoyun', url: 'https://fanqiangjichang.cc/images/brands/dalaoyun.webp' },
  { slug: 'huanqiuti', url: 'https://fanqiangjichang.cc/images/brands/huanqiuti.webp' },
  { slug: 'shandianshu', url: 'https://fanqiangjichang.cc/images/brands/shandianshu.webp' },
  { slug: 'liulianyun', url: 'https://fanqiangjichang.cc/images/brands/liulianyun.webp' },
  { slug: 'shenxing', url: 'https://fanqiangjichang.cc/images/brands/shenxingjiasu.webp' }
];

async function main() {
  let ok = 0;
  const fail = [];
  for (const item of logos) {
    try {
      const res = await fetch(item.url);
      if (!res.ok) {
        fail.push({ slug: item.slug, status: res.status });
        continue;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(path.join(outDir, `${item.slug}.webp`), buf);
      ok++;
    } catch (e) {
      fail.push({ slug: item.slug, error: e.message });
    }
  }
  console.log(`Downloaded ${ok}/12 brand webp logos.`, fail.length ? JSON.stringify(fail) : '');
}

main();
