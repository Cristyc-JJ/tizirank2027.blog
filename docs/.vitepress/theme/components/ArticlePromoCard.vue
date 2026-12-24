<script setup lang="ts">
import { BRANDS, handleRegisterClick } from '../../data/brands';

const edge = BRANDS[0];
</script>

<template>
  <aside class="edge-promo dt-card dt-card-champion" aria-label="商业主推品牌推荐">
    <div class="ep-top">
      <div class="ep-brand">
        <img :src="edge.logo" :alt="edge.name + ' Logo'" class="ep-logo" width="48" height="48" />
        <div>
          <div class="ep-badges">
            <span class="dt-pill dt-pill-yellow">商业主推 · 合作披露</span>
            <span class="dt-pill dt-pill-ok">全线 IPLC · 1x 倍率</span>
          </div>
          <div class="ep-title">{{ edge.name }}（{{ edge.englishName }}）</div>
        </div>
      </div>
      <div class="ep-actions">
        <a :href="edge.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary dt-btn-sm" @click="handleRegisterClick($event, edge)" @auxclick="handleRegisterClick($event, edge)">
          前往官方注册入口
        </a>
        <a :href="`/brands/${edge.slug}/`" class="dt-btn dt-btn-secondary dt-btn-sm">
          查看完整档案
        </a>
      </div>
    </div>

    <div class="ep-prices">
      <div class="ep-chip">
        <span class="k">最低折算 · 年付用券</span>
        <strong class="dt-tabular">5.9 元/月</strong>
        <span class="s">45GB/月 · 需用指定优惠券</span>
      </div>
      <div class="ep-chip">
        <span class="k">限时体验月付</span>
        <strong class="dt-tabular">15 元/月</strong>
        <span class="s">实际月付 · 低门槛试水</span>
      </div>
      <div class="ep-chip">
        <span class="k">常规标准套餐</span>
        <strong class="dt-tabular">17.6 元/月</strong>
        <span class="s">120GB · 8 折码 xk808</span>
      </div>
    </div>

    <p class="ep-note">
      合作披露：边缘节点为懂梯帝重点商业合作主推品牌；5.9 元/月为年付用券折算参考价，并非实际月付价格。最终套餐、流量及实付金额以官方结账页面为准。
    </p>
  </aside>
</template>

<style scoped>
.edge-promo {
  margin: 36px 0 18px;
  padding: 22px 24px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ep-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}

.ep-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ep-logo {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  object-fit: cover;
  flex-shrink: 0;
}

.ep-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}

.ep-badges .dt-pill {
  font-size: 11.5px;
  padding: 3px 10px;
}

.ep-title {
  font-size: 18px;
  font-weight: 900;
  color: var(--dt-ink);
  line-height: 1.25;
}

.ep-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ep-prices {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.ep-chip {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ep-chip .k {
  font-size: 11.5px;
  color: var(--dt-ink-muted);
  font-weight: 600;
}

.ep-chip strong {
  font-size: 19px;
  font-weight: 900;
  color: var(--dt-ink);
}

.ep-chip .s {
  font-size: 11.5px;
  color: #6B5500;
}

.ep-note {
  margin: 0 !important;
  font-size: 12px !important;
  color: var(--dt-ink-muted) !important;
  line-height: 1.6 !important;
}

@media (max-width: 680px) {
  .ep-prices {
    grid-template-columns: 1fr;
  }
}
</style>
