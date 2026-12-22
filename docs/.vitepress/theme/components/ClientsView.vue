<script setup lang="ts">
import { ref, computed } from 'vue';
import { CLIENTS, CLIENT_FAQS } from '../../data/clients';

const platform = ref<string>('全部');
const platforms = ['全部', 'Windows', 'macOS', 'iOS', 'Android', 'Linux'];

const list = computed(() => {
  if (platform.value === '全部') return CLIENTS;
  return CLIENTS.filter((c) => c.platforms.includes(platform.value));
});
</script>

<template>
  <div class="dt-page clients-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">本地化静态图标 · 10 款主流客户端</span>
      <h1>梯子客户端资料库</h1>
      <p>整理自用户授权之自有资料，涵盖 Windows、macOS、iOS、Android 与 Linux 常用代理客户端，保留真实软件 Logo、内核说明与官方下载入口。</p>
      <div class="filter-pills">
        <button v-for="p in platforms" :key="p" type="button" :class="['chip', { active: platform === p }]" @click="platform = p">{{ p }}</button>
      </div>
    </header>

    <div class="clients-grid">
      <article v-for="c in list" :key="c.id" class="dt-card dt-card-hover client-card">
        <div class="cc-top">
          <img :src="c.logo" :alt="c.name + ' Logo'" class="cc-logo" width="48" height="48" />
          <div>
            <h2>{{ c.name }}</h2>
            <div class="cc-sub">{{ c.subtitle }} · 内核：{{ c.kernel }}</div>
          </div>
        </div>
        <div class="cc-tags">
          <span v-for="pl in c.platforms" :key="pl" class="dt-pill dt-pill-soft-yellow">{{ pl }}</span>
        </div>
        <p class="cc-desc">{{ c.description }}</p>
        <div class="cc-note"><strong>下载选包提示：</strong>{{ c.downloadNote }}</div>
        <div class="cc-actions">
          <a :href="c.officialUrl" target="_blank" rel="noopener nofollow" class="dt-btn dt-btn-primary dt-btn-sm">官方下载入口</a>
          <a :href="c.tutorialPath" class="dt-btn dt-btn-ghost dt-btn-sm">配置教程</a>
        </div>
      </article>
    </div>

    <section class="dt-card">
      <h2 class="sec-h2">下载与配置高频疑问</h2>
      <div class="faq-grid">
        <div v-for="(f, i) in CLIENT_FAQS" :key="i" class="faq-item">
          <h3>{{ f.q }}</h3>
          <p>{{ f.a }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.clients-wrap { display: flex; flex-direction: column; gap: 24px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 760px; line-height: 1.75; }
.filter-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.chip { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13.5px; font-weight: 700; padding: 9px 16px; border-radius: 999px; cursor: pointer; box-shadow: var(--dt-shadow-soft); }
.chip.active { background: var(--dt-yellow); }
.clients-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
.client-card { display: flex; flex-direction: column; gap: 12px; }
.cc-top { display: flex; align-items: center; gap: 14px; }
.cc-logo { width: 48px; height: 48px; border-radius: 14px; object-fit: cover; flex-shrink: 0; background: var(--dt-surface-soft); }
.cc-top h2 { margin: 0 !important; padding: 0 !important; border: none !important; font-size: 18.5px !important; font-weight: 900 !important; }
.cc-sub { font-size: 12.5px; color: var(--dt-ink-muted); margin-top: 2px; }
.cc-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.cc-desc { margin: 0; font-size: 14px; color: #4A4944; line-height: 1.65; }
.cc-note { font-size: 12.5px; color: #5C594F; background: var(--dt-surface-soft); padding: 10px 12px; border-radius: 12px; line-height: 1.55; flex: 1; }
.cc-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.sec-h2 { margin: 0 0 16px !important; padding: 0 !important; border: none !important; font-size: 20px !important; font-weight: 800 !important; }
.faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.faq-item { background: var(--dt-surface-soft); border-radius: 16px; padding: 16px; }
.faq-item h3 { margin: 0 0 6px !important; font-size: 15.5px !important; font-weight: 800 !important; }
.faq-item p { margin: 0; font-size: 13.5px; color: #4A4944; line-height: 1.65; }
@media (max-width: 820px) { .clients-grid, .faq-grid { grid-template-columns: 1fr; } }
</style>
