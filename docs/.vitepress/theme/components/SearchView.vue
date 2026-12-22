<script setup lang="ts">
import { onMounted, ref } from 'vue';

const query = ref('');
const results = ref<Array<{ url: string; title: string; excerpt: string; category: string }>>([]);
const loaded = ref(false);
const searching = ref(false);
const errorMsg = ref('');
let pagefind: any = null;

function inferCategory(url: string): string {
  if (url.includes('/brands/')) return '品牌档案';
  if (url.includes('/ranking')) return '2027排行榜';
  if (url.includes('/pricing')) return '套餐价格';
  if (url.includes('/knowledge/')) return '知识中心';
  if (url.includes('/clients')) return '客户端库';
  if (url.includes('/ai-tools')) return 'AI 工具库';
  if (url.includes('/faq')) return 'FAQ 中心';
  return '站内页面';
}

onMounted(async () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('q');
    if (initial) query.value = initial;
    // 动态加载构建后生成的 /pagefind/pagefind.js
    const pfUrl = '/pagefind/pagefind.js';
    pagefind = await (Function('u', 'return import(u)')(pfUrl));
    await pagefind.init();
    loaded.value = true;
    if (query.value) await runSearch();
  } catch {
    loaded.value = false;
    errorMsg.value = '当前为本地开发预览模式，Pagefind 索引将在执行 npm run docs:build 后自动生成并生效。';
  }
});

async function runSearch() {
  const q = query.value.trim();
  if (!q || !pagefind) {
    results.value = [];
    return;
  }
  searching.value = true;
  try {
    const res = await pagefind.search(q);
    const top = await Promise.all(res.results.slice(0, 20).map((r: any) => r.data()));
    results.value = top.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt,
      category: inferCategory(d.url)
    }));
  } finally {
    searching.value = false;
  }
}
</script>

<template>
  <div class="dt-page search-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">Pagefind 全文检索</span>
      <h1>站内搜索</h1>
      <p>支持搜索中文品牌名、套餐名称、知识中心文章、客户端、AI 工具与常见问题。</p>
    </header>

    <div class="dt-card search-box">
      <input
        v-model="query"
        type="search"
        placeholder="输入关键词，例如：边缘节点、月付、Clash、Shadowrocket、ChatGPT…"
        class="s-input"
        @input="runSearch"
      />
      <button type="button" class="dt-btn dt-btn-primary" @click="runSearch">搜索</button>
    </div>

    <div v-if="errorMsg" class="dt-card tip-box">{{ errorMsg }}</div>
    <div v-else-if="searching" class="dt-card tip-box">正在检索…</div>
    <div v-else-if="query && loaded && !results.length" class="dt-card tip-box">
      未找到与「{{ query }}」相关的内容。建议尝试更短的关键词，如「梯子」「月付」「Clash」「边缘节点」或前往 <a href="/ranking/">2027梯子榜</a> 浏览。
    </div>

    <div class="res-list">
      <a v-for="r in results" :key="r.url" :href="r.url" class="dt-card dt-card-hover res-card">
        <span class="dt-pill dt-pill-soft-yellow">{{ r.category }}</span>
        <h2>{{ r.title }}</h2>
        <p v-html="r.excerpt"></p>
      </a>
    </div>
  </div>
</template>

<style scoped>
.search-wrap { display: flex; flex-direction: column; gap: 22px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); }
.search-box { display: flex; gap: 12px; padding: 14px; align-items: center; }
.s-input { flex: 1; border: none; background: var(--dt-surface-soft); border-radius: 999px; padding: 13px 20px; font-size: 15px; color: var(--dt-ink); }
.s-input:focus { outline: 2px solid var(--dt-yellow); }
.tip-box { text-align: center; color: var(--dt-ink-muted); font-size: 14.5px; }
.tip-box a { color: #8A6F00; font-weight: 700; }
.res-list { display: flex; flex-direction: column; gap: 14px; }
.res-card { text-decoration: none !important; color: var(--dt-ink); display: flex; flex-direction: column; gap: 8px; padding: 20px 24px; }
.res-card h2 { margin: 0 !important; padding: 0 !important; border: none !important; font-size: 18px !important; font-weight: 800 !important; }
.res-card p { margin: 0; font-size: 14px; color: #55534D; line-height: 1.65; }
@media (max-width: 600px) { .search-box { flex-direction: column; } .s-input, .search-box .dt-btn { width: 100%; } }
</style>
