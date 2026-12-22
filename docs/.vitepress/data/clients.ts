export interface ClientItem {
  id: string;
  name: string;
  subtitle: string;
  kernel: string;
  platforms: string[];
  logo: string;
  description: string;
  downloadNote: string;
  officialUrl: string;
  tutorialPath: string;
  recommendLevel: string;
}

export const CLIENTS: ClientItem[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    subtitle: '桌面端首选',
    kernel: 'Mihomo (Clash Meta)',
    platforms: ['Windows', 'macOS', 'Linux'],
    logo: '/images/clients/verge.png',
    description: '目前 Windows 与 macOS 上最活跃的开源 Clash 桌面客户端，内置 Mihomo 内核，支持 TUN 模式、规则覆写与自动更新订阅。',
    downloadNote: 'Windows 选 x64-setup.exe；Apple Silicon Mac 选 aarch64.dmg，Intel Mac 选 x64.dmg。',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    tutorialPath: '/knowledge/clash-verge-rev-guide',
    recommendLevel: '桌面主力'
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    subtitle: 'iOS 必备',
    kernel: '独立全协议引擎',
    platforms: ['iOS'],
    logo: '/images/clients/shadowrocket.jpg',
    description: 'iPhone 与 iPad 上普及度最高、协议兼容性最强的代理客户端，支持 Clash 与通用订阅导入，省电且规则分流稳定。',
    downloadNote: '国区 App Store 已下架，需登录美区、港区或台区 Apple ID 购买下载（约 $2.99，价格以商店实时为准）。',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    tutorialPath: '/knowledge/shadowrocket-subscribe',
    recommendLevel: 'iOS 主力'
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    subtitle: 'Windows 经典',
    kernel: 'Xray / Mihomo / sing-box',
    platforms: ['Windows', 'macOS', 'Linux'],
    logo: '/images/clients/v2rayn.png',
    description: '老牌开源多内核桌面客户端，界面直观轻量，同时兼容 Base64 通用订阅与 Clash/sing-box 配置。',
    downloadNote: 'Windows 新手建议下载包含内核的 v2rayN-windows-64-desktop.zip 解压即用。',
    officialUrl: 'https://github.com/2dust/v2rayN/releases',
    tutorialPath: '/knowledge/v2rayn-guide',
    recommendLevel: '经典稳定'
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    subtitle: 'Android 轻量',
    kernel: 'Xray-core',
    platforms: ['Android'],
    logo: '/images/clients/v2rayng.png',
    description: '安卓端经典稳定的开源客户端之一，安装包小巧，适合配合通用订阅使用并支持分应用代理。',
    downloadNote: '主流安卓手机在 GitHub Release 下载 arm64-v8a.apk；不确定架构可选 universal.apk。',
    officialUrl: 'https://github.com/2dust/v2rayNG/releases',
    tutorialPath: '/knowledge/how-to-import-subscription',
    recommendLevel: '安卓轻量'
  },
  {
    id: 'clash-meta-android',
    name: 'Clash Meta for Android',
    subtitle: 'Android Clash 首选',
    kernel: 'Mihomo (Clash Meta)',
    platforms: ['Android'],
    logo: '/images/clients/meta.png',
    description: '专为安卓打造的 Mihomo 内核客户端，完整支持 Clash YAML 规则集、Reality 与 Hysteria2 现代协议。',
    downloadNote: 'GitHub Release 下载 meta-arm64-v8a-release.apk。',
    officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    tutorialPath: '/knowledge/clash-import-tutorial',
    recommendLevel: '安卓主力'
  },
  {
    id: 'flclash',
    name: 'FlClash',
    subtitle: '多端统一界面',
    kernel: 'Mihomo (Clash Meta)',
    platforms: ['Windows', 'macOS', 'Android', 'Linux'],
    logo: '/images/clients/flclash.webp',
    description: '基于 Flutter 构建的跨平台 Mihomo 客户端，桌面端与移动端 UI 风格高度一致，上手门槛低。',
    downloadNote: '按对应系统下载 setup.exe / .dmg / arm64-v8a.apk。',
    officialUrl: 'https://github.com/chen08209/FlClash/releases',
    tutorialPath: '/knowledge/clash-import-tutorial',
    recommendLevel: '跨端统一'
  },
  {
    id: 'karing',
    name: 'Karing',
    subtitle: '全平台 sing-box',
    kernel: 'sing-box',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    logo: '/images/clients/karing.jpg',
    description: '基于 sing-box 内核的全平台客户端，支持 Clash 与通用订阅导入，适合需要统一跨设备体验的用户。',
    downloadNote: 'iOS 需外区 App Store 下载；桌面与安卓可在 GitHub Release 获取安装包。',
    officialUrl: 'https://github.com/KaringX/karing/releases',
    tutorialPath: '/knowledge/how-to-import-subscription',
    recommendLevel: '全端兼容'
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    subtitle: '开源全平台',
    kernel: 'sing-box',
    platforms: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'],
    logo: '/images/clients/hiddify.jpg',
    description: '全平台开源客户端，界面简洁且对 VLESS Reality、Hysteria2 等新协议支持完善。',
    downloadNote: 'Windows 选 Hiddify-Windows-Setup-x64.exe；安卓选 arm64.apk。',
    officialUrl: 'https://github.com/hiddify/hiddify-app/releases',
    tutorialPath: '/knowledge/how-to-import-subscription',
    recommendLevel: '简洁易用'
  },
  {
    id: 'sing-box',
    name: 'sing-box (SFA / SFI)',
    subtitle: '原生态低内存',
    kernel: 'sing-box',
    platforms: ['Android', 'iOS', 'macOS'],
    logo: '/images/clients/sfa.png',
    description: 'sing-box 官方原生态客户端，内存占用极低，适合高阶用户搭配二进制 SRS 规则集使用。',
    downloadNote: 'Android 端对应 SFA (sing-box for Android)，iOS/macOS 需外区商店下载。',
    officialUrl: 'https://github.com/SagerNet/sing-box/releases',
    tutorialPath: '/knowledge/stash-config-guide',
    recommendLevel: '进阶玩家'
  },
  {
    id: 'clashmi',
    name: 'ClashMi',
    subtitle: '极简多端',
    kernel: 'Mihomo (Clash Meta)',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    logo: '/images/clients/clashmi.jpg',
    description: '轻量级 Mihomo 跨平台客户端，界面直观，适合希望快速导入订阅即开即用的新手用户。',
    downloadNote: '桌面与安卓在 GitHub Release 下载对应平台包；iOS 需外区 App Store。',
    officialUrl: 'https://github.com/KaringX/clashmi/releases',
    tutorialPath: '/knowledge/clash-import-tutorial',
    recommendLevel: '新手友好'
  }
];

export const CLIENT_FAQS = [
  {
    q: 'GitHub 下载页那么多文件，到底点哪个？',
    a: 'Windows 64 位电脑认准 x64-setup.exe 或 windows-64；Apple Silicon (M1–M4) Mac 选 arm64.dmg / aarch64.dmg，Intel 老 Mac 选 x64.dmg；主流安卓手机选 arm64-v8a.apk。'
  },
  {
    q: '电脑和手机能用同一条订阅链接吗？',
    a: '可以。同一账号的订阅链接通常可同时导入电脑与手机客户端，但要注意所购套餐关于「同时在线设备数」的限制。'
  },
  {
    q: 'Shadowrocket（小火箭）在哪儿填订阅？',
    a: '打开 Shadowrocket 点击右上角「+」→ 类型选 Subscribe → 在 URL 栏粘贴订阅链接并保存，回到首页开启连接开关即可。'
  },
  {
    q: '节点测速有延迟数字，网页还是打不开？',
    a: '先检查电脑/手机系统时间是否误差超过 60 秒（开启自动同步时间），再确认是否已启用系统代理或 TUN 模式，并排查 DNS 分流规则。'
  }
];
