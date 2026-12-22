<script setup lang="ts">
import { ref, computed } from 'vue';
import { ALL_PLANS, VERIFICATION_DATE } from '../../data/brands';
import CostComparator from './CostComparator.vue';

const cycle = ref<'all' | 'month' | 'year'>('all');
const onlyVerified = ref(false);

const plans = computed(() => {
  return ALL_PLANS.filter((p) => {
    if (onlyVerified.value && p.priceStatus !== 'verified') return false;
    if (cycle.value !== 'all' && p.cycle !== cycle.value) return false;
    return true;
  });
});
</script>

<template>
  <div class="dt-page pricing-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">套餐价格数据库 · 核验日期 {{ VERIFICATION_DATE }}</span>
      <h1>梯子套餐价格与每GB成本参考</h1>
      <p>严格区分实际月付价格与年付优惠折算参考价。未获取一手官方报价的品牌统一显示「资料待核验」，不编造虚假低价。</p>
      <div class="filter-row">
        <button type="button" :class="['chip', { active: cycle === 'all' }]" @click="cycle = 'all'">全部周期</button>
        <button type="button" :class="['chip', { active: cycle === 'month' }]" @click="cycle = 'month'">月付套餐</button>
        <button type="button" :class="['chip', { active: cycle === 'year' }]" @click="cycle = 'year'">年付套餐</button>
        <button type="button" :class="['chip', { active: onlyVerified }]" @click="onlyVerified = !onlyVerified">仅看已核验价格</button>
      </div>
    </header>

    <CostComparator />

    <section class="dt-card">
      <h2 class="sec-h2">全库套餐明细表</h2>
      <div class="table-wrap">
        <table class="price-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>套餐名称</th>
              <th>付款周期</th>
              <th>实际付款参考</th>
              <th>月均折算</th>
              <th>流量额度</th>
              <th>每GB参考</th>
              <th>状态 / 核验日</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in plans" :key="p.id">
              <td><a :href="`/brands/${p.brandSlug}/`" class="brand-link">{{ p.brandName }}</a></td>
              <td>
                <div class="plan-title">{{ p.name }}</div>
                <div class="plan-note">{{ p.couponCondition }}</div>
              </td>
              <td><span class="dt-pill dt-pill-soft-yellow">{{ p.cycleLabel }}</span></td>
              <td class="dt-tabular">{{ p.actualPrice !== null ? `${p.actualPrice} 元` : '待核验' }}</td>
              <td class="dt-tabular">{{ p.monthlyEquivalent !== null ? `${p.monthlyEquivalent} 元/月` : '待核验' }}</td>
              <td class="dt-tabular">{{ p.trafficGbPerMonth !== null ? `${p.trafficGbPerMonth} GB/月` : '待核验' }}</td>
              <td class="dt-tabular">{{ p.perGbCost !== null ? `${p.perGbCost} 元/GB` : '—' }}</td>
              <td>
                <span :class="['dt-pill', p.priceStatus === 'verified' ? 'dt-pill-ok' : '']">{{ p.priceStatus === 'verified' ? '已核验' : '待核验' }}</span>
                <div class="v-date dt-tabular">{{ p.verifiedAt }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.pricing-wrap { display: flex; flex-direction: column; gap: 24px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 760px; line-height: 1.75; }
.filter-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
.chip { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13.5px; font-weight: 700; padding: 9px 16px; border-radius: 999px; cursor: pointer; box-shadow: var(--dt-shadow-soft); }
.chip.active { background: var(--dt-yellow); }
.sec-h2 { margin: 0 0 16px !important; padding: 0 !important; border: none !important; font-size: 20px !important; font-weight: 800 !important; }
.table-wrap { overflow-x: auto; }
.price-table { width: 100%; border-collapse: separate; border-spacing: 0; min-width: 760px; }
.price-table th { text-align: left; background: var(--dt-surface-soft); padding: 12px 14px; font-size: 13px; color: var(--dt-ink); }
.price-table td { padding: 14px; font-size: 13.5px; color: #3D3C37; border-top: 1px solid rgba(32, 32, 30, 0.05); vertical-align: top; }
.brand-link { color: var(--dt-ink); font-weight: 800; text-decoration: none; }
.brand-link:hover { color: #8A6F00; }
.plan-title { font-weight: 700; color: var(--dt-ink); }
.plan-note { font-size: 12px; color: var(--dt-ink-muted); margin-top: 3px; line-height: 1.5; max-width: 280px; }
.v-date { font-size: 11.5px; color: var(--dt-ink-muted); margin-top: 4px; }
</style>
