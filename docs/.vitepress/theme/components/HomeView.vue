<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, RANKING_TABS, VERIFICATION_DATE, VERIFIED_PLANS_COUNT, handleRegisterClick } from '../../data/brands';
import { CLIENTS } from '../../data/clients';
import { AI_TOOLS } from '../../data/aiTools';
import DemandMatcher from './DemandMatcher.vue';
import CostComparator from './CostComparator.vue';

const top5 = BRANDS.slice(0, 5);
const champion = BRANDS[0];

// 首页完整榜单 Tab 切换
const boardTab = ref<string>('comprehensive');
const boardBrands = computed(() => {
  if (boardTab.value === 'comprehensive') return BRANDS;
  return BRANDS.filter((b) => b.categories.includes(boardTab.value as any));
});

// 首页精选 12 款 AI 工具（真实 SVG Logo）
const featuredAiNames = [
  'ChatGPT', 'Claude', 'Gemini', 'DeepSeek',
  'Grok', 'Perplexity', 'Cursor', 'Claude Code',
  'GitHub Copilot', 'Midjourney', 'Sora', 'Suno'
];
const featuredAi = AI_TOOLS.filter((t) => featuredAiNames.includes(t.name));

// 首页 8 篇精选指南
const quickGuides = [
  { tag: '选购', title: '2027梯子推荐完整指南', desc: '梳理新手选购逻辑、月付与年付差异以及避坑要点。', href: '/knowledge/2027-tizi-recommend-guide' },
  { tag: '榜单', title: '2027梯子排行榜选购方法', desc: '教你分辨商业披露、真实核验字段与虚构测速榜。', href: '/knowledge/2027-tizi-ranking-method' },
  { tag: '价格', title: '梯子月付和年付有什么区别', desc: '用实际案例拆解月付体验价与年付折算参考价的差异。', href: '/knowledge/monthly-vs-annual' },
  { tag: '成本', title: '梯子倍率是什么意思', desc: '看懂 0.5x、1x、2x 节点倍率对可用流量的实际影响。', href: '/knowledge/what-is-traffic-multiplier' },
  { tag: '桌面', title: 'Clash Verge Rev 配置指南', desc: '从下载选包、订阅导入到开启规则分流的一站式步骤。', href: '/knowledge/clash-verge-rev-guide' },
  { tag: 'iOS', title: 'Shadowrocket 如何添加订阅', desc: '小火箭添加 Subscribe 订阅链接、更新节点与分流设置。', href: '/knowledge/shadowrocket-subscribe' },
  { tag: '排障', title: '梯子连接失败怎么办', desc: '从时间同步、订阅更新、代理开关到网络切换五步排查。', href: '/knowledge/tizi-connection-failed' },
  { tag: 'AI', title: '海外 AI 工具节点选择要点', desc: 'ChatGPT、Claude 与 Gemini 的常见地区与固定出口建议。', href: '/knowledge/ai-tools-network-tips' }
];

// 首页核心 FAQ
const homeFaqs = [
  {
    q: '边缘节点的 5.9元/月 和 15元/月 有什么区别？',
    a: '5.9元/月是「45GB/月 年付方案」使用指定优惠券后的折算参考价，并非单月付款价；如果想先低门槛试水一个月，请选择「限时体验月付 15元/月」。最终金额以官方结账页为准。'
  },
  {
    q: '懂梯帝的 2027 排行榜如何避免「假测速」？',
    a: '我们明确区分「商业合作披露」与「资料完整度」，只展示公开可核验的线路、节点、价格与优惠码，不编造匿名测速分数、虚假延迟或星级好评。'
  },
  {
    q: '新手应该先下载哪个客户端？',
    a: 'Windows / macOS 首选 Clash Verge Rev 或 v2rayN；iOS（iPhone/iPad）必备 Shadowrocket（小火箭）；Android 推荐 Clash Meta for Android 或 v2rayNG。'
  },
  {
    q: '购买前最容易忽略哪 3 个细节？',
    a: '① 价格是实际月付还是年付用券折算；② 优惠码（如 xk808、JLY888）是否已填入生效；③ 是否支持自己多端同时在线及流量倍率规则。'
  }
];
</script>

