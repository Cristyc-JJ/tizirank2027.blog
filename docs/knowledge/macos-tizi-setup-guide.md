---
title: macOS梯子使用教程
description: 区分 Apple Silicon（M1–M4）与 Intel 芯片安装包，快速完成 Clash Verge Rev 或 FlClash 配置。
date: 2026-12-22
updated: 2026-12-22
---

# macOS梯子使用教程

在 Mac 上配置代理客户端本身比 Windows 更清爽，界面统一且系统权限清晰，但第一次安装最容易踩的坑有两个：一是下错芯片架构的安装包，二是遇到 macOS 的「未验证开发者」或「应用已损坏」拦截不知所措。本文按实际操作顺序，带你一次完成芯片核对、客户端选择、安全授权、订阅导入、终端开发代理与常见问题排查。

## 一、第一步：确认你的 Mac 芯片类型

点击屏幕左上角的苹果图标，选择「关于本机」，查看「芯片」或「处理器」一行：

- 显示 **Apple M1 / M2 / M3 / M4**（含 Pro / Max / Ultra）：属于 Apple Silicon 架构，下载文件名带 `aarch64.dmg` 或 `arm64.dmg` 的安装包。
- 显示 **Intel Core**（通常是 2020 年及以前的老款 Mac）：属于 x86_64 架构，下载文件名带 `x64.dmg` 或 `amd64.dmg` 的安装包。

下错架构虽然有时能靠 Rosetta 2 转译勉强打开，但会额外耗电，而且在开启 TUN 虚拟网卡或调用后台服务时更容易报错，尽量一次选对原生版本。另外留意 macOS 系统版本，较老的系统（如 macOS 11 以前）可能无法直接运行最新版桌面客户端，此时可优先考虑轻量兼容性更好的版本。

## 二、macOS 推荐客户端对比

结合本站 [客户端资料库](/clients/) 的收录情况，macOS 用户可以从以下几款中按使用习惯挑选：

| 客户端 | 内核 | 获取方式 | 核心特点 |
| --- | --- | --- | --- |
| **Clash Verge Rev** | Mihomo (Clash Meta) | GitHub Release `.dmg` | 桌面主力，规则覆写、订阅管理与 TUN 模式齐全 |
| **FlClash** | Mihomo (Clash Meta) | GitHub Release `.dmg` | 界面清爽，与安卓端交互高度一致 |
| **v2rayN** | Xray / Mihomo / sing-box | GitHub Release macOS 包 | 兼容 Base64 通用订阅与多内核 |
| **Karing / Hiddify** | sing-box | GitHub Release | 适配 VLESS Reality、Hysteria2 等新协议 |
| **sing-box (SFM)** | sing-box | 外区 App Store | 官方原生实现，内存占用极低，适合进阶用户 |

日常办公和 AI 开发推荐直接用 **Clash Verge Rev**，稳定活跃且规则配置生态成熟；如果你平时同时使用安卓手机，**FlClash** 能减少跨端适应成本；如果更看重 App Store 自动更新体验，也可以留意需要外区 ID 的原生客户端。

## 三、安装与解除「已损坏 / 无法验证开发者」提示

双击下载好的 `.dmg` 文件，把软件图标拖入 `Applications`（应用程序）文件夹。注意不要直接在挂载出来的磁盘镜像窗口里运行软件，否则重启电脑后配置和权限很容易丢失。

首次从应用程序启动时，macOS Gatekeeper 往往会弹出以下两种提示之一：

### 情况 A：提示「无法打开，因为无法验证开发者」

1. 先点击「好」或「完成」关闭弹窗。
2. 打开「系统设置 → 隐私与安全性」，向下滚动到「安全性」区域。
3. 你会看到一条刚才被拦截应用的提示，点击右侧的 **仍要打开**，输入 Mac 开机密码或验证触控 ID 确认。

### 情况 B：提示「应用已损坏，无法打开。你应该将它移到废纸篓」

这在未购买苹果企业公证签名的开源 `.dmg` 软件上很常见，本质是下载后系统给文件打上了隔离属性（quarantine）触发了校验。确认安装包确实来自 [客户端资料库](/clients/) 标注的官方 GitHub Release 后，打开「终端」执行下面这条命令移除隔离标记（以 Clash Verge Rev 为例）：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

回车后输入 Mac 开机密码（终端里输入密码时不会显示星号或圆点，输完直接按回车即可），再重新启动客户端就能正常打开。如果你装的是 FlClash 或其他客户端，把命令里的应用名称替换为对应的 `.app` 路径即可。

## 四、导入订阅并完成基础设置

