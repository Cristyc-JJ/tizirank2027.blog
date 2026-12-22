<script setup lang="ts">
import { ref, computed } from 'vue';

const months = ref(12);
const monthlyPrice = ref(15);
const annualMonthlyEq = ref(5.9);
const monthlyTraffic = ref(45);

const totalMonthlyPay = computed(() => (monthlyPrice.value * months.value).toFixed(1));
const totalAnnualRef = computed(() => (annualMonthlyEq.value * 12).toFixed(1));
const perGbAnnual = computed(() =>
  monthlyTraffic.value > 0 ? (annualMonthlyEq.value / monthlyTraffic.value).toFixed(2) : '—'
);
const perGbMonthly = computed(() =>
  monthlyTraffic.value > 0 ? (monthlyPrice.value / monthlyTraffic.value).toFixed(2) : '—'
);
const saved = computed(() => {
  const diff = monthlyPrice.value * 12 - annualMonthlyEq.value * 12;
  return diff > 0 ? diff.toFixed(1) : '0.0';
});

function loadEdgeNova() {
  monthlyPrice.value = 15;
  annualMonthlyEq.value = 5.9;
  monthlyTraffic.value = 45;
  months.value = 12;
}
</script>

<template>
  <section class="dt-card comp">
    <div class="comp-head">
      <div>
        <span class="dt-eyebrow">差异化工具 02</span>
        <h2 class="dt-section-title" style="margin-top: 10px !important;">套餐成本对比器</h2>
        <p class="dt-section-sub">直观区分「实际月付体验价」与「年付优惠折算参考价」，看清真实付款总额与每 GB 成本。</p>
      </div>
      <button type="button" class="dt-btn dt-btn-primary dt-btn-sm" @click="loadEdgeNova">
        载入边缘节点参考参数
      </button>
    </div>

    <div class="comp-layout">
      <div class="comp-inputs">
        <label class="field">
          <span class="field-label">实际月付价格（元/月）</span>
          <input v-model.number="monthlyPrice" type="number" min="1" step="0.5" class="num-input dt-tabular" />
        </label>
        <label class="field">
          <span class="field-label">年付折算参考价（元/月，需用券）</span>
          <input v-model.number="annualMonthlyEq" type="number" min="1" step="0.1" class="num-input dt-tabular" />
        </label>
        <label class="field">
          <span class="field-label">每月流量额度（GB/月）</span>
          <input v-model.number="monthlyTraffic" type="number" min="1" step="5" class="num-input dt-tabular" />
        </label>
        <label class="field">
          <span class="field-label">模拟使用月数：<strong class="dt-tabular">{{ months }} 个月</strong></span>
          <input v-model.number="months" type="range" min="1" max="12" class="range-input" />
        </label>
      </div>

      <div class="comp-results">
        <div class="res-box">
          <span class="res-tag">实际月付方案</span>
          <div class="res-val dt-tabular">{{ totalMonthlyPay }}<small> 元</small></div>
          <div class="res-sub dt-tabular">按月支付 {{ months }} 期 · 约 {{ perGbMonthly }} 元/GB（参考）</div>
        </div>
        <div class="res-box res-highlight">
          <span class="res-tag">年付折算参考（需用券）</span>
          <div class="res-val dt-tabular">{{ totalAnnualRef }}<small> 元/年</small></div>
          <div class="res-sub dt-tabular">
            月均参考 {{ annualMonthlyEq.toFixed(1) }} 元 · 约 {{ perGbAnnual }} 元/GB
          </div>
          <div class="res-save dt-tabular">较连续 12 个月付参考节省约 {{ saved }} 元</div>
        </div>
      </div>
    </div>

    <div class="comp-note">
      提示：以上 <strong>15元/月</strong> 与 <strong>5.9元/月（45GB/月）</strong> 默认参数取自「边缘节点 EdgeNova」公开披露资料；5.9元/月为满足指定优惠券条件的年付折算参考价，并非实际月付价格，最终金额以官方结账页面为准。
    </div>
  </section>
</template>

<style scoped>
.comp {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.comp-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.comp-layout {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 20px;
  align-items: stretch;
}
.comp-inputs {
  background: var(--dt-surface-soft);
  border-radius: var(--dt-radius-lg);
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--dt-ink-muted);
}
.num-input {
  border: none;
  background: var(--dt-surface);
  border-radius: 14px;
  padding: 10px 14px;
  font-size: 16px;
  font-weight: 700;
  color: var(--dt-ink);
  box-shadow: 0 2px 6px rgba(32, 32, 30, 0.04);
  width: 100%;
}
.num-input:focus {
  outline: 2px solid var(--dt-yellow);
}
.range-input {
  accent-color: #E8C43D;
  margin-top: 8px;
  width: 100%;
}
.comp-results {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.res-box {
  background: var(--dt-surface-soft);
  border-radius: var(--dt-radius-lg);
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}
.res-highlight {
  background: linear-gradient(145deg, #FFFDF2 0%, #FFF6CF 100%);
  box-shadow: 0 12px 28px rgba(232, 196, 61, 0.18);
}
.res-tag {
  font-size: 12.5px;
  font-weight: 700;
  color: #6B5500;
}
.res-val {
  font-size: clamp(26px, 3vw, 34px);
  font-weight: 900;
  color: var(--dt-ink);
  line-height: 1.1;
}
.res-val small {
  font-size: 14px;
  font-weight: 600;
  color: var(--dt-ink-muted);
}
.res-sub {
  font-size: 13px;
  color: #55534D;
}
.res-save {
  display: inline-flex;
  align-self: flex-start;
  background: var(--dt-yellow);
  color: var(--dt-ink);
  font-size: 12.5px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  margin-top: 4px;
}
.comp-note {
  font-size: 13px;
  color: var(--dt-ink-muted);
  line-height: 1.65;
  background: #FBFBF8;
  padding: 12px 16px;
  border-radius: 14px;
}
@media (max-width: 900px) {
  .comp-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 600px) {
  .comp-inputs,
  .comp-results {
    grid-template-columns: 1fr;
  }
}
</style>
