export interface ArticleMeta {
  slug: string;
  title: string;
  category: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  categoryLabel: string;
  description: string;
  keyword: string;
  date: string;
}

export const ARTICLE_CATEGORIES = [
  { id: 'all', label: '全部文章' },
  { id: 'A', label: 'A. 梯子推荐与选择' },
  { id: 'B', label: 'B. 套餐与价格' },
  { id: 'C', label: 'C. 购买指南' },
  { id: 'D', label: 'D. 梯子客户端' },
  { id: 'E', label: 'E. 订阅配置' },
  { id: 'F', label: 'F. 连接排查' },
  { id: 'G', label: 'G. 账号与安全' },
  { id: 'H', label: 'H. 新手教程' }
] as const;

export const ARTICLES: ArticleMeta[] = [
  // 旗舰深度长文（2027梯子推荐 · 懂梯帝核心专题）
  { slug: '2027-tizi-recommend-deep-guide', title: '2027梯子推荐深度长文：懂梯帝12家收录品牌怎么选才不花冤枉钱', category: 'A', categoryLabel: '梯子推荐与选择', description: '懂梯帝2027梯子推荐旗舰长文，逐一拆解12家收录品牌的真实公开套餐、线路架构、优惠码、付款周期、设备限制与避坑点。', keyword: '2027梯子推荐', date: '2026-12-22' },
  { slug: '2027-tizi-ranking-editorial-review', title: '2027梯子排行榜编辑部手记：懂梯帝为什么拒绝编造测速分与假好评', category: 'A', categoryLabel: '梯子推荐与选择', description: '懂梯帝编辑部公开分享2027梯子排行榜的建榜逻辑、商业合作披露边界、8关核验流程与3分钟鉴伪方法。', keyword: '2027梯子排行榜', date: '2026-12-22' },
  { slug: 'tizi-tuijian-pricing-pitfalls-2027', title: '梯子推荐避坑实录：从5.9元年付折算到15元月付，懂梯帝拆解2027真实账单', category: 'B', categoryLabel: '套餐与价格', description: '懂梯帝手把手拆解梯子行业常见标价套路、优惠码条件、倍率暗耗、不限时流量包与退款边界，算清真实账单。', keyword: '梯子推荐避坑', date: '2026-12-22' },
  { slug: 'tizi-tuijian-by-scenario-2027', title: '按场景选梯子：办公、AI开发、多端家庭与出差备用的2027懂梯帝选购手册', category: 'A', categoryLabel: '梯子推荐与选择', description: '懂梯帝按日常办公、AI开发、多端家庭、主机游戏、出差备用、科研留学与内容创作等细分场景给出2027选购手册。', keyword: '按场景选梯子', date: '2026-12-22' },
  { slug: 'tizi-tuijian-client-and-ai-setup-2027', title: '2027梯子推荐配套实战：Windows、Mac、iOS、Android客户端与AI工具连线全记录', category: 'D', categoryLabel: '梯子客户端', description: '懂梯帝整理10款主流客户端选包攻略、四大系统完整配置步骤、36款AI工具节点避坑与5步排障清单。', keyword: '梯子客户端配置', date: '2026-12-22' },
  // A. 梯子推荐与选择
  { slug: '2027-tizi-recommend-guide', title: '2027梯子推荐完整指南', category: 'A', categoryLabel: '梯子推荐与选择', description: '从需求定义、付款周期、流量匹配到商业披露识别，梳理2027年挑选梯子服务的完整决策框架。', keyword: '2027梯子推荐', date: '2026-12-22' },
  { slug: '2027-tizi-ranking-method', title: '2027梯子排行榜选购方法', category: 'A', categoryLabel: '梯子推荐与选择', description: '拆解排行榜的排序依据，教你分辨资料核验状态、商业主推披露与无来源的虚构测速分。', keyword: '2027梯子排行榜', date: '2026-12-22' },
  { slug: 'beginner-how-to-choose-tizi', title: '梯子怎么选，新手完整指南', category: 'A', categoryLabel: '梯子推荐与选择', description: '第一次接触订阅制梯子应该看哪几项指标？用五步法快速完成适合自己的选择。', keyword: '梯子怎么选', date: '2026-12-22' },
  { slug: 'how-to-judge-reliable-brand', title: '如何判断梯子品牌资料是否可靠', category: 'A', categoryLabel: '梯子推荐与选择', description: '从报价透明度、优惠条件披露、条款清晰度与核验日期四个维度判断品牌资料可信度。', keyword: '梯子品牌资料', date: '2026-12-22' },
  // B. 梯子套餐与价格
  { slug: 'monthly-vs-annual', title: '梯子月付和年付有什么区别', category: 'B', categoryLabel: '套餐与价格', description: '深度对比月付体验与年付折算的实际付款总额、试错成本与用券前提，避免把折算价误认为月付价。', keyword: '梯子月付和年付', date: '2026-12-22' },
  { slug: 'how-to-compare-tizi-pricing', title: '梯子套餐价格如何比较', category: 'B', categoryLabel: '套餐与价格', description: '掌握实际实付金额、月均折算与每GB成本三项核心口径，横向比较不同档位不踩坑。', keyword: '梯子套餐价格', date: '2026-12-22' },
  { slug: 'how-much-traffic-needed', title: '梯子每月流量多少够用', category: 'B', categoryLabel: '套餐与价格', description: '按网页办公、AI对话、社交媒体与高清视频四类常见场景估算每月真实流量消耗。', keyword: '梯子每月流量', date: '2026-12-22' },
  { slug: 'what-is-traffic-multiplier', title: '梯子倍率是什么意思', category: 'B', categoryLabel: '套餐与价格', description: '解释 0.5x、1x、2x 节点倍率对可用流量的实际影响，以及如何避免高倍率悄悄耗尽额度。', keyword: '梯子倍率', date: '2026-12-22' },
  { slug: 'per-gb-cost-guide', title: '每GB流量成本怎么算最合理', category: 'B', categoryLabel: '套餐与价格', description: '用公式计算不同付款周期与流量配额下的单位成本，并结合节点倍率做修正。', keyword: '每GB流量成本', date: '2026-12-22' },
  // C. 梯子购买指南
  { slug: 'tizi-coupon-guide', title: '梯子优惠码怎么使用', category: 'C', categoryLabel: '购买指南', description: '说明优惠券填写时机、首购限制、年付绑定条件以及结账前核对实付金额的方法。', keyword: '梯子优惠码', date: '2026-12-22' },
  { slug: 'tizi-refund-policy-guide', title: '梯子退款规则怎么看', category: 'C', categoryLabel: '购买指南', description: '购买前必读的服务条款重点：流量使用阈值、时效限制、原路退回与折算扣除规则。', keyword: '梯子退款规则', date: '2026-12-22' },
  { slug: 'tizi-device-limit-guide', title: '梯子支持设备数量怎么看', category: 'C', categoryLabel: '购买指南', description: '区分「导入设备数」与「同时在线设备/IP数」，避免多端同时使用触发风控限制。', keyword: '梯子设备数量', date: '2026-12-22' },
  { slug: 'tizi-checkout-checklist', title: '梯子下单前核验清单', category: 'C', categoryLabel: '购买指南', description: '支付前逐项核对的 8 条检查点：付款周期、优惠条件、流量重置日、客户端兼容与售后渠道。', keyword: '梯子购买清单', date: '2026-12-22' },
  // D. 梯子客户端
  { slug: 'clash-verge-rev-guide', title: 'Clash Verge Rev配置指南', category: 'D', categoryLabel: '梯子客户端', description: 'Windows 与 macOS 主流桌面客户端 Clash Verge Rev 的安装包选择、订阅导入与 TUN 模式要点。', keyword: 'Clash Verge Rev配置', date: '2026-12-22' },
  { slug: 'shadowrocket-subscribe', title: 'Shadowrocket如何添加订阅', category: 'D', categoryLabel: '梯子客户端', description: 'iOS 端小火箭（Shadowrocket）添加 Subscribe 订阅链接、更新节点与分流模式基础设置。', keyword: 'Shadowrocket添加订阅', date: '2026-12-22' },
  { slug: 'stash-config-guide', title: 'Stash如何导入配置', category: 'D', categoryLabel: '梯子客户端', description: '面向 macOS 与 iOS 用户的 Stash 规则配置文件导入、策略组切换与常见报错提示。', keyword: 'Stash导入配置', date: '2026-12-22' },
  { slug: 'v2rayn-guide', title: 'v2rayN订阅使用教程', category: 'D', categoryLabel: '梯子客户端', description: 'Windows 经典多内核客户端 v2rayN 的解压目录规范、添加订阅分组与系统代理开关说明。', keyword: 'v2rayN订阅教程', date: '2026-12-22' },
  { slug: 'android-clients-comparison', title: '安卓梯子客户端怎么选', category: 'D', categoryLabel: '梯子客户端', description: '横向对比 v2rayNG、Clash Meta for Android、FlClash 与 Hiddify 的安装包架构与适用人群。', keyword: '安卓梯子客户端', date: '2026-12-22' },
  // E. 订阅配置
  { slug: 'how-to-import-subscription', title: '梯子订阅链接怎么导入', category: 'E', categoryLabel: '订阅配置', description: '通用订阅与 Clash YAML 订阅的区别，以及桌面端和移动端的标准导入流程。', keyword: '梯子订阅链接导入', date: '2026-12-22' },
  { slug: 'clash-import-tutorial', title: 'Clash如何导入梯子订阅', category: 'E', categoryLabel: '订阅配置', description: '通过一键导入或手动粘贴 URL 的方式在 Mihomo 内核客户端加载订阅配置并设置自动更新。', keyword: 'Clash导入订阅', date: '2026-12-22' },
  { slug: 'rule-vs-global-mode', title: '规则模式和全局模式有什么区别', category: 'E', categoryLabel: '订阅配置', description: '为什么日常建议保持规则分流模式，以及哪些场景需要临时切换到全局代理。', keyword: '规则模式和全局模式', date: '2026-12-22' },
  { slug: 'tun-mode-explained', title: 'TUN模式是什么，什么时候需要开启', category: 'E', categoryLabel: '订阅配置', description: '解读系统代理与 TUN 虚拟网卡的差异，帮助终端 CLI、桌面 IDE 与游戏应用正常走代理。', keyword: 'TUN模式是什么', date: '2026-12-22' },
  // F. 常见连接问题
  { slug: 'tizi-connection-failed', title: '梯子连接失败怎么办', category: 'F', categoryLabel: '连接排查', description: '从系统时间同步、本地网络、订阅过期、代理开关到防火墙冲突的逐层排查清单。', keyword: '梯子连接失败', date: '2026-12-22' },
  { slug: 'node-unavailable-troubleshooting', title: '梯子节点无法使用如何排查', category: 'F', categoryLabel: '连接排查', description: '有延迟数字但网页打不开、部分地区超时或频繁断流时的实用定位步骤。', keyword: '梯子节点无法使用', date: '2026-12-22' },
  { slug: 'dns-leak-and-resolution', title: 'DNS解析异常与代理冲突排查', category: 'F', categoryLabel: '连接排查', description: '介绍 Fake-IP、DoH 与本地 DNS 缓存刷新方法，解决域名无法解析导致的打开缓慢。', keyword: 'DNS解析异常排查', date: '2026-12-22' },
  { slug: 'traffic-used-up-what-to-do', title: '梯子流量用完怎么办', category: 'F', categoryLabel: '连接排查', description: '流量提前耗尽后的原因自查（高倍率、后台同步、视频自动播放）与续费/重置处理思路。', keyword: '梯子流量用完', date: '2026-12-22' },
  // G. 账号与订阅安全
  { slug: 'subscription-link-security', title: '订阅链接泄露有什么风险', category: 'G', categoryLabel: '账号与安全', description: '为什么订阅 URL 等同于账号凭证，以及发现疑似泄露后如何立即重置令牌。', keyword: '订阅链接安全', date: '2026-12-22' },
  { slug: 'ai-tools-network-tips', title: '使用海外AI工具时的节点选择要点', category: 'G', categoryLabel: '账号与安全', description: '围绕 ChatGPT、Claude 与 Gemini 常见地区限制与风控规则，梳理固定出口与分流建议。', keyword: 'AI工具节点选择', date: '2026-12-22' },
  // H. 新手教程
  { slug: 'first-time-setup-guide', title: '第一次使用梯子：10分钟完整上手', category: 'H', categoryLabel: '新手教程', description: '从选套餐、装客户端、导订阅到验证连通性的新手零门槛流程清单。', keyword: '梯子新手教程', date: '2026-12-22' },
  { slug: 'common-tizi-terms-glossary', title: '梯子常见术语入门词典', category: 'H', categoryLabel: '新手教程', description: '用通俗语言解释节点、订阅、倍率、分流、内核、TUN 与延迟等高频术语。', keyword: '梯子常见术语', date: '2026-12-22' },
  // V2.0 新增 20 篇（总计 50 篇）
  { slug: 'how-to-pick-good-tizi', title: '好用的梯子如何选择：核心维度拆解', category: 'A', categoryLabel: '梯子推荐与选择', description: '从线路架构、价格透明度、客户端生态与售后条款四个实用维度判断一款梯子是否真正好用。', keyword: '好用的梯子', date: '2026-12-22' },
  { slug: 'cheap-vs-stable-tizi', title: '便宜梯子和稳定梯子如何取舍', category: 'A', categoryLabel: '梯子推荐与选择', description: '分析低价套餐与专线稳定档的成本结构差异，给出按使用频率分配预算的务实方案。', keyword: '便宜梯子和稳定梯子', date: '2026-12-22' },
  { slug: 'cost-effective-tizi-guide', title: '高性价比梯子选购指南', category: 'A', categoryLabel: '梯子推荐与选择', description: '用有效每GB成本 × 线路质量 × 并发能力评估真正的高性价比梯子。', keyword: '高性价比梯子', date: '2026-12-22' },
  { slug: 'annual-plan-precautions', title: '年付套餐购买注意事项', category: 'B', categoryLabel: '套餐与价格', description: '锁定年付折扣前必须核对的 6 条安全边界：月付试水、退款条款与周期重置规则。', keyword: '年付套餐注意事项', date: '2026-12-22' },
  { slug: 'unlimited-time-traffic-plan', title: '不限时流量套餐是什么，适合谁买', category: 'B', categoryLabel: '套餐与价格', description: '解读一次性不限时流量包的特点、单价差异及适用人群。', keyword: '不限时流量套餐', date: '2026-12-22' },
  { slug: '12-brands-data-comparison', title: '12家梯子品牌资料横向对比', category: 'C', categoryLabel: '购买指南', description: '一表纵览全部 12 家收录品牌的线路、起步价、优惠码与定位。', keyword: '梯子品牌对比', date: '2026-12-22' },
  { slug: 'how-to-read-brand-profile', title: '梯子品牌档案怎么看最有效', category: 'C', categoryLabel: '购买指南', description: '手把手教你抓住品牌档案里的 5 个关键字段，30 秒完成初筛。', keyword: '梯子品牌档案', date: '2026-12-22' },
  { slug: 'verify-marketing-claims', title: '如何识别夸大的梯子宣传参数', category: 'C', categoryLabel: '购买指南', description: '拆解永久不掉线、混淆折算价与虚假跑分等常见营销话术的识别方法。', keyword: '梯子宣传核验', date: '2026-12-22' },
  { slug: 'exit-scam-risk-signals', title: '梯子服务商异常风险如何识别', category: 'C', categoryLabel: '购买指南', description: '从超低价长周期促销、客服失联与强制多年付等维度识别潜在风险信号。', keyword: '梯子风险识别', date: '2026-12-22' },
  { slug: 'how-to-compare-plan-specs', title: '梯子套餐对比应该看哪些参数', category: 'B', categoryLabel: '套餐与价格', description: '建立统一横评表格：周期、实付、总流量、倍率、线路、协议与设备并发 7 大必比字段。', keyword: '梯子套餐对比', date: '2026-12-22' },
  { slug: 'how-to-verify-promotions', title: '梯子优惠活动如何核验真伪', category: 'C', categoryLabel: '购买指南', description: '区分常规长周期折扣、限时优惠码与虚高标价再打折。', keyword: '梯子优惠核验', date: '2026-12-22' },
  { slug: 'v2rayng-android-tutorial', title: 'v2rayNG安卓使用教程', category: 'D', categoryLabel: '梯子客户端', description: '安卓端轻量开源客户端 v2rayNG 的安装包架构选择、订阅添加与分应用代理。', keyword: 'v2rayNG教程', date: '2026-12-22' },
  { slug: 'windows-tizi-setup-guide', title: 'Windows梯子配置教程', category: 'D', categoryLabel: '梯子客户端', description: 'Windows 10/11 从选择客户端、导入订阅到开启系统代理与 TUN 模式的指引。', keyword: 'Windows梯子配置', date: '2026-12-22' },
  { slug: 'macos-tizi-setup-guide', title: 'macOS梯子使用教程', category: 'D', categoryLabel: '梯子客户端', description: '区分 Apple Silicon 与 Intel 芯片安装包，快速完成 Mac 客户端配置。', keyword: 'macOS梯子教程', date: '2026-12-22' },
  { slug: 'android-tizi-setup-guide', title: 'Android梯子配置教程', category: 'D', categoryLabel: '梯子客户端', description: '安卓手机安装 Clash Meta / FlClash / v2rayNG、分应用代理与省电白名单设置。', keyword: 'Android梯子配置', date: '2026-12-22' },
  { slug: 'iphone-tizi-setup-guide', title: 'iPhone梯子配置教程', category: 'D', categoryLabel: '梯子客户端', description: 'iPhone / iPad 使用 Shadowrocket 或其他外区客户端的订阅导入与省电技巧。', keyword: 'iPhone梯子配置', date: '2026-12-22' },
  { slug: 'subscription-update-failed', title: '梯子订阅更新失败怎么办', category: 'F', categoryLabel: '连接排查', description: '针对超时、403、格式解析错误与域名被屏蔽等原因给出逐项修复办法。', keyword: '订阅更新失败', date: '2026-12-22' },
  { slug: 'tizi-node-timeout-fix', title: '梯子节点超时怎么办', category: 'F', categoryLabel: '连接排查', description: '系统排查单个节点或全部节点 Timeout 的 5 个常见原因与应急切换思路。', keyword: '梯子节点超时', date: '2026-12-22' },
  { slug: 'clash-cannot-connect-after-import', title: 'Clash导入订阅后无法连接排查', category: 'F', categoryLabel: '连接排查', description: '排查配置激活状态、系统代理开关、端口冲突与浏览器扩展干扰。', keyword: 'Clash无法连接', date: '2026-12-22' },
  { slug: 'tizi-vs-jichang-difference', title: '机场和梯子有什么区别', category: 'H', categoryLabel: '新手教程', description: '通俗说明中文语境中「梯子」与「机场」的语义关系与选购关注点差异。', keyword: '机场和梯子区别', date: '2026-12-22' }
];
