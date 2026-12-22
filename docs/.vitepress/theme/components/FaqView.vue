<script setup lang="ts">
import { ref, computed } from 'vue';
import { FAQS, FAQ_CATEGORIES } from '../../data/faqs';

const activeCat = ref<string>('全部');
const query = ref('');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return FAQS.filter((item) => {
    if (activeCat.value !== '全部' && item.category !== activeCat.value) return false;
    if (q && !`${item.q} ${item.a} ${item.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
});

function countByCat(cat: string) {
  if (cat === '全部') return FAQS.length;
  return FAQS.filter((f) => f.category === cat).length;
}
</script>

<template>
  <div class="dt-page faq-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">完整问题库 · 共 {{ FAQS.length }} 个真实解答</span>
      <h1>懂梯帝 FAQ 中心</h1>
      <p>覆盖梯子推荐、排行榜规则、套餐价格、优惠码、客户端配置、订阅导入、连接排查、账号安全与 12 家品牌选择的 150 个高频疑问解答。</p>

      <div class="faq-controls">
        <div class="cat-scroll">
          <button
            v-for="cat in FAQ_CATEGORIES"
            :key="cat"
            type="button"
            :class="['chip', { active: activeCat === cat }]"
            @click="activeCat = cat"
          >
            {{ cat }} <span class="cnt dt-tabular">{{ countByCat(cat) }}</span>
          </button>
        </div>
        <input v-model="query" type="search" placeholder="搜索问题关键词（如：5.9、优惠码、Timeout、小火箭）…" class="faq-search" aria-label="搜索FAQ" />
      </div>
    </header>

    <div class="faq-count">当前展示 <strong class="dt-tabular">{{ filtered.length }}</strong> 条问答</div>

    <div class="faq-list">
      <article v-for="item in filtered" :key="item.id" class="dt-card faq-card">
        <div class="faq-top">
          <span class="dt-pill dt-pill-soft-yellow">{{ item.category }}</span>
          <span class="faq-id dt-tabular">{{ item.id.toUpperCase() }}</span>
        </div>
        <h2>{{ item.q }}</h2>
        <p>{{ item.a }}</p>
        <a v-if="item.link" :href="item.link.href" class="faq-link">{{ item.link.label }} →</a>
      </article>
    </div>

    <div v-if="!filtered.length" class="dt-card empty">
      未找到匹配的问题，请尝试更换关键词或切换分类。
    </div>
  </div>
</template>

<style scoped>
.faq-wrap { display: flex; flex-direction: column; gap: 20px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 780px; line-height: 1.75; }
.faq-controls { display: flex; flex-direction: column; gap: 12px; margin-top: 18px; }
.cat-scroll { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13px; font-weight: 700; padding: 8px 14px; border-radius: 999px; cursor: pointer; box-shadow: var(--dt-shadow-soft); }
.chip.active { background: var(--dt-yellow); }
.cnt { font-size: 11.5px; opacity: 0.72; margin-left: 2px; }
.faq-search { max-width: 440px; border: none; background: var(--dt-surface); border-radius: 999px; padding: 11px 18px; font-size: 14px; box-shadow: var(--dt-shadow-soft); color: var(--dt-ink); }
.faq-search:focus { outline: 2px solid var(--dt-yellow); }
.faq-count { font-size: 13.5px; color: var(--dt-ink-muted); }
.faq-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.faq-card { display: flex; flex-direction: column; gap: 8px; padding: 20px 22px; }
.faq-top { display: flex; justify-content: space-between; align-items: center; }
.faq-id { font-size: 11.5px; font-weight: 700; color: var(--dt-ink-muted); }
.faq-card h2 { margin: 2px 0 0 !important; padding: 0 !important; border: none !important; font-size: 17px !important; font-weight: 800 !important; line-height: 1.4; }
.faq-card p { margin: 0; font-size: 14px; color: #4A4944; line-height: 1.72; flex: 1; }
.faq-link { font-size: 13px; font-weight: 700; color: #8A6F00; text-decoration: none; margin-top: 4px; align-self: flex-start; }
.empty { text-align: center; color: var(--dt-ink-muted); padding: 36px; }
@media (max-width: 820px) { .faq-list { grid-template-columns: 1fr; } .faq-search { max-width: 100%; } }
</style>
