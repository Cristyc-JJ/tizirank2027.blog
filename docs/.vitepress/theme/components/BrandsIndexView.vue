<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, VERIFICATION_DATE, handleRegisterClick } from '../../data/brands';

const statusFilter = ref<'all' | 'verified' | 'pending'>('all');

const list = computed(() => {
  if (statusFilter.value === 'all') return BRANDS;
  return BRANDS.filter((b) => b.status === statusFilter.value);
});
</script>

<template>
  <div class="dt-page brands-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">独立品牌档案库 · {{ BRANDS.length }} 家收录</span>
      <h1>梯子品牌档案库</h1>
      <p>统一数据结构、独立撰写每家说明。所有注册链接保持原始参数不变，未获一手报价的品牌统一标注「资料待核验」。核验日期：{{ VERIFICATION_DATE }}。</p>
      <div class="filter-pills">
        <button type="button" :class="['pill-btn', { active: statusFilter === 'all' }]" @click="statusFilter = 'all'">全部 ({{ BRANDS.length }})</button>
        <button type="button" :class="['pill-btn', { active: statusFilter === 'verified' }]" @click="statusFilter = 'verified'">核心套餐已核验</button>
        <button type="button" :class="['pill-btn', { active: statusFilter === 'pending' }]" @click="statusFilter = 'pending'">资料待核验</button>
      </div>
    </header>

    <div class="brands-grid">
      <article
        v-for="brand in list"
        :key="brand.slug"
        :class="['dt-card dt-card-hover brand-card', brand.isFeaturedCommercial ? 'dt-card-champion' : '']"
      >
        <div class="bc-top">
          <img :src="brand.logo" :alt="brand.name" class="bc-logo" width="48" height="48" />
          <div class="bc-head">
            <div class="bc-rank dt-tabular">#{{ String(brand.rankOrder).padStart(2, '0') }}</div>
            <h2>{{ brand.name }}</h2>
            <span class="bc-en">{{ brand.englishName }}</span>
          </div>
        </div>
        <div class="bc-tags">
          <span v-if="brand.isFeaturedCommercial" class="dt-pill dt-pill-yellow">商业主推</span>
          <span :class="['dt-pill', brand.status === 'verified' ? 'dt-pill-ok' : '']">{{ brand.statusLabel }}</span>
        </div>
        <p class="bc-desc">{{ brand.shortTagline }}</p>
        <div class="bc-meta dt-tabular">
          <div><span>参考价</span><strong>{{ brand.priceDisplay }}</strong></div>
          <div><span>完整度</span><strong>{{ brand.dataCompleteness }}%</strong></div>
        </div>
        <div class="bc-actions">
          <a :href="`/brands/${brand.slug}/`" class="dt-btn dt-btn-secondary dt-btn-sm">查看独立档案</a>
          <a :href="brand.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary dt-btn-sm" @click="handleRegisterClick($event, brand)" @auxclick="handleRegisterClick($event, brand)">官方入口</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.brands-wrap { display: flex; flex-direction: column; gap: 26px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 760px; line-height: 1.75; }
.filter-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
.pill-btn { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13.5px; font-weight: 700; padding: 9px 16px; border-radius: 999px; cursor: pointer; box-shadow: var(--dt-shadow-soft); }
.pill-btn.active { background: var(--dt-yellow); }
.brands-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.brand-card { display: flex; flex-direction: column; gap: 14px; padding: 22px; }
.bc-top { display: flex; align-items: center; gap: 12px; }
.bc-logo { width: 48px; height: 48px; border-radius: 14px; flex-shrink: 0; }
.bc-rank { font-size: 12px; font-weight: 800; color: #8A6F00; }
.bc-head h2 { margin: 0 !important; padding: 0 !important; border: none !important; font-size: 19px !important; font-weight: 900 !important; line-height: 1.2; }
.bc-en { font-size: 12.5px; color: var(--dt-ink-muted); }
.bc-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.bc-desc { margin: 0; font-size: 13.5px; color: #4A4944; line-height: 1.6; flex: 1; }
.bc-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: rgba(244, 243, 239, 0.72); border-radius: 14px; padding: 10px 12px; }
.bc-meta div { display: flex; flex-direction: column; gap: 2px; }
.bc-meta span { font-size: 11.5px; color: var(--dt-ink-muted); }
.bc-meta strong { font-size: 13px; color: var(--dt-ink); }
.bc-actions { display: flex; gap: 8px; flex-wrap: wrap; }
@media (max-width: 1024px) { .brands-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px) { .brands-grid { grid-template-columns: 1fr; } }
</style>
