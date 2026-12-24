export type VerificationStatus = 'verified' | 'partial' | 'pending';

export interface BrandPlan {
  id: string;
  brandSlug: string;
  brandName: string;
  name: string;
  cycle: 'month' | 'quarter' | 'half-year' | 'year' | 'traffic' | 'one-time';
  cycleLabel: string;
  actualPrice: number | null;
  monthlyEquivalent: number | null;
  trafficGbPerMonth: number | null;
  totalTrafficGb: number | null;
  perGbCost: number | null;
  couponCondition: string;
  priceStatus: 'verified' | 'pending';
  note: string;
  verifiedAt: string;
}

export interface BrandItem {
  slug: string;
  name: string;
  englishName: string;
  logo: string;
  accentColor: string;
  registerUrl: string;
  registerUrls?: string[];
  isFeaturedCommercial: boolean;
  commercialTag?: string;
  rankOrder: number;
  rankDelta: number | null;
  dataCompleteness: number;
  status: VerificationStatus;
  statusLabel: string;
  shortTagline: string;
  summary: string;
  categories: Array<'comprehensive' | 'value' | 'stability' | 'budget' | 'monthly' | 'annual' | 'beginner'>;
  priceDisplay: string;
  annualRefDisplay: string;
  monthlyPriceNum: number | null;
  annualEquivalentNum: number | null;
  trafficDisplay: string;
  trafficGbNum: number | null;
  cycles: Array<'month' | 'quarter' | 'half-year' | 'year' | 'traffic' | 'one-time'>;
  clients: string[];
  regions: string[];
  routeInfo: string;
  deviceLimit: string;
  couponCode: string;
  couponNote: string;
  verifiedAt: string;
  sourceLabel: string;
  highlights: string[];
  cautions: string[];
  checkBeforeBuy: string[];
  bestFor: string[];
  plans: BrandPlan[];
  faqs: Array<{ q: string; a: string }>;
}

export const VERIFICATION_DATE = '2026-12-22';

