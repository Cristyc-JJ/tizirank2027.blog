import { defineConfig } from 'vitepress';
import { VERIFICATION_DATE } from './data/brands';

const SITE_URL = 'https://tizirank2027.blog';

export default defineConfig({
  lang: 'zh-CN',
  title: '懂梯帝｜2027梯子推荐排行榜',
  titleTemplate: ':title｜懂梯帝 tizirank2027.blog',
  description: '懂梯子，先看榜。2027梯子排行榜与梯子推荐研究平台，汇总12家梯子品牌公开资料、套餐价格、付款周期、客户端支持与选购指南。',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: SITE_URL,
    lastmodDateOnly: false,
    transformItems(items) {
      return items.filter((item) => !item.url.includes('404'));
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/images/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#FAFAF7' }],
    ['meta', { name: 'author', content: '懂梯帝' }],
    ['meta', { name: 'robots', content: 'index,follow' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: '懂梯帝 tizirank2027.blog' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '懂梯帝',
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.svg`,
        slogan: '懂梯子，先看榜。',
        description: '2027梯子推荐与品牌竞技排行榜研究平台'
      })
    ],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '懂梯帝',
        alternateName: 'tizirank2027.blog',
        url: SITE_URL,
        inLanguage: 'zh-CN',
        dateModified: VERIFICATION_DATE,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      })
    ]
  ],
  transformHead({ pageData }) {
    const cleanPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '');
    const canonicalUrl = cleanPath ? `${SITE_URL}/${cleanPath}` : `${SITE_URL}/`;
    const title = pageData.frontmatter.title || pageData.title || '懂梯帝｜2027梯子推荐排行榜';
    const description =
      pageData.frontmatter.description ||
      pageData.description ||
      '懂梯子，先看榜。汇总2027梯子品牌公开资料、套餐价格与选购指南。';

    const heads: any[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }]
    ];

    if (pageData.frontmatter.jsonLd) {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(pageData.frontmatter.jsonLd)
      ]);
    } else if (pageData.relativePath.startsWith('knowledge/') && pageData.relativePath !== 'knowledge/index.md') {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          datePublished: pageData.frontmatter.date || VERIFICATION_DATE,
          dateModified: pageData.frontmatter.updated || VERIFICATION_DATE,
          author: { '@type': 'Organization', name: '懂梯帝' },
          publisher: {
            '@type': 'Organization',
            name: '懂梯帝',
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.svg` }
          },
          mainEntityOfPage: canonicalUrl
        })
      ]);
    }

    return heads;
  },
  themeConfig: {
    siteTitle: '懂梯帝',
    logo: '/images/logo.svg',
    search: false,
    nav: [
      { text: '首页', link: '/' },
      { text: '梯子推荐', link: '/tizi-tuijian/' },
      { text: '2027梯子榜', link: '/ranking/' },
      { text: '品牌档案', link: '/brands/' },
      { text: '套餐价格', link: '/pricing/' },
      { text: '知识中心', link: '/knowledge/' },
      {
        text: '专题与工具',
        items: [
          { text: '2026年度总结', link: '/2026-review/' },
          { text: '2027选购前瞻', link: '/2027-guide/' },
          { text: '客户端库 (10款)', link: '/clients/' },
          { text: 'AI 工具库 (36款)', link: '/ai-tools/' },
          { text: 'FAQ 中心 (150问)', link: '/faq/' },
          { text: '站内搜索', link: '/search/' },
          { text: '测评方法与原则', link: '/methodology/' },
          { text: '更新记录', link: '/updates/' },
          { text: '隐私与免责', link: '/privacy/' },
          { text: '关于本站', link: '/about/' }
        ]
      }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最近更新'
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    footer: {
      message: '懂梯子，先看榜 · 商业主推与合作披露：边缘节点（EdgeNova）为本站合作推广品牌，其余未核验品牌均标注「资料待核验」，本站不虚构测速评分。',
      copyright: '© 2027 懂梯帝 (tizirank2027.blog)'
    }
  }
});
