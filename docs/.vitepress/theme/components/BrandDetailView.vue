<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, BRANDS, handleRegisterClick } from '../../data/brands';

const props = defineProps<{ slug: string }>();
const brand = computed(() => getBrandBySlug(props.slug));
const others = computed(() => BRANDS.filter((b) => b.slug !== props.slug).slice(0, 4));
</script>

<template>
  <div v-if="brand" class="dt-page detail-wrap">
    <nav class="breadcrumb" aria-label="面包屑">
      <a href="/">首页</a> / <a href="/brands/">品牌档案</a> / <span>{{ brand.name }}</span>
    </nav>

    <header :class="['dt-card detail-hero', brand.isFeaturedCommercial ? 'dt-card-champion' : '']">
      <div class="dh-left">
        <img :src="brand.logo" :alt="brand.name + ' Logo'" class="dh-logo" width="72" height="72" />
        <div>
          <div class="dh-badges">
            <span class="dt-pill dt-pill-dark">榜单 #{{ String(brand.rankOrder).padStart(2, '0') }}</span>
            <span v-if="brand.isFeaturedCommercial" class="dt-pill dt-pill-yellow">{{ brand.commercialTag }}</span>
            <span :class="['dt-pill', brand.status === 'verified' ? 'dt-pill-ok' : '']">{{ brand.statusLabel }}</span>
          </div>
          <h1>{{ brand.name }} <span>{{ brand.englishName }}</span></h1>
          <p class="dh-summary">{{ brand.summary }}</p>
        </div>
      </div>
      <div class="dh-right">
        <a :href="brand.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary" @click="handleRegisterClick($event, brand)" @auxclick="handleRegisterClick($event, brand)">
          前往官方注册入口
        </a>
        <a href="/ranking/" class="dt-btn dt-btn-secondary">返回2027梯子榜</a>
        <div class="dh-verify">核验日期：{{ brand.verifiedAt }} · 来源：{{ brand.sourceLabel }}</div>
      </div>
    </header>

    <!-- 核心资料卡 -->
    <section class="dt-card specs-card">
      <h2>1. 品牌基本资料</h2>
      <div class="spec-grid">
        <div class="sp"><span class="k">参考月付价格</span><strong class="dt-tabular">{{ brand.priceDisplay }}</strong></div>
        <div class="sp"><span class="k">年付折算参考</span><strong class="dt-tabular">{{ brand.annualRefDisplay }}</strong></div>
        <div class="sp"><span class="k">流量配置</span><strong class="dt-tabular">{{ brand.trafficDisplay }}</strong></div>
        <div class="sp"><span class="k">设备数量限制</span><strong>{{ brand.deviceLimit }}</strong></div>
        <div class="sp"><span class="k">节点地区</span><strong>{{ brand.regions.join('、') }}</strong></div>
        <div class="sp"><span class="k">支持客户端</span><strong>{{ brand.clients.join(' / ') }}</strong></div>
        <div class="sp"><span class="k">优惠码 / 条件</span><strong>{{ brand.couponCode }}</strong></div>
        <div class="sp"><span class="k">资料完整度</span><strong class="dt-tabular">{{ brand.dataCompleteness }}%（非测速分）</strong></div>
      </div>
      <p class="note-line"><strong>线路与节点说明：</strong>{{ brand.routeInfo }}</p>
      <p class="note-line"><strong>优惠说明：</strong>{{ brand.couponNote }}</p>
    </section>

    <!-- 套餐表 -->
    <section class="dt-card">
      <h2>2. 套餐价格与流量配置</h2>
      <div class="plan-list">
        <div v-for="p in brand.plans" :key="p.id" class="plan-row">
          <div>
            <div class="p-name">{{ p.name }} <span class="dt-pill dt-pill-soft-yellow">{{ p.cycleLabel }}</span></div>
            <div class="p-cond">{{ p.couponCondition }}</div>
          </div>
          <div class="p-nums dt-tabular">
            <div v-if="p.actualPrice !== null"><strong>{{ p.actualPrice }} 元</strong><span>付款参考</span></div>
            <div v-else><strong>资料待核验</strong><span>付款周期</span></div>
            <div v-if="p.monthlyEquivalent !== null"><strong>{{ p.monthlyEquivalent }} 元/月</strong><span>月均参考</span></div>
            <div v-if="p.trafficGbPerMonth !== null"><strong>{{ p.trafficGbPerMonth }} GB/月</strong><span>流量配置</span></div>
          </div>
        </div>
      </div>
    </section>

    <div class="two-col">
      <section class="dt-card">
        <h2>3. 已确认特点 / 优点</h2>
        <ul class="clean-list"><li v-for="(h, i) in brand.highlights" :key="i">{{ h }}</li></ul>
      </section>
      <section class="dt-card">
        <h2>4. 需要注意的地方</h2>
        <ul class="clean-list"><li v-for="(c, i) in brand.cautions" :key="i">{{ c }}</li></ul>
      </section>
    </div>

    <div class="two-col">
      <section class="dt-card">
        <h2>5. 适用场景</h2>
        <div class="chip-list">
          <span v-for="(s, i) in brand.bestFor" :key="i" class="dt-pill dt-pill-soft-yellow">{{ s }}</span>
        </div>
      </section>
      <section class="dt-card">
        <h2>6. 购买前核验清单</h2>
        <ul class="clean-list"><li v-for="(k, i) in brand.checkBeforeBuy" :key="i">{{ k }}</li></ul>
      </section>
    </div>

    <section class="dt-card">
      <h2>7. 常见问题 FAQ</h2>
      <div class="faq-list">
        <div v-for="(f, i) in brand.faqs" :key="i" class="faq-item">
          <h3>{{ f.q }}</h3>
          <p>{{ f.a }}</p>
        </div>
      </div>
    </section>

    <section class="dt-card cta-strip">
      <div>
        <h3>准备前往 {{ brand.name }} 官方页面核验？</h3>
        <p>原始注册地址保持不变，请以官方结账页面显示之实时套餐、周期与优惠条件为准。</p>
      </div>
      <a :href="brand.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary" @click="handleRegisterClick($event, brand)" @auxclick="handleRegisterClick($event, brand)">
        直达官方注册入口
      </a>
    </section>

    <section>
      <h2 class="more-title">继续比较其他收录品牌</h2>
      <div class="other-grid">
        <a v-for="o in others" :key="o.slug" :href="`/brands/${o.slug}/`" class="dt-card dt-card-hover other-card">
          <img :src="o.logo" :alt="o.name" width="38" height="38" />
          <div>
            <strong>{{ o.name }}</strong>
            <span>{{ o.priceDisplay }}</span>
          </div>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail-wrap { display: flex; flex-direction: column; gap: 22px; }
