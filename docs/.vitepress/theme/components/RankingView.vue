<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, RANKING_TABS, VERIFICATION_DATE, handleRegisterClick } from '../../data/brands';

const activeTab = ref<string>('comprehensive');
const query = ref('');
const cycleFilter = ref<'all' | 'month' | 'year'>('all');
const statusFilter = ref<'all' | 'verified' | 'pending'>('all');
const showRules = ref(false);

const filteredBrands = computed(() => {
  const q = query.value.trim().toLowerCase();
  return BRANDS.filter((b) => {
    if (activeTab.value !== 'comprehensive' && !b.categories.includes(activeTab.value as any)) {
      return false;
    }
    if (cycleFilter.value !== 'all' && !b.cycles.includes(cycleFilter.value)) {
      return false;
    }
    if (statusFilter.value !== 'all' && b.status !== statusFilter.value) {
      return false;
    }
    if (q) {
      const hay = [
        b.name,
        b.englishName,
        b.shortTagline,
        b.priceDisplay,
        ...b.plans.map((p) => p.name)
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});

function rankCardClass(rank: number) {
  if (rank === 1) return 'dt-card dt-card-champion rank-card';
  if (rank === 2) return 'dt-card dt-card-podium-2 rank-card';
  if (rank === 3) return 'dt-card dt-card-podium-3 rank-card';
  return 'dt-card rank-card';
}

function deltaText(delta: number | null) {
  if (delta === null) return '新收录';
  if (delta > 0) return `↑${delta}`;
  if (delta < 0) return `↓${Math.abs(delta)}`;
  return '持平';
}
</script>

<template>
  <div class="dt-page ranking-wrap">
    <!-- 顶部信息 -->
    <header class="rank-hero">
      <div class="rank-hero-main">
        <span class="dt-eyebrow">2027 年度竞技榜 · 懂梯帝</span>
        <h1 class="rank-h1">2027梯子排行榜｜2027梯子推荐与品牌综合排名</h1>
        <p class="rank-intro">
          汇总 12 家梯子品牌的公开资料、核验套餐价格、付款周期与客户端支持情况。排名严格区分「商业合作披露」与「资料完整度」，绝不虚构测速分数或用户评价。
        </p>
        <div class="rank-meta-pills">
          <span class="dt-pill dt-pill-soft-yellow">已收录 {{ BRANDS.length }} 家品牌</span>
          <span class="dt-pill">最近更新：{{ VERIFICATION_DATE }}</span>
          <button type="button" class="dt-pill dt-pill-dark rule-btn" @click="showRules = !showRules">
            {{ showRules ? '收起排名规则与合作披露' : '查看排名规则与合作披露' }}
          </button>
        </div>
      </div>
    </header>

    <section v-if="showRules" class="dt-card rules-box">
      <h3>排序原则与商业合作披露</h3>
      <ol>
        <li><strong>商业合作披露</strong>：边缘节点（EdgeNova）为本站唯一重点商业主推品牌，包含合理推广展示权重，请勿将其等同于第三方盲测冠军。</li>
        <li><strong>资料完整度</strong>：已核验具体付款周期、优惠条件与流量配额的品牌优先标注状态。</li>
        <li><strong>客观原则</strong>：缺少一手报价或实测数据的品牌统一标注「资料待核验」，不编造测速、延迟、销量或用户星级。</li>
        <li><strong>价格口径</strong>：严格区分「实际月付价格」与「需满足优惠券条件的年付折算参考价」，最终价格以官方结账页为准。</li>
      </ol>
    </section>

    <!-- 榜单维度 Tab -->
    <div class="tabs-scroll" role="tablist" aria-label="榜单分类">
      <button
        v-for="tab in RANKING_TABS"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="activeTab === tab.id"
        :class="['tab-pill', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 搜索与筛选栏 -->
    <div class="dt-card filter-bar">
      <input
        v-model="query"
        type="search"
        placeholder="搜索品牌中文名、英文名、套餐或关键词…"
        class="search-input"
        aria-label="搜索排行榜品牌"
      />
      <div class="filter-selects">
        <select v-model="cycleFilter" class="select-pill" aria-label="按付款周期筛选">
          <option value="all">付款周期：全部</option>
          <option value="month">支持月付</option>
          <option value="year">支持年付</option>
        </select>
        <select v-model="statusFilter" class="select-pill" aria-label="按资料状态筛选">
          <option value="all">资料状态：全部</option>
          <option value="verified">核心套餐已核验</option>
          <option value="pending">资料待核验</option>
        </select>
      </div>
    </div>

    <div class="result-count">
      当前展示 <strong class="dt-tabular">{{ filteredBrands.length }}</strong> 家品牌
    </div>

    <!-- 榜单卡片列表 -->
    <div class="rank-list">
      <article v-for="brand in filteredBrands" :key="brand.slug" :class="rankCardClass(brand.rankOrder)">
        <div class="rc-left">
          <div class="rc-rank-col">
            <span class="dt-rank-num rc-rank">{{ String(brand.rankOrder).padStart(2, '0') }}</span>
            <span class="rc-delta dt-tabular">{{ deltaText(brand.rankDelta) }}</span>
          </div>
          <img :src="brand.logo" :alt="brand.name + ' Logo'" class="rc-logo" width="54" height="54" />
          <div class="rc-identity">
            <h2 class="rc-name">{{ brand.name }}</h2>
            <div class="rc-en">{{ brand.englishName }}</div>
            <div class="rc-badges">
              <span v-if="brand.isFeaturedCommercial" class="dt-pill dt-pill-yellow">商业主推</span>
              <span v-else-if="brand.rankOrder === 2 || brand.rankOrder === 3" class="dt-pill dt-pill-soft-yellow">前三席位</span>
              <span :class="['dt-pill', brand.status === 'verified' ? 'dt-pill-ok' : '']">{{ brand.statusLabel }}</span>
            </div>
          </div>
        </div>

        <div class="rc-center">
          <p class="rc-summary">{{ brand.summary }}</p>
          <div class="rc-specs">
            <div class="spec-item">
              <span class="spec-k">参考价格</span>
              <span class="spec-v dt-tabular">{{ brand.priceDisplay }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-k">流量配置</span>
              <span class="spec-v dt-tabular">{{ brand.trafficDisplay }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-k">年付折算参考</span>
              <span class="spec-v dt-tabular">{{ brand.annualRefDisplay }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-k">资料完整度</span>
              <span class="spec-v dt-tabular">{{ brand.dataCompleteness }}%</span>
            </div>
          </div>
          <div class="rc-clients">
            支持客户端：{{ brand.clients.join(' · ') }}
          </div>
        </div>

        <div class="rc-right">
          <a :href="brand.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary dt-btn-sm" @click="handleRegisterClick($event, brand)" @auxclick="handleRegisterClick($event, brand)">
            官方注册入口
          </a>
          <a :href="`/brands/${brand.slug}/`" class="dt-btn dt-btn-secondary dt-btn-sm">
            查看档案
          </a>
          <a href="/pricing/" class="dt-btn dt-btn-ghost dt-btn-sm">
            套餐详情
          </a>
        </div>
      </article>
    </div>

    <div v-if="!filteredBrands.length" class="dt-card empty-state">
      未找到符合当前筛选条件的品牌，请尝试清空关键词或切换筛选条件。
    </div>
  </div>
</template>

<style scoped>
.ranking-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.rank-h1 {
  margin: 12px 0 12px !important;
  font-size: clamp(28px, 4vw, 42px) !important;
  font-weight: 900 !important;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.rank-intro {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--dt-ink-muted);
  max-width: 780px;
}

.rank-meta-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.rule-btn {
  border: none;
  cursor: pointer;
}

.rules-box h3 {
  margin: 0 0 10px !important;
  font-size: 18px !important;
  font-weight: 800 !important;
}

.rules-box ol {
  margin: 0;
  padding-left: 20px;
  font-size: 14px;
  line-height: 1.8;
  color: #4A4944;
}

.tabs-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}

.tab-pill {
  border: none;
  background: var(--dt-surface);
  color: var(--dt-ink);
  font-size: 14px;
  font-weight: 700;
  padding: 10px 18px;
  border-radius: 999px;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: var(--dt-shadow-soft);
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.tab-pill:hover {
  background: var(--dt-yellow-soft);
}

.tab-pill.active {
  background: var(--dt-yellow);
  box-shadow: 0 8px 20px rgba(232, 196, 61, 0.35);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px 20px;
  align-items: center;
}

.search-input {
  flex: 1;
  min-width: 240px;
  border: none;
  background: var(--dt-surface-soft);
  border-radius: 999px;
  padding: 11px 18px;
  font-size: 14.5px;
  color: var(--dt-ink);
}

.search-input:focus {
  outline: 2px solid var(--dt-yellow);
}

.filter-selects {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.select-pill {
  border: none;
  background: var(--dt-surface-soft);
  border-radius: 999px;
  padding: 10px 16px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--dt-ink);
  cursor: pointer;
}

.result-count {
  font-size: 14px;
  color: var(--dt-ink-muted);
}

.rank-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.rank-card {
  display: grid;
  grid-template-columns: 290px 1fr 156px;
  gap: 24px;
  align-items: center;
}

.rc-left {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.rc-rank-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 44px;
  flex-shrink: 0;
}

.rc-rank {
  font-size: 34px;
  color: var(--dt-ink);
}

.rc-delta {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--dt-ink-muted);
  margin-top: 4px;
}

.rc-logo {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  flex-shrink: 0;
}

.rc-identity {
  min-width: 0;
}

.rc-name {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 19px !important;
  font-weight: 900 !important;
  color: var(--dt-ink);
}

.rc-en {
  font-size: 12.5px;
  color: var(--dt-ink-muted);
  margin-bottom: 6px;
}

.rc-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  max-width: 100%;
}

.rc-badges .dt-pill {
  white-space: normal;
  line-height: 1.3;
  max-width: 100%;
}

.rc-center {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.rc-summary {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: #4A4944;
}

.rc-specs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.spec-item {
  background: rgba(244, 243, 239, 0.72);
  padding: 9px 12px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.spec-k {
  font-size: 11.5px;
  color: var(--dt-ink-muted);
}

.spec-v {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--dt-ink);
}

.rc-clients {
  font-size: 12.5px;
  color: var(--dt-ink-muted);
}

.rc-right {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty-state {
  text-align: center;
  color: var(--dt-ink-muted);
  padding: 40px;
}

@media (max-width: 1080px) {
  .rank-card {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .rc-specs {
    grid-template-columns: repeat(2, 1fr);
  }
  .rc-right {
    flex-direction: row;
    flex-wrap: wrap;
  }
}

@media (max-width: 520px) {
  .rc-specs {
    grid-template-columns: 1fr;
  }
}
</style>
