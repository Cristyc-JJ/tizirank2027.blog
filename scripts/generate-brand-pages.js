const fs = require('fs');
const path = require('path');

const brands = [
  { slug: 'edgenova', name: '边缘节点', en: 'EdgeNova', desc: '边缘节点（EdgeNova）品牌档案：15元/月限时体验月付、45GB/月年付优惠折算参考5.9元/月（需用指定优惠券），含商业合作披露与购买前核验清单。' },
  { slug: 'jilianyun', name: '极连云', en: 'JiLianYun', desc: '极连云（JiLianYun）品牌档案：官方注册入口、公开资料核验状态、购买前注意事项与FAQ。' },
  { slug: 'guangnianti', name: '光年梯', en: 'GuangNianTi', desc: '光年梯（GuangNianTi）品牌档案：官方注册入口、核验状态说明与选购前核查清单。' },
  { slug: 'sujie', name: '速界', en: 'SpeedWorld', desc: '速界（SpeedWorld）品牌档案：官方注册入口、待核验字段说明与多平台选购建议。' },
  { slug: 'kuaili', name: '快狸', en: 'KuaiLi', desc: '快狸（KuaiLi）品牌档案：官方注册入口、套餐资料核验状态与使用前须知。' },
  { slug: 'kexinyun', name: '可信云', en: 'KosingCloud', desc: '可信云（KosingCloud）品牌档案：官方注册入口、透明披露说明与核验清单。' },
  { slug: 'yunjiexian', name: '云界线', en: 'YunJieXian', desc: '云界线（YunJieXian）品牌档案：官方注册入口、核验状态与购买前检查要点。' },
  { slug: 'dalaoyun', name: '大佬云', en: 'DaLaoYun', desc: '大佬云（DaLaoYun）品牌档案：官方注册入口、资料核验状态说明与理性选购提示。' },
  { slug: 'huanqiuti', name: '环球梯', en: 'HuanQiuTi', desc: '环球梯（HuanQiuTi）品牌档案：官方注册入口、地区节点待核验提示与FAQ。' },
  { slug: 'shandianshu', name: '闪电鼠', en: 'ShanDianShu', desc: '闪电鼠（ShanDianShu）品牌档案：官方注册入口、不虚构测速说明与核验要点。' },
  { slug: 'liulianyun', name: '榴莲云', en: 'LiuLianYun', desc: '榴莲云（LiuLianYun）品牌档案：官方注册入口、资料核验状态与选购建议。' },
  { slug: 'shenxing', name: '神行加速', en: 'ShenXing', desc: '神行加速（ShenXing）品牌档案：官方注册入口、公开资料状态说明与新手核验清单。' }
];

for (const b of brands) {
  const dir = path.join(__dirname, '..', 'docs', 'brands', b.slug);
  fs.mkdirSync(dir, { recursive: true });
  const md = `---
layout: page
title: ${b.name}（${b.en}）品牌档案与套餐核验
description: ${b.desc}
---

<BrandDetailView slug="${b.slug}" />
`;
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8');
}

console.log('Generated', brands.length, 'brand detail pages.');