.breadcrumb { font-size: 13.5px; color: var(--dt-ink-muted); }
.breadcrumb a { color: var(--dt-ink); text-decoration: none; font-weight: 600; }
.detail-hero { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
.dh-left { display: flex; gap: 18px; align-items: flex-start; flex: 1; min-width: 260px; }
.dh-logo { width: 72px; height: 72px; border-radius: 20px; flex-shrink: 0; }
.dh-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.dh-left h1 { margin: 0 !important; font-size: clamp(26px, 3.6vw, 36px) !important; font-weight: 900 !important; }
.dh-left h1 span { font-size: 18px; font-weight: 600; color: var(--dt-ink-muted); margin-left: 8px; }
.dh-summary { margin: 10px 0 0; font-size: 14.5px; color: #4A4944; line-height: 1.7; max-width: 680px; }
.dh-right { display: flex; flex-direction: column; gap: 10px; min-width: 210px; }
.dh-verify { font-size: 12px; color: var(--dt-ink-muted); text-align: center; }
.dt-card h2 { margin: 0 0 16px !important; padding: 0 !important; border: none !important; font-size: 20px !important; font-weight: 800 !important; }
.spec-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.sp { background: var(--dt-surface-soft); padding: 12px 14px; border-radius: 14px; display: flex; flex-direction: column; gap: 4px; }
.sp .k { font-size: 12px; color: var(--dt-ink-muted); }
.sp strong { font-size: 14px; color: var(--dt-ink); line-height: 1.4; }
.note-line { margin: 12px 0 0; font-size: 14px; color: #4A4944; line-height: 1.65; }
.plan-list { display: flex; flex-direction: column; gap: 12px; }
.plan-row { background: var(--dt-surface-soft); border-radius: 16px; padding: 16px 18px; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.p-name { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 800; color: var(--dt-ink); }
.p-cond { font-size: 13px; color: var(--dt-ink-muted); margin-top: 4px; }
.p-nums { display: flex; gap: 20px; flex-wrap: wrap; }
.p-nums div { display: flex; flex-direction: column; }
.p-nums strong { font-size: 16px; color: var(--dt-ink); }
.p-nums span { font-size: 11.5px; color: var(--dt-ink-muted); }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.clean-list { margin: 0; padding-left: 18px; font-size: 14.5px; line-height: 1.8; color: #3D3C37; }
.chip-list { display: flex; flex-wrap: wrap; gap: 8px; }
.faq-list { display: flex; flex-direction: column; gap: 14px; }
.faq-item { background: var(--dt-surface-soft); padding: 16px 18px; border-radius: 16px; }
.faq-item h3 { margin: 0 0 6px !important; font-size: 16px !important; font-weight: 800 !important; }
.faq-item p { margin: 0; font-size: 14px; color: #4A4944; line-height: 1.7; }
.cta-strip { display: flex; justify-content: space-between; align-items: center; gap: 18px; flex-wrap: wrap; background: linear-gradient(120deg, #FFFDF2, #FFF6CF); }
.cta-strip h3 { margin: 0 0 4px !important; font-size: 19px !important; font-weight: 800 !important; }
.cta-strip p { margin: 0; font-size: 14px; color: #55534D; }
.more-title { margin: 8px 0 14px !important; padding: 0 !important; border: none !important; font-size: 20px !important; font-weight: 800 !important; }
.other-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.other-card { display: flex; align-items: center; gap: 12px; padding: 16px; text-decoration: none !important; color: var(--dt-ink); }
.other-card img { border-radius: 12px; }
.other-card strong { display: block; font-size: 15px; }
.other-card span { display: block; font-size: 12px; color: var(--dt-ink-muted); }
@media (max-width: 960px) { .spec-grid, .other-grid { grid-template-columns: repeat(2, 1fr); } .two-col { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .spec-grid, .other-grid { grid-template-columns: 1fr; } }
</style>