<template>
  <div class="dt-page home-wrap">
    <!-- 1. 首屏：排行榜就是主角 -->
    <section class="hero">
      <div class="hero-left">
        <span class="dt-eyebrow">懂梯子，先看榜 · TIZI RANK 2027</span>
        <h1 class="hero-h1">2027梯子推荐排行榜｜好用梯子品牌与套餐选购指南</h1>
        <p class="hero-sub">懂梯帝｜2027年度梯子品牌排名与选购指南</p>
        <p class="hero-desc">
          汇总 12 家梯子品牌的真实 Logo、线路架构、套餐价格、优惠码与客户端支持，帮你在首页一站式完成比较与筛选。
        </p>
        <div class="hero-ctas">
          <a href="#full-ranking" class="dt-btn dt-btn-primary">直达完整 12 家榜单 ↓</a>
          <a href="/brands/" class="dt-btn dt-btn-secondary">查看全部品牌</a>
          <a href="/clients/" class="dt-btn dt-btn-ghost">下载客户端</a>
        </div>
        <div class="hero-disclosure">
          商业合作披露：边缘节点（EdgeNova）为本站唯一重点商业主推品牌，所有价格与优惠条件以官方结账页为准。
        </div>
      </div>

      <div class="hero-right">
        <div class="preview-board dt-card">
          <div class="preview-head">
            <div>
              <div class="preview-title">TOP 5 排行榜预览</div>
              <div class="preview-note">核验日期：{{ VERIFICATION_DATE }}</div>
            </div>
            <a href="#full-ranking" class="preview-more">全部 12 家 →</a>
          </div>

          <div class="preview-list">
            <a
              v-for="item in top5"
              :key="item.slug"
              :href="`/brands/${item.slug}/`"
              :class="['preview-row', item.rankOrder === 1 ? 'row-champ' : '']"
            >
              <span class="dt-rank-num row-rank">{{ String(item.rankOrder).padStart(2, '0') }}</span>
              <img :src="item.logo" :alt="item.name + ' Logo'" class="row-logo" width="38" height="38" />
              <div class="row-info">
                <div class="row-name">
                  {{ item.name }}
                  <span v-if="item.isFeaturedCommercial" class="dt-pill dt-pill-yellow">商业主推</span>
                  <span v-else class="dt-pill">{{ item.statusLabel }}</span>
                </div>
                <div class="row-price dt-tabular">{{ item.priceDisplay }}</div>
              </div>
              <div class="row-arrow">↗</div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 核心数据条 -->
    <section class="stats-bar">
      <div class="stat-item dt-card">
        <div class="stat-num dt-tabular">{{ BRANDS.length }}</div>
        <div class="stat-label">已收录品牌数量</div>
      </div>
      <div class="stat-item dt-card">
        <div class="stat-num dt-tabular">{{ VERIFIED_PLANS_COUNT }}</div>
        <div class="stat-label">已核验公开套餐</div>
      </div>
      <div class="stat-item dt-card">
        <div class="stat-num dt-tabular">{{ CLIENTS.length }} / {{ AI_TOOLS.length }}</div>
        <div class="stat-label">客户端 / AI 工具库</div>
      </div>
      <div class="stat-item dt-card">
        <div class="stat-num dt-tabular">{{ VERIFICATION_DATE }}</div>
        <div class="stat-label">最近资料核验日期</div>
      </div>
    </section>

    <!-- 3. 梯子冠军榜焦点卡片 -->
    <section class="champ-section dt-card dt-card-champion">
      <div class="champ-left">
        <div class="champ-badges">
          <span class="dt-pill dt-pill-dark">梯子冠军榜 · 重点展示</span>
          <span class="dt-pill dt-pill-yellow">{{ champion.commercialTag }}</span>
          <span class="dt-pill dt-pill-ok">资料完整度 {{ champion.dataCompleteness }}%</span>
        </div>
        <div class="champ-brand">
          <img :src="champion.logo" :alt="champion.name" class="champ-logo" width="60" height="60" />
          <div>
            <h2 class="champ-name">{{ champion.name }} <span>{{ champion.englishName }}</span></h2>
            <p class="champ-tagline">{{ champion.summary }}</p>
          </div>
        </div>
      </div>

      <div class="champ-right">
        <div class="champ-price-grid">
          <div class="price-chip">
            <span class="pc-label">最低折算 · 年付用券</span>
            <strong class="pc-val dt-tabular">5.9元/月</strong>
            <span class="pc-sub">45GB/月 · 需用指定优惠券</span>
          </div>
          <div class="price-chip">
            <span class="pc-label">限时体验月付</span>
            <strong class="pc-val dt-tabular">15元/月</strong>
            <span class="pc-sub">实际月付 · 随时试水</span>
          </div>
        </div>
        <div class="champ-actions">
          <a :href="champion.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary" @click="handleRegisterClick($event, champion)" @auxclick="handleRegisterClick($event, champion)">
            前往官方注册入口
          </a>
          <a :href="`/brands/${champion.slug}/`" class="dt-btn dt-btn-secondary">
            查看完整档案
          </a>
        </div>
      </div>
    </section>

    <!-- 4. 首页完整 12 家排行榜（新增） -->
    <section id="full-ranking" class="home-board-sec">
      <div class="dt-section-head">
        <div>
          <span class="dt-eyebrow">2027 完整榜单 · 一屏横比</span>
          <h2 class="dt-section-title" style="margin-top: 10px !important;">12 家收录梯子品牌完整排行榜</h2>
          <p class="dt-section-sub">覆盖线路架构、起步价、优惠码、流量配置与直达注册入口，点击任意品牌可查阅独立档案。</p>
        </div>
        <a href="/ranking/" class="dt-btn dt-btn-secondary dt-btn-sm">进入高级筛选榜单 →</a>
      </div>

      <div class="board-tabs" role="tablist" aria-label="首页榜单分类">
        <button
          v-for="tab in RANKING_TABS"
          :key="tab.id"
          type="button"
          :class="['tab-btn', { active: boardTab === tab.id }]"
          @click="boardTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="home-board-list">
        <article
          v-for="b in boardBrands"
          :key="b.slug"
          :class="['hb-row dt-card', b.rankOrder === 1 ? 'dt-card-champion' : b.rankOrder <= 3 ? 'dt-card-podium-2' : '']"
        >
          <div class="hb-brand">
            <span class="dt-rank-num hb-rank">{{ String(b.rankOrder).padStart(2, '0') }}</span>
            <img :src="b.logo" :alt="b.name" class="hb-logo" width="46" height="46" />
            <div class="hb-id">
              <div class="hb-name">
                {{ b.name }}
                <span v-if="b.isFeaturedCommercial" class="dt-pill dt-pill-yellow">商业主推</span>
              </div>
              <div class="hb-en">{{ b.englishName }}</div>
            </div>
          </div>

          <div class="hb-info">
            <div class="hb-route">{{ b.routeInfo }}</div>
            <div class="hb-meta">
              <span class="hb-chip dt-tabular">💰 {{ b.priceDisplay }}</span>
              <span class="hb-chip dt-tabular">📦 {{ b.trafficDisplay }}</span>
              <span class="hb-chip">🎟️ {{ b.couponCode }}</span>
            </div>
          </div>

          <div class="hb-actions">
            <a :href="b.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="dt-btn dt-btn-primary dt-btn-sm" @click="handleRegisterClick($event, b)" @auxclick="handleRegisterClick($event, b)">
              官方入口
            </a>
            <a :href="`/brands/${b.slug}/`" class="dt-btn dt-btn-ghost dt-btn-sm">
              档案
            </a>
          </div>
        </article>
      </div>
    </section>

    <!-- 5. 梯子需求匹配器 -->
    <DemandMatcher />

    <!-- 6. 套餐成本对比器 -->
    <CostComparator />

    <!-- 7. 全平台客户端矩阵（新增） -->
    <section class="clients-sec">
      <div class="dt-section-head">
        <div>
          <span class="dt-eyebrow">10 款主流客户端 · 真实图标</span>
          <h2 class="dt-section-title" style="margin-top: 10px !important;">按设备下载梯子客户端</h2>
          <p class="dt-section-sub">覆盖 Windows、macOS、iOS、Android 与 Linux，附官方 Release 下载入口与配置教程。</p>
        </div>
        <a href="/clients/" class="dt-btn dt-btn-secondary dt-btn-sm">查看选包提示与 FAQ →</a>
      </div>

      <div class="home-clients-grid">
        <a
          v-for="c in CLIENTS"
          :key="c.id"
          :href="c.officialUrl"
          target="_blank"
          rel="noopener nofollow"
          class="dt-card dt-card-hover hc-card"
        >
          <div class="hc-top">
            <img :src="c.logo" :alt="c.name" class="hc-logo" width="42" height="42" />
            <div class="hc-id">
              <h3>{{ c.name }}</h3>
              <span>{{ c.subtitle }}</span>
            </div>
          </div>
          <div class="hc-platforms">
            <span v-for="pl in c.platforms" :key="pl" class="dt-pill dt-pill-soft-yellow">{{ pl }}</span>
          </div>
          <div class="hc-foot">
            <span>内核：{{ c.kernel }}</span>
            <span class="hc-dl">下载 ↗</span>
          </div>
        </a>
      </div>
    </section>

    <!-- 8. 热门 AI 工具网络指南矩阵（新增） -->
    <section class="ai-sec">
      <div class="dt-section-head">
        <div>
          <span class="dt-eyebrow">36 款 AI 工具 · 精选 12 席</span>
          <h2 class="dt-section-title" style="margin-top: 10px !important;">热门 AI 工具与节点分流要点</h2>
          <p class="dt-section-sub">快速确认 ChatGPT、Claude、Gemini、Cursor、Claude Code 等常用工具的推荐地区与网络设置。</p>
        </div>
        <a href="/ai-tools/" class="dt-btn dt-btn-secondary dt-btn-sm">浏览全部 36 款 AI 工具 →</a>
      </div>

      <div class="home-ai-grid">
        <a
          v-for="tool in featuredAi"
          :key="tool.name"
          :href="tool.officialUrl || '/ai-tools/'"
          :target="tool.officialUrl ? '_blank' : undefined"
          :rel="tool.officialUrl ? 'noopener nofollow' : undefined"
          class="dt-card dt-card-hover ha-card"
        >
          <img :src="tool.logo" :alt="tool.name" class="ha-logo" width="40" height="40" />
          <div class="ha-body">
            <h3>{{ tool.name }}</h3>
            <p>{{ tool.networkTip }}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- 9. 知识中心精选（升级 8 篇） -->
    <section class="guides-section">
      <div class="dt-section-head">
        <div>
          <span class="dt-eyebrow">知识中心精选 · 共 55 篇原创</span>
          <h2 class="dt-section-title" style="margin-top: 10px !important;">先看懂规则，再决定是否订阅</h2>
          <p class="dt-section-sub">含 5 篇懂梯帝旗舰深度长文，覆盖 2027 梯子推荐、账单拆解、场景选购与客户端实战。</p>
        </div>
        <a href="/knowledge/" class="dt-btn dt-btn-secondary dt-btn-sm">浏览全部 55 篇指南 →</a>
      </div>

      <div class="guides-grid">
        <a v-for="g in quickGuides" :key="g.href" :href="g.href" class="dt-card dt-card-hover guide-card">
          <span class="dt-pill dt-pill-soft-yellow" style="align-self: flex-start;">{{ g.tag }}</span>
          <h3 class="guide-title">{{ g.title }}</h3>
          <p class="guide-desc">{{ g.desc }}</p>
          <span class="guide-link">阅读全文 →</span>
        </a>
      </div>
    </section>

    <!-- 10. 首页高频 FAQ 速览（新增） -->
    <section class="faq-sec">
      <div class="dt-section-head">
        <div>
          <span class="dt-eyebrow">常见问题速览 · 共 150 问</span>
          <h2 class="dt-section-title" style="margin-top: 10px !important;">下单前最常问的 4 个问题</h2>
        </div>
        <a href="/faq/" class="dt-btn dt-btn-secondary dt-btn-sm">查看全部 150 个 FAQ →</a>
      </div>

      <div class="home-faq-grid">
        <article v-for="(f, i) in homeFaqs" :key="i" class="dt-card hf-card">
          <span class="dt-pill dt-pill-soft-yellow dt-tabular">Q0{{ i + 1 }}</span>
          <h3>{{ f.q }}</h3>
          <p>{{ f.a }}</p>
        </article>
      </div>
    </section>

    <!-- 11. 专题导航与透明披露（E-E-A-T + 爬虫内链枢纽） -->
    <section class="eeat-sec">
      <div class="dt-section-head">
        <div>
          <span class="dt-eyebrow">专题枢纽与透明披露</span>
          <h2 class="dt-section-title" style="margin-top: 10px !important;">年度专题、测评方法与更新记录</h2>
        </div>
      </div>
      <div class="eeat-grid">
        <a href="/tizi-tuijian/" class="dt-card dt-card-hover eeat-card">
          <strong>2027梯子推荐专题</strong>
          <span>按 4 类真实需求汇总推荐结论 →</span>
        </a>
        <a href="/2026-review/" class="dt-card dt-card-hover eeat-card">
          <strong>2026年度总结</strong>
          <span>全年套餐形态与客户端演进回顾 →</span>
        </a>
        <a href="/2027-guide/" class="dt-card dt-card-hover eeat-card">
          <strong>2027选购前瞻</strong>
          <span>预算策略与 5 条风险识别红线 →</span>
        </a>
        <a href="/methodology/" class="dt-card dt-card-hover eeat-card">
          <strong>测评方法与排名原则</strong>
          <span>四类数据来源与商业合作披露 →</span>
        </a>
        <a href="/updates/" class="dt-card dt-card-hover eeat-card">
          <strong>站点更新记录</strong>
          <span>查看 V1.0 → V2.0 升级日志 →</span>
        </a>
        <a href="/privacy/" class="dt-card dt-card-hover eeat-card">
          <strong>隐私政策与免责声明</strong>
          <span>纯静态无追踪说明与推广披露 →</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-wrap {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

/* Hero */
.hero {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 36px;
  align-items: center;
  padding-top: 14px;
}
.hero-left { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
.hero-h1 { margin: 0 !important; font-size: clamp(36px, 5vw, 56px) !important; font-weight: 900 !important; letter-spacing: -0.035em; line-height: 1.1; color: var(--dt-ink); }
.hero-sub { margin: 0; font-size: clamp(18px, 2vw, 22px); font-weight: 700; color: #4A4944; }
.hero-desc { margin: 0; font-size: 16px; line-height: 1.75; color: var(--dt-ink-muted); max-width: 520px; }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 4px; }
.hero-disclosure { font-size: 12.5px; color: var(--dt-ink-muted); line-height: 1.6; max-width: 520px; }

.preview-board { padding: 24px; }
.preview-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.preview-title { font-size: 18px; font-weight: 800; color: var(--dt-ink); }
.preview-note { font-size: 12.5px; color: var(--dt-ink-muted); margin-top: 2px; }
.preview-more { font-size: 13.5px; font-weight: 700; color: #8A6F00; text-decoration: none; }
.preview-list { display: flex; flex-direction: column; gap: 10px; }
.preview-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 18px; background: var(--dt-surface-soft); text-decoration: none !important; color: var(--dt-ink); transition: transform 0.2s ease; }
.preview-row:hover { transform: translateX(4px); }
.row-champ { background: linear-gradient(120deg, #FFF6CF 0%, #FFEFA6 100%); box-shadow: 0 10px 24px rgba(232, 196, 61, 0.25); }
.row-rank { font-size: 24px; width: 34px; text-align: center; flex-shrink: 0; }
.row-logo { width: 38px; height: 38px; border-radius: 12px; object-fit: cover; flex-shrink: 0; }
.row-info { flex: 1; min-width: 0; }
.row-name { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 15px; font-weight: 800; }
.row-price { font-size: 12.5px; color: #55534D; margin-top: 2px; }
.row-arrow { font-size: 16px; font-weight: 700; color: var(--dt-ink-muted); }

/* Stats */
.stats-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.stat-item { text-align: center; padding: 20px 16px; }
.stat-num { font-size: clamp(22px, 2.6vw, 30px); font-weight: 900; color: var(--dt-ink); line-height: 1.2; }
.stat-label { font-size: 13px; color: var(--dt-ink-muted); margin-top: 6px; }

/* Champion */
.champ-section { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 28px; align-items: center; }
.champ-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.champ-brand { display: flex; align-items: flex-start; gap: 16px; }
.champ-logo { width: 60px; height: 60px; border-radius: 18px; object-fit: cover; flex-shrink: 0; }
.champ-name { margin: 0 !important; font-size: 26px !important; font-weight: 900 !important; border: none !important; padding: 0 !important; }
.champ-name span { font-size: 16px; font-weight: 600; color: var(--dt-ink-muted); margin-left: 6px; }
.champ-tagline { margin: 8px 0 0; font-size: 14.5px; color: #4A4944; line-height: 1.65; }
.champ-price-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
.price-chip { background: rgba(255, 255, 255, 0.9); border-radius: 18px; padding: 14px 16px; display: flex; flex-direction: column; gap: 3px; }
.pc-label { font-size: 12px; color: var(--dt-ink-muted); font-weight: 600; }
.pc-val { font-size: 22px; font-weight: 900; color: var(--dt-ink); }
.pc-sub { font-size: 11.5px; color: #6B5500; }
.champ-actions { display: flex; flex-wrap: wrap; gap: 10px; }

/* Home Full 12 Board */
.board-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 14px; scrollbar-width: none; }
.board-tabs::-webkit-scrollbar { display: none; }
.tab-btn { border: none; background: var(--dt-surface); color: var(--dt-ink); font-size: 13.5px; font-weight: 700; padding: 9px 16px; border-radius: 999px; cursor: pointer; white-space: nowrap; box-shadow: var(--dt-shadow-soft); transition: background-color 0.2s ease; }
.tab-btn:hover { background: var(--dt-yellow-soft); }
.tab-btn.active { background: var(--dt-yellow); }

.home-board-list { display: flex; flex-direction: column; gap: 12px; }
.hb-row { display: grid; grid-template-columns: 230px 1fr 150px; gap: 18px; align-items: center; padding: 16px 22px; border-radius: 22px; }
.hb-brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
.hb-rank { font-size: 26px; width: 34px; text-align: center; flex-shrink: 0; }
.hb-logo { width: 46px; height: 46px; border-radius: 14px; object-fit: cover; flex-shrink: 0; }
.hb-id { min-width: 0; }
.hb-name { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 16px; font-weight: 900; color: var(--dt-ink); }
.hb-en { font-size: 12px; color: var(--dt-ink-muted); }
.hb-info { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.hb-route { font-size: 13.5px; font-weight: 600; color: #3D3C37; }
.hb-meta { display: flex; flex-wrap: wrap; gap: 8px; }
.hb-chip { background: rgba(244, 243, 239, 0.85); padding: 4px 10px; border-radius: 999px; font-size: 12.5px; color: #4A4944; font-weight: 600; }
.hb-actions { display: flex; gap: 8px; justify-content: flex-end; }

/* Home Clients Grid */
.home-clients-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; }
.hc-card { padding: 16px; display: flex; flex-direction: column; gap: 10px; text-decoration: none !important; color: var(--dt-ink); border-radius: 22px; }
.hc-top { display: flex; align-items: center; gap: 10px; }
.hc-logo { width: 40px; height: 40px; border-radius: 12px; object-fit: cover; background: var(--dt-surface-soft); flex-shrink: 0; }
.hc-id { min-width: 0; }
.hc-id h3 { margin: 0 !important; font-size: 14.5px !important; font-weight: 800 !important; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hc-id span { font-size: 11.5px; color: var(--dt-ink-muted); }
.hc-platforms { display: flex; flex-wrap: wrap; gap: 4px; flex: 1; }
.hc-platforms .dt-pill { padding: 3px 8px; font-size: 11px; }
.hc-foot { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: var(--dt-ink-muted); }
.hc-dl { color: #8A6F00; font-weight: 700; }

/* Home AI Grid */
.home-ai-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.ha-card { display: flex; align-items: flex-start; gap: 12px; padding: 16px; text-decoration: none !important; color: var(--dt-ink); border-radius: 20px; }
.ha-logo { width: 40px; height: 40px; border-radius: 12px; background: var(--dt-surface-soft); padding: 6px; object-fit: contain; flex-shrink: 0; }
.ha-body { min-width: 0; }
.ha-body h3 { margin: 0 0 4px !important; font-size: 15px !important; font-weight: 800 !important; line-height: 1.25; }
.ha-body p { margin: 0; font-size: 12px; color: var(--dt-ink-muted); line-height: 1.5; }

/* Guides */
.guides-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.guide-card { display: flex; flex-direction: column; gap: 10px; text-decoration: none !important; color: var(--dt-ink); padding: 20px; }
.guide-title { margin: 0 !important; font-size: 16px !important; font-weight: 800 !important; line-height: 1.4; }
.guide-desc { margin: 0; font-size: 13px; color: var(--dt-ink-muted); line-height: 1.6; flex: 1; }
.guide-link { font-size: 13px; font-weight: 700; color: #8A6F00; }

/* FAQ */
.home-faq-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.hf-card { padding: 22px; }
.hf-card h3 { margin: 10px 0 6px !important; font-size: 17px !important; font-weight: 800 !important; line-height: 1.4; }
.hf-card p { margin: 0; font-size: 14px; color: #4A4944; line-height: 1.7; }

/* E-E-A-T hub */
.eeat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.eeat-card { display: flex; flex-direction: column; gap: 6px; padding: 18px 20px; text-decoration: none !important; color: var(--dt-ink); border-radius: 20px; }
.eeat-card strong { font-size: 16px; font-weight: 800; }
.eeat-card span { font-size: 13px; color: #8A6F00; font-weight: 600; }

@media (max-width: 1120px) {
  .home-clients-grid { grid-template-columns: repeat(3, 1fr); }
  .home-ai-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 1024px) {
  .hero, .champ-section { grid-template-columns: 1fr; }
  .hb-row { grid-template-columns: 1fr; gap: 12px; }
  .hb-actions { justify-content: flex-start; }
  .guides-grid, .eeat-grid { grid-template-columns: repeat(2, 1fr); }
  .home-ai-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .stats-bar, .home-clients-grid { grid-template-columns: repeat(2, 1fr); }
  .guides-grid, .home-ai-grid, .home-faq-grid, .champ-price-grid, .eeat-grid { grid-template-columns: 1fr; }
}
</style>