export const BRANDS: BrandItem[] = [
  {
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/images/brands/edgenova.webp',
    accentColor: '#F2D34F',
    registerUrl: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    isFeaturedCommercial: true,
    commercialTag: '商业主推 · 合作披露',
    rankOrder: 1,
    rankDelta: 0,
    dataCompleteness: 98,
    status: 'verified',
    statusLabel: '全线 IPLC · 已核验',
    shortTagline: '最低 5.9元/月（45GB年付用券） · 限时体验月付 15元/月 · 不限设备',
    summary: '全站重点主推全线 IPLC 专线品牌。主打「限时体验月付 15元/月」低门槛试水，同时提供极具吸引力的「45GB/月 年付用券折算约 5.9元/月」入门方案。覆盖 200+ 全球主流节点，全系 1x 流量倍率且不限同时在线设备数，兼顾 4K 流媒体与海外 AI 工具访问（使用 ChatGPT 建议避开香港节点）。',
    categories: ['comprehensive', 'value', 'stability', 'budget', 'monthly', 'annual', 'beginner'],
    priceDisplay: '15元/月（限时体验月付）',
    annualRefDisplay: '5.9元/月折算（45GB/月年付用券）',
    monthlyPriceNum: 15,
    annualEquivalentNum: 5.9,
    trafficDisplay: '45GB–120GB/月 + 不限时流量包',
    trafficGbNum: 45,
    cycles: ['month', 'quarter', 'half-year', 'year', 'one-time'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['200+ 全球节点（香港、日本、新加坡、美国等主流地区）'],
    routeInfo: '全线 IPLC 专线，全节点统一 1x 流量倍率（晚高峰稳定低抖动）',
    deviceLimit: '不限同时在线设备数（Win / Mac / iOS / Android）',
    couponCode: 'xk808（标准套餐8折；年付特惠以官网活动券为准）',
    couponNote: '5.9元/月为 45GB/月年付方案使用指定优惠券后的折算参考价，并非实际月付价格；若仅按月购买请选择「限时体验月付 15元/月」。最终实付以官方结账页为准。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开套餐整理',
    highlights: [
      '「限时体验月付 15元/月」试错成本极低，适合先在本地宽带与蜂窝网络上实测体验。',
      '「年付用券 45GB/月折算约 5.9元/月」把单月均价压至 6 元以内，名义每 GB 成本约 0.13 元。',
      '全线 IPLC 专线、统一 1x 倍率且不限同时在线设备数，手机电脑平板多端省心共用。',
      '同时覆盖 120GB/月常规档与 100GB/200GB 不限时一次性流量包，切换灵活。'
    ],
    cautions: [
      '本站与边缘节点存在商业合作关系，展示权重含合作披露，请结合自身网络环境理性判断。',
      '5.9元/月必须满足年付周期及指定优惠券条件，不可与月付价格混淆。',
      '使用 ChatGPT / Gemini 等 AI 服务时建议避开香港节点，改选日/新/美节点。'
    ],
    checkBeforeBuy: [
      '确认结账页选择的周期（限时体验月付 15元 vs 年付用券 45GB/月）。',
      '核对优惠券是否已正确抵扣及最终实付总额。',
      '确认支持自身主力设备客户端（Clash Verge Rev / Shadowrocket / v2rayN）。'
    ],
    bestFor: ['预算敏感、追求极低月均成本的年付用户', '想先花 15 元月付体验 IPLC 专线的新手', '多端设备同时在线的家庭或个人办公用户'],
    plans: [
      {
        id: 'edgenova-trial-month',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '限时体验月付',
        cycle: 'month',
        cycleLabel: '月付',
        actualPrice: 15,
        monthlyEquivalent: 15,
        trafficGbPerMonth: null,
        totalTrafficGb: null,
        perGbCost: null,
        couponCondition: '实际月付体验价格，无需年付绑定；具体当期流量以官方结账页为准。',
        priceStatus: 'verified',
        note: '低门槛试水首推，与年付折算价严格区分。',
        verifiedAt: VERIFICATION_DATE
      },
      {
        id: 'edgenova-annual-ref',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '年付特惠 45GB/月（用券最低参考）',
        cycle: 'year',
        cycleLabel: '年付',
        actualPrice: 70.8,
        monthlyEquivalent: 5.9,
        trafficGbPerMonth: 45,
        totalTrafficGb: 540,
        perGbCost: 0.13,
        couponCondition: '需按年支付并使用指定优惠券，折算约 5.9元/月（70.8元/年为 5.9×12 推算参考），最终金额以官方结账页为准。',
        priceStatus: 'verified',
        note: '全站最低折算参考档位，每 GB 约 0.13 元。',
        verifiedAt: VERIFICATION_DATE
      },
      {
        id: 'edgenova-std-month',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '极界·标准套餐',
        cycle: 'month',
        cycleLabel: '月付',
        actualPrice: 17.6,
        monthlyEquivalent: 17.6,
        trafficGbPerMonth: 120,
        totalTrafficGb: 120,
        perGbCost: 0.15,
        couponCondition: '原价 ¥22/月，使用 8 折码 xk808 后参考约 ¥17.6/月。',
        priceStatus: 'verified',
        note: '120GB/月 · 1x 倍率 · 不限设备数。',
        verifiedAt: VERIFICATION_DATE
      },
      {
        id: 'edgenova-onetime-100',
        brandSlug: 'edgenova',
        brandName: '边缘节点',
        name: '永久不限时流量包（100GB / 200GB）',
        cycle: 'one-time',
        cycleLabel: '一次性',
        actualPrice: 100,
        monthlyEquivalent: null,
        trafficGbPerMonth: null,
        totalTrafficGb: 100,
        perGbCost: 1.0,
        couponCondition: '100GB 参考 ¥100 / 200GB 参考 ¥168（以官方实时上架为准），不按月清零。',
        priceStatus: 'verified',
        note: '适合低频备用、出差或偶尔查询资料用户。',
        verifiedAt: VERIFICATION_DATE
      }
    ],
    faqs: [
      {
        q: '边缘节点 5.9元/月 是月付还是年付？',
        a: '5.9元/月是「45GB/月 年付方案」使用指定优惠券后的折算参考价，并非单月付款价。如果你只想先买一个月体验，请选择「限时体验月付 15元/月」。'
      },
      {
        q: '边缘节点限制同时在线设备数吗？',
        a: '公开资料显示全系不限同时在线设备数，支持 Windows、macOS、iOS 与 Android 多端共用，并保持 1x 流量倍率。'
      }
    ]
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    logo: '/images/brands/jilianyun.webp',
    accentColor: '#E8C43D',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    isFeaturedCommercial: false,
    rankOrder: 2,
    rankDelta: 1,
    dataCompleteness: 95,
    status: 'verified',
    statusLabel: '全 IPLC + BGP · 已核验',
    shortTagline: '100GB–1TB 全梯度大流量 · 1x 倍率 · ¥18/月起',
    summary: '采用全 IPLC 专线（最高 2.5Gbps 带宽）配合多站 BGP 中转架构，提供 150+ 全球主流节点，统一 1x 流量倍率且不限同时在线客户端数量。从 60GB 年付体验包到 1TB 尊享档全覆盖，并设 600GB 一次性不限时大包。',
    categories: ['comprehensive', 'stability', 'monthly', 'annual', 'value'],
    priceDisplay: '¥18/月起（100GB）',
    annualRefDisplay: '¥96/年体验（60GB/月）',
    monthlyPriceNum: 18,
    annualEquivalentNum: 8.0,
    trafficDisplay: '60GB–1TB/月 + 600GB不限时',
    trafficGbNum: 100,
    cycles: ['month', 'year', 'one-time'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    regions: ['150+ 全球主流地区节点（香港、日本、新加坡、美国等）'],
    routeInfo: '全 IPLC 专线（最高 2.5Gbps）+ 多站 BGP 中转，1x 倍率',
    deviceLimit: '不限同时使用客户端数量',
    couponCode: 'JLY888',
    couponNote: '专享优惠码 JLY888，具体折扣比例与适用档位以官网结算页为准。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开套餐整理',
    highlights: [
      '梯度非常齐全：100GB / 200GB / 500GB / 1TB 月付年付全覆盖，另有 600GB 不限时包。',
      '全线 1x 流量倍率、最高 2.5Gbps 带宽且不限同时在线设备数。',
      '原生 IP 流媒体与 ChatGPT / TikTok 兼容性较好。'
    ],
    cautions: [
      '明确标注不提供退款，下单前建议先选择月付或低档位体验。',
      '福建、新疆地区用户官方提示需谨慎下单。'
    ],
    checkBeforeBuy: [
      '确认所在省份网络对中转入口的连通性。',
      '核对是否需要 1x 大流量或 600GB 不限时包。',
      '留意优惠码 JLY888 在对应周期的生效情况。'
    ],
    bestFor: ['需要 200GB–1TB 大流量的重度用户', '希望多设备并发无限制的团队或家庭', '偏爱一次性不限时大流量包的备用需求'],
    plans: [
      { id: 'jly-exp-year', brandSlug: 'jilianyun', brandName: '极连云', name: '限时年付体验', cycle: 'year', cycleLabel: '年付', actualPrice: 96, monthlyEquivalent: 8.0, trafficGbPerMonth: 60, totalTrafficGb: 720, perGbCost: 0.13, couponCondition: '年付 ¥96，1x 倍率。', priceStatus: 'verified', note: '折算 ¥8/月 · 60GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'jly-base', brandSlug: 'jilianyun', brandName: '极连云', name: '极连云·基础套餐', cycle: 'month', cycleLabel: '月付', actualPrice: 18, monthlyEquivalent: 18, trafficGbPerMonth: 100, totalTrafficGb: 100, perGbCost: 0.18, couponCondition: '年付 ¥172.8（约 ¥14.4/月）。', priceStatus: 'verified', note: '100GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'jly-pro', brandSlug: 'jilianyun', brandName: '极连云', name: '极连云·进阶套餐', cycle: 'month', cycleLabel: '月付', actualPrice: 32, monthlyEquivalent: 32, trafficGbPerMonth: 200, totalTrafficGb: 200, perGbCost: 0.16, couponCondition: '年付 ¥307.2（约 ¥25.6/月）。', priceStatus: 'verified', note: '200GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'jly-flagship', brandSlug: 'jilianyun', brandName: '极连云', name: '极连云·旗舰套餐', cycle: 'month', cycleLabel: '月付', actualPrice: 61, monthlyEquivalent: 61, trafficGbPerMonth: 500, totalTrafficGb: 500, perGbCost: 0.12, couponCondition: '年付 ¥585.6（约 ¥48.8/月）。', priceStatus: 'verified', note: '500GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'jly-ultra', brandSlug: 'jilianyun', brandName: '极连云', name: '极连云·尊享套餐', cycle: 'month', cycleLabel: '月付', actualPrice: 122, monthlyEquivalent: 122, trafficGbPerMonth: 1000, totalTrafficGb: 1000, perGbCost: 0.12, couponCondition: '年付 ¥1171.2（约 ¥97.6/月）。', priceStatus: 'verified', note: '1TB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'jly-onetime', brandSlug: 'jilianyun', brandName: '极连云', name: '不限时套餐 600GB', cycle: 'one-time', cycleLabel: '一次性', actualPrice: 399, monthlyEquivalent: null, trafficGbPerMonth: null, totalTrafficGb: 600, perGbCost: 0.67, couponCondition: '一次性购买不自动重置。', priceStatus: 'verified', note: '600GB 长期备用大包。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [
      { q: '极连云支持退款吗？', a: '公开条款明确标注不提供退款，且福建/新疆地区用户需谨慎评估，建议优先从月付或小流量档开始验证。' }
    ]
  },
  {
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/brands/guangnianti.webp',
    accentColor: '#E8C43D',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    isFeaturedCommercial: false,
    rankOrder: 3,
    rankDelta: 0,
    dataCompleteness: 94,
    status: 'verified',
    statusLabel: 'IPLC + Hysteria2 · 已核验',
    shortTagline: '全程 IPLC 物理专线 · VLESS/Hysteria2 · ¥18/月起',
    summary: '全程 IPLC 物理专线（最高 2.5Gbps）并支持 VLESS / Hysteria2 等现代协议，120+ 节点统一 1x 流量倍率且不限同时在线设备数。除常规 110GB–900GB 档位与 ¥89/年限时包外，还提供高阶独享私人专线选项。',
    categories: ['comprehensive', 'stability', 'annual', 'monthly'],
    priceDisplay: '¥18/月起（110GB）',
    annualRefDisplay: '¥89/年限时（50GB/月）',
    monthlyPriceNum: 18,
    annualEquivalentNum: 7.4,
    trafficDisplay: '50GB–900GB/月',
    trafficGbNum: 110,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    regions: ['120+ 全球主流地区节点'],
    routeInfo: '全程 IPLC 物理专线（最高 2.5Gbps）+ 可选独享私人专线，1x 倍率',
    deviceLimit: '不限同时在线客户端数量',
    couponCode: 'GNT80',
    couponNote: '8 折优惠码 GNT80，可与长周期折扣叠加，最终以结算页为准。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开套餐整理',
    highlights: [
      '支持 VLESS / Trojan / Hysteria2 现代协议，适配 sing-box 与 Hiddify 等新一代客户端。',
      '120+ 节点统一 1x 倍率，不限设备并发数量。',
      '提供年付限时 ¥89（50GB/月）低门槛选项以及独享私人专线进阶方案。'
    ],
    cautions: [
      '公开资料标注不提供退款，购买年付前建议先确认协议与客户端兼容性。',
      '季付/半年付与一次性不限时包暂未上架。'
    ],
    checkBeforeBuy: [
      '确认自己使用的客户端支持 VLESS 或 Hysteria2 协议。',
      '下单前填入优惠码 GNT80 核对实付金额。'
    ],
    bestFor: ['偏好 Hysteria2 / VLESS 现代协议的用户', '使用 sing-box / Hiddify / FlClash 的多端玩家', '有独享专线需求的企业或高阶用户'],
    plans: [
      { id: 'gnt-year', brandSlug: 'guangnianti', brandName: '光年梯', name: '年付限时套餐', cycle: 'year', cycleLabel: '年付', actualPrice: 89, monthlyEquivalent: 7.4, trafficGbPerMonth: 50, totalTrafficGb: 600, perGbCost: 0.15, couponCondition: '每 30 天按购买日重置 50GB。', priceStatus: 'verified', note: '折算约 ¥7.4/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'gnt-1', brandSlug: 'guangnianti', brandName: '光年梯', name: '光年梯 入门版', cycle: 'month', cycleLabel: '月付', actualPrice: 18, monthlyEquivalent: 18, trafficGbPerMonth: 110, totalTrafficGb: 110, perGbCost: 0.16, couponCondition: '年付 ¥172.8（约 ¥14.4/月）。', priceStatus: 'verified', note: '110GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'gnt-2', brandSlug: 'guangnianti', brandName: '光年梯', name: '光年梯 晋级版', cycle: 'month', cycleLabel: '月付', actualPrice: 34, monthlyEquivalent: 34, trafficGbPerMonth: 220, totalTrafficGb: 220, perGbCost: 0.15, couponCondition: '年付 ¥326.4。', priceStatus: 'verified', note: '220GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'gnt-3', brandSlug: 'guangnianti', brandName: '光年梯', name: '光年梯 专业版', cycle: 'month', cycleLabel: '月付', actualPrice: 68, monthlyEquivalent: 68, trafficGbPerMonth: 450, totalTrafficGb: 450, perGbCost: 0.15, couponCondition: '年付 ¥652.8。', priceStatus: 'verified', note: '450GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE },
      { id: 'gnt-4', brandSlug: 'guangnianti', brandName: '光年梯', name: '光年梯 至尊版', cycle: 'month', cycleLabel: '月付', actualPrice: 130, monthlyEquivalent: 130, trafficGbPerMonth: 900, totalTrafficGb: 900, perGbCost: 0.14, couponCondition: '年付 ¥1248。', priceStatus: 'verified', note: '900GB/月 · 1x 倍率。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [
      { q: '光年梯可以用在 Hiddify 或 sing-box 吗？', a: '可以，其公开协议涵盖 VLESS / Trojan / Hysteria2，与主流 Mihomo 及 sing-box 内核客户端均兼容。' }
    ]
  },
  {
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/brands/sujie.webp',
    accentColor: '#77766F',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    isFeaturedCommercial: false,
    rankOrder: 4,
    rankDelta: 2,
    dataCompleteness: 92,
    status: 'verified',
    statusLabel: 'IEPL 企业级 · 已核验',
    shortTagline: 'IEPL 专线 · 游戏主机优化 · 四周期定价全公开',
    summary: '速界（SpeedWorld）采用 IEPL 企业级专线架构，拥有 160+ 亚太与欧美节点，除常见电脑与手机端外还兼顾 PS/Xbox 游戏主机与路由器加速。月/季/半年/年四周期价格全部公开透明，最高达 1200GB/月。',
    categories: ['comprehensive', 'monthly', 'annual', 'stability'],
    priceDisplay: '¥25/月起（活动记录¥15起）',
    annualRefDisplay: '¥255/年（150GB/月）',
    monthlyPriceNum: 25,
    annualEquivalentNum: 21.25,
    trafficDisplay: '150GB–1200GB/月',
    trafficGbNum: 150,
    cycles: ['month', 'quarter', 'half-year', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['160+ 主流亚太与欧美节点'],
    routeInfo: 'IEPL 企业级专线（倍率以官网实时标注为准）',
    deviceLimit: '不限同时在线设备数（含 PS / Xbox / 路由器）',
    couponCode: 'sujie888',
    couponNote: '专享优惠码 sujie888，具体折扣比例以官网结算页为准。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开套餐整理',
    highlights: [
      '月/季/半年/年四周期公开透明，适合按需锁定期限。',
      '160+ 节点覆盖游戏主机与软路由场景，不限同时在线设备数。',
      '支持大流量 600GB / 1200GB 档位。'
    ],
    cautions: [
      '暂无一次性不限时流量包选项。',
      '节点倍率以官网客户端实时显示为准。'
    ],
    checkBeforeBuy: ['确认活动起步价（¥15）是否仅限首期或特定活动档位。', '核对常用节点的实时倍率。'],
    bestFor: ['主机游戏/跨服低延迟需求用户', '有季付或半年付习惯的消费者', '需要 300GB–1200GB 中大流量家庭'],
    plans: [
      { id: 'sj-1', brandSlug: 'sujie', brandName: '速界', name: '极速版', cycle: 'month', cycleLabel: '月付', actualPrice: 25, monthlyEquivalent: 25, trafficGbPerMonth: 150, totalTrafficGb: 150, perGbCost: 0.17, couponCondition: '季付 ¥71 / 半年付 ¥135 / 年付 ¥255。', priceStatus: 'verified', note: '150GB/月，活动起步记录 ¥15。', verifiedAt: VERIFICATION_DATE },
      { id: 'sj-2', brandSlug: 'sujie', brandName: '速界', name: '超速版', cycle: 'month', cycleLabel: '月付', actualPrice: 50, monthlyEquivalent: 50, trafficGbPerMonth: 300, totalTrafficGb: 300, perGbCost: 0.17, couponCondition: '季付 ¥142 / 半年付 ¥270 / 年付 ¥510。', priceStatus: 'verified', note: '300GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'sj-3', brandSlug: 'sujie', brandName: '速界', name: '光速版', cycle: 'month', cycleLabel: '月付', actualPrice: 100, monthlyEquivalent: 100, trafficGbPerMonth: 600, totalTrafficGb: 600, perGbCost: 0.17, couponCondition: '季付 ¥285 / 半年付 ¥540 / 年付 ¥1020。', priceStatus: 'verified', note: '600GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'sj-4', brandSlug: 'sujie', brandName: '速界', name: '跃迁版', cycle: 'month', cycleLabel: '月付', actualPrice: 200, monthlyEquivalent: 200, trafficGbPerMonth: 1200, totalTrafficGb: 1200, perGbCost: 0.17, couponCondition: '季付 ¥570 / 年付 ¥2040。', priceStatus: 'verified', note: '1200GB/月。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '速界有不限时流量包吗？', a: '当前公开信息中暂未提供一次性不限时包，仅有月/季/半年/年周期套餐。' }]
  },
  {
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    accentColor: '#77766F',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    isFeaturedCommercial: false,
    rankOrder: 5,
    rankDelta: -1,
    dataCompleteness: 88,
    status: 'verified',
    statusLabel: 'BGP + 专线备份 · 已核验',
    shortTagline: '¥15 低门槛月付新手友好 · 140+ 节点 · 不限设备',
    summary: '快狸主打低门槛月付试水与一键订阅体验，采用 BGP 三网优化中转配合专线备份，提供 140+ 节点且不限同时在线设备数。基础月猩小包仅需 ¥15/月（50GB），非常适合新手轻量使用。',
    categories: ['comprehensive', 'beginner', 'budget', 'monthly'],
    priceDisplay: '¥15/月起（50GB）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 15,
    annualEquivalentNum: null,
    trafficDisplay: '50GB–500GB/月',
    trafficGbNum: 50,
    cycles: ['month', 'one-time'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['140+ 节点（美国、日本、新加坡等主流地区）'],
    routeInfo: 'BGP 三网优化中转 + 专线备份',
    deviceLimit: '不限同时在线设备数',
    couponCode: 'kl888',
    couponNote: '专享优惠码 kl888，具体折扣以官方结账页为准。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开套餐整理',
    highlights: [
      '月猩小包 50GB/月仅 ¥15，入门门槛低且无需年付绑定。',
      '140+ 节点覆盖美/日/新等 AI 工具常用地区，不限设备并发。',
      '支持一键订阅导入，新手配置难度低。'
    ],
    cautions: ['季付/半年付/年付及不限时包具体价格以官网实时上架为准。', '中转架构在极高峰时段表现可能随本地宽带而异。'],
    checkBeforeBuy: ['核实所选节点实时倍率。', '登录后台确认是否有长周期优惠。'],
    bestFor: ['预算控制在 15–22 元/月的新手', '多台设备轻度网页与 AI 对话用户'],
    plans: [
      { id: 'kl-1', brandSlug: 'kuaili', brandName: '快狸', name: '月猩小包', cycle: 'month', cycleLabel: '月付', actualPrice: 15, monthlyEquivalent: 15, trafficGbPerMonth: 50, totalTrafficGb: 50, perGbCost: 0.30, couponCondition: '支持月付试水。', priceStatus: 'verified', note: '50GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'kl-2', brandSlug: 'kuaili', brandName: '快狸', name: '小狸基础版', cycle: 'month', cycleLabel: '月付', actualPrice: 22, monthlyEquivalent: 22, trafficGbPerMonth: 100, totalTrafficGb: 100, perGbCost: 0.22, couponCondition: '以官网结账页为准。', priceStatus: 'verified', note: '100GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'kl-3', brandSlug: 'kuaili', brandName: '快狸', name: '灵狸标准版', cycle: 'month', cycleLabel: '月付', actualPrice: 35, monthlyEquivalent: 35, trafficGbPerMonth: 250, totalTrafficGb: 250, perGbCost: 0.14, couponCondition: '性价比最高主力档。', priceStatus: 'verified', note: '250GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'kl-4', brandSlug: 'kuaili', brandName: '快狸', name: '夜狸强化版', cycle: 'month', cycleLabel: '月付', actualPrice: 95, monthlyEquivalent: 95, trafficGbPerMonth: 500, totalTrafficGb: 500, perGbCost: 0.19, couponCondition: '以官网结账页为准。', priceStatus: 'verified', note: '500GB/月。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '快狸支持哪些协议？', a: '公开资料支持 V2Ray 与 Shadowsocks 协议，适配 Clash Verge Rev、Shadowrocket 与 v2rayN 等主流客户端。' }]
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing Cloud',
    logo: '/images/brands/kexinyun.webp',
    accentColor: '#77766F',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    isFeaturedCommercial: false,
    rankOrder: 6,
    rankDelta: 0,
    dataCompleteness: 90,
    status: 'verified',
    statusLabel: 'IEPL 隐私优先 · 已核验',
    shortTagline: 'IEPL 专线 · VLESS/Trojan · 60GB月付¥15 / 年付¥96',
    summary: '可信云（Kosing Cloud）定位隐私优先 IEPL 专线服务，主打无日志政策与 VLESS / Trojan 加密协议，提供 110+ 主流地区节点。60GB 小流量包月付 ¥15、年付 ¥96（折算 ¥8/月），并有 150GB–600GB 常规档。',
    categories: ['comprehensive', 'stability', 'budget', 'monthly', 'annual'],
    priceDisplay: '¥15/月起（60GB）',
    annualRefDisplay: '¥96/年（60GB/月）',
    monthlyPriceNum: 15,
    annualEquivalentNum: 8.0,
    trafficDisplay: '60GB–600GB/月',
    trafficGbNum: 60,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    regions: ['110+ 节点（美国、日本、新加坡等主流地区）'],
    routeInfo: 'IEPL 专线（倍率以官网为准）',
    deviceLimit: '全平台支持（具体并发数以官网条款为准）',
    couponCode: 'kxy80',
    couponNote: '8 折优惠码 kxy80，下单前请确认适用档位。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开套餐整理',
    highlights: [
      '60GB/月小流量包兼具 ¥15 月付灵活度与 ¥96 年付低折算价。',
      '支持 VLESS / Trojan 协议，侧重加密传输与隐私保护。',
      '提供 8 折码 kxy80 降低常规档位门槛。'
    ],
    cautions: ['同时在线并发设备上限与节点倍率请以官方条款页实时显示为准。'],
    checkBeforeBuy: ['确认优惠码 kxy80 是否适用于小流量年付包。', '查看最新隐私与退款政策。'],
    bestFor: ['重视传输加密与无日志理念的用户', '轻量 60GB/月办公与阅读需求'],
    plans: [
      { id: 'kxy-1', brandSlug: 'kexinyun', brandName: '可信云', name: '月付小流量包', cycle: 'month', cycleLabel: '月付', actualPrice: 15, monthlyEquivalent: 15, trafficGbPerMonth: 60, totalTrafficGb: 60, perGbCost: 0.25, couponCondition: '同档年付 ¥96（折算 ¥8/月）。', priceStatus: 'verified', note: '60GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'kxy-2', brandSlug: 'kexinyun', brandName: '可信云', name: '基础版', cycle: 'month', cycleLabel: '月付', actualPrice: 25, monthlyEquivalent: 25, trafficGbPerMonth: 150, totalTrafficGb: 150, perGbCost: 0.17, couponCondition: '可使用 8 折码 kxy80 核验实付。', priceStatus: 'verified', note: '150GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'kxy-3', brandSlug: 'kexinyun', brandName: '可信云', name: '标准版', cycle: 'month', cycleLabel: '月付', actualPrice: 50, monthlyEquivalent: 50, trafficGbPerMonth: 300, totalTrafficGb: 300, perGbCost: 0.17, couponCondition: '可使用 8 折码 kxy80 核验实付。', priceStatus: 'verified', note: '300GB/月。', verifiedAt: VERIFICATION_DATE },
      { id: 'kxy-4', brandSlug: 'kexinyun', brandName: '可信云', name: '专业版', cycle: 'month', cycleLabel: '月付', actualPrice: 100, monthlyEquivalent: 100, trafficGbPerMonth: 600, totalTrafficGb: 600, perGbCost: 0.17, couponCondition: '可使用 8 折码 kxy80 核验实付。', priceStatus: 'verified', note: '600GB/月。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '可信云的 60GB 年付折算多少？', a: '按年付 ¥96 计算折算约 ¥8/月，名义每 GB 成本约 0.13 元。' }]
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    accentColor: '#77766F',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    isFeaturedCommercial: false,
    rankOrder: 7,
    rankDelta: 1,
    dataCompleteness: 82,
    status: 'verified',
    statusLabel: 'IEPL 7折 · 已核验起步价',
    shortTagline: 'IEPL 基础专线 · 7折码 ¥15.40/月起 · 120+ 节点',
    summary: '云界线定位高性价比 IEPL 基础专线，提供 120+ 节点与 Shadowsocks / Trojan 协议。原价 ¥22/月起，使用 7 折优惠码 yjx888 后参考 ¥15.40/月起，适合轻量日常与备用线路需求。',
    categories: ['comprehensive', 'budget', 'monthly'],
    priceDisplay: '¥15.40/月起（7折后）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 15.4,
    annualEquivalentNum: null,
    trafficDisplay: '以官网实时档位为准',
    trafficGbNum: null,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['120+ 节点（美国、日本、新加坡等主流地区）'],
    routeInfo: 'IEPL 基础专线',
    deviceLimit: '全平台支持（并发数以官网为准）',
    couponCode: 'yjx888（7折）',
    couponNote: '原价 ¥22/月，使用 yjx888 7 折后约 ¥15.40/月起，具体流量与长周期以官网结账页为准。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开信息整理',
    highlights: ['IEPL 专线配合 7 折码可压到 ¥15.40/月起步。', '覆盖 120+ 常用地区节点，适配 Shadowsocks / Trojan 协议。'],
    cautions: ['具体各档位流量配额需登录官方后台实时核对。', '暂无一次性不限时包。'],
    checkBeforeBuy: ['下单前填入优惠码 yjx888 并核对流量额度。'],
    bestFor: ['寻找低成本 IEPL 备用线路的用户', '日常轻量浏览与查资料'],
    plans: [
      { id: 'yjx-base', brandSlug: 'yunjiexian', brandName: '云界线', name: 'IEPL 基础方案', cycle: 'month', cycleLabel: '月付', actualPrice: 15.4, monthlyEquivalent: 15.4, trafficGbPerMonth: null, totalTrafficGb: null, perGbCost: null, couponCondition: '原价 ¥22/月，使用 7 折码 yjx888 后参考 ¥15.40/月起。', priceStatus: 'verified', note: '具体流量额度以官网实时档位为准。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '云界线优惠码是什么？', a: '公开 7 折码为 yjx888，请在结算页确认生效后再付款。' }]
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    accentColor: '#77766F',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    isFeaturedCommercial: false,
    rankOrder: 8,
    rankDelta: 0,
    dataCompleteness: 84,
    status: 'verified',
    statusLabel: '多线 IEPL · 已核验起步价',
    shortTagline: '多线 IEPL + 多地 BGP · 180+ 节点 · 7折 ¥16.10/月起',
    summary: '大佬云采用多线 IEPL 专线叠加多地 BGP 节点架构，拥有 180+ 全球主流节点，侧重多终端同时在线共享（适合家庭多设备）、4K 流媒体与 AI 工具访问。原价 ¥23/月，7 折码 dly88 后约 ¥16.10/月起。',
    categories: ['comprehensive', 'value', 'monthly', 'stability'],
    priceDisplay: '¥16.10/月起（7折后）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 16.1,
    annualEquivalentNum: null,
    trafficDisplay: '以官网实时档位为准',
    trafficGbNum: null,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    regions: ['180+ 全球主流节点'],
    routeInfo: '多线 IEPL 专线 + 多地 BGP 节点',
    deviceLimit: '支持多终端同时在线使用（家庭多端共享）',
    couponCode: 'dly88（7折）',
    couponNote: '原价 ¥23/月，使用 dly88 7 折后约 ¥16.10/月起。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开信息整理',
    highlights: ['180+ 节点覆盖较广，兼顾多终端家庭共享场景。', '多线 IEPL + 多地 BGP 冗余设计。'],
    cautions: ['各档具体流量额度与长周期价格以官网实时公示为准。'],
    checkBeforeBuy: ['确认 dly88 7 折码是否成功抵扣。', '查看当期流量额度与重置日。'],
    bestFor: ['家庭多设备同时在线共享', '需要较多地区节点备选的用户'],
    plans: [
      { id: 'dly-base', brandSlug: 'dalaoyun', brandName: '大佬云', name: '多线 IEPL 起步档', cycle: 'month', cycleLabel: '月付', actualPrice: 16.1, monthlyEquivalent: 16.1, trafficGbPerMonth: null, totalTrafficGb: null, perGbCost: null, couponCondition: '原价 ¥23/月，7 折码 dly88 后参考 ¥16.10/月起。', priceStatus: 'verified', note: '180+ 节点 · 多端并发。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '大佬云适合手机和电脑同时用吗？', a: '公开资料标注支持多终端同时在线使用，具体并发上限以官网条款页为准。' }]
  },
  {
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    accentColor: '#77766F',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    isFeaturedCommercial: false,
    rankOrder: 9,
    rankDelta: -1,
    dataCompleteness: 82,
    status: 'verified',
    statusLabel: 'BGP + IEPL · 已核验起步价',
    shortTagline: 'BGP 中转 + IEPL 专线 · 100+ 主流节点 · 7折 ¥15.40/月起',
    summary: '环球梯采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 港/日/新/美等主流热门地区节点，配置简单，适合轻办公与新手入门。原价 ¥22/月，使用 7 折优惠码 HQ66 后参考 ¥15.40/月起。',
    categories: ['comprehensive', 'beginner', 'monthly'],
    priceDisplay: '¥15.40/月起（7折后）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 15.4,
    annualEquivalentNum: null,
    trafficDisplay: '以官网实时档位为准',
    trafficGbNum: null,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    regions: ['100+ 主流热门地区节点（港/日/新/美等）'],
    routeInfo: 'BGP 中转 + IEPL 专线',
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    couponCode: 'HQ66（7折）',
    couponNote: '原价 ¥22/月，使用 HQ66 7 折后约 ¥15.40/月起。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开信息整理',
    highlights: ['主打主流热门地区，配置上手门槛低。', '7 折码 HQ66 后 ¥15.40/月起，价格亲民。'],
    cautions: ['冷门小众国家节点覆盖较少，若有特定小众地区需求请提前确认节点表。'],
    checkBeforeBuy: ['确认所需国家节点在列表中存在。', '核对 HQ66 优惠码生效金额。'],
    bestFor: ['仅需港/日/新/美等主流地区的轻办公用户', '新手入门'],
    plans: [
      { id: 'hqt-base', brandSlug: 'huanqiuti', brandName: '环球梯', name: 'BGP+IEPL 入门档', cycle: 'month', cycleLabel: '月付', actualPrice: 15.4, monthlyEquivalent: 15.4, trafficGbPerMonth: null, totalTrafficGb: null, perGbCost: null, couponCondition: '原价 ¥22/月，7 折码 HQ66 后参考 ¥15.40/月起。', priceStatus: 'verified', note: '100+ 主流节点。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '环球梯冷门地区节点多吗？', a: '公开资料显示其主要覆盖港/日/新/美等 100+ 主流热门地区，冷门小众国家相对较少。' }]
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    accentColor: '#77766F',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    isFeaturedCommercial: false,
    rankOrder: 10,
    rankDelta: 0,
    dataCompleteness: 82,
    status: 'verified',
    statusLabel: 'IEPL 双入口 · 已核验起步价',
    shortTagline: 'IEPL 双入口冗余专线 · 110+ 节点 · 7折 ¥15.40/月起',
    summary: '闪电鼠采用 IEPL 双入口冗余专线架构，旨在降低单入口故障对日常办公与 4K 流媒体的影响，提供 110+ 主流热门节点。原价 ¥22/月，使用 7 折码 sd88 后约 ¥15.40/月起。',
    categories: ['comprehensive', 'stability', 'budget', 'monthly'],
    priceDisplay: '¥15.40/月起（7折后）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 15.4,
    annualEquivalentNum: null,
    trafficDisplay: '以官网实时档位为准',
    trafficGbNum: null,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['110+ 主流热门地区节点'],
    routeInfo: 'IEPL 双入口（冗余）专线',
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    couponCode: 'sd88（7折）',
    couponNote: '原价 ¥22/月，使用 sd88 7 折后约 ¥15.40/月起。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开信息整理',
    highlights: ['双入口冗余设计，提升单点波动时的可用容错。', '7 折码 sd88 后 ¥15.40/月起。'],
    cautions: ['具体套餐流量额度与节点倍率以官网实时页面为准，本站不虚构延迟跑分。'],
    checkBeforeBuy: ['核对 sd88 优惠码扣减后的实付金额与流量。'],
    bestFor: ['看重入口冗余的日常办公用户', '15 元价位段比选用户'],
    plans: [
      { id: 'sds-base', brandSlug: 'shandianshu', brandName: '闪电鼠', name: 'IEPL 双入口主线档', cycle: 'month', cycleLabel: '月付', actualPrice: 15.4, monthlyEquivalent: 15.4, trafficGbPerMonth: null, totalTrafficGb: null, perGbCost: null, couponCondition: '原价 ¥22/月，7 折码 sd88 后参考 ¥15.40/月起。', priceStatus: 'verified', note: '110+ 节点 · 双入口冗余。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '双入口冗余有什么作用？', a: '当某一个中转入口遇到波动或维护时，可减少整条线路完全不可用的风险。' }]
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    accentColor: '#77766F',
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    isFeaturedCommercial: false,
    rankOrder: 11,
    rankDelta: 0,
    dataCompleteness: 82,
    status: 'verified',
    statusLabel: 'IPLC/IEPL 组合 · 已核验起步价',
    shortTagline: 'IPLC/IEPL 组合专线 · 120+ 均衡节点 · 7折 ¥16.80/月起',
    summary: '榴莲云采用 IPLC / IEPL 组合专线，提供 120+ 地区均衡分布节点，侧重高清流媒体、AI 工具与日常浏览。原价 ¥24/月，使用 7 折优惠码 ll88 后参考 ¥16.80/月起。',
    categories: ['comprehensive', 'monthly', 'value'],
    priceDisplay: '¥16.80/月起（7折后）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 16.8,
    annualEquivalentNum: null,
    trafficDisplay: '以官网实时档位为准',
    trafficGbNum: null,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['120+ 均衡分布节点（美/日/新等主流地区）'],
    routeInfo: 'IPLC / IEPL 组合专线',
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    couponCode: 'll88（7折）',
    couponNote: '原价 ¥24/月，使用 ll88 7 折后约 ¥16.80/月起。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开信息整理',
    highlights: ['IPLC / IEPL 组合架构，120+ 节点地区分布均衡。', '支持 Shadowsocks / Trojan 协议与主流全平台客户端。'],
    cautions: ['各档具体流量额度与长周期价格以官网实时公示为准。'],
    checkBeforeBuy: ['确认浏览器安全访问与 ll88 7 折码生效状态。'],
    bestFor: ['兼顾高清流媒体与 AI 工具日常访问的用户'],
    plans: [
      { id: 'lly-base', brandSlug: 'liulianyun', brandName: '榴莲云', name: 'IPLC/IEPL 组合档', cycle: 'month', cycleLabel: '月付', actualPrice: 16.8, monthlyEquivalent: 16.8, trafficGbPerMonth: null, totalTrafficGb: null, perGbCost: null, couponCondition: '原价 ¥24/月，7 折码 ll88 后参考 ¥16.80/月起。', priceStatus: 'verified', note: '120+ 均衡节点。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '榴莲云折扣码是多少？', a: '公开 7 折码为 ll88，实际抵扣以官方结账页为准。' }]
  },
  {
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/brands/shenxing.webp',
    accentColor: '#77766F',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    isFeaturedCommercial: false,
    rankOrder: 12,
    rankDelta: 0,
    dataCompleteness: 82,
    status: 'verified',
    statusLabel: 'IEPL 移动优化 · 已核验起步价',
    shortTagline: 'IEPL 智能选路 · 4G/5G与Wi-Fi切换优化 · 7折 ¥16.10/月起',
    summary: '神行加速主打 IEPL 智能选路专线，针对移动蜂窝（4G/5G）与 Wi-Fi 频繁切换场景做连接优化，适合手机、平板与移动办公人群。原价 ¥23/月，使用 7 折码 sx0077 后约 ¥16.10/月起。',
    categories: ['comprehensive', 'beginner', 'monthly'],
    priceDisplay: '¥16.10/月起（7折后）',
    annualRefDisplay: '以官网实时档位为准',
    monthlyPriceNum: 16.1,
    annualEquivalentNum: null,
    trafficDisplay: '以官网实时档位为准',
    trafficGbNum: null,
    cycles: ['month', 'year'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    regions: ['100+ 主流热门地区节点'],
    routeInfo: 'IEPL 智能选路专线（移动端网络切换优化）',
    deviceLimit: '手机、平板与桌面全平台支持（并发以官网为准）',
    couponCode: 'sx0077（7折）',
    couponNote: '原价 ¥23/月，使用 sx0077 7 折后约 ¥16.10/月起。',
    verifiedAt: VERIFICATION_DATE,
    sourceLabel: '官方公开信息整理',
    highlights: ['专门优化移动 4G/5G 与 Wi-Fi 切换重连体验。', '7 折码 sx0077 后 ¥16.10/月起，移动端兼容全面。'],
    cautions: ['冷门地区节点覆盖有限，具体流量额度以官网实时公示为准。'],
    checkBeforeBuy: ['确认 sx0077 优惠码抵扣及移动端常用节点可用性。'],
    bestFor: ['经常通勤、出差切换 4G/5G 与 Wi-Fi 的移动办公用户'],
    plans: [
      { id: 'sx-base', brandSlug: 'shenxing', brandName: '神行加速', name: 'IEPL 智能选路档', cycle: 'month', cycleLabel: '月付', actualPrice: 16.1, monthlyEquivalent: 16.1, trafficGbPerMonth: null, totalTrafficGb: null, perGbCost: null, couponCondition: '原价 ¥23/月，7 折码 sx0077 后参考 ¥16.10/月起。', priceStatus: 'verified', note: '100+ 主流节点 · 移动优化。', verifiedAt: VERIFICATION_DATE }
    ],
    faqs: [{ q: '神行加速适合手机端吗？', a: '公开定位即针对移动网络与 Wi-Fi 切换优化，支持 Shadowrocket、FlClash 等移动端客户端。' }]
  }
];

export const ALL_PLANS: BrandPlan[] = BRANDS.flatMap((b) => b.plans);

export const VERIFIED_PLANS_COUNT = ALL_PLANS.filter((p) => p.priceStatus === 'verified').length;

export const RANKING_TABS = [
  { id: 'comprehensive', label: '综合榜', desc: '按商业披露顺序与资料完整度综合展示' },
  { id: 'value', label: '性价比榜', desc: '优先展示已核验且披露每GB成本参考的方案' },
  { id: 'stability', label: '稳定性观察榜', desc: '聚焦专线架构与多线冗余资料，不虚构测速分' },
  { id: 'budget', label: '便宜梯子榜', desc: '聚焦低门槛体验价与公开折扣折算参考' },
  { id: 'monthly', label: '月付梯子榜', desc: '支持短期月付灵活试水，降低试错成本' },
  { id: 'annual', label: '年付梯子榜', desc: '对比年付总价与折算月均成本，明确用券条件' },
  { id: 'beginner', label: '新手推荐榜', desc: '适合首次接触订阅制客户端的入门选购参考' }
] as const;

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function pickRegisterUrl(brand: BrandItem): string {
  if (brand.registerUrls && brand.registerUrls.length > 0) {
    const idx = Math.floor(Math.random() * brand.registerUrls.length);
    return brand.registerUrls[idx];
  }
  return brand.registerUrl;
}

export function handleRegisterClick(event: MouseEvent, brand: BrandItem): void {
  if (!brand.registerUrls || brand.registerUrls.length === 0) return;
  const el = event.currentTarget as HTMLAnchorElement | null;
  if (el && el.tagName === 'A') {
    el.href = pickRegisterUrl(brand);
  }
}
