<script setup lang="ts">
import { ref, computed } from 'vue';
import { ARTICLES, ARTICLE_CATEGORIES } from '../../data/articles';

const cat = ref<string>('all');
const q = ref('');

const list = computed(() => {
  const kw = q.value.trim().toLowerCase();
  return ARTICLES.filter((a) => {
    if (cat.value !== 'all' && a.category !== cat.value) return false;
    if (kw && !`${a.title} ${a.description} ${a.keyword}`.toLowerCase().includes(kw)) return false;
    return true;
  });
});
</script>

<template>
  <div class="dt-page k-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">原创深度指南 · 共 {{ ARTICLES.length }} 篇</span>
      <h1>懂梯帝知识中心</h1>
      <p>围绕梯子推荐、套餐价格比较、购买核验、客户端配置、订阅导入、常见连接排查与账号安全建设的 30 篇独立搜索意图原创文章。</p>
      <div class="controls">
        <div class="pills">
          <button v-for="c in ARTICLE_CATEGORIES" :key="c.id" type="button" :class="['chip', { active: cat === c.id }]" @click="cat = c.id">
            {{ c.label }}
          </button>
        </div>
        <input v-model="q" type="search" placeholder="筛选文章标题或关键词…" class="k-search" aria-label="搜索知识文章" />
      </div>
    </header>

    <div class="k-grid">
      <a v-for="a in list" :key="a.slug" :href="`/knowledge/${a.slug}`" class="dt-card dt-card-hover k-card">
        <div class="k-top">
          <span class="dt-pill dt-pill-soft-yellow">{{ a.categoryLabel }}</span>
          <span class="k-date dt-tabular">{{ a.date }}</span>
        </div>
        <h2>{{ a.title }}</h2>
        <p>{{ a.description }}</p>
        <span class="k-more">阅读全文 →</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.k-wrap { display: flex; flex-direction: column; gap: 24px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 780px; line-height: 1.75; }
.controls { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
.pills { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13px; font-weight: 700; padding: 8px 14px; border-radius: 999px; cursor: pointer; box-shadow: var(--dt-shadow-soft); }
.chip.active { background: var(--dt-yellow); }
.k-search { max-width: 340px; border: none; background: var(--dt-surface); border-radius: 999px; padding: 10px 18px; font-size: 14px; box-shadow: var(--dt-shadow-soft); color: var(--dt-ink); }
.k-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.k-card { display: flex; flex-direction: column; gap: 10px; padding: 22px; text-decoration: none !important; color: var(--dt-ink); }
.k-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.k-date { font-size: 12px; color: var(--dt-ink-muted); }
.k-card h2 { margin: 0 !important; padding: 0 !important; border: none !important; font-size: 17px !important; font-weight: 800 !important; line-height: 1.4; }
.k-card p { margin: 0; font-size: 13.5px; color: #55534D; line-height: 1.65; flex: 1; }
.k-more { font-size: 13.5px; font-weight: 700; color: #8A6F00; }
@media (max-width: 1024px) { .k-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px) { .k-grid { grid-template-columns: 1fr; } .k-search { max-width: 100%; } }
</style>
