<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, handleRegisterClick } from '../../data/brands';

const budget = ref<'any' | 'low' | 'mid'>('any');
const cycle = ref<'any' | 'month' | 'year'>('any');
const traffic = ref<'any' | 'light'>('any');
const onlyVerified = ref(false);

const matched = computed(() => {
  return BRANDS.filter((b) => {
    if (onlyVerified.value && b.status !== 'verified') return false;
    if (cycle.value !== 'any' && !b.cycles.includes(cycle.value)) return false;
    if (budget.value === 'low') {
      if (b.annualEquivalentNum !== null && b.annualEquivalentNum <= 10) return true;
      if (b.monthlyPriceNum !== null && b.monthlyPriceNum <= 15) return true;
      return !onlyVerified.value && b.status === 'pending';
    }
    if (traffic.value === 'light') {
      if (b.trafficGbNum !== null && b.trafficGbNum >= 30) return true;
      return !onlyVerified.value && b.status === 'pending';
    }
    return true;
  }).sort((a, b) => {
    if (a.status === 'verified' && b.status !== 'verified') return -1;
    if (a.status !== 'verified' && b.status === 'verified') return 1;
    return a.rankOrder - b.rankOrder;
  });
});

function reset() {
  budget.value = 'any';
  cycle.value = 'any';
  traffic.value = 'any';
  onlyVerified.value = false;
}
</script>

<template>
  <section class="dt-card matcher">
    <div class="matcher-head">
      <div>
        <span class="dt-eyebrow">差异化工具 01</span>
        <h2 class="dt-section-title" style="margin-top: 10px !important;">梯子需求匹配器</h2>
        <p class="dt-section-sub">依据已公开的品牌资料筛选备选名单，不虚构自动测速分数。未核验品牌默认提示「资料待核验」。</p>
      </div>
      <button type="button" class="dt-btn dt-btn-ghost dt-btn-sm" @click="reset">重置条件</button>
    </div>

    <div class="matcher-controls">
      <div class="control-group">
        <span class="control-label">预算倾向</span>
        <div class="pill-row">
          <button type="button" :class="['chip', { active: budget === 'any' }]" @click="budget = 'any'">不限</button>
          <button type="button" :class="['chip', { active: budget === 'low' }]" @click="budget = 'low'">低门槛 (≤15元/月)</button>
          <button type="button" :class="['chip', { active: budget === 'mid' }]" @click="budget = 'mid'">常规预算</button>
        </div>
      </div>

      <div class="control-group">
        <span class="control-label">付款周期</span>
        <div class="pill-row">
          <button type="button" :class="['chip', { active: cycle === 'any' }]" @click="cycle = 'any'">不限</button>
          <button type="button" :class="['chip', { active: cycle === 'month' }]" @click="cycle = 'month'">月付试水</button>
          <button type="button" :class="['chip', { active: cycle === 'year' }]" @click="cycle = 'year'">年付折算</button>
        </div>
      </div>

      <div class="control-group">
        <span class="control-label">流量需求</span>
        <div class="pill-row">
          <button type="button" :class="['chip', { active: traffic === 'any' }]" @click="traffic = 'any'">不限</button>
          <button type="button" :class="['chip', { active: traffic === 'light' }]" @click="traffic = 'light'">日常够用 (≥30GB)</button>
        </div>
      </div>

      <div class="control-group">
        <span class="control-label">核验状态</span>
        <div class="pill-row">
          <button type="button" :class="['chip', { active: onlyVerified }]" @click="onlyVerified = !onlyVerified">
            {{ onlyVerified ? '已开启：仅看核心已核验' : '仅看已核验套餐' }}
          </button>
        </div>
      </div>
    </div>

    <div class="matcher-summary">
      当前匹配到 <strong class="dt-tabular">{{ matched.length }}</strong> 家收录品牌
      <span v-if="!onlyVerified" class="summary-tip">（含待核验品牌，建议点击「仅看已核验套餐」缩小范围）</span>
    </div>

    <div class="matcher-grid">
      <div
        v-for="item in matched.slice(0, 6)"
        :key="item.slug"
        :class="['match-item', item.isFeaturedCommercial ? 'match-featured' : '']"
      >
        <div class="match-top">
          <img :src="item.logo" :alt="item.name + ' Logo'" class="match-logo" width="40" height="40" />
          <div class="match-meta">
            <div class="match-name">
              {{ item.name }}
              <span v-if="item.isFeaturedCommercial" class="dt-pill dt-pill-yellow">商业主推</span>
            </div>
            <div class="match-price dt-tabular">{{ item.priceDisplay }}</div>
          </div>
        </div>
        <div class="match-desc">{{ item.shortTagline }}</div>
        <div class="match-actions">
          <a :href="`/brands/${item.slug}/`" class="dt-btn dt-btn-ghost dt-btn-sm">查看档案</a>
          <a :href="item.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary dt-btn-sm" @click="handleRegisterClick($event, item)" @auxclick="handleRegisterClick($event, item)">官方入口</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.matcher {
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.matcher-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.matcher-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  background: var(--dt-surface-soft);
  padding: 20px;
  border-radius: var(--dt-radius-lg);
}
.control-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.control-label {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--dt-ink-muted);
}
.pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip {
  border: none;
  background: var(--dt-surface);
  color: var(--dt-ink);
  font-size: 13px;
  font-weight: 600;
  padding: 7px 13px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.15s ease, box-shadow 0.18s ease;
  box-shadow: 0 2px 6px rgba(32, 32, 30, 0.04);
}
.chip:hover {
  background: var(--dt-yellow-soft);
}
.chip.active {
  background: var(--dt-yellow);
  color: var(--dt-ink);
  box-shadow: 0 6px 14px rgba(232, 196, 61, 0.3);
}
.matcher-summary {
  font-size: 14px;
  color: var(--dt-ink-muted);
}
.matcher-summary strong {
  color: var(--dt-ink);
  font-size: 16px;
}
.matcher-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
.match-item {
  background: var(--dt-surface-soft);
  border-radius: var(--dt-radius-lg);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.match-item:hover {
  transform: translateY(-2px);
}
.match-featured {
  background: linear-gradient(145deg, #FFFDF2 0%, #FFF6CF 100%);
}
.match-top {
  display: flex;
  align-items: center;
  gap: 12px;
}
.match-logo {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  object-fit: cover;
  flex-shrink: 0;
}
.match-meta {
  min-width: 0;
}
.match-name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15.5px;
  font-weight: 800;
  color: var(--dt-ink);
}
.match-price {
  font-size: 13px;
  color: var(--dt-ink-muted);
  margin-top: 2px;
}
.match-desc {
  font-size: 13.5px;
  color: #4A4944;
  line-height: 1.55;
  flex: 1;
}
.match-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
