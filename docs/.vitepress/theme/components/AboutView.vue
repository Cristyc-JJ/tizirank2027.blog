<template>
  <div class="dt-page about-wrap">
    <header class="page-head">
      <span class="dt-eyebrow">关于懂梯帝 · tizirank2027.blog</span>
      <h1>懂梯子，先看榜。</h1>
      <p>懂梯帝是一个以排行榜为核心的 2027 梯子推荐与品牌资料研究平台，致力于用清晰透明的数据结构帮助用户理性选购。</p>
    </header>

    <div class="about-grid">
      <section class="dt-card">
        <h2>我们的核心原则</h2>
        <ul>
          <li><strong>真实透明</strong>：绝不伪造测速图表、延迟跑分、虚假销量或编造用户评价。</li>
          <li><strong>商业披露</strong>：凡存在推广合作关系的品牌均显式标注；边缘节点（EdgeNova）为本站唯一重点商业主推品牌。</li>
          <li><strong>口径清晰</strong>：严格区分「实际月付价格」与「符合优惠券条件的年付折算参考价」。</li>
          <li><strong>持续核验</strong>：缺失一手官方报价的收录品牌统一标注「资料待核验」。</li>
        </ul>
      </section>

      <section class="dt-card">
        <h2>数据来源与声明</h2>
        <ul>
          <li>本站收录的 12 家品牌注册入口均保持原始参数不变。</li>
          <li>客户端资料库（10 款）与 AI 工具库（36 款）整理自用户授权之自有资料，静态资源已本地化部署。</li>
          <li>所有套餐价格、优惠条件及服务条款均可能动态调整，最终请以各品牌官方结账页面为准。</li>
          <li>本站不直接提供网络代理服务或代收费用。</li>
        </ul>
      </section>
    </div>

    <section class="dt-card dt-card-champion cta-box">
      <div>
        <h2>开始浏览 2027 梯子排行榜</h2>
        <p>使用梯子需求匹配器与套餐成本对比器，快速筛选适合你的选择。</p>
      </div>
      <div class="cta-row">
        <a href="/ranking/" class="dt-btn dt-btn-primary">进入2027梯子榜</a>
        <a href="/pricing/" class="dt-btn dt-btn-secondary">套餐价格对比</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-wrap { display: flex; flex-direction: column; gap: 22px; }
.page-head h1 { margin: 12px 0 10px !important; font-size: clamp(30px, 4.4vw, 44px) !important; font-weight: 900 !important; }
.page-head p { margin: 0; font-size: 16px; color: var(--dt-ink-muted); max-width: 700px; line-height: 1.75; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.about-grid h2 { margin: 0 0 12px !important; padding: 0 !important; border: none !important; font-size: 20px !important; font-weight: 800 !important; }
.about-grid ul { margin: 0; padding-left: 18px; font-size: 14.5px; line-height: 1.85; color: #3D3C37; }
.cta-box { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
.cta-box h2 { margin: 0 0 6px !important; padding: 0 !important; border: none !important; font-size: 22px !important; font-weight: 800 !important; }
.cta-box p { margin: 0; color: #55534D; font-size: 14.5px; }
.cta-row { display: flex; flex-wrap: wrap; gap: 10px; }
@media (max-width: 820px) { .about-grid { grid-template-columns: 1fr; } }
</style>
