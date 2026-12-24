<script setup lang="ts">
import { BRANDS, handleRegisterClick } from '../../data/brands';
import DemandMatcher from './DemandMatcher.vue';

const champion = BRANDS[0];
const scenarios = [
  {
    tag: '新手低门槛试水',
    title: '先月付验证，再决定是否长期续费',
    desc: '第一次使用订阅制客户端的用户，建议优先挑选支持明确月付价格、条款透明的品牌，避免一上来绑定高额年付。例如边缘节点公开了 15元/月限时体验方案。'
  },
  {
    tag: '轻量办公与 AI 对话',
    title: '每月 30–60GB 额度通常较为充裕',
    desc: '主要用于网页查资料、文档协作、ChatGPT/Claude/Gemini 文本交互，流量消耗较低，可结合年付折算参考价评估长期总成本。'
  },
  {
    tag: '跨平台多端同步',
    title: '先核对客户端支持与并发设备上限',
    desc: '电脑端推荐 Clash Verge Rev 或 v2rayN，iOS 常用 Shadowrocket，安卓常用 Clash Meta 或 v2rayNG；购买前务必确认是否限制同时在线设备数。'
  }
];
</script>

<template>
  <div class="dt-page rec-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">2027 年度选购专题</span>
      <h1>2027梯子推荐｜按真实需求匹配，不盲信虚构跑分</h1>
      <p>面向首次接触或计划切换梯子服务的用户，懂梯帝按使用场景、付款周期与资料透明度给出理性选购建议，并清楚披露商业合作关系。</p>
    </header>

    <section class="dt-card dt-card-champion feat-box">
      <div>
        <span class="dt-pill dt-pill-yellow">重点商业主推 · 合作披露</span>
        <h2>{{ champion.name }}（{{ champion.englishName }}）</h2>
        <p>
          本站目前唯一公开完成核心套餐核验的合作主推品牌。明确区分 <strong>限时体验月付 15元/月</strong> 与 <strong>年付优惠折算参考 5.9元/月（45GB/月，需使用指定优惠券）</strong>。最终实付金额以官方结账页面为准。
        </p>
        <div class="feat-actions">
          <a :href="champion.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary" @click="handleRegisterClick($event, champion)" @auxclick="handleRegisterClick($event, champion)">前往官方注册入口</a>
          <a :href="`/brands/${champion.slug}/`" class="dt-btn dt-btn-secondary">查看品牌档案</a>
        </div>
      </div>
    </section>

    <section class="scen-grid">
      <article v-for="s in scenarios" :key="s.title" class="dt-card">
        <span class="dt-pill dt-pill-soft-yellow">{{ s.tag }}</span>
        <h3>{{ s.title }}</h3>
        <p>{{ s.desc }}</p>
      </article>
    </section>

    <DemandMatcher />
  </div>
</template>

<style scoped>
.rec-wrap { display: flex; flex-direction: column; gap: 24px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 780px; line-height: 1.75; }
.feat-box h2 { margin: 12px 0 8px !important; padding: 0 !important; border: none !important; font-size: 26px !important; font-weight: 900 !important; }
.feat-box p { margin: 0 0 16px; font-size: 15px; line-height: 1.75; color: #3D3822; max-width: 780px; }
.feat-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.scen-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.scen-grid h3 { margin: 12px 0 8px !important; font-size: 18px !important; font-weight: 800 !important; }
.scen-grid p { margin: 0; font-size: 14px; color: #4A4944; line-height: 1.7; }
@media (max-width: 900px) { .scen-grid { grid-template-columns: 1fr; } }
</style>