1. **复制正确格式的订阅链接**：登录服务商后台，认准 Clash / Mihomo 专用订阅链接并复制。通用订阅与 YAML 订阅的差异见 [梯子订阅链接怎么导入](/knowledge/how-to-import-subscription)。
2. **导入与激活**：打开 Clash Verge Rev，进入左侧「订阅」页面，把链接粘贴到 URL 栏点击「导入」。导入完成后 **务必点击选中该配置卡片使其处于高亮状态**。更细致的排错步骤见 [Clash如何导入梯子订阅](/knowledge/clash-import-tutorial)。
3. **保持规则模式**：在「代理」页面确认顶部模式为 **规则（Rule）**，国内网站与局域网设备（如 AirDrop、NAS、共享打印机）走直连，海外域名走节点。两种模式的区别可对照 [规则模式和全局模式有什么区别](/knowledge/rule-vs-global-mode)。
4. **开启系统代理**：在「设置」中打开 **系统代理**，首次开启 macOS 可能会请求修改网络配置，按提示授权即可。随后打开 Safari 或 Chrome 测试海外站点是否正常加载。
5. **开启自动更新与时钟同步**：建议把订阅自动更新间隔设为 1440 分钟（24 小时），并打开「系统设置 → 通用 → 日期与时间」确认「自动设定日期与时间」处于开启状态，避免因为时钟偏差超过 60 秒导致节点握手失败。

## 五、让 Mac 终端、Homebrew 与 AI 编程工具走代理

macOS 上的开发者和创作者经常使用 **Cursor**、**Windsurf**、**Claude Code**、**OpenAI Codex CLI**、**Gemini CLI**、**Antigravity**，或者在终端里执行 `brew`、`git`、`npm`、`pnpm`、`pip`、`uv`、`docker` 命令。仅开启「系统代理」时，Safari 和 Chrome 访问很正常，但终端命令依然可能一直卡住或报超时。

通常有两种解决方式：

### 方式一：开启 TUN 模式（省心推荐）

在 Clash Verge Rev 的「设置」页面中，先授权并启用「服务模式」，输入 Mac 开机密码完成安装后，打开 **TUN 模式** 开关。虚拟网卡会自动接管终端、桌面 IDE 与后台进程的流量，无需给每个命令行工具单独写配置。原理解读见 [TUN模式是什么，什么时候需要开启](/knowledge/tun-mode-explained)。

### 方式二：临时为单个终端窗口设置环境变量

如果你不想长期开着 TUN，可以在 Clash Verge Rev「设置」里查看当前的混合代理端口（常见为 `7897` 或 `7890`），在终端执行：

```bash
export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897
```

这样只有当前这一个终端标签页会走代理，关掉窗口就自动恢复默认网络状态。

## 六、Mac 日常使用中的 4 个实用细节

1. **避免与 AirDrop / 隔空播放 / 随航冲突**：确保客户端的规则配置保留了局域网绕过段（如 `192.168.0.0/16`、`10.0.0.0/8`），并尽量保持在规则模式下使用。如果偶尔发现 AirDrop 搜不到附近设备，临时暂停 TUN 模式通常就能恢复。
2. **避免与公司 VPN 或安全软件冲突**：部分企业的 VPN 客户端会重写系统 DNS 或创建更高优先级的路由表。切换办公网络前，可以先暂停代理客户端的系统代理与 TUN 开关。
3. **使用 AI 工具注意节点地区**：在 [AI 工具库](/ai-tools/) 收录的 36 款工具中，**ChatGPT**、**Gemini**、**Claude** 等服务对出口地区有明确要求，建议选日、新、美、台节点并避开香港节点。使用 **Claude** 时尽量固定一个可用地区，不要在多个国家之间频繁切换。
4. **留意 MacBook 休眠唤醒后的重连**：部分 Mac 合盖休眠数小时再打开时，网络接口需要一两秒重建。如果唤醒后短暂打不开网页，把系统代理开关关闭再打开一次即可刷新。

## 七、多端共用怎么选配套套餐

如果你同时用 MacBook、iPhone 和 iPad，选套餐时除了看月均价和流量额度，还应该留意是否限制 **同时在线设备数**。本站收录的 [边缘节点](/brands/edgenova/)、[极连云](/brands/jilianyun/)、[光年梯](/brands/guangnianti/)、[速界](/brands/sujie/) 和 [快狸](/brands/kuaili/) 在公开资料中均标注不限同时在线设备数。你可以在 [梯子排行榜](/ranking/) 查看架构与完整档案，或在 [价格对比](/pricing/) 核对月付体验门槛和优惠码条件。

## 八、macOS 常见新手问答

**Q1：Mac 上关掉客户端后 Safari 完全上不了网怎么办？**
可能是软件异常退出导致系统代理地址残留。打开「系统设置 → 网络 → 选择当前连接的 Wi-Fi → 详细信息 → 代理」，把「网页代理（HTTP）」和「安全网页代理（HTTPS）」关掉并点击好即可。

**Q2：菜单栏图标不见了怎么办？**
MacBook 刘海屏菜单栏图标太多时，代理图标可能会被刘海遮挡。可以在应用程序列表重新点击打开客户端窗口，或者精简几个不常用的状态栏图标。

**Q3：延迟测试是绿色的，但网页还是打不开？**
先排查 DNS 冲突、规则误判和浏览器缓存，具体步骤见 [梯子节点无法使用如何排查](/knowledge/node-unavailable-troubleshooting) 和 [梯子连接失败怎么办](/knowledge/tizi-connection-failed)。

## 九、延伸阅读

- [Windows梯子配置教程](/knowledge/windows-tizi-setup-guide)
- [iPhone梯子配置教程](/knowledge/iphone-tizi-setup-guide)
- [Clash如何导入梯子订阅](/knowledge/clash-import-tutorial)
- [TUN模式是什么，什么时候需要开启](/knowledge/tun-mode-explained)
- [梯子客户端资料库](/clients/)
