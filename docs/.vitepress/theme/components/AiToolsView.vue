<script setup lang="ts">
import { ref, computed } from 'vue';
import { AI_TOOLS, AI_CATEGORIES } from '../../data/aiTools';

const activeCat = ref<string>('all');
const query = ref('');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return AI_TOOLS.filter((t) => {
    if (activeCat.value !== 'all' && t.category !== activeCat.value) return false;
    if (q) {
      const hay = `${t.name} ${t.categoryLabel} ${t.entry} ${t.networkTip}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});
</script>

<template>
  <div class="dt-page ai-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">本地化静态图标 · {{ AI_TOOLS.length }} 款 AI 工具</span>
      <h1>AI 工具库与网络访问指南</h1>
      <p>整理自用户授权之自有资料，覆盖对话大模型、AI 编程开发、图像视频与音频效率四大类别。各平台风控策略会动态调整，请结合固定地区节点与分流规则使用。</p>
      <div class="controls">
        <div class="cat-pills">
          <button v-for="c in AI_CATEGORIES" :key="c.id" type="button" :class="['chip', { active: activeCat === c.id }]" @click="activeCat = c.id">
            {{ c.label }}
          </button>
        </div>
        <input v-model="query" type="search" placeholder="搜索 AI 工具名称或平台…" class="ai-search" aria-label="搜索AI工具" />
      </div>
    </header>

    <div class="ai-grid">
      <article v-for="tool in filtered" :key="tool.name" class="dt-card dt-card-hover ai-card">
        <div class="ai-top">
          <img :src="tool.logo" :alt="tool.name + ' Logo'" class="ai-logo" width="44" height="44" />
          <div class="ai-meta">
            <h2>{{ tool.name }}</h2>
            <span class="dt-pill dt-pill-soft-yellow">{{ tool.categoryLabel }}</span>
          </div>
        </div>
        <div class="ai-entry"><strong>入口/平台：</strong>{{ tool.entry }}</div>
        <div class="ai-tip"><strong>网络要点：</strong>{{ tool.networkTip }}</div>
        <div class="ai-actions">
          <a v-if="tool.officialUrl" :href="tool.officialUrl" target="_blank" rel="noopener nofollow" class="dt-btn dt-btn-primary dt-btn-sm">官方入口</a>
          <a href="/knowledge/ai-tools-network-tips" class="dt-btn dt-btn-ghost dt-btn-sm">节点指南</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ai-wrap { display: flex; flex-direction: column; gap: 24px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(28px, 4vw, 40px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 15.5px; color: var(--dt-ink-muted); max-width: 780px; line-height: 1.75; }
.controls { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-top: 18px; }
.cat-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13px; font-weight: 700; padding: 9px 15px; border-radius: 999px; cursor: pointer; box-shadow: var(--dt-shadow-soft); }
.chip.active { background: var(--dt-yellow); }
.ai-search { border: none; background: var(--dt-surface); border-radius: 999px; padding: 10px 18px; font-size: 14px; min-width: 240px; box-shadow: var(--dt-shadow-soft); color: var(--dt-ink); }
.ai-search:focus { outline: 2px solid var(--dt-yellow); }
.ai-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.ai-card { display: flex; flex-direction: column; gap: 10px; padding: 20px; }
.ai-top { display: flex; align-items: center; gap: 12px; }
.ai-logo { width: 44px; height: 44px; border-radius: 12px; background: var(--dt-surface-soft); padding: 6px; object-fit: contain; flex-shrink: 0; }
.ai-meta h2 { margin: 0 0 4px !important; padding: 0 !important; border: none !important; font-size: 17px !important; font-weight: 800 !important; line-height: 1.2; }
.ai-entry, .ai-tip { font-size: 13px; color: #4A4944; line-height: 1.6; }
.ai-tip { flex: 1; }
.ai-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
@media (max-width: 1024px) { .ai-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .ai-grid { grid-template-columns: 1fr; } .ai-search { width: 100%; } }
</style>
